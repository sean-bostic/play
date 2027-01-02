(()=>{var Yr={};var wu="160";var r0=0,jh=1,o0=2;var Gd=1,Au=2,wi=3,Hn=0,un=1,Mt=2;var Zi=0,lr=1,ho=2,Qh=3,ef=4,a0=5,vs=100,c0=101,l0=102,tf=103,nf=104,u0=200,h0=201,f0=202,d0=203,Nl=204,Ul=205,p0=206,m0=207,g0=208,x0=209,y0=210,_0=211,v0=212,M0=213,b0=214,S0=0,E0=1,T0=2,Ca=3,w0=4,A0=5,R0=6,C0=7,Wd=0,P0=1,I0=2,Ki=0,L0=1,D0=2,N0=3,Ru=4,U0=5,O0=6,sf="attached",F0="detached",Xd=300,fr=301,dr=302,Ol=303,Fl=304,dc=306,Ci=1e3,_n=1001,fo=1002,tn=1003,Pa=1004;var so=1005;var Sn=1006,Cu=1007;var Qi=1008;var Ji=1009,B0=1010,z0=1011,Pu=1012,qd=1013,Yi=1014,Ai=1015,po=1016,Yd=1017,$d=1018,bs=1020,H0=1021,Yn=1023,k0=1024,V0=1025,Ss=1026,pr=1027,G0=1028,Zd=1029,W0=1030,Kd=1031,Jd=1033,Jc=33776,jc=33777,Qc=33778,el=33779,rf=35840,of=35841,af=35842,cf=35843,jd=36196,lf=37492,uf=37496,hf=37808,ff=37809,df=37810,pf=37811,mf=37812,gf=37813,xf=37814,yf=37815,_f=37816,vf=37817,Mf=37818,bf=37819,Sf=37820,Ef=37821,tl=36492,Tf=36494,wf=36495,X0=36283,Af=36284,Rf=36285,Cf=36286,Iu=2200,q0=2201,Y0=2202,mr=2300,Ts=2301,nl=2302,sr=2400,rr=2401,Ia=2402,Lu=2500,$0=2501,Qd=0,pc=1,Co=2,ep=3e3,Es=3001,Z0=3200,K0=3201,tp=0,J0=1,$n="",St="srgb",rn="srgb-linear",Du="display-p3",mc="display-p3-linear",La="linear",Bt="srgb",Da="rec709",Na="p3";var Fs=7680;var Pf=519,j0=512,Q0=513,eg=514,np=515,tg=516,ng=517,ig=518,sg=519,Bl=35044;var If="300 es",zl=1035,Ri=2e3,Ua=2001,Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lf=1234567,ro=Math.PI/180,gr=180/Math.PI;function Zn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[s&255]+xn[s>>8&255]+xn[s>>16&255]+xn[s>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function nn(s,e,t){return Math.max(e,Math.min(t,s))}function Nu(s,e){return(s%e+e)%e}function rg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function og(s,e,t){return s!==e?(t-s)/(e-s):0}function oo(s,e,t){return(1-t)*s+t*e}function ag(s,e,t,n){return oo(s,e,1-Math.exp(-t*n))}function cg(s,e=1){return e-Math.abs(Nu(s,e*2)-e)}function lg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ug(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function hg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function fg(s,e){return s+Math.random()*(e-s)}function dg(s){return s*(.5-Math.random())}function pg(s){s!==void 0&&(Lf=s);let e=Lf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mg(s){return s*ro}function gg(s){return s*gr}function Hl(s){return(s&s-1)===0&&s!==0}function xg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Oa(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function yg(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),m=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*m,a*l);break;case"YXY":s.set(c*m,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function di(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ct(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Tr={DEG2RAD:ro,RAD2DEG:gr,generateUUID:Zn,clamp:nn,euclideanModulo:Nu,mapLinear:rg,inverseLerp:og,lerp:oo,damp:ag,pingpong:cg,smoothstep:lg,smootherstep:ug,randInt:hg,randFloat:fg,randFloatSpread:dg,seededRandom:pg,degToRad:mg,radToDeg:gg,isPowerOfTwo:Hl,ceilPowerOfTwo:xg,floorPowerOfTwo:Oa,setQuaternionFromProperEuler:yg,normalize:Ct,denormalize:di},Ee=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],m=n[5],g=n[8],y=i[0],d=i[3],p=i[6],_=i[1],x=i[4],M=i[7],A=i[2],w=i[5],T=i[8];return r[0]=o*y+a*_+c*A,r[3]=o*d+a*x+c*w,r[6]=o*p+a*M+c*T,r[1]=l*y+h*_+u*A,r[4]=l*d+h*x+u*w,r[7]=l*p+h*M+u*T,r[2]=f*y+m*_+g*A,r[5]=f*d+m*x+g*w,r[8]=f*p+m*M+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,m=l*r-o*c,g=t*u+n*f+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(i*l-h*n)*y,e[2]=(a*n-i*o)*y,e[3]=f*y,e[4]=(h*t-i*c)*y,e[5]=(i*r-a*t)*y,e[6]=m*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(il.makeScale(e,t)),this}rotate(e){return this.premultiply(il.makeRotation(-e)),this}translate(e,t){return this.premultiply(il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},il=new ft;function ip(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function mo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _g(){let s=mo("canvas");return s.style.display="block",s}var Df={};function ao(s){s in Df||(Df[s]=!0,console.warn(s))}var Nf=new ft().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Uf=new ft().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),$o={[rn]:{transfer:La,primaries:Da,toReference:s=>s,fromReference:s=>s},[St]:{transfer:Bt,primaries:Da,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[mc]:{transfer:La,primaries:Na,toReference:s=>s.applyMatrix3(Uf),fromReference:s=>s.applyMatrix3(Nf)},[Du]:{transfer:Bt,primaries:Na,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Uf),fromReference:s=>s.applyMatrix3(Nf).convertLinearToSRGB()}},vg=new Set([rn,mc]),bt={enabled:!0,_workingColorSpace:rn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!vg.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=$o[e].toReference,i=$o[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return $o[s].primaries},getTransfer:function(s){return s===$n?La:$o[s].transfer}};function ur(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function sl(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Bs,Fa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bs===void 0&&(Bs=mo("canvas")),Bs.width=e.width,Bs.height=e.height;let n=Bs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Bs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ur(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ur(t[n]/255)*255):t[n]=ur(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mg=0,Ba=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Zn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(rl(i[o].image)):r.push(rl(i[o]))}else r=rl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function rl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Fa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bg=0,dn=class s extends Pi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=_n,i=_n,r=Sn,o=Qi,a=Yn,c=Ji,l=s.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Zn(),this.name="",this.source=new Ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(ao("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Es?St:$n),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ci:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ci:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ao("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===St?Es:ep}set encoding(e){ao("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Es?St:$n}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Xd;dn.DEFAULT_ANISOTROPY=1;var It=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],m=c[5],g=c[9],y=c[2],d=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+d)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,M=(m+1)/2,A=(p+1)/2,w=(h+f)/4,T=(u+y)/4,P=(g+d)/4;return x>M&&x>A?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=w/n,r=T/n):M>A?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=w/i,r=P/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=T/r,i=P/r),this.set(n,i,r,t),this}let _=Math.sqrt((d-g)*(d-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(d-g)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((l+m+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends Pi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(ao("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Es?St:$n),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new dn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ba(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends kl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},za=class extends dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vl=class extends dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ft=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],m=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=y;return}if(u!==y||c!==f||l!==m||h!==g){let d=1-a,p=c*f+l*m+h*g+u*y,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let A=Math.sqrt(x),w=Math.atan2(A,p*_);d=Math.sin(d*w)/A,a=Math.sin(a*w)/A}let M=a*_;if(c=c*d+f*M,l=l*d+m*M,h=h*d+g*M,u=u*d+y*M,d===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*m-l*f,e[t+1]=c*g+h*f+l*u-a*m,e[t+2]=l*g+h*m+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),m=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"YZX":this._x=f*h*u+l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u-f*m*g;break;case"XZY":this._x=f*h*u-l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-i)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-l)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-i)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Of.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Of.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ol.copy(this).projectOnVector(e),this.sub(ol)}reflect(e){return this.sub(ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ol=new C,Of=new Ft,gt=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zo.copy(n.boundingBox)),Zo.applyMatrix4(e.matrixWorld),this.union(Zo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($r),Ko.subVectors(this.max,$r),zs.subVectors(e.a,$r),Hs.subVectors(e.b,$r),ks.subVectors(e.c,$r),Vi.subVectors(Hs,zs),Gi.subVectors(ks,Hs),ms.subVectors(zs,ks);let t=[0,-Vi.z,Vi.y,0,-Gi.z,Gi.y,0,-ms.z,ms.y,Vi.z,0,-Vi.x,Gi.z,0,-Gi.x,ms.z,0,-ms.x,-Vi.y,Vi.x,0,-Gi.y,Gi.x,0,-ms.y,ms.x,0];return!al(t,zs,Hs,ks,Ko)||(t=[1,0,0,0,1,0,0,0,1],!al(t,zs,Hs,ks,Ko))?!1:(Jo.crossVectors(Vi,Gi),t=[Jo.x,Jo.y,Jo.z],al(t,zs,Hs,ks,Ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vi=[new C,new C,new C,new C,new C,new C,new C,new C],si=new C,Zo=new gt,zs=new C,Hs=new C,ks=new C,Vi=new C,Gi=new C,ms=new C,$r=new C,Ko=new C,Jo=new C,gs=new C;function al(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){gs.fromArray(s,r);let a=i.x*Math.abs(gs.x)+i.y*Math.abs(gs.y)+i.z*Math.abs(gs.z),c=e.dot(gs),l=t.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Sg=new gt,Zr=new C,cl=new C,Tn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zr.subVectors(e,this.center);let t=Zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Zr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zr.copy(e.center).add(cl)),this.expandByPoint(Zr.copy(e.center).sub(cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mi=new C,ll=new C,jo=new C,Wi=new C,ul=new C,Qo=new C,hl=new C,Li=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ll.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(ll);let r=e.distanceTo(t)*.5,o=-this.direction.dot(jo),a=Wi.dot(this.direction),c=-Wi.dot(jo),l=Wi.lengthSq(),h=Math.abs(1-o*o),u,f,m,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,m=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ll).addScaledVector(jo,f),m}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),i=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,i,r){ul.subVectors(t,e),Qo.subVectors(n,e),hl.crossVectors(ul,Qo);let o=this.direction.dot(hl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,e);let c=a*this.direction.dot(Qo.crossVectors(Wi,Qo));if(c<0)return null;let l=a*this.direction.dot(ul.cross(Wi));if(l<0||c+l>o)return null;let h=-a*Wi.dot(hl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,f,m,g,y,d){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,f,m,g,y,d)}set(e,t,n,i,r,o,a,c,l,h,u,f,m,g,y,d){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=m,p[7]=g,p[11]=y,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),o=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,m=o*u,g=a*h,y=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+g*l,t[5]=f-y*l,t[9]=-a*c,t[2]=y-f*l,t[6]=g+m*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,m=c*u,g=l*h,y=l*u;t[0]=f+y*a,t[4]=g*a-m,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-g,t[6]=y+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,m=c*u,g=l*h,y=l*u;t[0]=f-y*a,t[4]=-o*u,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,m=o*u,g=a*h,y=a*u;t[0]=c*h,t[4]=g*l-m,t[8]=f*l+y,t[1]=c*u,t[5]=y*l+f,t[9]=m*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,m=o*l,g=a*c,y=a*l;t[0]=c*h,t[4]=y-f*u,t[8]=g*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=m*u+g,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*c,m=o*l,g=a*c,y=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+y,t[5]=o*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eg,e,Tg)}lookAt(e,t,n){let i=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Xi.crossVectors(n,Fn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Xi.crossVectors(n,Fn)),Xi.normalize(),ea.crossVectors(Fn,Xi),i[0]=Xi.x,i[4]=ea.x,i[8]=Fn.x,i[1]=Xi.y,i[5]=ea.y,i[9]=Fn.y,i[2]=Xi.z,i[6]=ea.z,i[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],m=n[13],g=n[2],y=n[6],d=n[10],p=n[14],_=n[3],x=n[7],M=n[11],A=n[15],w=i[0],T=i[4],P=i[8],b=i[12],E=i[1],U=i[5],N=i[9],H=i[13],D=i[2],B=i[6],z=i[10],$=i[14],te=i[3],Y=i[7],ue=i[11],ce=i[15];return r[0]=o*w+a*E+c*D+l*te,r[4]=o*T+a*U+c*B+l*Y,r[8]=o*P+a*N+c*z+l*ue,r[12]=o*b+a*H+c*$+l*ce,r[1]=h*w+u*E+f*D+m*te,r[5]=h*T+u*U+f*B+m*Y,r[9]=h*P+u*N+f*z+m*ue,r[13]=h*b+u*H+f*$+m*ce,r[2]=g*w+y*E+d*D+p*te,r[6]=g*T+y*U+d*B+p*Y,r[10]=g*P+y*N+d*z+p*ue,r[14]=g*b+y*H+d*$+p*ce,r[3]=_*w+x*E+M*D+A*te,r[7]=_*T+x*U+M*B+A*Y,r[11]=_*P+x*N+M*z+A*ue,r[15]=_*b+x*H+M*$+A*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],m=e[14],g=e[3],y=e[7],d=e[11],p=e[15];return g*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*m-n*c*m)+y*(+t*c*m-t*l*f+r*o*f-i*o*m+i*l*h-r*c*h)+d*(+t*l*u-t*a*m-r*o*u+n*o*m+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],m=e[11],g=e[12],y=e[13],d=e[14],p=e[15],_=u*d*l-y*f*l+y*c*m-a*d*m-u*c*p+a*f*p,x=g*f*l-h*d*l-g*c*m+o*d*m+h*c*p-o*f*p,M=h*y*l-g*u*l+g*a*m-o*y*m-h*a*p+o*u*p,A=g*u*c-h*y*c-g*a*f+o*y*f+h*a*d-o*u*d,w=t*_+n*x+i*M+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=_*T,e[1]=(y*f*r-u*d*r-y*i*m+n*d*m+u*i*p-n*f*p)*T,e[2]=(a*d*r-y*c*r+y*i*l-n*d*l-a*i*p+n*c*p)*T,e[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*m-n*c*m)*T,e[4]=x*T,e[5]=(h*d*r-g*f*r+g*i*m-t*d*m-h*i*p+t*f*p)*T,e[6]=(g*c*r-o*d*r-g*i*l+t*d*l+o*i*p-t*c*p)*T,e[7]=(o*f*r-h*c*r+h*i*l-t*f*l-o*i*m+t*c*m)*T,e[8]=M*T,e[9]=(g*u*r-h*y*r-g*n*m+t*y*m+h*n*p-t*u*p)*T,e[10]=(o*y*r-g*a*r+g*n*l-t*y*l-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*m-t*a*m)*T,e[12]=A*T,e[13]=(h*y*i-g*u*i+g*n*f-t*y*f-h*n*d+t*u*d)*T,e[14]=(g*a*i-o*y*i-g*n*c+t*y*c+o*n*d-t*a*d)*T,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,m=r*h,g=r*u,y=o*h,d=o*u,p=a*u,_=c*l,x=c*h,M=c*u,A=n.x,w=n.y,T=n.z;return i[0]=(1-(y+p))*A,i[1]=(m+M)*A,i[2]=(g-x)*A,i[3]=0,i[4]=(m-M)*w,i[5]=(1-(f+p))*w,i[6]=(d+_)*w,i[7]=0,i[8]=(g+x)*T,i[9]=(d-_)*T,i[10]=(1-(f+y))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Vs.set(i[0],i[1],i[2]).length(),o=Vs.set(i[4],i[5],i[6]).length(),a=Vs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ri.copy(this);let l=1/r,h=1/o,u=1/a;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,t.setFromRotationMatrix(ri),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Ri){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),m,g;if(a===Ri)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ua)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ri){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-r),f=(t+e)*l,m=(n+i)*h,g,y;if(a===Ri)g=(o+r)*u,y=-2*u;else if(a===Ua)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new C,ri=new ze,Eg=new C(0,0,0),Tg=new C(1,1,1),Xi=new C,ea=new C,Fn=new C,Ff=new ze,Bf=new Ft,ws=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ff,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bf.setFromEuler(this),this.setFromQuaternion(Bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ws.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wg=0,zf=new C,Gs=new Ft,bi=new ze,ta=new C,Kr=new C,Ag=new C,Rg=new Ft,Hf=new C(1,0,0),kf=new C(0,1,0),Vf=new C(0,0,1),Cg={type:"added"},Pg={type:"removed"},Et=class s extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new ws,n=new Ft,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ze},normalMatrix:{value:new ft}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Hf,e)}rotateY(e){return this.rotateOnAxis(kf,e)}rotateZ(e){return this.rotateOnAxis(Vf,e)}translateOnAxis(e,t){return zf.copy(e).applyQuaternion(this.quaternion),this.position.add(zf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hf,e)}translateY(e){return this.translateOnAxis(kf,e)}translateZ(e){return this.translateOnAxis(Vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ta.copy(e):ta.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Kr,ta,this.up):bi.lookAt(ta,Kr,this.up),this.quaternion.setFromRotationMatrix(bi),i&&(bi.extractRotation(i.matrixWorld),Gs.setFromRotationMatrix(bi),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Cg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pg)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,e,Ag),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,Rg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Et.DEFAULT_UP=new C(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new C,Si=new C,fl=new C,Ei=new C,Ws=new C,Xs=new C,Gf=new C,dl=new C,pl=new C,ml=new C,na=!1,En=class s{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),oi.subVectors(e,t),i.cross(oi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){oi.subVectors(i,t),Si.subVectors(n,t),fl.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(Si),c=oi.dot(fl),l=Si.dot(Si),h=Si.dot(fl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getUV(e,t,n,i,r,o,a,c){return na===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),na=!0),this.getInterpolation(e,t,n,i,r,o,a,c)}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ei.x),c.addScaledVector(o,Ei.y),c.addScaledVector(a,Ei.z),c)}static isFrontFacing(e,t,n,i){return oi.subVectors(n,t),Si.subVectors(e,t),oi.cross(Si).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),oi.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return na===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),na=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ws.subVectors(i,n),Xs.subVectors(r,n),dl.subVectors(e,n);let c=Ws.dot(dl),l=Xs.dot(dl);if(c<=0&&l<=0)return t.copy(n);pl.subVectors(e,i);let h=Ws.dot(pl),u=Xs.dot(pl);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ws,o);ml.subVectors(e,r);let m=Ws.dot(ml),g=Xs.dot(ml);if(g>=0&&m<=g)return t.copy(r);let y=m*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Xs,a);let d=h*g-m*u;if(d<=0&&u-h>=0&&m-g>=0)return Gf.subVectors(r,i),a=(u-h)/(u-h+(m-g)),t.copy(i).addScaledVector(Gf,a);let p=1/(d+y+f);return o=y*p,a=f*p,t.copy(n).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},ia={h:0,s:0,l:0};function gl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=bt.workingColorSpace){if(e=Nu(e,1),t=nn(t,0,1),n=nn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=gl(o,r,e+1/3),this.g=gl(o,r,e),this.b=gl(o,r,e-1/3)}return bt.toWorkingColorSpace(this,i),this}setStyle(e,t=St){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){let n=sp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}copyLinearToSRGB(e){return this.r=sl(e.r),this.g=sl(e.g),this.b=sl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return bt.fromWorkingColorSpace(yn.copy(this),e),Math.round(nn(yn.r*255,0,255))*65536+Math.round(nn(yn.g*255,0,255))*256+Math.round(nn(yn.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.fromWorkingColorSpace(yn.copy(this),t);let n=yn.r,i=yn.g,r=yn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=St){bt.fromWorkingColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,i=yn.b;return e!==St?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(ia);let n=oo(qi.h,ia.h,t),i=oo(qi.s,ia.s,t),r=oo(qi.l,ia.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Ve;Ve.NAMES=sp;var Ig=0,Cn=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=lr,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Ul,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==lr&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ul&&(n.blendDst=this.blendDst),this.blendEquation!==vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ca&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xt=class extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new C,sa=new Ee,Lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bl&&(e.usage=this.usage),e}};var Ha=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ka=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Lg=0,qn=new ze,xl=new Et,qs=new C,Bn=new gt,Jr=new gt,ln=new C,Dt=class s extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ip(e)?ka:Ha)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return xl.lookAt(e),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new pt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Bn.min,Jr.min),Bn.expandByPoint(ln),ln.addVectors(Bn.max,Jr.max),Bn.expandByPoint(ln)):(Bn.expandByPoint(Jr.min),Bn.expandByPoint(Jr.max))}Bn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)ln.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(ln));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ln.fromBufferAttribute(a,l),c&&(qs.fromBufferAttribute(e,l),ln.add(qs)),i=Math.max(i,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let E=0;E<a;E++)l[E]=new C,h[E]=new C;let u=new C,f=new C,m=new C,g=new Ee,y=new Ee,d=new Ee,p=new C,_=new C;function x(E,U,N){u.fromArray(i,E*3),f.fromArray(i,U*3),m.fromArray(i,N*3),g.fromArray(o,E*2),y.fromArray(o,U*2),d.fromArray(o,N*2),f.sub(u),m.sub(u),y.sub(g),d.sub(g);let H=1/(y.x*d.y-d.x*y.y);isFinite(H)&&(p.copy(f).multiplyScalar(d.y).addScaledVector(m,-y.y).multiplyScalar(H),_.copy(m).multiplyScalar(y.x).addScaledVector(f,-d.x).multiplyScalar(H),l[E].add(p),l[U].add(p),l[N].add(p),h[E].add(_),h[U].add(_),h[N].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let E=0,U=M.length;E<U;++E){let N=M[E],H=N.start,D=N.count;for(let B=H,z=H+D;B<z;B+=3)x(n[B+0],n[B+1],n[B+2])}let A=new C,w=new C,T=new C,P=new C;function b(E){T.fromArray(r,E*3),P.copy(T);let U=l[E];A.copy(U),A.sub(T.multiplyScalar(T.dot(U))).normalize(),w.crossVectors(P,U);let H=w.dot(h[E])<0?-1:1;c[E*4]=A.x,c[E*4+1]=A.y,c[E*4+2]=A.z,c[E*4+3]=H}for(let E=0,U=M.length;E<U;++E){let N=M[E],H=N.start,D=N.count;for(let B=H,z=H+D;B<z;B+=3)b(n[B+0]),b(n[B+1]),b(n[B+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let i=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),y=e.getX(f+1),d=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,d),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,d),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),m=0,g=0;for(let y=0,d=c.length;y<d;y++){a.isInterleavedBufferAttribute?m=c[y]*a.data.stride+a.offset:m=c[y]*h;for(let p=0;p<h;p++)f[g++]=l[m++]}return new Lt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],m=e(f,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let m=l[u];h.push(m.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wf=new ze,xs=new Li,ra=new Tn,Xf=new C,Ys=new C,$s=new C,Zs=new C,yl=new C,oa=new C,aa=new Ee,ca=new Ee,la=new Ee,qf=new C,Yf=new C,$f=new C,ua=new C,ha=new C,Zt=class extends Et{constructor(e=new Dt,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(yl.fromBufferAttribute(u,e),o?oa.addScaledVector(yl,h):oa.addScaledVector(yl.sub(t),h))}t.add(oa)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(ra.containsPoint(xs.origin)===!1&&(xs.intersectSphere(ra,Xf)===null||xs.origin.distanceToSquared(Xf)>(e.far-e.near)**2))&&(Wf.copy(r).invert(),xs.copy(e.ray).applyMatrix4(Wf),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let d=f[g],p=o[d.materialIndex],_=Math.max(d.start,m.start),x=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let M=_,A=x;M<A;M+=3){let w=a.getX(M),T=a.getX(M+1),P=a.getX(M+2);i=fa(this,p,e,n,l,h,u,w,T,P),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=d.materialIndex,t.push(i))}}else{let g=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let d=g,p=y;d<p;d+=3){let _=a.getX(d),x=a.getX(d+1),M=a.getX(d+2);i=fa(this,o,e,n,l,h,u,_,x,M),i&&(i.faceIndex=Math.floor(d/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let d=f[g],p=o[d.materialIndex],_=Math.max(d.start,m.start),x=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let M=_,A=x;M<A;M+=3){let w=M,T=M+1,P=M+2;i=fa(this,p,e,n,l,h,u,w,T,P),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=d.materialIndex,t.push(i))}}else{let g=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let d=g,p=y;d<p;d+=3){let _=d,x=d+1,M=d+2;i=fa(this,o,e,n,l,h,u,_,x,M),i&&(i.faceIndex=Math.floor(d/3),t.push(i))}}}};function Dg(s,e,t,n,i,r,o,a){let c;if(e.side===un?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Hn,a),c===null)return null;ha.copy(a),ha.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ha);return l<t.near||l>t.far?null:{distance:l,point:ha.clone(),object:s}}function fa(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Ys),s.getVertexPosition(c,$s),s.getVertexPosition(l,Zs);let h=Dg(s,e,t,n,Ys,$s,Zs,ua);if(h){i&&(aa.fromBufferAttribute(i,a),ca.fromBufferAttribute(i,c),la.fromBufferAttribute(i,l),h.uv=En.getInterpolation(ua,Ys,$s,Zs,aa,ca,la,new Ee)),r&&(aa.fromBufferAttribute(r,a),ca.fromBufferAttribute(r,c),la.fromBufferAttribute(r,l),h.uv1=En.getInterpolation(ua,Ys,$s,Zs,aa,ca,la,new Ee),h.uv2=h.uv1),o&&(qf.fromBufferAttribute(o,a),Yf.fromBufferAttribute(o,c),$f.fromBufferAttribute(o,l),h.normal=En.getInterpolation(ua,Ys,$s,Zs,qf,Yf,$f,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new C,materialIndex:0};En.getNormal(Ys,$s,Zs,u.normal),h.face=u}return h}var Pn=class s extends Dt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2));function g(y,d,p,_,x,M,A,w,T,P,b){let E=M/T,U=A/P,N=M/2,H=A/2,D=w/2,B=T+1,z=P+1,$=0,te=0,Y=new C;for(let ue=0;ue<z;ue++){let ce=ue*U-H;for(let Se=0;Se<B;Se++){let ae=Se*E-N;Y[y]=ae*_,Y[d]=ce*x,Y[p]=D,l.push(Y.x,Y.y,Y.z),Y[y]=0,Y[d]=0,Y[p]=w>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Se/T),u.push(1-ue/P),$+=1}}for(let ue=0;ue<P;ue++)for(let ce=0;ce<T;ce++){let Se=f+ce+B*ue,ae=f+ce+B*(ue+1),me=f+(ce+1)+B*(ue+1),Ce=f+(ce+1)+B*ue;c.push(Se,ae,Ce),c.push(ae,me,Ce),te+=6}a.addGroup(m,te,b),m+=te,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function bn(s){let e={};for(let t=0;t<s.length;t++){let n=xr(s[t]);for(let i in n)e[i]=n[i]}return e}function Ng(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function rp(s){return s.getRenderTarget()===null?s.outputColorSpace:bt.workingColorSpace}var Ug={clone:xr,merge:bn},Og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Di=class extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Og,this.fragmentShader=Fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=Ng(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Va=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},sn=class extends Va{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ro*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ks=-90,Js=1,Gl=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new sn(Ks,Js,e,t);i.layers=this.layers,this.add(i);let r=new sn(Ks,Js,e,t);r.layers=this.layers,this.add(r);let o=new sn(Ks,Js,e,t);o.layers=this.layers,this.add(o);let a=new sn(Ks,Js,e,t);a.layers=this.layers,this.add(a);let c=new sn(Ks,Js,e,t);c.layers=this.layers,this.add(c);let l=new sn(Ks,Js,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ga=class extends dn{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:fr,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wl=class extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(ao("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Es?St:$n),this.texture=new Ga(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Pn(5,5,5),r=new Di({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Zi});r.uniforms.tEquirect.value=t;let o=new Zt(i,r),a=t.minFilter;return t.minFilter===Qi&&(t.minFilter=Sn),new Gl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},_l=new C,Bg=new C,zg=new ft,zn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=_l.subVectors(n,t).cross(Bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(_l),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zg.getNormalMatrix(e),i=this.coplanarPoint(_l).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new Tn,da=new C,xo=class{constructor(e=new zn,t=new zn,n=new zn,i=new zn,r=new zn,o=new zn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ri){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],m=i[8],g=i[9],y=i[10],d=i[11],p=i[12],_=i[13],x=i[14],M=i[15];if(n[0].setComponents(c-r,f-l,d-m,M-p).normalize(),n[1].setComponents(c+r,f+l,d+m,M+p).normalize(),n[2].setComponents(c+o,f+h,d+g,M+_).normalize(),n[3].setComponents(c-o,f-h,d-g,M-_).normalize(),n[4].setComponents(c-a,f-u,d-y,M-x).normalize(),t===Ri)n[5].setComponents(c+a,f+u,d+y,M+x).normalize();else if(t===Ua)n[5].setComponents(a,u,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(da.x=i.normal.x>0?e.max.x:e.min.x,da.y=i.normal.y>0?e.max.y:e.min.y,da.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function op(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Hg(s,e){let t=e.isWebGL2,n=new WeakMap;function i(l,h){let u=l.array,f=l.usage,m=u.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,u,f),l.onUploadCallback();let y;if(u instanceof Float32Array)y=s.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)y=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=s.SHORT;else if(u instanceof Uint32Array)y=s.UNSIGNED_INT;else if(u instanceof Int32Array)y=s.INT;else if(u instanceof Int8Array)y=s.BYTE;else if(u instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,u){let f=h.array,m=h._updateRange,g=h.updateRanges;if(s.bindBuffer(u,l),m.count===-1&&g.length===0&&s.bufferSubData(u,0,f),g.length!==0){for(let y=0,d=g.length;y<d;y++){let p=g[y];t?s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}m.count!==-1&&(t?s.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):s.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(s.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,i(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var wt=class s extends Dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,m=[],g=[],y=[],d=[];for(let p=0;p<h;p++){let _=p*f-o;for(let x=0;x<l;x++){let M=x*u-r;g.push(M,-_,0),y.push(0,0,1),d.push(x/a),d.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let x=_+l*p,M=_+l*(p+1),A=_+1+l*(p+1),w=_+1+l*p;m.push(x,M,w),m.push(M,A,w)}this.setIndex(m),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(y,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vg=`#ifdef USE_ALPHAHASH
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
#endif`,Gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yg=`#ifdef USE_AOMAP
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
#endif`,$g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zg=`#ifdef USE_BATCHING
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
#endif`,Kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ex=`#ifdef USE_IRIDESCENCE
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
#endif`,tx=`#ifdef USE_BUMPMAP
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,ux=`#define PI 3.141592653589793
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
} // validated`,hx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fx=`vec3 transformedNormal = objectNormal;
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
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",yx=`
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
}`,_x=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rx=`#ifdef USE_GRADIENTMAP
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
}`,Cx=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ix=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dx=`uniform bool receiveShadow;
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
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zx=`PhysicalMaterial material;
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
#endif`,Hx=`struct PhysicalMaterial {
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
}`,kx=`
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
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Yx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,$x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jx=`#if defined( USE_POINTS_UV )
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
#endif`,jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ey=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ty=`#ifdef USE_MORPHNORMALS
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
#endif`,ny=`#ifdef USE_MORPHTARGETS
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
#endif`,iy=`#ifdef USE_MORPHTARGETS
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
#endif`,sy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ry=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ly=`#ifdef USE_NORMALMAP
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
#endif`,uy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,py=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,my=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_y=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,My=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,by=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ey=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ty=`float getShadowMask() {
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
}`,wy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ay=`#ifdef USE_SKINNING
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
#endif`,Ry=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cy=`#ifdef USE_SKINNING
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
#endif`,Py=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ly=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ny=`#ifdef USE_TRANSMISSION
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
#endif`,Uy=`#ifdef USE_TRANSMISSION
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
#endif`,Oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,By=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ky=`uniform sampler2D t2D;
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
}`,Vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qy=`#include <common>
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
}`,Yy=`#if DEPTH_PACKING == 3200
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
}`,$y=`#define DISTANCE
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
}`,Zy=`#define DISTANCE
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jy=`uniform float scale;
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
}`,Qy=`uniform vec3 diffuse;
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
}`,e_=`#include <common>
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
}`,t_=`uniform vec3 diffuse;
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
}`,n_=`#define LAMBERT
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
}`,i_=`#define LAMBERT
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
}`,s_=`#define MATCAP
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
}`,r_=`#define MATCAP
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
}`,o_=`#define NORMAL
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
}`,a_=`#define NORMAL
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
}`,c_=`#define PHONG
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
}`,l_=`#define PHONG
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
}`,u_=`#define STANDARD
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
}`,h_=`#define STANDARD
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
}`,f_=`#define TOON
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
}`,d_=`#define TOON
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
}`,p_=`uniform float size;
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#include <common>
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
}`,x_=`uniform vec3 color;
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
}`,y_=`uniform float rotation;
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
}`,__=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:kg,alphahash_pars_fragment:Vg,alphamap_fragment:Gg,alphamap_pars_fragment:Wg,alphatest_fragment:Xg,alphatest_pars_fragment:qg,aomap_fragment:Yg,aomap_pars_fragment:$g,batching_pars_vertex:Zg,batching_vertex:Kg,begin_vertex:Jg,beginnormal_vertex:jg,bsdfs:Qg,iridescence_fragment:ex,bumpmap_pars_fragment:tx,clipping_planes_fragment:nx,clipping_planes_pars_fragment:ix,clipping_planes_pars_vertex:sx,clipping_planes_vertex:rx,color_fragment:ox,color_pars_fragment:ax,color_pars_vertex:cx,color_vertex:lx,common:ux,cube_uv_reflection_fragment:hx,defaultnormal_vertex:fx,displacementmap_pars_vertex:dx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:gx,colorspace_fragment:xx,colorspace_pars_fragment:yx,envmap_fragment:_x,envmap_common_pars_fragment:vx,envmap_pars_fragment:Mx,envmap_pars_vertex:bx,envmap_physical_pars_fragment:Nx,envmap_vertex:Sx,fog_vertex:Ex,fog_pars_vertex:Tx,fog_fragment:wx,fog_pars_fragment:Ax,gradientmap_pars_fragment:Rx,lightmap_fragment:Cx,lightmap_pars_fragment:Px,lights_lambert_fragment:Ix,lights_lambert_pars_fragment:Lx,lights_pars_begin:Dx,lights_toon_fragment:Ux,lights_toon_pars_fragment:Ox,lights_phong_fragment:Fx,lights_phong_pars_fragment:Bx,lights_physical_fragment:zx,lights_physical_pars_fragment:Hx,lights_fragment_begin:kx,lights_fragment_maps:Vx,lights_fragment_end:Gx,logdepthbuf_fragment:Wx,logdepthbuf_pars_fragment:Xx,logdepthbuf_pars_vertex:qx,logdepthbuf_vertex:Yx,map_fragment:$x,map_pars_fragment:Zx,map_particle_fragment:Kx,map_particle_pars_fragment:Jx,metalnessmap_fragment:jx,metalnessmap_pars_fragment:Qx,morphcolor_vertex:ey,morphnormal_vertex:ty,morphtarget_pars_vertex:ny,morphtarget_vertex:iy,normal_fragment_begin:sy,normal_fragment_maps:ry,normal_pars_fragment:oy,normal_pars_vertex:ay,normal_vertex:cy,normalmap_pars_fragment:ly,clearcoat_normal_fragment_begin:uy,clearcoat_normal_fragment_maps:hy,clearcoat_pars_fragment:fy,iridescence_pars_fragment:dy,opaque_fragment:py,packing:my,premultiplied_alpha_fragment:gy,project_vertex:xy,dithering_fragment:yy,dithering_pars_fragment:_y,roughnessmap_fragment:vy,roughnessmap_pars_fragment:My,shadowmap_pars_fragment:by,shadowmap_pars_vertex:Sy,shadowmap_vertex:Ey,shadowmask_pars_fragment:Ty,skinbase_vertex:wy,skinning_pars_vertex:Ay,skinning_vertex:Ry,skinnormal_vertex:Cy,specularmap_fragment:Py,specularmap_pars_fragment:Iy,tonemapping_fragment:Ly,tonemapping_pars_fragment:Dy,transmission_fragment:Ny,transmission_pars_fragment:Uy,uv_pars_fragment:Oy,uv_pars_vertex:Fy,uv_vertex:By,worldpos_vertex:zy,background_vert:Hy,background_frag:ky,backgroundCube_vert:Vy,backgroundCube_frag:Gy,cube_vert:Wy,cube_frag:Xy,depth_vert:qy,depth_frag:Yy,distanceRGBA_vert:$y,distanceRGBA_frag:Zy,equirect_vert:Ky,equirect_frag:Jy,linedashed_vert:jy,linedashed_frag:Qy,meshbasic_vert:e_,meshbasic_frag:t_,meshlambert_vert:n_,meshlambert_frag:i_,meshmatcap_vert:s_,meshmatcap_frag:r_,meshnormal_vert:o_,meshnormal_frag:a_,meshphong_vert:c_,meshphong_frag:l_,meshphysical_vert:u_,meshphysical_frag:h_,meshtoon_vert:f_,meshtoon_frag:d_,points_vert:p_,points_frag:m_,shadow_vert:g_,shadow_frag:x_,sprite_vert:y_,sprite_frag:__},Le={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},fi={basic:{uniforms:bn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:bn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:bn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:bn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:bn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:bn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:bn([Le.points,Le.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:bn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:bn([Le.common,Le.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:bn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:bn([Le.sprite,Le.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:bn([Le.common,Le.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:bn([Le.lights,Le.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};fi.physical={uniforms:bn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var pa={r:0,b:0,g:0};function v_(s,e,t,n,i,r,o){let a=new Ve(0),c=r===!0?0:1,l,h,u=null,f=0,m=null;function g(d,p){let _=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?y(a,c):x&&x.isColor&&(y(x,1),_=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===dc)?(h===void 0&&(h=new Zt(new Pn(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:xr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=bt.getTransfer(x.colorSpace)!==Bt,(u!==x||f!==x.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,m=s.toneMapping),h.layers.enableAll(),d.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Zt(new wt(2,2),new Di({name:"BackgroundMaterial",uniforms:xr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=bt.getTransfer(x.colorSpace)!==Bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,m=s.toneMapping),l.layers.enableAll(),d.unshift(l,l.geometry,l.material,0,0,null))}function y(d,p){d.getRGB(pa,rp(s)),n.buffers.color.setClear(pa.r,pa.g,pa.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(d,p=1){a.set(d),c=p,y(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(d){c=d,y(a,c)},render:g}}function M_(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=d(null),l=c,h=!1;function u(D,B,z,$,te){let Y=!1;if(o){let ue=y($,z,B);l!==ue&&(l=ue,m(l.object)),Y=p(D,$,z,te),Y&&_(D,$,z,te)}else{let ue=B.wireframe===!0;(l.geometry!==$.id||l.program!==z.id||l.wireframe!==ue)&&(l.geometry=$.id,l.program=z.id,l.wireframe=ue,Y=!0)}te!==null&&t.update(te,s.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,P(D,B,z,$),te!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(te).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function m(D){return n.isWebGL2?s.bindVertexArray(D):r.bindVertexArrayOES(D)}function g(D){return n.isWebGL2?s.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function y(D,B,z){let $=z.wireframe===!0,te=a[D.id];te===void 0&&(te={},a[D.id]=te);let Y=te[B.id];Y===void 0&&(Y={},te[B.id]=Y);let ue=Y[$];return ue===void 0&&(ue=d(f()),Y[$]=ue),ue}function d(D){let B=[],z=[],$=[];for(let te=0;te<i;te++)B[te]=0,z[te]=0,$[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:z,attributeDivisors:$,object:D,attributes:{},index:null}}function p(D,B,z,$){let te=l.attributes,Y=B.attributes,ue=0,ce=z.getAttributes();for(let Se in ce)if(ce[Se].location>=0){let me=te[Se],Ce=Y[Se];if(Ce===void 0&&(Se==="instanceMatrix"&&D.instanceMatrix&&(Ce=D.instanceMatrix),Se==="instanceColor"&&D.instanceColor&&(Ce=D.instanceColor)),me===void 0||me.attribute!==Ce||Ce&&me.data!==Ce.data)return!0;ue++}return l.attributesNum!==ue||l.index!==$}function _(D,B,z,$){let te={},Y=B.attributes,ue=0,ce=z.getAttributes();for(let Se in ce)if(ce[Se].location>=0){let me=Y[Se];me===void 0&&(Se==="instanceMatrix"&&D.instanceMatrix&&(me=D.instanceMatrix),Se==="instanceColor"&&D.instanceColor&&(me=D.instanceColor));let Ce={};Ce.attribute=me,me&&me.data&&(Ce.data=me.data),te[Se]=Ce,ue++}l.attributes=te,l.attributesNum=ue,l.index=$}function x(){let D=l.newAttributes;for(let B=0,z=D.length;B<z;B++)D[B]=0}function M(D){A(D,0)}function A(D,B){let z=l.newAttributes,$=l.enabledAttributes,te=l.attributeDivisors;z[D]=1,$[D]===0&&(s.enableVertexAttribArray(D),$[D]=1),te[D]!==B&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,B),te[D]=B)}function w(){let D=l.newAttributes,B=l.enabledAttributes;for(let z=0,$=B.length;z<$;z++)B[z]!==D[z]&&(s.disableVertexAttribArray(z),B[z]=0)}function T(D,B,z,$,te,Y,ue){ue===!0?s.vertexAttribIPointer(D,B,z,te,Y):s.vertexAttribPointer(D,B,z,$,te,Y)}function P(D,B,z,$){if(n.isWebGL2===!1&&(D.isInstancedMesh||$.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let te=$.attributes,Y=z.getAttributes(),ue=B.defaultAttributeValues;for(let ce in Y){let Se=Y[ce];if(Se.location>=0){let ae=te[ce];if(ae===void 0&&(ce==="instanceMatrix"&&D.instanceMatrix&&(ae=D.instanceMatrix),ce==="instanceColor"&&D.instanceColor&&(ae=D.instanceColor)),ae!==void 0){let me=ae.normalized,Ce=ae.itemSize,De=t.get(ae);if(De===void 0)continue;let Ie=De.buffer,Pe=De.type,Ue=De.bytesPerElement,be=n.isWebGL2===!0&&(Pe===s.INT||Pe===s.UNSIGNED_INT||ae.gpuType===qd);if(ae.isInterleavedBufferAttribute){let He=ae.data,G=He.stride,Te=ae.offset;if(He.isInstancedInterleavedBuffer){for(let ge=0;ge<Se.locationSize;ge++)A(Se.location+ge,He.meshPerAttribute);D.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=He.meshPerAttribute*He.count)}else for(let ge=0;ge<Se.locationSize;ge++)M(Se.location+ge);s.bindBuffer(s.ARRAY_BUFFER,Ie);for(let ge=0;ge<Se.locationSize;ge++)T(Se.location+ge,Ce/Se.locationSize,Pe,me,G*Ue,(Te+Ce/Se.locationSize*ge)*Ue,be)}else{if(ae.isInstancedBufferAttribute){for(let He=0;He<Se.locationSize;He++)A(Se.location+He,ae.meshPerAttribute);D.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let He=0;He<Se.locationSize;He++)M(Se.location+He);s.bindBuffer(s.ARRAY_BUFFER,Ie);for(let He=0;He<Se.locationSize;He++)T(Se.location+He,Ce/Se.locationSize,Pe,me,Ce*Ue,Ce/Se.locationSize*He*Ue,be)}}else if(ue!==void 0){let me=ue[ce];if(me!==void 0)switch(me.length){case 2:s.vertexAttrib2fv(Se.location,me);break;case 3:s.vertexAttrib3fv(Se.location,me);break;case 4:s.vertexAttrib4fv(Se.location,me);break;default:s.vertexAttrib1fv(Se.location,me)}}}}w()}function b(){N();for(let D in a){let B=a[D];for(let z in B){let $=B[z];for(let te in $)g($[te].object),delete $[te];delete B[z]}delete a[D]}}function E(D){if(a[D.id]===void 0)return;let B=a[D.id];for(let z in B){let $=B[z];for(let te in $)g($[te].object),delete $[te];delete B[z]}delete a[D.id]}function U(D){for(let B in a){let z=a[B];if(z[D.id]===void 0)continue;let $=z[D.id];for(let te in $)g($[te].object),delete $[te];delete z[D.id]}}function N(){H(),h=!0,l!==c&&(l=c,m(l.object))}function H(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:N,resetDefaultState:H,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:U,initAttributes:x,enableAttribute:M,disableUnusedAttributes:w}}function b_(s,e,t,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),t.update(u,r,1)}function c(h,u,f){if(f===0)return;let m,g;if(i)m=s,g="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,u,f),t.update(u,r,f)}function l(h,u,f){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let y=0;y<f;y++)g+=u[y];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function S_(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),d=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,M=o||e.has("OES_texture_float"),A=x&&M,w=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:d,maxVaryings:p,maxFragmentUniforms:_,vertexTextures:x,floatFragmentTextures:M,floatVertexTextures:A,maxSamples:w}}function E_(s){let e=this,t=null,n=0,i=!1,r=!1,o=new zn,a=new ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||i;return i=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,m){let g=u.clippingPlanes,y=u.clipIntersection,d=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!d)r?h(null):l();else{let _=r?0:n,x=_*4,M=p.clippingState||null;c.value=M,M=h(g,f,x,m);for(let A=0;A!==x;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,m,g){let y=u!==null?u.length:0,d=null;if(y!==0){if(d=c.value,g!==!0||d===null){let p=m+y*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(d===null||d.length<p)&&(d=new Float32Array(p));for(let x=0,M=m;x!==y;++x,M+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(d,M),d[M+3]=o.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,d}}function T_(s){let e=new WeakMap;function t(o,a){return a===Ol?o.mapping=fr:a===Fl&&(o.mapping=dr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ol||a===Fl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Wl(c.height/2);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var yr=class extends Va{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},or=4,Zf=[.125,.215,.35,.446,.526,.582],Ms=20,vl=new yr,Kf=new Ve,Ml=null,bl=0,Sl=0,_s=(1+Math.sqrt(5))/2,js=1/_s,Jf=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,_s,js),new C(0,_s,-js),new C(js,0,_s),new C(-js,0,_s),new C(_s,js,0),new C(-_s,js,0)],Wa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ml=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ml,bl,Sl),e.scissorTest=!1,ma(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fr||e.mapping===dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ml=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:po,format:Yn,colorSpace:rn,depthBuffer:!1},i=jf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w_(r)),this._blurMaterial=A_(r,e,t)}return i}_compileMaterial(e){let t=new Zt(this._lodPlanes[0],e);this._renderer.compile(t,vl)}_sceneToCubeUV(e,t,n,i){let a=new sn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Kf),h.toneMapping=Ki,h.autoClear=!1;let m=new Xt({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new Zt(new Pn,m),y=!1,d=e.background;d?d.isColor&&(m.color.copy(d),e.background=null,y=!0):(m.color.copy(Kf),y=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):_===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let x=this._cubeSize;ma(i,_*x,p>2?x:0,x,x),h.setRenderTarget(i),y&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===fr||e.mapping===dr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ma(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,vl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Jf[(i-1)%Jf.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Zt(this._lodPlanes[i],l),f=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ms-1),y=r/g,d=isFinite(r)?1+Math.floor(h*y):Ms;d>Ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Ms}`);let p=[],_=0;for(let T=0;T<Ms;++T){let P=T/y,b=Math.exp(-P*P/2);p.push(b),T===0?_+=b:T<d&&(_+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;f.envMap.value=e.texture,f.samples.value=d,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let M=this._sizeLods[i],A=3*M*(i>x-or?i-x+or:0),w=4*(this._cubeSize-M);ma(t,A,w,3*M,2*M),c.setRenderTarget(t),c.render(u,vl)}};function w_(s){let e=[],t=[],n=[],i=s,r=s-or+1+Zf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-or?c=Zf[o-s+or-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,y=3,d=2,p=1,_=new Float32Array(y*g*m),x=new Float32Array(d*g*m),M=new Float32Array(p*g*m);for(let w=0;w<m;w++){let T=w%3*2/3-1,P=w>2?0:-1,b=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];_.set(b,y*g*w),x.set(f,d*g*w);let E=[w,w,w,w,w,w];M.set(E,p*g*w)}let A=new Dt;A.setAttribute("position",new Lt(_,y)),A.setAttribute("uv",new Lt(x,d)),A.setAttribute("faceIndex",new Lt(M,p)),e.push(A),i>or&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function jf(s,e,t){let n=new Ii(s,e,t);return n.texture.mapping=dc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ma(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function A_(s,e,t){let n=new Float32Array(Ms),i=new C(0,1,0);return new Di({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Uu(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Qf(){return new Di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uu(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function ed(){return new Di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Uu(){return`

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
	`}function R_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ol||c===Fl,h=c===fr||c===dr;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Wa(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&i(u)){t===null&&(t=new Wa(s));let f=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function C_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function P_(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let d=0,p=y.length;d<p;d++)e.remove(y[d])}f.removeEventListener("dispose",o),delete i[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)e.update(f[g],s.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let y=m[g];for(let d=0,p=y.length;d<p;d++)e.update(y[d],s.ARRAY_BUFFER)}}function l(u){let f=[],m=u.index,g=u.attributes.position,y=0;if(m!==null){let _=m.array;y=m.version;for(let x=0,M=_.length;x<M;x+=3){let A=_[x+0],w=_[x+1],T=_[x+2];f.push(A,w,w,T,T,A)}}else if(g!==void 0){let _=g.array;y=g.version;for(let x=0,M=_.length/3-1;x<M;x+=3){let A=x+0,w=x+1,T=x+2;f.push(A,w,w,T,T,A)}}else return;let d=new(ip(f)?ka:Ha)(f,1);d.version=y;let p=r.get(u);p&&e.remove(p),r.set(u,d)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function I_(s,e,t,n){let i=n.isWebGL2,r;function o(m){r=m}let a,c;function l(m){a=m.type,c=m.bytesPerElement}function h(m,g){s.drawElements(r,g,a,m*c),t.update(g,r,1)}function u(m,g,y){if(y===0)return;let d,p;if(i)d=s,p="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",d===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[p](r,g,a,m*c,y),t.update(g,r,y)}function f(m,g,y){if(y===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<y;p++)this.render(m[p]/c,g[p]);else{d.multiDrawElementsWEBGL(r,g,0,a,m,0,y);let p=0;for(let _=0;_<y;_++)p+=g[_];t.update(p,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function L_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function D_(s,e){return s[0]-e[0]}function N_(s,e){return Math.abs(e[1])-Math.abs(s[1])}function U_(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,o=new It,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(e.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,y=r.get(h);if(y===void 0||y.count!==g){let D=function(){N.dispose(),r.delete(h),h.removeEventListener("dispose",D)};y!==void 0&&y.texture.dispose();let _=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],P=0;_===!0&&(P=1),x===!0&&(P=2),M===!0&&(P=3);let b=h.attributes.position.count*P,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let U=new Float32Array(b*E*4*g),N=new za(U,b,E,g);N.type=Ai,N.needsUpdate=!0;let H=P*4;for(let B=0;B<g;B++){let z=A[B],$=w[B],te=T[B],Y=b*E*4*B;for(let ue=0;ue<z.count;ue++){let ce=ue*H;_===!0&&(o.fromBufferAttribute(z,ue),U[Y+ce+0]=o.x,U[Y+ce+1]=o.y,U[Y+ce+2]=o.z,U[Y+ce+3]=0),x===!0&&(o.fromBufferAttribute($,ue),U[Y+ce+4]=o.x,U[Y+ce+5]=o.y,U[Y+ce+6]=o.z,U[Y+ce+7]=0),M===!0&&(o.fromBufferAttribute(te,ue),U[Y+ce+8]=o.x,U[Y+ce+9]=o.y,U[Y+ce+10]=o.z,U[Y+ce+11]=te.itemSize===4?o.w:1)}}y={count:g,texture:N,size:new Ee(b,E)},r.set(h,y),h.addEventListener("dispose",D)}let d=0;for(let _=0;_<f.length;_++)d+=f[_];let p=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(s,"morphTargetBaseInfluence",p),u.getUniforms().setValue(s,"morphTargetInfluences",f),u.getUniforms().setValue(s,"morphTargetsTexture",y.texture,t),u.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}else{let m=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==m){g=[];for(let x=0;x<m;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<m;x++){let M=g[x];M[0]=x,M[1]=f[x]}g.sort(N_);for(let x=0;x<8;x++)x<m&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(D_);let y=h.morphAttributes.position,d=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let M=a[x],A=M[0],w=M[1];A!==Number.MAX_SAFE_INTEGER&&w?(y&&h.getAttribute("morphTarget"+x)!==y[A]&&h.setAttribute("morphTarget"+x,y[A]),d&&h.getAttribute("morphNormal"+x)!==d[A]&&h.setAttribute("morphNormal"+x,d[A]),i[x]=w,p+=w):(y&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),d&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),i[x]=0)}let _=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",_),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function O_(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Xa=class extends dn{constructor(e,t,n,i,r,o,a,c,l,h){if(h=h!==void 0?h:Ss,h!==Ss&&h!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ss&&(n=Yi),n===void 0&&h===pr&&(n=bs),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:tn,this.minFilter=c!==void 0?c:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ap=new dn,cp=new Xa(1,1);cp.compareFunction=np;var lp=new za,up=new Vl,hp=new Ga,td=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);function wr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=td[i];if(r===void 0&&(r=new Float32Array(i),td[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function on(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function an(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function gc(s,e){let t=nd[e];t===void 0&&(t=new Int32Array(e),nd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function F_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function B_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2fv(this.addr,e),an(t,e)}}function z_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;s.uniform3fv(this.addr,e),an(t,e)}}function H_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4fv(this.addr,e),an(t,e)}}function k_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;rd.set(n),s.uniformMatrix2fv(this.addr,!1,rd),an(t,n)}}function V_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;sd.set(n),s.uniformMatrix3fv(this.addr,!1,sd),an(t,n)}}function G_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;id.set(n),s.uniformMatrix4fv(this.addr,!1,id),an(t,n)}}function W_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function X_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2iv(this.addr,e),an(t,e)}}function q_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;s.uniform3iv(this.addr,e),an(t,e)}}function Y_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4iv(this.addr,e),an(t,e)}}function $_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Z_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2uiv(this.addr,e),an(t,e)}}function K_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;s.uniform3uiv(this.addr,e),an(t,e)}}function J_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4uiv(this.addr,e),an(t,e)}}function j_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?cp:ap;t.setTexture2D(e||r,i)}function Q_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||up,i)}function ev(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||hp,i)}function tv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||lp,i)}function nv(s){switch(s){case 5126:return F_;case 35664:return B_;case 35665:return z_;case 35666:return H_;case 35674:return k_;case 35675:return V_;case 35676:return G_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return q_;case 35669:case 35673:return Y_;case 5125:return $_;case 36294:return Z_;case 36295:return K_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return tv}}function iv(s,e){s.uniform1fv(this.addr,e)}function sv(s,e){let t=wr(e,this.size,2);s.uniform2fv(this.addr,t)}function rv(s,e){let t=wr(e,this.size,3);s.uniform3fv(this.addr,t)}function ov(s,e){let t=wr(e,this.size,4);s.uniform4fv(this.addr,t)}function av(s,e){let t=wr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function cv(s,e){let t=wr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function lv(s,e){let t=wr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function uv(s,e){s.uniform1iv(this.addr,e)}function hv(s,e){s.uniform2iv(this.addr,e)}function fv(s,e){s.uniform3iv(this.addr,e)}function dv(s,e){s.uniform4iv(this.addr,e)}function pv(s,e){s.uniform1uiv(this.addr,e)}function mv(s,e){s.uniform2uiv(this.addr,e)}function gv(s,e){s.uniform3uiv(this.addr,e)}function xv(s,e){s.uniform4uiv(this.addr,e)}function yv(s,e,t){let n=this.cache,i=e.length,r=gc(t,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||ap,r[o])}function _v(s,e,t){let n=this.cache,i=e.length,r=gc(t,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||up,r[o])}function vv(s,e,t){let n=this.cache,i=e.length,r=gc(t,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||hp,r[o])}function Mv(s,e,t){let n=this.cache,i=e.length,r=gc(t,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||lp,r[o])}function bv(s){switch(s){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return ov;case 35674:return av;case 35675:return cv;case 35676:return lv;case 5124:case 35670:return uv;case 35667:case 35671:return hv;case 35668:case 35672:return fv;case 35669:case 35673:return dv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return Mv}}var Xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nv(t.type)}},ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bv(t.type)}},Yl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},El=/(\w+)(\])?(\[|\.)?/g;function od(s,e){s.seq.push(e),s.map[e.id]=e}function Sv(s,e,t){let n=s.name,i=n.length;for(El.lastIndex=0;;){let r=El.exec(n),o=El.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){od(t,l===void 0?new Xl(a,s,e):new ql(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Yl(a),od(t,u)),t=u}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Sv(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function ad(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Ev=37297,Tv=0;function wv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Av(s){let e=bt.getPrimaries(bt.workingColorSpace),t=bt.getPrimaries(s),n;switch(e===t?n="":e===Na&&t===Da?n="LinearDisplayP3ToLinearSRGB":e===Da&&t===Na&&(n="LinearSRGBToLinearDisplayP3"),s){case rn:case mc:return[n,"LinearTransferOETF"];case St:case Du:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function cd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+wv(s.getShaderSource(e),o)}else return i}function Rv(s,e){let t=Av(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Cv(s,e){let t;switch(e){case L0:t="Linear";break;case D0:t="Reinhard";break;case N0:t="OptimizedCineon";break;case Ru:t="ACESFilmic";break;case O0:t="AgX";break;case U0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Pv(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ar).join(`
`)}function Iv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ar).join(`
`)}function Lv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ar(s){return s!==""}function ld(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ud(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(s){return s.replace(Nv,Ov)}var Uv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Ov(s,e){let t=ct[e];if(t===void 0){let n=Uv.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $l(t)}var Fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(s){return s.replace(Fv,Bv)}function Bv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function fd(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function zv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Gd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Au?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function Hv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case fr:case dr:e="ENVMAP_TYPE_CUBE";break;case dc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kv(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case dr:e="ENVMAP_MODE_REFRACTION";break}return e}function Vv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Wd:e="ENVMAP_BLENDING_MULTIPLY";break;case P0:e="ENVMAP_BLENDING_MIX";break;case I0:e="ENVMAP_BLENDING_ADD";break}return e}function Gv(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Wv(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=zv(t),l=Hv(t),h=kv(t),u=Vv(t),f=Gv(t),m=t.isWebGL2?"":Pv(t),g=Iv(t),y=Lv(r),d=i.createProgram(),p,_,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ar).join(`
`),p.length>0&&(p+=`
`),_=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ar).join(`
`),_.length>0&&(_+=`
`)):(p=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),_=[m,fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?ct.tonemapping_pars_fragment:"",t.toneMapping!==Ki?Cv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Rv("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ar).join(`
`)),o=$l(o),o=ld(o,t),o=ud(o,t),a=$l(a),a=ld(a,t),a=ud(a,t),o=hd(o),a=hd(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===If?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===If?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=x+p+o,A=x+_+a,w=ad(i,i.VERTEX_SHADER,M),T=ad(i,i.FRAGMENT_SHADER,A);i.attachShader(d,w),i.attachShader(d,T),t.index0AttributeName!==void 0?i.bindAttribLocation(d,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function P(N){if(s.debug.checkShaderErrors){let H=i.getProgramInfoLog(d).trim(),D=i.getShaderInfoLog(w).trim(),B=i.getShaderInfoLog(T).trim(),z=!0,$=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,w,T);else{let te=cd(i,w,"vertex"),Y=cd(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Program Info Log: `+H+`
`+te+`
`+Y)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(D===""||B==="")&&($=!1);$&&(N.diagnostics={runnable:z,programLog:H,vertexShader:{log:D,prefix:p},fragmentShader:{log:B,prefix:_}})}i.deleteShader(w),i.deleteShader(T),b=new hr(i,d),E=Dv(i,d)}let b;this.getUniforms=function(){return b===void 0&&P(this),b};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(d,Ev)),U},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tv++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=w,this.fragmentShader=T,this}var Xv=0,Zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kl(e),t.set(e,n)),n}},Kl=class{constructor(e){this.id=Xv++,this.code=e,this.usedTimes=0}};function qv(s,e,t,n,i,r,o){let a=new go,c=new Zl,l=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,m=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return b===0?"uv":`uv${b}`}function d(b,E,U,N,H){let D=N.fog,B=H.geometry,z=b.isMeshStandardMaterial?N.environment:null,$=(b.isMeshStandardMaterial?t:e).get(b.envMap||z),te=$&&$.mapping===dc?$.image.height:null,Y=g[b.type];b.precision!==null&&(m=i.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let ue=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ce=ue!==void 0?ue.length:0,Se=0;B.morphAttributes.position!==void 0&&(Se=1),B.morphAttributes.normal!==void 0&&(Se=2),B.morphAttributes.color!==void 0&&(Se=3);let ae,me,Ce,De;if(Y){let st=fi[Y];ae=st.vertexShader,me=st.fragmentShader}else ae=b.vertexShader,me=b.fragmentShader,c.update(b),Ce=c.getVertexShaderID(b),De=c.getFragmentShaderID(b);let Ie=s.getRenderTarget(),Pe=H.isInstancedMesh===!0,Ue=H.isBatchedMesh===!0,be=!!b.map,He=!!b.matcap,G=!!$,Te=!!b.aoMap,ge=!!b.lightMap,Ae=!!b.bumpMap,he=!!b.normalMap,Ne=!!b.displacementMap,V=!!b.emissiveMap,v=!!b.metalnessMap,S=!!b.roughnessMap,F=b.anisotropy>0,q=b.clearcoat>0,K=b.iridescence>0,ee=b.sheen>0,we=b.transmission>0,k=F&&!!b.anisotropyMap,fe=q&&!!b.clearcoatMap,ie=q&&!!b.clearcoatNormalMap,_e=q&&!!b.clearcoatRoughnessMap,le=K&&!!b.iridescenceMap,Be=K&&!!b.iridescenceThicknessMap,Ge=ee&&!!b.sheenColorMap,R=ee&&!!b.sheenRoughnessMap,O=!!b.specularMap,X=!!b.specularColorMap,W=!!b.specularIntensityMap,re=we&&!!b.transmissionMap,Z=we&&!!b.thicknessMap,de=!!b.gradientMap,J=!!b.alphaMap,L=b.alphaTest>0,Q=!!b.alphaHash,ye=!!b.extensions,pe=!!B.attributes.uv1,Me=!!B.attributes.uv2,We=!!B.attributes.uv3,et=Ki;return b.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(et=s.toneMapping),{isWebGL2:h,shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:ae,fragmentShader:me,defines:b.defines,customVertexShaderID:Ce,customFragmentShaderID:De,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Ue,instancing:Pe,instancingColor:Pe&&H.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Ie===null?s.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:rn,map:be,matcap:He,envMap:G,envMapMode:G&&$.mapping,envMapCubeUVHeight:te,aoMap:Te,lightMap:ge,bumpMap:Ae,normalMap:he,displacementMap:f&&Ne,emissiveMap:V,normalMapObjectSpace:he&&b.normalMapType===J0,normalMapTangentSpace:he&&b.normalMapType===tp,metalnessMap:v,roughnessMap:S,anisotropy:F,anisotropyMap:k,clearcoat:q,clearcoatMap:fe,clearcoatNormalMap:ie,clearcoatRoughnessMap:_e,iridescence:K,iridescenceMap:le,iridescenceThicknessMap:Be,sheen:ee,sheenColorMap:Ge,sheenRoughnessMap:R,specularMap:O,specularColorMap:X,specularIntensityMap:W,transmission:we,transmissionMap:re,thicknessMap:Z,gradientMap:de,opaque:b.transparent===!1&&b.blending===lr,alphaMap:J,alphaTest:L,alphaHash:Q,combine:b.combine,mapUv:be&&y(b.map.channel),aoMapUv:Te&&y(b.aoMap.channel),lightMapUv:ge&&y(b.lightMap.channel),bumpMapUv:Ae&&y(b.bumpMap.channel),normalMapUv:he&&y(b.normalMap.channel),displacementMapUv:Ne&&y(b.displacementMap.channel),emissiveMapUv:V&&y(b.emissiveMap.channel),metalnessMapUv:v&&y(b.metalnessMap.channel),roughnessMapUv:S&&y(b.roughnessMap.channel),anisotropyMapUv:k&&y(b.anisotropyMap.channel),clearcoatMapUv:fe&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:ie&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:R&&y(b.sheenRoughnessMap.channel),specularMapUv:O&&y(b.specularMap.channel),specularColorMapUv:X&&y(b.specularColorMap.channel),specularIntensityMapUv:W&&y(b.specularIntensityMap.channel),transmissionMapUv:re&&y(b.transmissionMap.channel),thicknessMapUv:Z&&y(b.thicknessMap.channel),alphaMapUv:J&&y(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(he||F),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,vertexUv1s:pe,vertexUv2s:Me,vertexUv3s:We,pointsUvs:H.isPoints===!0&&!!B.attributes.uv&&(be||J),fog:!!D,useFog:b.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:H.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Se,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:et,useLegacyLights:s._useLegacyLights,decodeVideoTexture:be&&b.map.isVideoTexture===!0&&bt.getTransfer(b.map.colorSpace)===Bt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Mt,flipSided:b.side===un,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:ye&&b.extensions.derivatives===!0,extensionFragDepth:ye&&b.extensions.fragDepth===!0,extensionDrawBuffers:ye&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:ye&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ye&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function p(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let U in b.defines)E.push(U),E.push(b.defines[U]);return b.isRawShaderMaterial===!1&&(_(E,b),x(E,b),E.push(s.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function _(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function x(b,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function M(b){let E=g[b.type],U;if(E){let N=fi[E];U=Ug.clone(N.uniforms)}else U=b.uniforms;return U}function A(b,E){let U;for(let N=0,H=l.length;N<H;N++){let D=l[N];if(D.cacheKey===E){U=D,++U.usedTimes;break}}return U===void 0&&(U=new Wv(s,E,b,r),l.push(U)),U}function w(b){if(--b.usedTimes===0){let E=l.indexOf(b);l[E]=l[l.length-1],l.pop(),b.destroy()}}function T(b){c.remove(b)}function P(){c.dispose()}return{getParameters:d,getProgramCacheKey:p,getUniforms:M,acquireProgram:A,releaseProgram:w,releaseShaderCache:T,programs:l,dispose:P}}function Yv(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function $v(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function dd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function pd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,m,g,y,d){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:y,group:d},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=m,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=d),e++,p}function a(u,f,m,g,y,d){let p=o(u,f,m,g,y,d);m.transmission>0?n.push(p):m.transparent===!0?i.push(p):t.push(p)}function c(u,f,m,g,y,d){let p=o(u,f,m,g,y,d);m.transmission>0?n.unshift(p):m.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||$v),n.length>1&&n.sort(f||dd),i.length>1&&i.sort(f||dd)}function h(){for(let u=e,f=s.length;u<f;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Zv(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new pd,s.set(n,[o])):i>=r.length?(o=new pd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Kv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ve};break;case"SpotLight":t={position:new C,direction:new C,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function Jv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var jv=0;function Qv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function e1(s,e){let t=new Kv,n=Jv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new C);let r=new C,o=new ze,a=new ze;function c(h,u){let f=0,m=0,g=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let y=0,d=0,p=0,_=0,x=0,M=0,A=0,w=0,T=0,P=0,b=0;h.sort(Qv);let E=u===!0?Math.PI:1;for(let N=0,H=h.length;N<H;N++){let D=h[N],B=D.color,z=D.intensity,$=D.distance,te=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=B.r*z*E,m+=B.g*z*E,g+=B.b*z*E;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(D.sh.coefficients[Y],z);b++}else if(D.isDirectionalLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity*E),D.castShadow){let ue=D.shadow,ce=n.get(D);ce.shadowBias=ue.bias,ce.shadowNormalBias=ue.normalBias,ce.shadowRadius=ue.radius,ce.shadowMapSize=ue.mapSize,i.directionalShadow[y]=ce,i.directionalShadowMap[y]=te,i.directionalShadowMatrix[y]=D.shadow.matrix,M++}i.directional[y]=Y,y++}else if(D.isSpotLight){let Y=t.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(B).multiplyScalar(z*E),Y.distance=$,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[p]=Y;let ue=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,ue.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[p]=ue.matrix,D.castShadow){let ce=n.get(D);ce.shadowBias=ue.bias,ce.shadowNormalBias=ue.normalBias,ce.shadowRadius=ue.radius,ce.shadowMapSize=ue.mapSize,i.spotShadow[p]=ce,i.spotShadowMap[p]=te,w++}p++}else if(D.isRectAreaLight){let Y=t.get(D);Y.color.copy(B).multiplyScalar(z),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[_]=Y,_++}else if(D.isPointLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity*E),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let ue=D.shadow,ce=n.get(D);ce.shadowBias=ue.bias,ce.shadowNormalBias=ue.normalBias,ce.shadowRadius=ue.radius,ce.shadowMapSize=ue.mapSize,ce.shadowCameraNear=ue.camera.near,ce.shadowCameraFar=ue.camera.far,i.pointShadow[d]=ce,i.pointShadowMap[d]=te,i.pointShadowMatrix[d]=D.shadow.matrix,A++}i.point[d]=Y,d++}else if(D.isHemisphereLight){let Y=t.get(D);Y.skyColor.copy(D.color).multiplyScalar(z*E),Y.groundColor.copy(D.groundColor).multiplyScalar(z*E),i.hemi[x]=Y,x++}}_>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=m,i.ambient[2]=g;let U=i.hash;(U.directionalLength!==y||U.pointLength!==d||U.spotLength!==p||U.rectAreaLength!==_||U.hemiLength!==x||U.numDirectionalShadows!==M||U.numPointShadows!==A||U.numSpotShadows!==w||U.numSpotMaps!==T||U.numLightProbes!==b)&&(i.directional.length=y,i.spot.length=p,i.rectArea.length=_,i.point.length=d,i.hemi.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=w+T-P,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=b,U.directionalLength=y,U.pointLength=d,U.spotLength=p,U.rectAreaLength=_,U.hemiLength=x,U.numDirectionalShadows=M,U.numPointShadows=A,U.numSpotShadows=w,U.numSpotMaps=T,U.numLightProbes=b,i.version=jv++)}function l(h,u){let f=0,m=0,g=0,y=0,d=0,p=u.matrixWorldInverse;for(let _=0,x=h.length;_<x;_++){let M=h[_];if(M.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),f++}else if(M.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),a.identity(),o.copy(M.matrixWorld),o.premultiply(p),a.extractRotation(o),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let A=i.point[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),m++}else if(M.isHemisphereLight){let A=i.hemi[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),d++}}}return{setup:c,setupView:l,state:i}}function md(s,e){let t=new e1(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function c(u){t.setup(n,u)}function l(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function t1(s,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),c;return a===void 0?(c=new md(s,e),t.set(r,[c])):o>=a.length?(c=new md(s,e),a.push(c)):c=a[o],c}function i(){t=new WeakMap}return{get:n,dispose:i}}var Jl=class extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jl=class extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},n1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i1=`uniform sampler2D shadow_pass;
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
}`;function s1(s,e,t){let n=new xo,i=new Ee,r=new Ee,o=new It,a=new Jl({depthPacking:K0}),c=new jl,l={},h=t.maxTextureSize,u={[Hn]:un,[un]:Hn,[Mt]:Mt},f=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:n1,fragmentShader:i1}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new Dt;g.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Zt(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gd;let p=this.type;this.render=function(w,T,P){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;let b=s.getRenderTarget(),E=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Zi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=p!==wi&&this.type===wi,D=p===wi&&this.type!==wi;for(let B=0,z=w.length;B<z;B++){let $=w[B],te=$.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;i.copy(te.mapSize);let Y=te.getFrameExtents();if(i.multiply(Y),r.copy(te.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Y.x),i.x=r.x*Y.x,te.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Y.y),i.y=r.y*Y.y,te.mapSize.y=r.y)),te.map===null||H===!0||D===!0){let ce=this.type!==wi?{minFilter:tn,magFilter:tn}:{};te.map!==null&&te.map.dispose(),te.map=new Ii(i.x,i.y,ce),te.map.texture.name=$.name+".shadowMap",te.camera.updateProjectionMatrix()}s.setRenderTarget(te.map),s.clear();let ue=te.getViewportCount();for(let ce=0;ce<ue;ce++){let Se=te.getViewport(ce);o.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),N.viewport(o),te.updateMatrices($,ce),n=te.getFrustum(),M(T,P,te.camera,$,this.type)}te.isPointLightShadow!==!0&&this.type===wi&&_(te,P),te.needsUpdate=!1}p=this.type,d.needsUpdate=!1,s.setRenderTarget(b,E,U)};function _(w,T){let P=e.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ii(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(T,null,P,f,y,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(T,null,P,m,y,null)}function x(w,T,P,b){let E=null,U=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)E=U;else if(E=P.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let N=E.uuid,H=T.uuid,D=l[N];D===void 0&&(D={},l[N]=D);let B=D[H];B===void 0&&(B=E.clone(),D[H]=B,T.addEventListener("dispose",A)),E=B}if(E.visible=T.visible,E.wireframe=T.wireframe,b===wi?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:u[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,P.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=s.properties.get(E);N.light=P}return E}function M(w,T,P,b,E){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===wi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let H=e.update(w),D=w.material;if(Array.isArray(D)){let B=H.groups;for(let z=0,$=B.length;z<$;z++){let te=B[z],Y=D[te.materialIndex];if(Y&&Y.visible){let ue=x(w,Y,b,E);w.onBeforeShadow(s,w,T,P,H,ue,te),s.renderBufferDirect(P,null,H,ue,w,te),w.onAfterShadow(s,w,T,P,H,ue,te)}}}else if(D.visible){let B=x(w,D,b,E);w.onBeforeShadow(s,w,T,P,H,B,null),s.renderBufferDirect(P,null,H,B,w,null),w.onAfterShadow(s,w,T,P,H,B,null)}}let N=w.children;for(let H=0,D=N.length;H<D;H++)M(N[H],T,P,b,E)}function A(w){w.target.removeEventListener("dispose",A);for(let P in l){let b=l[P],E=w.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}function r1(s,e,t){let n=t.isWebGL2;function i(){let L=!1,Q=new It,ye=null,pe=new It(0,0,0,0);return{setMask:function(Me){ye!==Me&&!L&&(s.colorMask(Me,Me,Me,Me),ye=Me)},setLocked:function(Me){L=Me},setClear:function(Me,We,et,Ze,st){st===!0&&(Me*=Ze,We*=Ze,et*=Ze),Q.set(Me,We,et,Ze),pe.equals(Q)===!1&&(s.clearColor(Me,We,et,Ze),pe.copy(Q))},reset:function(){L=!1,ye=null,pe.set(-1,0,0,0)}}}function r(){let L=!1,Q=null,ye=null,pe=null;return{setTest:function(Me){Me?Ue(s.DEPTH_TEST):be(s.DEPTH_TEST)},setMask:function(Me){Q!==Me&&!L&&(s.depthMask(Me),Q=Me)},setFunc:function(Me){if(ye!==Me){switch(Me){case S0:s.depthFunc(s.NEVER);break;case E0:s.depthFunc(s.ALWAYS);break;case T0:s.depthFunc(s.LESS);break;case Ca:s.depthFunc(s.LEQUAL);break;case w0:s.depthFunc(s.EQUAL);break;case A0:s.depthFunc(s.GEQUAL);break;case R0:s.depthFunc(s.GREATER);break;case C0:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ye=Me}},setLocked:function(Me){L=Me},setClear:function(Me){pe!==Me&&(s.clearDepth(Me),pe=Me)},reset:function(){L=!1,Q=null,ye=null,pe=null}}}function o(){let L=!1,Q=null,ye=null,pe=null,Me=null,We=null,et=null,Ze=null,st=null;return{setTest:function(ve){L||(ve?Ue(s.STENCIL_TEST):be(s.STENCIL_TEST))},setMask:function(ve){Q!==ve&&!L&&(s.stencilMask(ve),Q=ve)},setFunc:function(ve,Ye,nt){(ye!==ve||pe!==Ye||Me!==nt)&&(s.stencilFunc(ve,Ye,nt),ye=ve,pe=Ye,Me=nt)},setOp:function(ve,Ye,nt){(We!==ve||et!==Ye||Ze!==nt)&&(s.stencilOp(ve,Ye,nt),We=ve,et=Ye,Ze=nt)},setLocked:function(ve){L=ve},setClear:function(ve){st!==ve&&(s.clearStencil(ve),st=ve)},reset:function(){L=!1,Q=null,ye=null,pe=null,Me=null,We=null,et=null,Ze=null,st=null}}}let a=new i,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},m={},g=new WeakMap,y=[],d=null,p=!1,_=null,x=null,M=null,A=null,w=null,T=null,P=null,b=new Ve(0,0,0),E=0,U=!1,N=null,H=null,D=null,B=null,z=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,Y=0,ue=s.getParameter(s.VERSION);ue.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(ue)[1]),te=Y>=1):ue.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(ue)[1]),te=Y>=2);let ce=null,Se={},ae=s.getParameter(s.SCISSOR_BOX),me=s.getParameter(s.VIEWPORT),Ce=new It().fromArray(ae),De=new It().fromArray(me);function Ie(L,Q,ye,pe){let Me=new Uint8Array(4),We=s.createTexture();s.bindTexture(L,We),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let et=0;et<ye;et++)n&&(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)?s.texImage3D(Q,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage2D(Q+et,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me);return We}let Pe={};Pe[s.TEXTURE_2D]=Ie(s.TEXTURE_2D,s.TEXTURE_2D,1),Pe[s.TEXTURE_CUBE_MAP]=Ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Pe[s.TEXTURE_2D_ARRAY]=Ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pe[s.TEXTURE_3D]=Ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Ue(s.DEPTH_TEST),c.setFunc(Ca),V(!1),v(jh),Ue(s.CULL_FACE),he(Zi);function Ue(L){f[L]!==!0&&(s.enable(L),f[L]=!0)}function be(L){f[L]!==!1&&(s.disable(L),f[L]=!1)}function He(L,Q){return m[L]!==Q?(s.bindFramebuffer(L,Q),m[L]=Q,n&&(L===s.DRAW_FRAMEBUFFER&&(m[s.FRAMEBUFFER]=Q),L===s.FRAMEBUFFER&&(m[s.DRAW_FRAMEBUFFER]=Q)),!0):!1}function G(L,Q){let ye=y,pe=!1;if(L)if(ye=g.get(Q),ye===void 0&&(ye=[],g.set(Q,ye)),L.isWebGLMultipleRenderTargets){let Me=L.texture;if(ye.length!==Me.length||ye[0]!==s.COLOR_ATTACHMENT0){for(let We=0,et=Me.length;We<et;We++)ye[We]=s.COLOR_ATTACHMENT0+We;ye.length=Me.length,pe=!0}}else ye[0]!==s.COLOR_ATTACHMENT0&&(ye[0]=s.COLOR_ATTACHMENT0,pe=!0);else ye[0]!==s.BACK&&(ye[0]=s.BACK,pe=!0);pe&&(t.isWebGL2?s.drawBuffers(ye):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ye))}function Te(L){return d!==L?(s.useProgram(L),d=L,!0):!1}let ge={[vs]:s.FUNC_ADD,[c0]:s.FUNC_SUBTRACT,[l0]:s.FUNC_REVERSE_SUBTRACT};if(n)ge[tf]=s.MIN,ge[nf]=s.MAX;else{let L=e.get("EXT_blend_minmax");L!==null&&(ge[tf]=L.MIN_EXT,ge[nf]=L.MAX_EXT)}let Ae={[u0]:s.ZERO,[h0]:s.ONE,[f0]:s.SRC_COLOR,[Nl]:s.SRC_ALPHA,[y0]:s.SRC_ALPHA_SATURATE,[g0]:s.DST_COLOR,[p0]:s.DST_ALPHA,[d0]:s.ONE_MINUS_SRC_COLOR,[Ul]:s.ONE_MINUS_SRC_ALPHA,[x0]:s.ONE_MINUS_DST_COLOR,[m0]:s.ONE_MINUS_DST_ALPHA,[_0]:s.CONSTANT_COLOR,[v0]:s.ONE_MINUS_CONSTANT_COLOR,[M0]:s.CONSTANT_ALPHA,[b0]:s.ONE_MINUS_CONSTANT_ALPHA};function he(L,Q,ye,pe,Me,We,et,Ze,st,ve){if(L===Zi){p===!0&&(be(s.BLEND),p=!1);return}if(p===!1&&(Ue(s.BLEND),p=!0),L!==a0){if(L!==_||ve!==U){if((x!==vs||w!==vs)&&(s.blendEquation(s.FUNC_ADD),x=vs,w=vs),ve)switch(L){case lr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ho:s.blendFunc(s.ONE,s.ONE);break;case Qh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ef:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case lr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ho:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Qh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ef:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,A=null,T=null,P=null,b.set(0,0,0),E=0,_=L,U=ve}return}Me=Me||Q,We=We||ye,et=et||pe,(Q!==x||Me!==w)&&(s.blendEquationSeparate(ge[Q],ge[Me]),x=Q,w=Me),(ye!==M||pe!==A||We!==T||et!==P)&&(s.blendFuncSeparate(Ae[ye],Ae[pe],Ae[We],Ae[et]),M=ye,A=pe,T=We,P=et),(Ze.equals(b)===!1||st!==E)&&(s.blendColor(Ze.r,Ze.g,Ze.b,st),b.copy(Ze),E=st),_=L,U=!1}function Ne(L,Q){L.side===Mt?be(s.CULL_FACE):Ue(s.CULL_FACE);let ye=L.side===un;Q&&(ye=!ye),V(ye),L.blending===lr&&L.transparent===!1?he(Zi):he(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),c.setFunc(L.depthFunc),c.setTest(L.depthTest),c.setMask(L.depthWrite),a.setMask(L.colorWrite);let pe=L.stencilWrite;l.setTest(pe),pe&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),F(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Ue(s.SAMPLE_ALPHA_TO_COVERAGE):be(s.SAMPLE_ALPHA_TO_COVERAGE)}function V(L){N!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),N=L)}function v(L){L!==r0?(Ue(s.CULL_FACE),L!==H&&(L===jh?s.cullFace(s.BACK):L===o0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):be(s.CULL_FACE),H=L}function S(L){L!==D&&(te&&s.lineWidth(L),D=L)}function F(L,Q,ye){L?(Ue(s.POLYGON_OFFSET_FILL),(B!==Q||z!==ye)&&(s.polygonOffset(Q,ye),B=Q,z=ye)):be(s.POLYGON_OFFSET_FILL)}function q(L){L?Ue(s.SCISSOR_TEST):be(s.SCISSOR_TEST)}function K(L){L===void 0&&(L=s.TEXTURE0+$-1),ce!==L&&(s.activeTexture(L),ce=L)}function ee(L,Q,ye){ye===void 0&&(ce===null?ye=s.TEXTURE0+$-1:ye=ce);let pe=Se[ye];pe===void 0&&(pe={type:void 0,texture:void 0},Se[ye]=pe),(pe.type!==L||pe.texture!==Q)&&(ce!==ye&&(s.activeTexture(ye),ce=ye),s.bindTexture(L,Q||Pe[L]),pe.type=L,pe.texture=Q)}function we(){let L=Se[ce];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function k(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function fe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ie(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _e(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function le(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Be(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ge(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function R(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function O(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function W(L){Ce.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Ce.copy(L))}function re(L){De.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),De.copy(L))}function Z(L,Q){let ye=u.get(Q);ye===void 0&&(ye=new WeakMap,u.set(Q,ye));let pe=ye.get(L);pe===void 0&&(pe=s.getUniformBlockIndex(Q,L.name),ye.set(L,pe))}function de(L,Q){let pe=u.get(Q).get(L);h.get(Q)!==pe&&(s.uniformBlockBinding(Q,pe,L.__bindingPointIndex),h.set(Q,pe))}function J(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},ce=null,Se={},m={},g=new WeakMap,y=[],d=null,p=!1,_=null,x=null,M=null,A=null,w=null,T=null,P=null,b=new Ve(0,0,0),E=0,U=!1,N=null,H=null,D=null,B=null,z=null,Ce.set(0,0,s.canvas.width,s.canvas.height),De.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Ue,disable:be,bindFramebuffer:He,drawBuffers:G,useProgram:Te,setBlending:he,setMaterial:Ne,setFlipSided:V,setCullFace:v,setLineWidth:S,setPolygonOffset:F,setScissorTest:q,activeTexture:K,bindTexture:ee,unbindTexture:we,compressedTexImage2D:k,compressedTexImage3D:fe,texImage2D:O,texImage3D:X,updateUBOMapping:Z,uniformBlockBinding:de,texStorage2D:Ge,texStorage3D:R,texSubImage2D:ie,texSubImage3D:_e,compressedTexSubImage2D:le,compressedTexSubImage3D:Be,scissor:W,viewport:re,reset:J}}function o1(s,e,t,n,i,r,o){let a=i.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(v,S){return m?new OffscreenCanvas(v,S):mo("canvas")}function y(v,S,F,q){let K=1;if((v.width>q||v.height>q)&&(K=q/Math.max(v.width,v.height)),K<1||S===!0)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap){let ee=S?Oa:Math.floor,we=ee(K*v.width),k=ee(K*v.height);u===void 0&&(u=g(we,k));let fe=F?g(we,k):u;return fe.width=we,fe.height=k,fe.getContext("2d").drawImage(v,0,0,we,k),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+v.width+"x"+v.height+") to ("+we+"x"+k+")."),fe}else return"data"in v&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+v.width+"x"+v.height+")."),v;return v}function d(v){return Hl(v.width)&&Hl(v.height)}function p(v){return a?!1:v.wrapS!==_n||v.wrapT!==_n||v.minFilter!==tn&&v.minFilter!==Sn}function _(v,S){return v.generateMipmaps&&S&&v.minFilter!==tn&&v.minFilter!==Sn}function x(v){s.generateMipmap(v)}function M(v,S,F,q,K=!1){if(a===!1)return S;if(v!==null){if(s[v]!==void 0)return s[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let ee=S;if(S===s.RED&&(F===s.FLOAT&&(ee=s.R32F),F===s.HALF_FLOAT&&(ee=s.R16F),F===s.UNSIGNED_BYTE&&(ee=s.R8)),S===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(ee=s.R8UI),F===s.UNSIGNED_SHORT&&(ee=s.R16UI),F===s.UNSIGNED_INT&&(ee=s.R32UI),F===s.BYTE&&(ee=s.R8I),F===s.SHORT&&(ee=s.R16I),F===s.INT&&(ee=s.R32I)),S===s.RG&&(F===s.FLOAT&&(ee=s.RG32F),F===s.HALF_FLOAT&&(ee=s.RG16F),F===s.UNSIGNED_BYTE&&(ee=s.RG8)),S===s.RGBA){let we=K?La:bt.getTransfer(q);F===s.FLOAT&&(ee=s.RGBA32F),F===s.HALF_FLOAT&&(ee=s.RGBA16F),F===s.UNSIGNED_BYTE&&(ee=we===Bt?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function A(v,S,F){return _(v,F)===!0||v.isFramebufferTexture&&v.minFilter!==tn&&v.minFilter!==Sn?Math.log2(Math.max(S.width,S.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?S.mipmaps.length:1}function w(v){return v===tn||v===Pa||v===so?s.NEAREST:s.LINEAR}function T(v){let S=v.target;S.removeEventListener("dispose",T),b(S),S.isVideoTexture&&h.delete(S)}function P(v){let S=v.target;S.removeEventListener("dispose",P),U(S)}function b(v){let S=n.get(v);if(S.__webglInit===void 0)return;let F=v.source,q=f.get(F);if(q){let K=q[S.__cacheKey];K.usedTimes--,K.usedTimes===0&&E(v),Object.keys(q).length===0&&f.delete(F)}n.remove(v)}function E(v){let S=n.get(v);s.deleteTexture(S.__webglTexture);let F=v.source,q=f.get(F);delete q[S.__cacheKey],o.memory.textures--}function U(v){let S=v.texture,F=n.get(v),q=n.get(S);if(q.__webglTexture!==void 0&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),v.depthTexture&&v.depthTexture.dispose(),v.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(F.__webglFramebuffer[K]))for(let ee=0;ee<F.__webglFramebuffer[K].length;ee++)s.deleteFramebuffer(F.__webglFramebuffer[K][ee]);else s.deleteFramebuffer(F.__webglFramebuffer[K]);F.__webglDepthbuffer&&s.deleteRenderbuffer(F.__webglDepthbuffer[K])}else{if(Array.isArray(F.__webglFramebuffer))for(let K=0;K<F.__webglFramebuffer.length;K++)s.deleteFramebuffer(F.__webglFramebuffer[K]);else s.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&s.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&s.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let K=0;K<F.__webglColorRenderbuffer.length;K++)F.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(F.__webglColorRenderbuffer[K]);F.__webglDepthRenderbuffer&&s.deleteRenderbuffer(F.__webglDepthRenderbuffer)}if(v.isWebGLMultipleRenderTargets)for(let K=0,ee=S.length;K<ee;K++){let we=n.get(S[K]);we.__webglTexture&&(s.deleteTexture(we.__webglTexture),o.memory.textures--),n.remove(S[K])}n.remove(S),n.remove(v)}let N=0;function H(){N=0}function D(){let v=N;return v>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+i.maxTextures),N+=1,v}function B(v){let S=[];return S.push(v.wrapS),S.push(v.wrapT),S.push(v.wrapR||0),S.push(v.magFilter),S.push(v.minFilter),S.push(v.anisotropy),S.push(v.internalFormat),S.push(v.format),S.push(v.type),S.push(v.generateMipmaps),S.push(v.premultiplyAlpha),S.push(v.flipY),S.push(v.unpackAlignment),S.push(v.colorSpace),S.join()}function z(v,S){let F=n.get(v);if(v.isVideoTexture&&Ne(v),v.isRenderTargetTexture===!1&&v.version>0&&F.__version!==v.version){let q=v.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(F,v,S);return}}t.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+S)}function $(v,S){let F=n.get(v);if(v.version>0&&F.__version!==v.version){Ce(F,v,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+S)}function te(v,S){let F=n.get(v);if(v.version>0&&F.__version!==v.version){Ce(F,v,S);return}t.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+S)}function Y(v,S){let F=n.get(v);if(v.version>0&&F.__version!==v.version){De(F,v,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+S)}let ue={[Ci]:s.REPEAT,[_n]:s.CLAMP_TO_EDGE,[fo]:s.MIRRORED_REPEAT},ce={[tn]:s.NEAREST,[Pa]:s.NEAREST_MIPMAP_NEAREST,[so]:s.NEAREST_MIPMAP_LINEAR,[Sn]:s.LINEAR,[Cu]:s.LINEAR_MIPMAP_NEAREST,[Qi]:s.LINEAR_MIPMAP_LINEAR},Se={[j0]:s.NEVER,[sg]:s.ALWAYS,[Q0]:s.LESS,[np]:s.LEQUAL,[eg]:s.EQUAL,[ig]:s.GEQUAL,[tg]:s.GREATER,[ng]:s.NOTEQUAL};function ae(v,S,F){if(F?(s.texParameteri(v,s.TEXTURE_WRAP_S,ue[S.wrapS]),s.texParameteri(v,s.TEXTURE_WRAP_T,ue[S.wrapT]),(v===s.TEXTURE_3D||v===s.TEXTURE_2D_ARRAY)&&s.texParameteri(v,s.TEXTURE_WRAP_R,ue[S.wrapR]),s.texParameteri(v,s.TEXTURE_MAG_FILTER,ce[S.magFilter]),s.texParameteri(v,s.TEXTURE_MIN_FILTER,ce[S.minFilter])):(s.texParameteri(v,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(v,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(v===s.TEXTURE_3D||v===s.TEXTURE_2D_ARRAY)&&s.texParameteri(v,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(S.wrapS!==_n||S.wrapT!==_n)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(v,s.TEXTURE_MAG_FILTER,w(S.magFilter)),s.texParameteri(v,s.TEXTURE_MIN_FILTER,w(S.minFilter)),S.minFilter!==tn&&S.minFilter!==Sn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(s.texParameteri(v,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(v,s.TEXTURE_COMPARE_FUNC,Se[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let q=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===tn||S.minFilter!==so&&S.minFilter!==Qi||S.type===Ai&&e.has("OES_texture_float_linear")===!1||a===!1&&S.type===po&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(s.texParameterf(v,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function me(v,S){let F=!1;v.__webglInit===void 0&&(v.__webglInit=!0,S.addEventListener("dispose",T));let q=S.source,K=f.get(q);K===void 0&&(K={},f.set(q,K));let ee=B(S);if(ee!==v.__cacheKey){K[ee]===void 0&&(K[ee]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,F=!0),K[ee].usedTimes++;let we=K[v.__cacheKey];we!==void 0&&(K[v.__cacheKey].usedTimes--,we.usedTimes===0&&E(S)),v.__cacheKey=ee,v.__webglTexture=K[ee].texture}return F}function Ce(v,S,F){let q=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=s.TEXTURE_3D);let K=me(v,S),ee=S.source;t.bindTexture(q,v.__webglTexture,s.TEXTURE0+F);let we=n.get(ee);if(ee.version!==we.__version||K===!0){t.activeTexture(s.TEXTURE0+F);let k=bt.getPrimaries(bt.workingColorSpace),fe=S.colorSpace===$n?null:bt.getPrimaries(S.colorSpace),ie=S.colorSpace===$n||k===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let _e=p(S)&&d(S.image)===!1,le=y(S.image,_e,!1,i.maxTextureSize);le=V(S,le);let Be=d(le)||a,Ge=r.convert(S.format,S.colorSpace),R=r.convert(S.type),O=M(S.internalFormat,Ge,R,S.colorSpace,S.isVideoTexture);ae(q,S,Be);let X,W=S.mipmaps,re=a&&S.isVideoTexture!==!0&&O!==jd,Z=we.__version===void 0||K===!0,de=A(S,le,Be);if(S.isDepthTexture)O=s.DEPTH_COMPONENT,a?S.type===Ai?O=s.DEPTH_COMPONENT32F:S.type===Yi?O=s.DEPTH_COMPONENT24:S.type===bs?O=s.DEPTH24_STENCIL8:O=s.DEPTH_COMPONENT16:S.type===Ai&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Ss&&O===s.DEPTH_COMPONENT&&S.type!==Pu&&S.type!==Yi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Yi,R=r.convert(S.type)),S.format===pr&&O===s.DEPTH_COMPONENT&&(O=s.DEPTH_STENCIL,S.type!==bs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=bs,R=r.convert(S.type))),Z&&(re?t.texStorage2D(s.TEXTURE_2D,1,O,le.width,le.height):t.texImage2D(s.TEXTURE_2D,0,O,le.width,le.height,0,Ge,R,null));else if(S.isDataTexture)if(W.length>0&&Be){re&&Z&&t.texStorage2D(s.TEXTURE_2D,de,O,W[0].width,W[0].height);for(let J=0,L=W.length;J<L;J++)X=W[J],re?t.texSubImage2D(s.TEXTURE_2D,J,0,0,X.width,X.height,Ge,R,X.data):t.texImage2D(s.TEXTURE_2D,J,O,X.width,X.height,0,Ge,R,X.data);S.generateMipmaps=!1}else re?(Z&&t.texStorage2D(s.TEXTURE_2D,de,O,le.width,le.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,le.width,le.height,Ge,R,le.data)):t.texImage2D(s.TEXTURE_2D,0,O,le.width,le.height,0,Ge,R,le.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){re&&Z&&t.texStorage3D(s.TEXTURE_2D_ARRAY,de,O,W[0].width,W[0].height,le.depth);for(let J=0,L=W.length;J<L;J++)X=W[J],S.format!==Yn?Ge!==null?re?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,X.width,X.height,le.depth,Ge,X.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,O,X.width,X.height,le.depth,0,X.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?t.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,X.width,X.height,le.depth,Ge,R,X.data):t.texImage3D(s.TEXTURE_2D_ARRAY,J,O,X.width,X.height,le.depth,0,Ge,R,X.data)}else{re&&Z&&t.texStorage2D(s.TEXTURE_2D,de,O,W[0].width,W[0].height);for(let J=0,L=W.length;J<L;J++)X=W[J],S.format!==Yn?Ge!==null?re?t.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,X.width,X.height,Ge,X.data):t.compressedTexImage2D(s.TEXTURE_2D,J,O,X.width,X.height,0,X.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?t.texSubImage2D(s.TEXTURE_2D,J,0,0,X.width,X.height,Ge,R,X.data):t.texImage2D(s.TEXTURE_2D,J,O,X.width,X.height,0,Ge,R,X.data)}else if(S.isDataArrayTexture)re?(Z&&t.texStorage3D(s.TEXTURE_2D_ARRAY,de,O,le.width,le.height,le.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ge,R,le.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,O,le.width,le.height,le.depth,0,Ge,R,le.data);else if(S.isData3DTexture)re?(Z&&t.texStorage3D(s.TEXTURE_3D,de,O,le.width,le.height,le.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ge,R,le.data)):t.texImage3D(s.TEXTURE_3D,0,O,le.width,le.height,le.depth,0,Ge,R,le.data);else if(S.isFramebufferTexture){if(Z)if(re)t.texStorage2D(s.TEXTURE_2D,de,O,le.width,le.height);else{let J=le.width,L=le.height;for(let Q=0;Q<de;Q++)t.texImage2D(s.TEXTURE_2D,Q,O,J,L,0,Ge,R,null),J>>=1,L>>=1}}else if(W.length>0&&Be){re&&Z&&t.texStorage2D(s.TEXTURE_2D,de,O,W[0].width,W[0].height);for(let J=0,L=W.length;J<L;J++)X=W[J],re?t.texSubImage2D(s.TEXTURE_2D,J,0,0,Ge,R,X):t.texImage2D(s.TEXTURE_2D,J,O,Ge,R,X);S.generateMipmaps=!1}else re?(Z&&t.texStorage2D(s.TEXTURE_2D,de,O,le.width,le.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ge,R,le)):t.texImage2D(s.TEXTURE_2D,0,O,Ge,R,le);_(S,Be)&&x(q),we.__version=ee.version,S.onUpdate&&S.onUpdate(S)}v.__version=S.version}function De(v,S,F){if(S.image.length!==6)return;let q=me(v,S),K=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,v.__webglTexture,s.TEXTURE0+F);let ee=n.get(K);if(K.version!==ee.__version||q===!0){t.activeTexture(s.TEXTURE0+F);let we=bt.getPrimaries(bt.workingColorSpace),k=S.colorSpace===$n?null:bt.getPrimaries(S.colorSpace),fe=S.colorSpace===$n||we===k?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let ie=S.isCompressedTexture||S.image[0].isCompressedTexture,_e=S.image[0]&&S.image[0].isDataTexture,le=[];for(let J=0;J<6;J++)!ie&&!_e?le[J]=y(S.image[J],!1,!0,i.maxCubemapSize):le[J]=_e?S.image[J].image:S.image[J],le[J]=V(S,le[J]);let Be=le[0],Ge=d(Be)||a,R=r.convert(S.format,S.colorSpace),O=r.convert(S.type),X=M(S.internalFormat,R,O,S.colorSpace),W=a&&S.isVideoTexture!==!0,re=ee.__version===void 0||q===!0,Z=A(S,Be,Ge);ae(s.TEXTURE_CUBE_MAP,S,Ge);let de;if(ie){W&&re&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Z,X,Be.width,Be.height);for(let J=0;J<6;J++){de=le[J].mipmaps;for(let L=0;L<de.length;L++){let Q=de[L];S.format!==Yn?R!==null?W?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,L,0,0,Q.width,Q.height,R,Q.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,L,X,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,L,0,0,Q.width,Q.height,R,O,Q.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,L,X,Q.width,Q.height,0,R,O,Q.data)}}}else{de=S.mipmaps,W&&re&&(de.length>0&&Z++,t.texStorage2D(s.TEXTURE_CUBE_MAP,Z,X,le[0].width,le[0].height));for(let J=0;J<6;J++)if(_e){W?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,le[J].width,le[J].height,R,O,le[J].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,X,le[J].width,le[J].height,0,R,O,le[J].data);for(let L=0;L<de.length;L++){let ye=de[L].image[J].image;W?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,L+1,0,0,ye.width,ye.height,R,O,ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,L+1,X,ye.width,ye.height,0,R,O,ye.data)}}else{W?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,R,O,le[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,X,R,O,le[J]);for(let L=0;L<de.length;L++){let Q=de[L];W?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,L+1,0,0,R,O,Q.image[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,L+1,X,R,O,Q.image[J])}}}_(S,Ge)&&x(s.TEXTURE_CUBE_MAP),ee.__version=K.version,S.onUpdate&&S.onUpdate(S)}v.__version=S.version}function Ie(v,S,F,q,K,ee){let we=r.convert(F.format,F.colorSpace),k=r.convert(F.type),fe=M(F.internalFormat,we,k,F.colorSpace);if(!n.get(S).__hasExternalTextures){let _e=Math.max(1,S.width>>ee),le=Math.max(1,S.height>>ee);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?t.texImage3D(K,ee,fe,_e,le,S.depth,0,we,k,null):t.texImage2D(K,ee,fe,_e,le,0,we,k,null)}t.bindFramebuffer(s.FRAMEBUFFER,v),he(S)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,K,n.get(F).__webglTexture,0,Ae(S)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,K,n.get(F).__webglTexture,ee),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Pe(v,S,F){if(s.bindRenderbuffer(s.RENDERBUFFER,v),S.depthBuffer&&!S.stencilBuffer){let q=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(F||he(S)){let K=S.depthTexture;K&&K.isDepthTexture&&(K.type===Ai?q=s.DEPTH_COMPONENT32F:K.type===Yi&&(q=s.DEPTH_COMPONENT24));let ee=Ae(S);he(S)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee,q,S.width,S.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,q,S.width,S.height)}else s.renderbufferStorage(s.RENDERBUFFER,q,S.width,S.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,v)}else if(S.depthBuffer&&S.stencilBuffer){let q=Ae(S);F&&he(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,q,s.DEPTH24_STENCIL8,S.width,S.height):he(S)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,q,s.DEPTH24_STENCIL8,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,v)}else{let q=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let K=0;K<q.length;K++){let ee=q[K],we=r.convert(ee.format,ee.colorSpace),k=r.convert(ee.type),fe=M(ee.internalFormat,we,k,ee.colorSpace),ie=Ae(S);F&&he(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,fe,S.width,S.height):he(S)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,fe,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,fe,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ue(v,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,v),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),z(S.depthTexture,0);let q=n.get(S.depthTexture).__webglTexture,K=Ae(S);if(S.depthTexture.format===Ss)he(S)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,q,0);else if(S.depthTexture.format===pr)he(S)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function be(v){let S=n.get(v),F=v.isWebGLCubeRenderTarget===!0;if(v.depthTexture&&!S.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ue(S.__webglFramebuffer,v)}else if(F){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]=s.createRenderbuffer(),Pe(S.__webglDepthbuffer[q],v,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=s.createRenderbuffer(),Pe(S.__webglDepthbuffer,v,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function He(v,S,F){let q=n.get(v);S!==void 0&&Ie(q.__webglFramebuffer,v,v.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&be(v)}function G(v){let S=v.texture,F=n.get(v),q=n.get(S);v.addEventListener("dispose",P),v.isWebGLMultipleRenderTargets!==!0&&(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=S.version,o.memory.textures++);let K=v.isWebGLCubeRenderTarget===!0,ee=v.isWebGLMultipleRenderTargets===!0,we=d(v)||a;if(K){F.__webglFramebuffer=[];for(let k=0;k<6;k++)if(a&&S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[k]=[];for(let fe=0;fe<S.mipmaps.length;fe++)F.__webglFramebuffer[k][fe]=s.createFramebuffer()}else F.__webglFramebuffer[k]=s.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let k=0;k<S.mipmaps.length;k++)F.__webglFramebuffer[k]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(ee)if(i.drawBuffers){let k=v.texture;for(let fe=0,ie=k.length;fe<ie;fe++){let _e=n.get(k[fe]);_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&v.samples>0&&he(v)===!1){let k=ee?S:[S];F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let fe=0;fe<k.length;fe++){let ie=k[fe];F.__webglColorRenderbuffer[fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[fe]);let _e=r.convert(ie.format,ie.colorSpace),le=r.convert(ie.type),Be=M(ie.internalFormat,_e,le,ie.colorSpace,v.isXRRenderTarget===!0),Ge=Ae(v);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge,Be,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,F.__webglColorRenderbuffer[fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),v.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),Pe(F.__webglDepthRenderbuffer,v,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),ae(s.TEXTURE_CUBE_MAP,S,we);for(let k=0;k<6;k++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let fe=0;fe<S.mipmaps.length;fe++)Ie(F.__webglFramebuffer[k][fe],v,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+k,fe);else Ie(F.__webglFramebuffer[k],v,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);_(S,we)&&x(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ee){let k=v.texture;for(let fe=0,ie=k.length;fe<ie;fe++){let _e=k[fe],le=n.get(_e);t.bindTexture(s.TEXTURE_2D,le.__webglTexture),ae(s.TEXTURE_2D,_e,we),Ie(F.__webglFramebuffer,v,_e,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,0),_(_e,we)&&x(s.TEXTURE_2D)}t.unbindTexture()}else{let k=s.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(a?k=v.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(k,q.__webglTexture),ae(k,S,we),a&&S.mipmaps&&S.mipmaps.length>0)for(let fe=0;fe<S.mipmaps.length;fe++)Ie(F.__webglFramebuffer[fe],v,S,s.COLOR_ATTACHMENT0,k,fe);else Ie(F.__webglFramebuffer,v,S,s.COLOR_ATTACHMENT0,k,0);_(S,we)&&x(k),t.unbindTexture()}v.depthBuffer&&be(v)}function Te(v){let S=d(v)||a,F=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let q=0,K=F.length;q<K;q++){let ee=F[q];if(_(ee,S)){let we=v.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,k=n.get(ee).__webglTexture;t.bindTexture(we,k),x(we),t.unbindTexture()}}}function ge(v){if(a&&v.samples>0&&he(v)===!1){let S=v.isWebGLMultipleRenderTargets?v.texture:[v.texture],F=v.width,q=v.height,K=s.COLOR_BUFFER_BIT,ee=[],we=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,k=n.get(v),fe=v.isWebGLMultipleRenderTargets===!0;if(fe)for(let ie=0;ie<S.length;ie++)t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,k.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let ie=0;ie<S.length;ie++){ee.push(s.COLOR_ATTACHMENT0+ie),v.depthBuffer&&ee.push(we);let _e=k.__ignoreDepthValues!==void 0?k.__ignoreDepthValues:!1;if(_e===!1&&(v.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),v.stencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),fe&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,k.__webglColorRenderbuffer[ie]),_e===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[we]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[we])),fe){let le=n.get(S[ie]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,le,0)}s.blitFramebuffer(0,0,F,q,0,0,F,q,K,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ee)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),fe)for(let ie=0;ie<S.length;ie++){t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,k.__webglColorRenderbuffer[ie]);let _e=n.get(S[ie]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,k.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.TEXTURE_2D,_e,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}}function Ae(v){return Math.min(i.maxSamples,v.samples)}function he(v){let S=n.get(v);return a&&v.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ne(v){let S=o.render.frame;h.get(v)!==S&&(h.set(v,S),v.update())}function V(v,S){let F=v.colorSpace,q=v.format,K=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||v.format===zl||F!==rn&&F!==$n&&(bt.getTransfer(F)===Bt?a===!1?e.has("EXT_sRGB")===!0&&q===Yn?(v.format=zl,v.minFilter=Sn,v.generateMipmaps=!1):S=Fa.sRGBToLinear(S):(q!==Yn||K!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),S}this.allocateTextureUnit=D,this.resetTextureUnits=H,this.setTexture2D=z,this.setTexture2DArray=$,this.setTexture3D=te,this.setTextureCube=Y,this.rebindTextures=He,this.setupRenderTarget=G,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=he}function a1(s,e,t){let n=t.isWebGL2;function i(r,o=$n){let a,c=bt.getTransfer(o);if(r===Ji)return s.UNSIGNED_BYTE;if(r===Yd)return s.UNSIGNED_SHORT_4_4_4_4;if(r===$d)return s.UNSIGNED_SHORT_5_5_5_1;if(r===B0)return s.BYTE;if(r===z0)return s.SHORT;if(r===Pu)return s.UNSIGNED_SHORT;if(r===qd)return s.INT;if(r===Yi)return s.UNSIGNED_INT;if(r===Ai)return s.FLOAT;if(r===po)return n?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===H0)return s.ALPHA;if(r===Yn)return s.RGBA;if(r===k0)return s.LUMINANCE;if(r===V0)return s.LUMINANCE_ALPHA;if(r===Ss)return s.DEPTH_COMPONENT;if(r===pr)return s.DEPTH_STENCIL;if(r===zl)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===G0)return s.RED;if(r===Zd)return s.RED_INTEGER;if(r===W0)return s.RG;if(r===Kd)return s.RG_INTEGER;if(r===Jd)return s.RGBA_INTEGER;if(r===Jc||r===jc||r===Qc||r===el)if(c===Bt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Jc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===jc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Qc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===el)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Jc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===jc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Qc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===el)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===rf||r===of||r===af||r===cf)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===rf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===of)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===af)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===cf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===jd)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===lf||r===uf)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===lf)return c===Bt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===uf)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===hf||r===ff||r===df||r===pf||r===mf||r===gf||r===xf||r===yf||r===_f||r===vf||r===Mf||r===bf||r===Sf||r===Ef)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===hf)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ff)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===df)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===pf)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===mf)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===gf)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===xf)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===yf)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===_f)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===vf)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Mf)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===bf)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Sf)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ef)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===tl||r===Tf||r===wf)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===tl)return c===Bt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Tf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===wf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===X0||r===Af||r===Rf||r===Cf)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===tl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Af)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Rf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Cf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===bs?n?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var Ql=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},dt=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},c1={type:"move"},co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let d=t.getJointPose(y,n),p=this._getHandJoint(l,y);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(c1)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},eu=class extends Pi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,m=null,g=null,y=t.getContextAttributes(),d=null,p=null,_=[],x=[],M=new Ee,A=null,w=new sn;w.layers.enable(1),w.viewport=new It;let T=new sn;T.layers.enable(2),T.viewport=new It;let P=[w,T],b=new Ql;b.layers.enable(1),b.layers.enable(2);let E=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let me=_[ae];return me===void 0&&(me=new co,_[ae]=me),me.getTargetRaySpace()},this.getControllerGrip=function(ae){let me=_[ae];return me===void 0&&(me=new co,_[ae]=me),me.getGripSpace()},this.getHand=function(ae){let me=_[ae];return me===void 0&&(me=new co,_[ae]=me),me.getHandSpace()};function N(ae){let me=x.indexOf(ae.inputSource);if(me===-1)return;let Ce=_[me];Ce!==void 0&&(Ce.update(ae.inputSource,ae.frame,l||o),Ce.dispatchEvent({type:ae.type,data:ae.inputSource}))}function H(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",D);for(let ae=0;ae<_.length;ae++){let me=x[ae];me!==null&&(x[ae]=null,_[ae].disconnect(me))}E=null,U=null,e.setRenderTarget(d),m=null,f=null,u=null,i=null,p=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){a=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(ae){if(i=ae,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",H),i.addEventListener("inputsourceschange",D),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(M),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let me={antialias:i.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),p=new Ii(m.framebufferWidth,m.framebufferHeight,{format:Yn,type:Ji,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let me=null,Ce=null,De=null;y.depth&&(De=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=y.stencil?pr:Ss,Ce=y.stencil?bs:Yi);let Ie={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(Ie),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),p=new Ii(f.textureWidth,f.textureHeight,{format:Yn,type:Ji,depthTexture:new Xa(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0});let Pe=e.properties.get(p);Pe.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Se.setContext(i),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function D(ae){for(let me=0;me<ae.removed.length;me++){let Ce=ae.removed[me],De=x.indexOf(Ce);De>=0&&(x[De]=null,_[De].disconnect(Ce))}for(let me=0;me<ae.added.length;me++){let Ce=ae.added[me],De=x.indexOf(Ce);if(De===-1){for(let Pe=0;Pe<_.length;Pe++)if(Pe>=x.length){x.push(Ce),De=Pe;break}else if(x[Pe]===null){x[Pe]=Ce,De=Pe;break}if(De===-1)break}let Ie=_[De];Ie&&Ie.connect(Ce)}}let B=new C,z=new C;function $(ae,me,Ce){B.setFromMatrixPosition(me.matrixWorld),z.setFromMatrixPosition(Ce.matrixWorld);let De=B.distanceTo(z),Ie=me.projectionMatrix.elements,Pe=Ce.projectionMatrix.elements,Ue=Ie[14]/(Ie[10]-1),be=Ie[14]/(Ie[10]+1),He=(Ie[9]+1)/Ie[5],G=(Ie[9]-1)/Ie[5],Te=(Ie[8]-1)/Ie[0],ge=(Pe[8]+1)/Pe[0],Ae=Ue*Te,he=Ue*ge,Ne=De/(-Te+ge),V=Ne*-Te;me.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(V),ae.translateZ(Ne),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert();let v=Ue+Ne,S=be+Ne,F=Ae-V,q=he+(De-V),K=He*be/S*v,ee=G*be/S*v;ae.projectionMatrix.makePerspective(F,q,K,ee,v,S),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}function te(ae,me){me===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(me.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(i===null)return;b.near=T.near=w.near=ae.near,b.far=T.far=w.far=ae.far,(E!==b.near||U!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),E=b.near,U=b.far);let me=ae.parent,Ce=b.cameras;te(b,me);for(let De=0;De<Ce.length;De++)te(Ce[De],me);Ce.length===2?$(b,w,T):b.projectionMatrix.copy(w.projectionMatrix),Y(ae,b,me)};function Y(ae,me,Ce){Ce===null?ae.matrix.copy(me.matrixWorld):(ae.matrix.copy(Ce.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(me.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(me.projectionMatrix),ae.projectionMatrixInverse.copy(me.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=gr*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(ae){c=ae,f!==null&&(f.fixedFoveation=ae),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ae)};let ue=null;function ce(ae,me){if(h=me.getViewerPose(l||o),g=me,h!==null){let Ce=h.views;m!==null&&(e.setRenderTargetFramebuffer(p,m.framebuffer),e.setRenderTarget(p));let De=!1;Ce.length!==b.cameras.length&&(b.cameras.length=0,De=!0);for(let Ie=0;Ie<Ce.length;Ie++){let Pe=Ce[Ie],Ue=null;if(m!==null)Ue=m.getViewport(Pe);else{let He=u.getViewSubImage(f,Pe);Ue=He.viewport,Ie===0&&(e.setRenderTargetTextures(p,He.colorTexture,f.ignoreDepthValues?void 0:He.depthStencilTexture),e.setRenderTarget(p))}let be=P[Ie];be===void 0&&(be=new sn,be.layers.enable(Ie),be.viewport=new It,P[Ie]=be),be.matrix.fromArray(Pe.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Pe.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),Ie===0&&(b.matrix.copy(be.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),De===!0&&b.cameras.push(be)}}for(let Ce=0;Ce<_.length;Ce++){let De=x[Ce],Ie=_[Ce];De!==null&&Ie!==void 0&&Ie.update(De,me,l||o)}ue&&ue(ae,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),g=null}let Se=new op;Se.setAnimationLoop(ce),this.setAnimationLoop=function(ae){ue=ae},this.dispose=function(){}}};function l1(s,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,rp(s)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function i(d,p,_,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(d,p):p.isMeshToonMaterial?(r(d,p),u(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p)):p.isMeshStandardMaterial?(r(d,p),f(d,p),p.isMeshPhysicalMaterial&&m(d,p,M)):p.isMeshMatcapMaterial?(r(d,p),g(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),y(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(o(d,p),p.isLineDashedMaterial&&a(d,p)):p.isPointsMaterial?c(d,p,_,x):p.isSpriteMaterial?l(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===un&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===un&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let _=e.get(p).envMap;if(_&&(d.envMap.value=_,d.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap){d.lightMap.value=p.lightMap;let x=s._useLegacyLights===!0?Math.PI:1;d.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,d.lightMapTransform)}p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function o(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function a(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function c(d,p,_,x){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*_,d.scale.value=x*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function l(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function u(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function f(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),e.get(p).envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,_){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&d.clearcoatNormalScale.value.negate())),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,p){p.matcap&&(d.matcap.value=p.matcap)}function y(d,p){let _=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function u1(s,e,t,n){let i={},r={},o=[],a=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(_,x){let M=x.program;n.uniformBlockBinding(_,M)}function l(_,x){let M=i[_.id];M===void 0&&(g(_),M=h(_),i[_.id]=M,_.addEventListener("dispose",d));let A=x.program;n.updateUBOMapping(_,A);let w=e.render.frame;r[_.id]!==w&&(f(_),r[_.id]=w)}function h(_){let x=u();_.__bindingPointIndex=x;let M=s.createBuffer(),A=_.__size,w=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,A,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,M),M}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let x=i[_.id],M=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let w=0,T=M.length;w<T;w++){let P=Array.isArray(M[w])?M[w]:[M[w]];for(let b=0,E=P.length;b<E;b++){let U=P[b];if(m(U,w,b,A)===!0){let N=U.__offset,H=Array.isArray(U.value)?U.value:[U.value],D=0;for(let B=0;B<H.length;B++){let z=H[B],$=y(z);typeof z=="number"||typeof z=="boolean"?(U.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,N+D,U.__data)):z.isMatrix3?(U.__data[0]=z.elements[0],U.__data[1]=z.elements[1],U.__data[2]=z.elements[2],U.__data[3]=0,U.__data[4]=z.elements[3],U.__data[5]=z.elements[4],U.__data[6]=z.elements[5],U.__data[7]=0,U.__data[8]=z.elements[6],U.__data[9]=z.elements[7],U.__data[10]=z.elements[8],U.__data[11]=0):(z.toArray(U.__data,D),D+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,U.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(_,x,M,A){let w=_.value,T=x+"_"+M;if(A[T]===void 0)return typeof w=="number"||typeof w=="boolean"?A[T]=w:A[T]=w.clone(),!0;{let P=A[T];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return A[T]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(_){let x=_.uniforms,M=0,A=16;for(let T=0,P=x.length;T<P;T++){let b=Array.isArray(x[T])?x[T]:[x[T]];for(let E=0,U=b.length;E<U;E++){let N=b[E],H=Array.isArray(N.value)?N.value:[N.value];for(let D=0,B=H.length;D<B;D++){let z=H[D],$=y(z),te=M%A;te!==0&&A-te<$.boundary&&(M+=A-te),N.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=$.storage}}}let w=M%A;return w>0&&(M+=A-w),_.__size=M,_.__cache={},this}function y(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function d(_){let x=_.target;x.removeEventListener("dispose",d);let M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var yo=class{constructor(e={}){let{canvas:t=_g(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let m=new Uint32Array(4),g=new Int32Array(4),y=null,d=null,p=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=St,this._useLegacyLights=!1,this.toneMapping=Ki,this.toneMappingExposure=1;let x=this,M=!1,A=0,w=0,T=null,P=-1,b=null,E=new It,U=new It,N=null,H=new Ve(0),D=0,B=t.width,z=t.height,$=1,te=null,Y=null,ue=new It(0,0,B,z),ce=new It(0,0,B,z),Se=!1,ae=new xo,me=!1,Ce=!1,De=null,Ie=new ze,Pe=new Ee,Ue=new C,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function He(){return T===null?$:1}let G=n;function Te(I,j){for(let ne=0;ne<I.length;ne++){let se=I[ne],oe=t.getContext(se,j);if(oe!==null)return oe}return null}try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wu}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",L,!1),t.addEventListener("webglcontextcreationerror",Q,!1),G===null){let j=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&j.shift(),G=Te(j,I),G===null)throw Te(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&G instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),G.getShaderPrecisionFormat===void 0&&(G.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ge,Ae,he,Ne,V,v,S,F,q,K,ee,we,k,fe,ie,_e,le,Be,Ge,R,O,X,W,re;function Z(){ge=new C_(G),Ae=new S_(G,ge,e),ge.init(Ae),X=new a1(G,ge,Ae),he=new r1(G,ge,Ae),Ne=new L_(G),V=new Yv,v=new o1(G,ge,he,V,Ae,X,Ne),S=new T_(x),F=new R_(x),q=new Hg(G,Ae),W=new M_(G,ge,q,Ae),K=new P_(G,q,Ne,W),ee=new O_(G,K,q,Ne),Ge=new U_(G,Ae,v),_e=new E_(V),we=new qv(x,S,F,ge,Ae,W,_e),k=new l1(x,V),fe=new Zv,ie=new t1(ge,Ae),Be=new v_(x,S,F,he,ee,f,c),le=new s1(x,ee,Ae),re=new u1(G,Ne,Ae,he),R=new b_(G,ge,Ne,Ae),O=new I_(G,ge,Ne,Ae),Ne.programs=we.programs,x.capabilities=Ae,x.extensions=ge,x.properties=V,x.renderLists=fe,x.shadowMap=le,x.state=he,x.info=Ne}Z();let de=new eu(x,G);this.xr=de,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let I=ge.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ge.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(I){I!==void 0&&($=I,this.setSize(B,z,!1))},this.getSize=function(I){return I.set(B,z)},this.setSize=function(I,j,ne=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=I,z=j,t.width=Math.floor(I*$),t.height=Math.floor(j*$),ne===!0&&(t.style.width=I+"px",t.style.height=j+"px"),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(B*$,z*$).floor()},this.setDrawingBufferSize=function(I,j,ne){B=I,z=j,$=ne,t.width=Math.floor(I*ne),t.height=Math.floor(j*ne),this.setViewport(0,0,I,j)},this.getCurrentViewport=function(I){return I.copy(E)},this.getViewport=function(I){return I.copy(ue)},this.setViewport=function(I,j,ne,se){I.isVector4?ue.set(I.x,I.y,I.z,I.w):ue.set(I,j,ne,se),he.viewport(E.copy(ue).multiplyScalar($).floor())},this.getScissor=function(I){return I.copy(ce)},this.setScissor=function(I,j,ne,se){I.isVector4?ce.set(I.x,I.y,I.z,I.w):ce.set(I,j,ne,se),he.scissor(U.copy(ce).multiplyScalar($).floor())},this.getScissorTest=function(){return Se},this.setScissorTest=function(I){he.setScissorTest(Se=I)},this.setOpaqueSort=function(I){te=I},this.setTransparentSort=function(I){Y=I},this.getClearColor=function(I){return I.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(I=!0,j=!0,ne=!0){let se=0;if(I){let oe=!1;if(T!==null){let Oe=T.texture.format;oe=Oe===Jd||Oe===Kd||Oe===Zd}if(oe){let Oe=T.texture.type,qe=Oe===Ji||Oe===Yi||Oe===Pu||Oe===bs||Oe===Yd||Oe===$d,Ke=Be.getClearColor(),Qe=Be.getClearAlpha(),lt=Ke.r,it=Ke.g,rt=Ke.b;qe?(m[0]=lt,m[1]=it,m[2]=rt,m[3]=Qe,G.clearBufferuiv(G.COLOR,0,m)):(g[0]=lt,g[1]=it,g[2]=rt,g[3]=Qe,G.clearBufferiv(G.COLOR,0,g))}else se|=G.COLOR_BUFFER_BIT}j&&(se|=G.DEPTH_BUFFER_BIT),ne&&(se|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",L,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),fe.dispose(),ie.dispose(),V.dispose(),S.dispose(),F.dispose(),ee.dispose(),W.dispose(),re.dispose(),we.dispose(),de.dispose(),de.removeEventListener("sessionstart",st),de.removeEventListener("sessionend",ve),De&&(De.dispose(),De=null),Ye.stop()};function J(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let I=Ne.autoReset,j=le.enabled,ne=le.autoUpdate,se=le.needsUpdate,oe=le.type;Z(),Ne.autoReset=I,le.enabled=j,le.autoUpdate=ne,le.needsUpdate=se,le.type=oe}function Q(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ye(I){let j=I.target;j.removeEventListener("dispose",ye),pe(j)}function pe(I){Me(I),V.remove(I)}function Me(I){let j=V.get(I).programs;j!==void 0&&(j.forEach(function(ne){we.releaseProgram(ne)}),I.isShaderMaterial&&we.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,ne,se,oe,Oe){j===null&&(j=be);let qe=oe.isMesh&&oe.matrixWorld.determinant()<0,Ke=Xe(I,j,ne,se,oe);he.setMaterial(se,qe);let Qe=ne.index,lt=1;if(se.wireframe===!0){if(Qe=K.getWireframeAttribute(ne),Qe===void 0)return;lt=2}let it=ne.drawRange,rt=ne.attributes.position,Jt=it.start*lt,On=(it.start+it.count)*lt;Oe!==null&&(Jt=Math.max(Jt,Oe.start*lt),On=Math.min(On,(Oe.start+Oe.count)*lt)),Qe!==null?(Jt=Math.max(Jt,0),On=Math.min(On,Qe.count)):rt!=null&&(Jt=Math.max(Jt,0),On=Math.min(On,rt.count));let cn=On-Jt;if(cn<0||cn===1/0)return;W.setup(oe,se,Ke,ne,Qe);let _i,Gt=R;if(Qe!==null&&(_i=q.get(Qe),Gt=O,Gt.setIndex(_i)),oe.isMesh)se.wireframe===!0?(he.setLineWidth(se.wireframeLinewidth*He()),Gt.setMode(G.LINES)):Gt.setMode(G.TRIANGLES);else if(oe.isLine){let ht=se.linewidth;ht===void 0&&(ht=1),he.setLineWidth(ht*He()),oe.isLineSegments?Gt.setMode(G.LINES):oe.isLineLoop?Gt.setMode(G.LINE_LOOP):Gt.setMode(G.LINE_STRIP)}else oe.isPoints?Gt.setMode(G.POINTS):oe.isSprite&&Gt.setMode(G.TRIANGLES);if(oe.isBatchedMesh)Gt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else if(oe.isInstancedMesh)Gt.renderInstances(Jt,cn,oe.count);else if(ne.isInstancedBufferGeometry){let ht=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Yc=Math.min(ne.instanceCount,ht);Gt.renderInstances(Jt,cn,Yc)}else Gt.render(Jt,cn)};function We(I,j,ne){I.transparent===!0&&I.side===Mt&&I.forceSinglePass===!1?(I.side=un,I.needsUpdate=!0,Re(I,j,ne),I.side=Hn,I.needsUpdate=!0,Re(I,j,ne),I.side=Mt):Re(I,j,ne)}this.compile=function(I,j,ne=null){ne===null&&(ne=I),d=ie.get(ne),d.init(),_.push(d),ne.traverseVisible(function(oe){oe.isLight&&oe.layers.test(j.layers)&&(d.pushLight(oe),oe.castShadow&&d.pushShadow(oe))}),I!==ne&&I.traverseVisible(function(oe){oe.isLight&&oe.layers.test(j.layers)&&(d.pushLight(oe),oe.castShadow&&d.pushShadow(oe))}),d.setupLights(x._useLegacyLights);let se=new Set;return I.traverse(function(oe){let Oe=oe.material;if(Oe)if(Array.isArray(Oe))for(let qe=0;qe<Oe.length;qe++){let Ke=Oe[qe];We(Ke,ne,oe),se.add(Ke)}else We(Oe,ne,oe),se.add(Oe)}),_.pop(),d=null,se},this.compileAsync=function(I,j,ne=null){let se=this.compile(I,j,ne);return new Promise(oe=>{function Oe(){if(se.forEach(function(qe){V.get(qe).currentProgram.isReady()&&se.delete(qe)}),se.size===0){oe(I);return}setTimeout(Oe,10)}ge.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let et=null;function Ze(I){et&&et(I)}function st(){Ye.stop()}function ve(){Ye.start()}let Ye=new op;Ye.setAnimationLoop(Ze),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(I){et=I,de.setAnimationLoop(I),I===null?Ye.stop():Ye.start()},de.addEventListener("sessionstart",st),de.addEventListener("sessionend",ve),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(j),j=de.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,j,T),d=ie.get(I,_.length),d.init(),_.push(d),Ie.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ae.setFromProjectionMatrix(Ie),Ce=this.localClippingEnabled,me=_e.init(this.clippingPlanes,Ce),y=fe.get(I,p.length),y.init(),p.push(y),nt(I,j,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(te,Y),this.info.render.frame++,me===!0&&_e.beginShadows();let ne=d.state.shadowsArray;if(le.render(ne,I,j),me===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset(),Be.render(y,I),d.setupLights(x._useLegacyLights),j.isArrayCamera){let se=j.cameras;for(let oe=0,Oe=se.length;oe<Oe;oe++){let qe=se[oe];vt(y,I,qe,qe.viewport)}}else vt(y,I,j);T!==null&&(v.updateMultisampleRenderTarget(T),v.updateRenderTargetMipmap(T)),I.isScene===!0&&I.onAfterRender(x,I,j),W.resetDefaultState(),P=-1,b=null,_.pop(),_.length>0?d=_[_.length-1]:d=null,p.pop(),p.length>0?y=p[p.length-1]:y=null};function nt(I,j,ne,se){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)ne=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ae.intersectsSprite(I)){se&&Ue.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ie);let qe=ee.update(I),Ke=I.material;Ke.visible&&y.push(I,qe,Ke,ne,Ue.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ae.intersectsObject(I))){let qe=ee.update(I),Ke=I.material;if(se&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ue.copy(I.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),Ue.copy(qe.boundingSphere.center)),Ue.applyMatrix4(I.matrixWorld).applyMatrix4(Ie)),Array.isArray(Ke)){let Qe=qe.groups;for(let lt=0,it=Qe.length;lt<it;lt++){let rt=Qe[lt],Jt=Ke[rt.materialIndex];Jt&&Jt.visible&&y.push(I,qe,Jt,ne,Ue.z,rt)}}else Ke.visible&&y.push(I,qe,Ke,ne,Ue.z,null)}}let Oe=I.children;for(let qe=0,Ke=Oe.length;qe<Ke;qe++)nt(Oe[qe],j,ne,se)}function vt(I,j,ne,se){let oe=I.opaque,Oe=I.transmissive,qe=I.transparent;d.setupLightsView(ne),me===!0&&_e.setGlobalState(x.clippingPlanes,ne),Oe.length>0&&Yt(oe,Oe,j,ne),se&&he.viewport(E.copy(se)),oe.length>0&&Vt(oe,j,ne),Oe.length>0&&Vt(Oe,j,ne),qe.length>0&&Vt(qe,j,ne),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Yt(I,j,ne,se){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;let Oe=Ae.isWebGL2;De===null&&(De=new Ii(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")?po:Ji,minFilter:Qi,samples:Oe?4:0})),x.getDrawingBufferSize(Pe),Oe?De.setSize(Pe.x,Pe.y):De.setSize(Oa(Pe.x),Oa(Pe.y));let qe=x.getRenderTarget();x.setRenderTarget(De),x.getClearColor(H),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear();let Ke=x.toneMapping;x.toneMapping=Ki,Vt(I,ne,se),v.updateMultisampleRenderTarget(De),v.updateRenderTargetMipmap(De);let Qe=!1;for(let lt=0,it=j.length;lt<it;lt++){let rt=j[lt],Jt=rt.object,On=rt.geometry,cn=rt.material,_i=rt.group;if(cn.side===Mt&&Jt.layers.test(se.layers)){let Gt=cn.side;cn.side=un,cn.needsUpdate=!0,Rn(Jt,ne,se,On,cn,_i),cn.side=Gt,cn.needsUpdate=!0,Qe=!0}}Qe===!0&&(v.updateMultisampleRenderTarget(De),v.updateRenderTargetMipmap(De)),x.setRenderTarget(qe),x.setClearColor(H,D),x.toneMapping=Ke}function Vt(I,j,ne){let se=j.isScene===!0?j.overrideMaterial:null;for(let oe=0,Oe=I.length;oe<Oe;oe++){let qe=I[oe],Ke=qe.object,Qe=qe.geometry,lt=se===null?qe.material:se,it=qe.group;Ke.layers.test(ne.layers)&&Rn(Ke,j,ne,Qe,lt,it)}}function Rn(I,j,ne,se,oe,Oe){I.onBeforeRender(x,j,ne,se,oe,Oe),I.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),oe.onBeforeRender(x,j,ne,se,I,Oe),oe.transparent===!0&&oe.side===Mt&&oe.forceSinglePass===!1?(oe.side=un,oe.needsUpdate=!0,x.renderBufferDirect(ne,j,se,oe,I,Oe),oe.side=Hn,oe.needsUpdate=!0,x.renderBufferDirect(ne,j,se,oe,I,Oe),oe.side=Mt):x.renderBufferDirect(ne,j,se,oe,I,Oe),I.onAfterRender(x,j,ne,se,oe,Oe)}function Re(I,j,ne){j.isScene!==!0&&(j=be);let se=V.get(I),oe=d.state.lights,Oe=d.state.shadowsArray,qe=oe.state.version,Ke=we.getParameters(I,oe.state,Oe,j,ne),Qe=we.getProgramCacheKey(Ke),lt=se.programs;se.environment=I.isMeshStandardMaterial?j.environment:null,se.fog=j.fog,se.envMap=(I.isMeshStandardMaterial?F:S).get(I.envMap||se.environment),lt===void 0&&(I.addEventListener("dispose",ye),lt=new Map,se.programs=lt);let it=lt.get(Qe);if(it!==void 0){if(se.currentProgram===it&&se.lightsStateVersion===qe)return Je(I,Ke),it}else Ke.uniforms=we.getUniforms(I),I.onBuild(ne,Ke,x),I.onBeforeCompile(Ke,x),it=we.acquireProgram(Ke,Qe),lt.set(Qe,it),se.uniforms=Ke.uniforms;let rt=se.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(rt.clippingPlanes=_e.uniform),Je(I,Ke),se.needsLights=Ht(I),se.lightsStateVersion=qe,se.needsLights&&(rt.ambientLightColor.value=oe.state.ambient,rt.lightProbe.value=oe.state.probe,rt.directionalLights.value=oe.state.directional,rt.directionalLightShadows.value=oe.state.directionalShadow,rt.spotLights.value=oe.state.spot,rt.spotLightShadows.value=oe.state.spotShadow,rt.rectAreaLights.value=oe.state.rectArea,rt.ltc_1.value=oe.state.rectAreaLTC1,rt.ltc_2.value=oe.state.rectAreaLTC2,rt.pointLights.value=oe.state.point,rt.pointLightShadows.value=oe.state.pointShadow,rt.hemisphereLights.value=oe.state.hemi,rt.directionalShadowMap.value=oe.state.directionalShadowMap,rt.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,rt.spotShadowMap.value=oe.state.spotShadowMap,rt.spotLightMatrix.value=oe.state.spotLightMatrix,rt.spotLightMap.value=oe.state.spotLightMap,rt.pointShadowMap.value=oe.state.pointShadowMap,rt.pointShadowMatrix.value=oe.state.pointShadowMatrix),se.currentProgram=it,se.uniformsList=null,it}function ke(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=hr.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function Je(I,j){let ne=V.get(I);ne.outputColorSpace=j.outputColorSpace,ne.batching=j.batching,ne.instancing=j.instancing,ne.instancingColor=j.instancingColor,ne.skinning=j.skinning,ne.morphTargets=j.morphTargets,ne.morphNormals=j.morphNormals,ne.morphColors=j.morphColors,ne.morphTargetsCount=j.morphTargetsCount,ne.numClippingPlanes=j.numClippingPlanes,ne.numIntersection=j.numClipIntersection,ne.vertexAlphas=j.vertexAlphas,ne.vertexTangents=j.vertexTangents,ne.toneMapping=j.toneMapping}function Xe(I,j,ne,se,oe){j.isScene!==!0&&(j=be),v.resetTextureUnits();let Oe=j.fog,qe=se.isMeshStandardMaterial?j.environment:null,Ke=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:rn,Qe=(se.isMeshStandardMaterial?F:S).get(se.envMap||qe),lt=se.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,it=!!ne.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),rt=!!ne.morphAttributes.position,Jt=!!ne.morphAttributes.normal,On=!!ne.morphAttributes.color,cn=Ki;se.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(cn=x.toneMapping);let _i=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Gt=_i!==void 0?_i.length:0,ht=V.get(se),Yc=d.state.lights;if(me===!0&&(Ce===!0||I!==b)){let Xn=I===b&&se.id===P;_e.setState(se,I,Xn)}let $t=!1;se.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==Yc.state.version||ht.outputColorSpace!==Ke||oe.isBatchedMesh&&ht.batching===!1||!oe.isBatchedMesh&&ht.batching===!0||oe.isInstancedMesh&&ht.instancing===!1||!oe.isInstancedMesh&&ht.instancing===!0||oe.isSkinnedMesh&&ht.skinning===!1||!oe.isSkinnedMesh&&ht.skinning===!0||oe.isInstancedMesh&&ht.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&ht.instancingColor===!1&&oe.instanceColor!==null||ht.envMap!==Qe||se.fog===!0&&ht.fog!==Oe||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==_e.numPlanes||ht.numIntersection!==_e.numIntersection)||ht.vertexAlphas!==lt||ht.vertexTangents!==it||ht.morphTargets!==rt||ht.morphNormals!==Jt||ht.morphColors!==On||ht.toneMapping!==cn||Ae.isWebGL2===!0&&ht.morphTargetsCount!==Gt)&&($t=!0):($t=!0,ht.__version=se.version);let ds=ht.currentProgram;$t===!0&&(ds=Re(se,j,oe));let Kh=!1,qr=!1,$c=!1,gn=ds.getUniforms(),ps=ht.uniforms;if(he.useProgram(ds.program)&&(Kh=!0,qr=!0,$c=!0),se.id!==P&&(P=se.id,qr=!0),Kh||b!==I){gn.setValue(G,"projectionMatrix",I.projectionMatrix),gn.setValue(G,"viewMatrix",I.matrixWorldInverse);let Xn=gn.map.cameraPosition;Xn!==void 0&&Xn.setValue(G,Ue.setFromMatrixPosition(I.matrixWorld)),Ae.logarithmicDepthBuffer&&gn.setValue(G,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&gn.setValue(G,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,qr=!0,$c=!0)}if(oe.isSkinnedMesh){gn.setOptional(G,oe,"bindMatrix"),gn.setOptional(G,oe,"bindMatrixInverse");let Xn=oe.skeleton;Xn&&(Ae.floatVertexTextures?(Xn.boneTexture===null&&Xn.computeBoneTexture(),gn.setValue(G,"boneTexture",Xn.boneTexture,v)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}oe.isBatchedMesh&&(gn.setOptional(G,oe,"batchingTexture"),gn.setValue(G,"batchingTexture",oe._matricesTexture,v));let Zc=ne.morphAttributes;if((Zc.position!==void 0||Zc.normal!==void 0||Zc.color!==void 0&&Ae.isWebGL2===!0)&&Ge.update(oe,ne,ds),(qr||ht.receiveShadow!==oe.receiveShadow)&&(ht.receiveShadow=oe.receiveShadow,gn.setValue(G,"receiveShadow",oe.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(ps.envMap.value=Qe,ps.flipEnvMap.value=Qe.isCubeTexture&&Qe.isRenderTargetTexture===!1?-1:1),qr&&(gn.setValue(G,"toneMappingExposure",x.toneMappingExposure),ht.needsLights&&tt(ps,$c),Oe&&se.fog===!0&&k.refreshFogUniforms(ps,Oe),k.refreshMaterialUniforms(ps,se,$,z,De),hr.upload(G,ke(ht),ps,v)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(hr.upload(G,ke(ht),ps,v),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&gn.setValue(G,"center",oe.center),gn.setValue(G,"modelViewMatrix",oe.modelViewMatrix),gn.setValue(G,"normalMatrix",oe.normalMatrix),gn.setValue(G,"modelMatrix",oe.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let Xn=se.uniformsGroups;for(let Kc=0,s0=Xn.length;Kc<s0;Kc++)if(Ae.isWebGL2){let Jh=Xn[Kc];re.update(Jh,ds),re.bind(Jh,ds)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ds}function tt(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function Ht(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(I,j,ne){V.get(I.texture).__webglTexture=j,V.get(I.depthTexture).__webglTexture=ne;let se=V.get(I);se.__hasExternalTextures=!0,se.__hasExternalTextures&&(se.__autoAllocateDepthBuffer=ne===void 0,se.__autoAllocateDepthBuffer||ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(I,j){let ne=V.get(I);ne.__webglFramebuffer=j,ne.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(I,j=0,ne=0){T=I,A=j,w=ne;let se=!0,oe=null,Oe=!1,qe=!1;if(I){let Qe=V.get(I);Qe.__useDefaultFramebuffer!==void 0?(he.bindFramebuffer(G.FRAMEBUFFER,null),se=!1):Qe.__webglFramebuffer===void 0?v.setupRenderTarget(I):Qe.__hasExternalTextures&&v.rebindTextures(I,V.get(I.texture).__webglTexture,V.get(I.depthTexture).__webglTexture);let lt=I.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(qe=!0);let it=V.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(it[j])?oe=it[j][ne]:oe=it[j],Oe=!0):Ae.isWebGL2&&I.samples>0&&v.useMultisampledRTT(I)===!1?oe=V.get(I).__webglMultisampledFramebuffer:Array.isArray(it)?oe=it[ne]:oe=it,E.copy(I.viewport),U.copy(I.scissor),N=I.scissorTest}else E.copy(ue).multiplyScalar($).floor(),U.copy(ce).multiplyScalar($).floor(),N=Se;if(he.bindFramebuffer(G.FRAMEBUFFER,oe)&&Ae.drawBuffers&&se&&he.drawBuffers(I,oe),he.viewport(E),he.scissor(U),he.setScissorTest(N),Oe){let Qe=V.get(I.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+j,Qe.__webglTexture,ne)}else if(qe){let Qe=V.get(I.texture),lt=j||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Qe.__webglTexture,ne||0,lt)}P=-1},this.readRenderTargetPixels=function(I,j,ne,se,oe,Oe,qe){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=V.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qe!==void 0&&(Ke=Ke[qe]),Ke){he.bindFramebuffer(G.FRAMEBUFFER,Ke);try{let Qe=I.texture,lt=Qe.format,it=Qe.type;if(lt!==Yn&&X.convert(lt)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let rt=it===po&&(ge.has("EXT_color_buffer_half_float")||Ae.isWebGL2&&ge.has("EXT_color_buffer_float"));if(it!==Ji&&X.convert(it)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_TYPE)&&!(it===Ai&&(Ae.isWebGL2||ge.has("OES_texture_float")||ge.has("WEBGL_color_buffer_float")))&&!rt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-se&&ne>=0&&ne<=I.height-oe&&G.readPixels(j,ne,se,oe,X.convert(lt),X.convert(it),Oe)}finally{let Qe=T!==null?V.get(T).__webglFramebuffer:null;he.bindFramebuffer(G.FRAMEBUFFER,Qe)}}},this.copyFramebufferToTexture=function(I,j,ne=0){let se=Math.pow(2,-ne),oe=Math.floor(j.image.width*se),Oe=Math.floor(j.image.height*se);v.setTexture2D(j,0),G.copyTexSubImage2D(G.TEXTURE_2D,ne,0,0,I.x,I.y,oe,Oe),he.unbindTexture()},this.copyTextureToTexture=function(I,j,ne,se=0){let oe=j.image.width,Oe=j.image.height,qe=X.convert(ne.format),Ke=X.convert(ne.type);v.setTexture2D(ne,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,ne.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,ne.unpackAlignment),j.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,se,I.x,I.y,oe,Oe,qe,Ke,j.image.data):j.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,se,I.x,I.y,j.mipmaps[0].width,j.mipmaps[0].height,qe,j.mipmaps[0].data):G.texSubImage2D(G.TEXTURE_2D,se,I.x,I.y,qe,Ke,j.image),se===0&&ne.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),he.unbindTexture()},this.copyTextureToTexture3D=function(I,j,ne,se,oe=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Oe=I.max.x-I.min.x+1,qe=I.max.y-I.min.y+1,Ke=I.max.z-I.min.z+1,Qe=X.convert(se.format),lt=X.convert(se.type),it;if(se.isData3DTexture)v.setTexture3D(se,0),it=G.TEXTURE_3D;else if(se.isDataArrayTexture||se.isCompressedArrayTexture)v.setTexture2DArray(se,0),it=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,se.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,se.unpackAlignment);let rt=G.getParameter(G.UNPACK_ROW_LENGTH),Jt=G.getParameter(G.UNPACK_IMAGE_HEIGHT),On=G.getParameter(G.UNPACK_SKIP_PIXELS),cn=G.getParameter(G.UNPACK_SKIP_ROWS),_i=G.getParameter(G.UNPACK_SKIP_IMAGES),Gt=ne.isCompressedTexture?ne.mipmaps[oe]:ne.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,Gt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Gt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,I.min.x),G.pixelStorei(G.UNPACK_SKIP_ROWS,I.min.y),G.pixelStorei(G.UNPACK_SKIP_IMAGES,I.min.z),ne.isDataTexture||ne.isData3DTexture?G.texSubImage3D(it,oe,j.x,j.y,j.z,Oe,qe,Ke,Qe,lt,Gt.data):ne.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),G.compressedTexSubImage3D(it,oe,j.x,j.y,j.z,Oe,qe,Ke,Qe,Gt.data)):G.texSubImage3D(it,oe,j.x,j.y,j.z,Oe,qe,Ke,Qe,lt,Gt),G.pixelStorei(G.UNPACK_ROW_LENGTH,rt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Jt),G.pixelStorei(G.UNPACK_SKIP_PIXELS,On),G.pixelStorei(G.UNPACK_SKIP_ROWS,cn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,_i),oe===0&&se.generateMipmaps&&G.generateMipmap(it),he.unbindTexture()},this.initTexture=function(I){I.isCubeTexture?v.setTextureCube(I,0):I.isData3DTexture?v.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?v.setTexture2DArray(I,0):v.setTexture2D(I,0),he.unbindTexture()},this.resetState=function(){A=0,w=0,T=null,he.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Du?"display-p3":"srgb",t.unpackColorSpace=bt.workingColorSpace===mc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===St?Es:ep}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Es?St:rn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},tu=class extends yo{};tu.prototype.isWebGL1Renderer=!0;var qa=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},_r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Mn=new C,As=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array),r=Ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_o=class extends Cn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qs,jr=new C,er=new C,tr=new C,nr=new Ee,Qr=new Ee,fp=new ze,ga=new C,eo=new C,xa=new C,gd=new Ee,Tl=new Ee,xd=new Ee,Ya=class extends Et{constructor(e=new _o){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new Dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _r(t,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new As(n,3,0,!1)),Qs.setAttribute("uv",new As(n,2,3,!1))}this.geometry=Qs,this.material=e,this.center=new Ee(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),fp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-tr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;ya(ga.set(-.5,-.5,0),tr,o,er,i,r),ya(eo.set(.5,-.5,0),tr,o,er,i,r),ya(xa.set(.5,.5,0),tr,o,er,i,r),gd.set(0,0),Tl.set(1,0),xd.set(1,1);let a=e.ray.intersectTriangle(ga,eo,xa,!1,jr);if(a===null&&(ya(eo.set(-.5,.5,0),tr,o,er,i,r),Tl.set(0,1),a=e.ray.intersectTriangle(ga,xa,eo,!1,jr),a===null))return;let c=e.ray.origin.distanceTo(jr);c<e.near||c>e.far||t.push({distance:c,point:jr.clone(),uv:En.getInterpolation(jr,ga,eo,xa,gd,Tl,xd,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ya(s,e,t,n,i,r){nr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Qr.x=r*nr.x-i*nr.y,Qr.y=i*nr.x+r*nr.y):Qr.copy(nr),s.copy(e),s.x+=Qr.x,s.y+=Qr.y,s.applyMatrix4(fp)}var yd=new C,_d=new It,vd=new It,h1=new C,Md=new ze,_a=new C,wl=new Tn,bd=new ze,Al=new Li,$a=class extends Zt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sf,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_a),this.boundingBox.expandByPoint(_a)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_a),this.boundingSphere.expandByPoint(_a)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wl.copy(this.boundingSphere),wl.applyMatrix4(i),e.ray.intersectsSphere(wl)!==!1&&(bd.copy(i).invert(),Al.copy(e.ray).applyMatrix4(bd),!(this.boundingBox!==null&&Al.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Al)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new It,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===sf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===F0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;_d.fromBufferAttribute(i.attributes.skinIndex,e),vd.fromBufferAttribute(i.attributes.skinWeight,e),yd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=vd.getComponent(r);if(o!==0){let a=_d.getComponent(r);Md.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(h1.copy(yd).applyMatrix4(Md),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},vo=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},nu=class extends dn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=tn,h=tn,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sd=new ze,f1=new ze,Za=class s{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:f1;Sd.multiplyMatrices(a,t[r]),Sd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new nu(t,e,e,Yn,Ai);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new vo),this.bones.push(o),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Rs=class extends Lt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ir=new ze,Ed=new ze,va=[],Td=new gt,d1=new ze,to=new Zt,no=new Tn,pi=class extends Zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,d1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),Td.copy(e.boundingBox).applyMatrix4(ir),this.boundingBox.union(Td)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),no.copy(e.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(no)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(n),e.ray.intersectsSphere(no)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ir),Ed.multiplyMatrices(n,ir),to.matrixWorld=Ed,to.raycast(e,va);for(let o=0,a=va.length;o<a;o++){let c=va[o];c.instanceId=r,c.object=this,t.push(c)}va.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Mo=class extends Cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wd=new C,Ad=new C,Rd=new ze,Rl=new Li,Ma=new Tn,vr=class extends Et{constructor(e=new Dt,t=new Mo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)wd.fromBufferAttribute(t,i-1),Ad.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=wd.distanceTo(Ad);e.setAttribute("lineDistance",new pt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(i),Ma.radius+=r,e.ray.intersectsSphere(Ma)===!1)return;Rd.copy(i).invert(),Rl.copy(e.ray).applyMatrix4(Rd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new C,h=new C,u=new C,f=new C,m=this.isLineSegments?2:1,g=n.index,d=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),_=Math.min(g.count,o.start+o.count);for(let x=p,M=_-1;x<M;x+=m){let A=g.getX(x),w=g.getX(x+1);if(l.fromBufferAttribute(d,A),h.fromBufferAttribute(d,w),Rl.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let P=e.ray.origin.distanceTo(f);P<e.near||P>e.far||t.push({distance:P,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let x=p,M=_-1;x<M;x+=m){if(l.fromBufferAttribute(d,x),h.fromBufferAttribute(d,x+1),Rl.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(f);w<e.near||w>e.far||t.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Cd=new C,Pd=new C,Ka=class extends vr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Cd.fromBufferAttribute(t,i),Pd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Cd.distanceTo(Pd);e.setAttribute("lineDistance",new pt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ja=class extends vr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},es=class extends Cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Id=new ze,iu=new Li,ba=new Tn,Sa=new C,Cs=class extends Et{constructor(e=new Dt,t=new es){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(i),ba.radius+=r,e.ray.intersectsSphere(ba)===!1)return;Id.copy(i).invert(),iu.copy(e.ray).applyMatrix4(Id);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=f,y=m;g<y;g++){let d=l.getX(g);Sa.fromBufferAttribute(u,d),Ld(Sa,d,c,i,e,t,this)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=f,y=m;g<y;g++)Sa.fromBufferAttribute(u,g),Ld(Sa,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ld(s,e,t,n,i,r,o){let a=iu.distanceSqToPoint(s);if(a<t){let c=new C;iu.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:o})}}var mi=class extends dn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,m=(o-h)/f;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Ee:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new C,i=[],r=[],o=[],a=new C,c=new ze;for(let m=0;m<=e;m++){let g=m/e;i[m]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(nn(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(nn(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],m*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},bo=class extends Kn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t){let n=t||new Ee,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,m=l-this.aY;c=f*h-m*u+this.aX,l=f*u+m*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},su=class extends bo{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ou(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,m*=h,i(o,a,f,m)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Ea=new C,Cl=new Ou,Pl=new Ou,Il=new Ou,ru=class extends Kn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Ea.subVectors(i[0],i[1]).add(i[0]),l=Ea);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Ea.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ea),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),m),y=Math.pow(u.distanceToSquared(f),m),d=Math.pow(f.distanceToSquared(h),m);y<1e-4&&(y=1),g<1e-4&&(g=y),d<1e-4&&(d=y),Cl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,y,d),Pl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,y,d),Il.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,y,d)}else this.curveType==="catmullrom"&&(Cl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Pl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Il.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Cl.calc(c),Pl.calc(c),Il.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dd(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function p1(s,e){let t=1-s;return t*t*e}function m1(s,e){return 2*(1-s)*s*e}function g1(s,e){return s*s*e}function lo(s,e,t,n){return p1(s,e)+m1(s,t)+g1(s,n)}function x1(s,e){let t=1-s;return t*t*t*e}function y1(s,e){let t=1-s;return 3*t*t*s*e}function _1(s,e){return 3*(1-s)*s*s*e}function v1(s,e){return s*s*s*e}function uo(s,e,t,n,i){return x1(s,e)+y1(s,t)+_1(s,n)+v1(s,i)}var ja=class extends Kn{constructor(e=new Ee,t=new Ee,n=new Ee,i=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ee){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(uo(e,i.x,r.x,o.x,a.x),uo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ou=class extends Kn{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(uo(e,i.x,r.x,o.x,a.x),uo(e,i.y,r.y,o.y,a.y),uo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qa=class extends Kn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},au=class extends Kn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends Kn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(lo(e,i.x,r.x,o.x),lo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cu=class extends Kn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(lo(e,i.x,r.x,o.x),lo(e,i.y,r.y,o.y),lo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tc=class extends Kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Dd(a,c.x,l.x,h.x,u.x),Dd(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ee().fromArray(i))}return this}},lu=Object.freeze({__proto__:null,ArcCurve:su,CatmullRomCurve3:ru,CubicBezierCurve:ja,CubicBezierCurve3:ou,EllipseCurve:bo,LineCurve:Qa,LineCurve3:au,QuadraticBezierCurve:ec,QuadraticBezierCurve3:cu,SplineCurve:tc}),uu=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new lu[i.type]().fromJSON(i))}return this}},nc=class extends uu{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Qa(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ec(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new ja(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i),new Ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new tc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new bo(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var kn=class s extends Dt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new C,h=new Ee;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let m=n+u/t*i;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jn=class s extends Dt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],m=[],g=0,y=[],d=n/2,p=0;_(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(m,2));function _(){let M=new C,A=new C,w=0,T=(t-e)/n;for(let P=0;P<=r;P++){let b=[],E=P/r,U=E*(t-e)+e;for(let N=0;N<=i;N++){let H=N/i,D=H*c+a,B=Math.sin(D),z=Math.cos(D);A.x=U*B,A.y=-E*n+d,A.z=U*z,u.push(A.x,A.y,A.z),M.set(B,T,z).normalize(),f.push(M.x,M.y,M.z),m.push(H,1-E),b.push(g++)}y.push(b)}for(let P=0;P<i;P++)for(let b=0;b<r;b++){let E=y[b][P],U=y[b+1][P],N=y[b+1][P+1],H=y[b][P+1];h.push(E,U,H),h.push(U,N,H),w+=6}l.addGroup(p,w,0),p+=w}function x(M){let A=g,w=new Ee,T=new C,P=0,b=M===!0?e:t,E=M===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,d*E,0),f.push(0,E,0),m.push(.5,.5),g++;let U=g;for(let N=0;N<=i;N++){let D=N/i*c+a,B=Math.cos(D),z=Math.sin(D);T.x=b*z,T.y=d*E,T.z=b*B,u.push(T.x,T.y,T.z),f.push(0,E,0),w.x=B*.5+.5,w.y=z*.5*E+.5,m.push(w.x,w.y),g++}for(let N=0;N<i;N++){let H=A+N,D=U+N;M===!0?h.push(D,D+1,H):h.push(D+1,D,H),P+=3}l.addGroup(p,P,M===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ai=class s extends Jn{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ic=class s extends Dt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let x=new C,M=new C,A=new C;for(let w=0;w<t.length;w+=3)m(t[w+0],x),m(t[w+1],M),m(t[w+2],A),c(x,M,A,_)}function c(_,x,M,A){let w=A+1,T=[];for(let P=0;P<=w;P++){T[P]=[];let b=_.clone().lerp(M,P/w),E=x.clone().lerp(M,P/w),U=w-P;for(let N=0;N<=U;N++)N===0&&P===w?T[P][N]=b:T[P][N]=b.clone().lerp(E,N/U)}for(let P=0;P<w;P++)for(let b=0;b<2*(w-P)-1;b++){let E=Math.floor(b/2);b%2===0?(f(T[P][E+1]),f(T[P+1][E]),f(T[P][E])):(f(T[P][E+1]),f(T[P+1][E+1]),f(T[P+1][E]))}}function l(_){let x=new C;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(_),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){let _=new C;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let M=d(_)/2/Math.PI+.5,A=p(_)/Math.PI+.5;o.push(M,1-A)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let x=o[_+0],M=o[_+2],A=o[_+4],w=Math.max(x,M,A),T=Math.min(x,M,A);w>.9&&T<.1&&(x<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function m(_,x){let M=_*3;x.x=e[M+0],x.y=e[M+1],x.z=e[M+2]}function g(){let _=new C,x=new C,M=new C,A=new C,w=new Ee,T=new Ee,P=new Ee;for(let b=0,E=0;b<r.length;b+=9,E+=6){_.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),M.set(r[b+6],r[b+7],r[b+8]),w.set(o[E+0],o[E+1]),T.set(o[E+2],o[E+3]),P.set(o[E+4],o[E+5]),A.copy(_).add(x).add(M).divideScalar(3);let U=d(A);y(w,E+0,_,U),y(T,E+2,x,U),y(P,E+4,M,U)}}function y(_,x,M,A){A<0&&_.x===1&&(o[x]=_.x-1),M.x===0&&M.z===0&&(o[x]=A/2/Math.PI+.5)}function d(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var ci=class extends nc{constructor(e){super(e),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new nc().fromJSON(i))}return this}},M1={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=dp(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,m;if(n&&(r=w1(s,e,r,t)),s.length>80*t){a=l=s[0],c=h=s[1];for(let g=t;g<i;g+=t)u=s[g],f=s[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);m=Math.max(l-a,h-c),m=m!==0?32767/m:0}return So(r,o,t,a,c,m,0),o}};function dp(s,e,t,n,i){let r,o;if(i===F1(s,e,t,n)>0)for(r=e;r<t;r+=n)o=Nd(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=Nd(r,s[r],s[r+1],o);return o&&xc(o,o.next)&&(To(o),o=o.next),o}function Ps(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(xc(t,t.next)||Wt(t.prev,t,t.next)===0)){if(To(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function So(s,e,t,n,i,r,o){if(!s)return;!o&&r&&I1(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?S1(s,n,i,r):b1(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),To(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=E1(Ps(s),e,t),So(s,e,t,n,i,r,2)):o===2&&T1(s,e,t,n,i,r):So(Ps(s),e,t,n,i,r,1);break}}}function b1(s){let e=s.prev,t=s,n=s.next;if(Wt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=i>r?i>o?i:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=m&&cr(i,a,r,c,o,l,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function S1(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Wt(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,m=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,y=a>c?a>l?a:l:c>l?c:l,d=h>u?h>f?h:f:u>f?u:f,p=hu(m,g,e,t,n),_=hu(y,d,e,t,n),x=s.prevZ,M=s.nextZ;for(;x&&x.z>=p&&M&&M.z<=_;){if(x.x>=m&&x.x<=y&&x.y>=g&&x.y<=d&&x!==i&&x!==o&&cr(a,h,c,u,l,f,x.x,x.y)&&Wt(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=m&&M.x<=y&&M.y>=g&&M.y<=d&&M!==i&&M!==o&&cr(a,h,c,u,l,f,M.x,M.y)&&Wt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=p;){if(x.x>=m&&x.x<=y&&x.y>=g&&x.y<=d&&x!==i&&x!==o&&cr(a,h,c,u,l,f,x.x,x.y)&&Wt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=_;){if(M.x>=m&&M.x<=y&&M.y>=g&&M.y<=d&&M!==i&&M!==o&&cr(a,h,c,u,l,f,M.x,M.y)&&Wt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function E1(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!xc(i,r)&&pp(i,n,n.next,r)&&Eo(i,r)&&Eo(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),To(n),To(n.next),n=s=r),n=n.next}while(n!==s);return Ps(n)}function T1(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&N1(o,a)){let c=mp(o,a);o=Ps(o,o.next),c=Ps(c,c.next),So(o,e,t,n,i,r,0),So(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function w1(s,e,t,n){let i=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=dp(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(D1(l));for(i.sort(A1),r=0;r<i.length;r++)t=R1(i[r],t);return t}function A1(s,e){return s.x-e.x}function R1(s,e){let t=C1(s,e);if(!t)return e;let n=mp(t,s);return Ps(n,n.next),Ps(t,t.next)}function C1(s,e){let t=e,n=-1/0,i,r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,i=t.x<t.next.x?t:t.next,f===r))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,u;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&cr(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Eo(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&P1(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function P1(s,e){return Wt(s.prev,s,e.prev)<0&&Wt(e.next,s,s.next)<0}function I1(s,e,t,n){let i=s;do i.z===0&&(i.z=hu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,L1(i)}function L1(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function hu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function D1(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function cr(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function N1(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!U1(s,e)&&(Eo(s,e)&&Eo(e,s)&&O1(s,e)&&(Wt(s.prev,s,e.prev)||Wt(s,e.prev,e))||xc(s,e)&&Wt(s.prev,s,s.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function xc(s,e){return s.x===e.x&&s.y===e.y}function pp(s,e,t,n){let i=wa(Wt(s,e,t)),r=wa(Wt(s,e,n)),o=wa(Wt(t,n,s)),a=wa(Wt(t,n,e));return!!(i!==r&&o!==a||i===0&&Ta(s,t,e)||r===0&&Ta(s,n,e)||o===0&&Ta(t,s,n)||a===0&&Ta(t,e,n))}function Ta(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function wa(s){return s>0?1:s<0?-1:0}function U1(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&pp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Eo(s,e){return Wt(s.prev,s,s.next)<0?Wt(s,e,s.next)>=0&&Wt(s,s.prev,e)>=0:Wt(s,e,s.prev)<0||Wt(s,s.next,e)<0}function O1(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function mp(s,e){let t=new fu(s.i,s.x,s.y),n=new fu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nd(s,e,t,n){let i=new fu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function To(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function fu(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function F1(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var ji=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Ud(e),Od(n,e);let o=e.length;t.forEach(Ud);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Od(n,t[c]);let a=M1.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ud(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Od(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var wo=class s extends Dt{constructor(e=new ci([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new pt(i,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:B1,x,M=!1,A,w,T,P;p&&(x=p.getSpacedPoints(h),M=!0,f=!1,A=p.computeFrenetFrames(h,!1),w=new C,T=new C,P=new C),f||(d=0,m=0,g=0,y=0);let b=a.extractPoints(l),E=b.shape,U=b.holes;if(!ji.isClockWise(E)){E=E.reverse();for(let G=0,Te=U.length;G<Te;G++){let ge=U[G];ji.isClockWise(ge)&&(U[G]=ge.reverse())}}let H=ji.triangulateShape(E,U),D=E;for(let G=0,Te=U.length;G<Te;G++){let ge=U[G];E=E.concat(ge)}function B(G,Te,ge){return Te||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(Te,ge)}let z=E.length,$=H.length;function te(G,Te,ge){let Ae,he,Ne,V=G.x-Te.x,v=G.y-Te.y,S=ge.x-G.x,F=ge.y-G.y,q=V*V+v*v,K=V*F-v*S;if(Math.abs(K)>Number.EPSILON){let ee=Math.sqrt(q),we=Math.sqrt(S*S+F*F),k=Te.x-v/ee,fe=Te.y+V/ee,ie=ge.x-F/we,_e=ge.y+S/we,le=((ie-k)*F-(_e-fe)*S)/(V*F-v*S);Ae=k+V*le-G.x,he=fe+v*le-G.y;let Be=Ae*Ae+he*he;if(Be<=2)return new Ee(Ae,he);Ne=Math.sqrt(Be/2)}else{let ee=!1;V>Number.EPSILON?S>Number.EPSILON&&(ee=!0):V<-Number.EPSILON?S<-Number.EPSILON&&(ee=!0):Math.sign(v)===Math.sign(F)&&(ee=!0),ee?(Ae=-v,he=V,Ne=Math.sqrt(q)):(Ae=V,he=v,Ne=Math.sqrt(q/2))}return new Ee(Ae/Ne,he/Ne)}let Y=[];for(let G=0,Te=D.length,ge=Te-1,Ae=G+1;G<Te;G++,ge++,Ae++)ge===Te&&(ge=0),Ae===Te&&(Ae=0),Y[G]=te(D[G],D[ge],D[Ae]);let ue=[],ce,Se=Y.concat();for(let G=0,Te=U.length;G<Te;G++){let ge=U[G];ce=[];for(let Ae=0,he=ge.length,Ne=he-1,V=Ae+1;Ae<he;Ae++,Ne++,V++)Ne===he&&(Ne=0),V===he&&(V=0),ce[Ae]=te(ge[Ae],ge[Ne],ge[V]);ue.push(ce),Se=Se.concat(ce)}for(let G=0;G<d;G++){let Te=G/d,ge=m*Math.cos(Te*Math.PI/2),Ae=g*Math.sin(Te*Math.PI/2)+y;for(let he=0,Ne=D.length;he<Ne;he++){let V=B(D[he],Y[he],Ae);Ie(V.x,V.y,-ge)}for(let he=0,Ne=U.length;he<Ne;he++){let V=U[he];ce=ue[he];for(let v=0,S=V.length;v<S;v++){let F=B(V[v],ce[v],Ae);Ie(F.x,F.y,-ge)}}}let ae=g+y;for(let G=0;G<z;G++){let Te=f?B(E[G],Se[G],ae):E[G];M?(T.copy(A.normals[0]).multiplyScalar(Te.x),w.copy(A.binormals[0]).multiplyScalar(Te.y),P.copy(x[0]).add(T).add(w),Ie(P.x,P.y,P.z)):Ie(Te.x,Te.y,0)}for(let G=1;G<=h;G++)for(let Te=0;Te<z;Te++){let ge=f?B(E[Te],Se[Te],ae):E[Te];M?(T.copy(A.normals[G]).multiplyScalar(ge.x),w.copy(A.binormals[G]).multiplyScalar(ge.y),P.copy(x[G]).add(T).add(w),Ie(P.x,P.y,P.z)):Ie(ge.x,ge.y,u/h*G)}for(let G=d-1;G>=0;G--){let Te=G/d,ge=m*Math.cos(Te*Math.PI/2),Ae=g*Math.sin(Te*Math.PI/2)+y;for(let he=0,Ne=D.length;he<Ne;he++){let V=B(D[he],Y[he],Ae);Ie(V.x,V.y,u+ge)}for(let he=0,Ne=U.length;he<Ne;he++){let V=U[he];ce=ue[he];for(let v=0,S=V.length;v<S;v++){let F=B(V[v],ce[v],Ae);M?Ie(F.x,F.y+x[h-1].y,x[h-1].x+ge):Ie(F.x,F.y,u+ge)}}}me(),Ce();function me(){let G=i.length/3;if(f){let Te=0,ge=z*Te;for(let Ae=0;Ae<$;Ae++){let he=H[Ae];Pe(he[2]+ge,he[1]+ge,he[0]+ge)}Te=h+d*2,ge=z*Te;for(let Ae=0;Ae<$;Ae++){let he=H[Ae];Pe(he[0]+ge,he[1]+ge,he[2]+ge)}}else{for(let Te=0;Te<$;Te++){let ge=H[Te];Pe(ge[2],ge[1],ge[0])}for(let Te=0;Te<$;Te++){let ge=H[Te];Pe(ge[0]+z*h,ge[1]+z*h,ge[2]+z*h)}}n.addGroup(G,i.length/3-G,0)}function Ce(){let G=i.length/3,Te=0;De(D,Te),Te+=D.length;for(let ge=0,Ae=U.length;ge<Ae;ge++){let he=U[ge];De(he,Te),Te+=he.length}n.addGroup(G,i.length/3-G,1)}function De(G,Te){let ge=G.length;for(;--ge>=0;){let Ae=ge,he=ge-1;he<0&&(he=G.length-1);for(let Ne=0,V=h+d*2;Ne<V;Ne++){let v=z*Ne,S=z*(Ne+1),F=Te+Ae+v,q=Te+he+v,K=Te+he+S,ee=Te+Ae+S;Ue(F,q,K,ee)}}}function Ie(G,Te,ge){c.push(G),c.push(Te),c.push(ge)}function Pe(G,Te,ge){be(G),be(Te),be(ge);let Ae=i.length/3,he=_.generateTopUV(n,i,Ae-3,Ae-2,Ae-1);He(he[0]),He(he[1]),He(he[2])}function Ue(G,Te,ge,Ae){be(G),be(Te),be(Ae),be(Te),be(ge),be(Ae);let he=i.length/3,Ne=_.generateSideWallUV(n,i,he-6,he-3,he-2,he-1);He(Ne[0]),He(Ne[1]),He(Ne[3]),He(Ne[1]),He(Ne[2]),He(Ne[3])}function be(G){i.push(c[G*3+0]),i.push(c[G*3+1]),i.push(c[G*3+2])}function He(G){r.push(G.x),r.push(G.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return z1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new lu[i.type]().fromJSON(i)),new s(n,e.options)}},B1={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new Ee(r,o),new Ee(a,c),new Ee(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],m=e[i*3+1],g=e[i*3+2],y=e[r*3],d=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ee(o,1-c),new Ee(l,1-u),new Ee(f,1-g),new Ee(y,1-p)]:[new Ee(a,1-c),new Ee(h,1-u),new Ee(m,1-g),new Ee(d,1-p)]}};function z1(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Is=class s extends ic{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},sc=class s extends ic{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Mr=class s extends Dt{constructor(e=new ci([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new pt(i,3)),this.setAttribute("normal",new pt(r,3)),this.setAttribute("uv",new pt(o,2));function l(h){let u=i.length/3,f=h.extractPoints(t),m=f.shape,g=f.holes;ji.isClockWise(m)===!1&&(m=m.reverse());for(let d=0,p=g.length;d<p;d++){let _=g[d];ji.isClockWise(_)===!0&&(g[d]=_.reverse())}let y=ji.triangulateShape(m,g);for(let d=0,p=g.length;d<p;d++){let _=g[d];m=m.concat(_)}for(let d=0,p=m.length;d<p;d++){let _=m[d];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let d=0,p=y.length;d<p;d++){let _=y[d],x=_[0]+u,M=_[1]+u,A=_[2]+u;n.push(x,M,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return H1(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function H1(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var At=class s extends Dt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new C,f=new C,m=[],g=[],y=[],d=[];for(let p=0;p<=n;p++){let _=[],x=p/n,M=0;p===0&&o===0?M=.5/t:p===n&&c===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){let w=A/t;u.x=-e*Math.cos(i+w*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(i+w*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),d.push(w+M,1-x),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let x=h[p][_+1],M=h[p][_],A=h[p+1][_],w=h[p+1][_+1];(p!==0||o>0)&&m.push(x,M,w),(p!==n-1||c<Math.PI)&&m.push(M,A,w)}this.setIndex(m),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(y,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wn=class s extends Dt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new C,u=new C,f=new C;for(let m=0;m<=n;m++)for(let g=0;g<=i;g++){let y=g/i*r,d=m/n*Math.PI*2;u.x=(e+t*Math.cos(d))*Math.cos(y),u.y=(e+t*Math.cos(d))*Math.sin(y),u.z=t*Math.sin(d),a.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){let y=(i+1)*m+g-1,d=(i+1)*(m-1)+g-1,p=(i+1)*(m-1)+g,_=(i+1)*m+g;o.push(y,d,_),o.push(d,p,_)}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var In=class extends Cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tp,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jn=class extends In{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Aa(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function k1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function V1(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Fd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function gp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var ts=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},du=class extends ts{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sr,endingEnd:sr}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case rr:r=e,a=2*t-n;break;case Ia:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rr:o=e,c=2*n-t;break;case Ia:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(i-t),y=g*g,d=y*g,p=-f*d+2*f*y-f*g,_=(1+f)*d+(-1.5-2*f)*y+(-.5+f)*g+1,x=(-1-m)*d+(1.5+m)*y+.5*g,M=m*d-m*y;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+_*o[l+A]+x*o[c+A]+M*o[u+A];return r}},rc=class extends ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},pu=class extends ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Qn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new du(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case Ts:t=this.InterpolantFactoryMethodLinear;break;case nl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Ts;case this.InterpolantFactoryMethodSmooth:return nl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&k1(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===nl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,f=u-n,m=u+n;for(let g=0;g!==n;++g){let y=t[u+g];if(y!==t[f+g]||y!==t[m+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let m=0;m!==n;++m)t[f+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Ts;var ns=class extends Qn{};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=mr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Qn{};oc.prototype.ValueTypeName="color";var Ni=class extends Qn{};Ni.prototype.ValueTypeName="number";var mu=class extends ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ft.slerpFlat(r,0,o,l-a,o,l,c);return r}},gi=class extends Qn{InterpolantFactoryMethodLinear(e){return new mu(this.times,this.values,this.getValueSize(),e)}};gi.prototype.ValueTypeName="quaternion";gi.prototype.DefaultInterpolation=Ts;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Qn{};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=mr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Qn{};Ui.prototype.ValueTypeName="vector";var br=class{constructor(e,t=-1,n,i=Lu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Zn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(W1(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Qn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=V1(c);c=Fd(c,1,h),l=Fd(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ni(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,m,g,y){if(m.length!==0){let d=[],p=[];gp(m,d,p,g),d.length!==0&&y.push(new u(f,d,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let m={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let y=0;y<f[g].morphTargets.length;y++)m[f[g].morphTargets[y]]=-1;for(let y in m){let d=[],p=[];for(let _=0;_!==f[g].morphTargets.length;++_){let x=f[g];d.push(x.time),p.push(x.morphTarget===y?1:0)}i.push(new Ni(".morphTargetInfluence["+y+"]",d,p))}c=m.length*o}else{let m=".bones["+t[u].name+"]";n(Ui,m+".position",f,"pos",i),n(gi,m+".quaternion",f,"rot",i),n(Ui,m+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function G1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ni;case"vector":case"vector2":case"vector3":case"vector4":return Ui;case"color":return oc;case"quaternion":return gi;case"bool":case"boolean":return ns;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function W1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=G1(s.type);if(s.times===void 0){let t=[],n=[];gp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var $i={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},gu=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let m=l[u],g=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},X1=new gu,Oi=class{constructor(e){this.manager=e!==void 0?e:X1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ti={},xu=class extends Error{constructor(e,t){super(e),this.response=t}},Ao=class extends Oi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=$i.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ti[e]!==void 0){Ti[e].push({onLoad:t,onProgress:n,onError:i});return}Ti[e]=[],Ti[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ti[e],u=l.body.getReader(),f=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),m=f?parseInt(f):0,g=m!==0,y=0,d=new ReadableStream({start(p){_();function _(){u.read().then(({done:x,value:M})=>{if(x)p.close();else{y+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:m});for(let w=0,T=h.length;w<T;w++){let P=h[w];P.onProgress&&P.onProgress(A)}p.enqueue(M),_()}})}}});return new Response(d)}else throw new xu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(f);return l.arrayBuffer().then(g=>m.decode(g))}}}).then(l=>{$i.add(e,l);let h=Ti[e];delete Ti[e];for(let u=0,f=h.length;u<f;u++){let m=h[u];m.onLoad&&m.onLoad(l)}}).catch(l=>{let h=Ti[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ti[e];for(let u=0,f=h.length;u<f;u++){let m=h[u];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var yu=class extends Oi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$i.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=mo("img");function c(){h(),$i.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var ac=class extends Oi{constructor(e){super(e)}load(e,t,n,i){let r=new dn,o=new yu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Sr=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},cc=class extends Sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ll=new ze,Bd=new C,zd=new C,Ro=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xo,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bd),zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zd),t.updateMatrixWorld(),Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_u=class extends Ro{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=gr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},lc=class extends Sr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new _u}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Hd=new ze,io=new C,Dl=new C,vu=class extends Ro{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new It(2,1,1,1),new It(0,1,1,1),new It(3,1,1,1),new It(1,1,1,1),new It(3,0,1,1),new It(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),io.setFromMatrixPosition(e.matrixWorld),n.position.copy(io),Dl.copy(n.position),Dl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Dl),n.updateMatrixWorld(),i.makeTranslation(-io.x,-io.y,-io.z),Hd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hd)}},Ln=class extends Sr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new vu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Mu=class extends Ro{constructor(){super(new yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Er=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Mu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ss=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var uc=class extends Oi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$i.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return $i.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),$i.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});$i.add(e,c),r.manager.itemStart(e)}};var bu=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Ft.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;Ft.multiplyQuaternionsFlat(e,o,e,t,e,n),Ft.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Fu="\\[\\]\\.:\\/",q1=new RegExp("["+Fu+"]","g"),Bu="[^"+Fu+"]",Y1="[^"+Fu.replace("\\.","")+"]",$1=/((?:WC+[\/:])*)/.source.replace("WC",Bu),Z1=/(WCOD+)?/.source.replace("WCOD",Y1),K1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bu),J1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bu),j1=new RegExp("^"+$1+Z1+K1+J1+"$"),Q1=["material","materials","bones","map"],Su=class{constructor(e,t,n){let i=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(q1,"")}static parseTrackName(e){let t=j1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Q1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Su;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Eu=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:sr,endingEnd:sr};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=q0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case $0:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Lu:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Y0;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Iu){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=rr,i.endingEnd=rr):(e?i.endingStart=this.zeroSlopeAtStart?rr:sr:i.endingStart=Ia,t?i.endingEnd=this.zeroSlopeAtEnd?rr:sr:i.endingEnd=Ia)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},eM=new Float32Array(1),hc=class extends Pi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let f=i[u],m=f.name,g=h[m];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,m));continue}let y=t&&t._propertyBindings[u].binding.parsedPath;g=new bu(Pt.create(n,m,y),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,m),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new rc(new Float32Array(2),new Float32Array(2),1,eM),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?br.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Lu),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new Eu(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?br.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var fc=class{constructor(e,t,n=0,i=1/0){this.ray=new Li(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new go,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Tu(e,this,n,t),n.sort(kd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Tu(e[i],this,n,t);return n.sort(kd),n}};function kd(s,e){return s.distance-e.distance}function Tu(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){let i=s.children;for(let r=0,o=i.length;r<o;r++)Tu(i[r],e,t,!0)}}var Vd=new C,Ra=new C,vn=class{constructor(e=new C,t=new C){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Vd.subVectors(e,this.start),Ra.subVectors(this.end,this.start);let n=Ra.dot(Ra),r=Ra.dot(Vd)/n;return t&&(r=nn(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wu);var Po=new C;function ei(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Po.copy(e),Po[n]=0,Po.normalize();let l=.5*o/(o+a),h=1-Po.angleTo(s)/c;return Math.sign(Po[t])===1?h*l:a/(o+a)+l+l*(1-h)}var yc=class extends Pn{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new C,c=new C,l=new C(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,g=new C,y=.5/i;for(let d=0,p=0;d<h.length;d+=3,p+=2)switch(a.fromArray(h,d),c.copy(a),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),h[d+0]=l.x*Math.sign(a.x)+c.x*r,h[d+1]=l.y*Math.sign(a.y)+c.y*r,h[d+2]=l.z*Math.sign(a.z)+c.z*r,u[d+0]=c.x,u[d+1]=c.y,u[d+2]=c.z,Math.floor(d/m)){case 0:g.set(1,0,0),f[p+0]=ei(g,c,"z","y",r,n),f[p+1]=1-ei(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),f[p+0]=1-ei(g,c,"z","y",r,n),f[p+1]=1-ei(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),f[p+0]=1-ei(g,c,"x","z",r,e),f[p+1]=ei(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[p+0]=1-ei(g,c,"x","z",r,e),f[p+1]=1-ei(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[p+0]=1-ei(g,c,"x","y",r,e),f[p+1]=1-ei(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),f[p+0]=ei(g,c,"x","y",r,e),f[p+1]=1-ei(g,c,"y","x",r,t);break}}};function Fi(s=1){let e=s>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function tM(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d")]}function Ls(s,e=[1,1]){let t=new mi(s);return t.colorSpace=St,t.wrapS=t.wrapT=Ci,t.repeat.set(...e),t.anisotropy=8,t}function xp({count:s=8,colors:e=["#b98a55","#7a5230"],seed:t=1,knots:n=.5,size:i=1024,joints:r=!0,tint:o=.6}={}){let[a,c]=tM(i,i),l=Fi(t),h=i/s,[u,f]=[new Ve(e[0]),new Ve(e[1])];for(let m=0;m<s;m++){let g=m*h,y=-l()*i;for(;y<i;){let d=r?i*(.45+l()*.6):i*2;r||(y=0);let p=u.clone().lerp(f,l()*o);c.fillStyle=`#${p.getHexString()}`,c.fillRect(y,g,d,h);for(let _=0;_<14;_++){let x=g+l()*h,M=1+l()*3,A=.004+l()*.01,w=l()*6;c.strokeStyle=`rgba(60,35,15,${.06+l()*.12})`,c.lineWidth=.6+l()*1.6,c.beginPath();for(let T=y;T<=y+d;T+=8)c.lineTo(T,x+Math.sin(T*A+w)*M);c.stroke()}if(l()<n){let _=y+l()*d,x=g+h*(.3+l()*.4),M=3+l()*6,A=c.createRadialGradient(_,x,0,_,x,M*2.2);A.addColorStop(0,"rgba(50,25,10,0.85)"),A.addColorStop(.4,"rgba(70,40,15,0.5)"),A.addColorStop(1,"rgba(70,40,15,0)"),c.fillStyle=A,c.beginPath(),c.ellipse(_,x,M*2.6,M*1.3,0,0,7),c.fill()}r&&(c.fillStyle="rgba(30,15,5,0.7)",c.fillRect(y,g,2,h)),y+=d}c.fillStyle="rgba(25,12,4,0.75)",c.fillRect(0,g,i,2.5),c.fillStyle="rgba(255,230,190,0.08)",c.fillRect(0,g+2.5,i,2)}return a}function Io(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d")]}var nM=s=>(s.wrapS=s.wrapT=_n,s);function zu(){let[s,e]=Io(512,512),t=Fi(11);e.fillStyle="#c9bca4",e.fillRect(0,0,512,512);for(let n=0;n<9e3;n++){let i=t();e.fillStyle=i<.5?`rgba(255,248,230,${.05+t()*.12})`:`rgba(110,95,70,${.04+t()*.1})`,e.fillRect(t()*512,t()*512,1.5+t()*2.5,1.5+t()*2.5)}return Ls(s)}var Hu=()=>Ls(xp({count:10,colors:["#9a6a3c","#5e3d22"],seed:7,knots:.25,size:512,tint:.8}));function yp(){let[s,e]=Io(512,512);e.fillStyle="#f1ead9",e.beginPath(),e.arc(256,256,256,0,7),e.fill(),e.strokeStyle="#2a2018",e.lineWidth=5,e.beginPath(),e.arc(256,256,236,0,7),e.stroke(),e.fillStyle="#1c1612",e.font="bold 62px Georgia, serif",e.textAlign="center",e.textBaseline="middle";for(let t=1;t<=12;t++){let n=t/12*Math.PI*2;e.fillText(String(t),256+Math.sin(n)*186,256-Math.cos(n)*186)}for(let t=0;t<60;t++){let n=t/60*Math.PI*2,i=t%5?226:218;e.lineWidth=t%5?2:5,e.beginPath(),e.moveTo(256+Math.sin(n)*i,256-Math.cos(n)*i),e.lineTo(256+Math.sin(n)*234,256-Math.cos(n)*234),e.stroke()}return nM(Ls(s))}function _p(){let[s,e]=Io(128,128);e.fillStyle="#d9b77c",e.fillRect(0,0,128,128),e.strokeStyle="rgba(120,84,40,0.55)",e.lineWidth=2;for(let t=-128;t<256;t+=10)e.beginPath(),e.moveTo(t,0),e.lineTo(t+128,128),e.stroke(),e.beginPath(),e.moveTo(t+128,0),e.lineTo(t,128),e.stroke();e.strokeStyle="rgba(255,240,200,0.35)";for(let t=0;t<128;t+=10)e.beginPath(),e.moveTo(0,t),e.lineTo(128,t),e.stroke();return Ls(s)}function vp(){let[s,e]=Io(64,256);e.fillStyle="#c9c6b8",e.fillRect(0,0,64,256);for(let t=0;t<256;t+=8)e.fillStyle="rgba(70,66,56,0.28)",e.fillRect(0,t+6,64,2),e.fillStyle="rgba(255,255,250,0.2)",e.fillRect(0,t,64,2);return Ls(s)}function Mp(){let[s,e]=Io(64,64);for(let t=0;t<4;t++)for(let n=0;n<4;n++)e.fillStyle=(t+n)%2?"#f4f1e6":"#5c8a5a",e.fillRect(t*16,n*16,16,16);return Ls(s)}var iM="mp_livingroom",sM="The Living Room",je=-4.1,Nt=4.1,Tt=-2.8,ot=3.3,kt=.1,yt={x0:.7,x1:Nt,z0:Tt-kt,z1:.1},ut={x0:-1.2,x1:.3,h:2.05},xe={x0:-1.3,x1:1.4,z0:-5.9,z1:Tt-kt,floor:-.18,ceil:2.2},Fe={x:.3,z0:-3.85,z1:Tt-kt,rise:.19,run:.26,n:9,ceil:3.7},$e={z0:-1.15,z1:ot-.45,sill:.55,head:2.1,deep:.4},li={x0:je+.22,x1:je+.62,sill:.55,head:2.1},Nn=Fe.z0,zi={x0:.7+kt,x1:Nt+2.6,z0:Tt,z1:.1-kt,floor:0,ceil:2.4,head:2.1,open:[Nt-1.45,Nt-.2]},rs={x0:xe.x1+kt,x1:7.4,z0:-8.9,z1:Fe.z0-kt,floor:xe.floor,ceil:xe.floor+2.45,head:xe.floor+2.05,open:[-5.6,-4.15]},Ar=2.4,Bi=3.45,Dn=-1.5,Ds=3.1,Lo=3.3,bp=.14,rM={x0:je,x1:Nt,z0:xe.z0,z1:ot},vc=[-.5,.7,0],oM=[{name:"tree",label:"\u{1F384} Christmas tree",x:-1.6,y:1.5,z:-1.9,yaw:-Math.PI*.75},{name:"door",label:"\u{1F6AA} Sliding door",x:Nt-.6,y:1.3,z:1.7,yaw:Math.PI/2}],_c=s=>s<=Dn?Bi:Ar+(Bi-Ar)*(ot-s)/(ot-Dn),aM=(s,e)=>e>=xe.z1?_c(Math.min(e,ot)):s>=Fe.x&&e>=Fe.z0?Fe.ceil:xe.ceil,Do=(s,e)=>e<Nn?xe.floor:0,Sp=[{x0:je,x1:xe.x0,z0:xe.z0,z1:Tt},{x0:xe.x0,x1:ut.x0,z0:xe.z1,z1:Tt},{x0:ut.x1,x1:yt.x0,z0:xe.z1,z1:Tt},{...yt},{x0:xe.x1,x1:Nt,z0:xe.z0,z1:Fe.z0},{x0:Fe.x+Fe.n*Fe.run,x1:Nt,z0:Fe.z0,z1:Fe.z1}],cM={rooms:[{name:"Living room",color:"#d9cdb6",pts:[[je,Tt],[yt.x0,Tt],[yt.x0,yt.z1],[Nt,yt.z1],[Nt,ot],[je,ot]]},{name:"Mudroom (one step down)",color:"#b08a5e",pts:[[xe.x0,xe.z0],[xe.x1,xe.z0],[xe.x1,Nn],[xe.x0,Nn]]},{name:"Landing",color:"#d9cdb6",pts:[[xe.x0,Nn],[Fe.x,Nn],[Fe.x,xe.z1],[xe.x0,xe.z1]]},{name:"Kitchen (look in only)",color:"#8f8676",pts:[[zi.x0,zi.z0],[Nt,zi.z0],[Nt,zi.z1],[zi.x0,zi.z1]]},{name:"Dining room (look in only)",color:"#8f8676",pts:[[rs.x0,xe.z0],[Nt,xe.z0],[Nt,rs.z1],[rs.x0,rs.z1]]},{name:"Stairs",color:"#cfc6b3",pts:[[Fe.x,Fe.z0],[Fe.x+Fe.n*Fe.run,Fe.z0],[Fe.x+Fe.n*Fe.run,Fe.z1],[Fe.x,Fe.z1]]},{name:"Doorway",color:"#d9cdb6",pts:[[ut.x0,xe.z1],[ut.x1,xe.z1],[ut.x1,Tt],[ut.x0,Tt]]}],labels:[["Toy Alley",je+.37,1.2,!0],["TV wall",yt.x0+.5,-1.3,!0],["Mudroom",-.5,-5],["Landing",-.5,-3.4],["Stairs \u2197",1.5,-3.4],["Kitchen (Y)",2.3,-1.4],["Dining room (X) \u2192",2.6,-4.9],["Sliding door",Nt+.25,1.4,!0],["Bay window",je-.25,0,!0],["Gallery wall",-.3,ot+.25],["Front doors",xe.x0-.25,-5,!0]],origin:[je,Tt]};function Ep(s){let e=[],t=(R,O={})=>new In({color:R,roughness:.85,metalness:0,...O}),n=(R,O=2)=>new In({color:R,emissive:R,emissiveIntensity:O});function i(R,O,X=0,W=0,re=0,Z=s,{cast:de=!0,receive:J=!0}={}){let L=new Zt(R,O);return L.position.set(X,W,re),L.castShadow=de,L.receiveShadow=J,Z.add(L),L}let r=(R,O,X,W,re,Z,de,J=s,L)=>i(new Pn(R,O,X),W,re,Z,de,J,L),o=(R,O,X,W,re,Z,de,J=s,L)=>r(R,O,X,W,re,Z+O/2,de,J,L),a=(R,O,X,W,re,Z,de,J,L=.05)=>i(new yc(R,O,X,3,Math.min(L,R/2-.001,O/2-.001,X/2-.001)),W,re,Z+O/2,de,J),c=(R,O,X,W,re,Z,de,J,L=16,Q)=>i(new Jn(R,O,X,L),W,re,Z+X/2,de,J,Q),l=(R,O,X=0,W=0)=>{let re=new dt;return re.position.set(R,W,O),re.rotation.y=X,s.add(re),re},h=Fi(27),u={cast:!1},f=[],m=[],g=[],y=!1,d=new ze,p=new C;function _(R,O){return d.copy(R.at.matrixWorld).invert(),R.boxes.push({b:O,corners:[[O.x0,O.z0],[O.x1,O.z0],[O.x0,O.z1],[O.x1,O.z1]].map(([X,W])=>p.set(X,0,W).applyMatrix4(d).clone())}),O}function x(R,O,{fly:X=!0,drive:W=!0,under:re,flat:Z=!1}={}){let de={id:g.length+1,name:R,at:O,boxes:[],gone:!1};g.push(de),O.updateMatrixWorld(!0),de.lift=O.position.y-Do(O.position.x,O.position.z);let J=new gt().setFromObject(O);return Z||J.isEmpty()?(y&&le(de),O):(X&&_(de,f[f.push({x0:J.min.x,x1:J.max.x,z0:J.min.z,z1:J.max.z,y1:J.max.y,...re?{under:re}:{}})-1]),W&&_(de,m[m.push({x0:J.min.x,x1:J.max.x,z0:J.min.z,z1:J.max.z,...re?{under:re}:{}})-1]),W&&re&&O.traverse(L=>{if(!L.isMesh||L.isInstancedMesh)return;let Q=new gt().setFromObject(L);Q.min.y<Do(O.position.x,O.position.z)+.02&&Q.max.y>Do(O.position.x,O.position.z)+.04&&_(de,m[m.push({x0:Q.min.x,x1:Q.max.x,z0:Q.min.z,z1:Q.max.z})-1])}),y&&le(de),O)}function M(R,O,X=t(16777215,{roughness:.7})){let W=new pi(new Pn(1,1,1),X,R.length),re=new Et,Z=new Ve;return R.forEach(([de,J,L,Q,ye,pe,Me],We)=>{re.position.set(Q,ye,pe),re.scale.set(de,J,L),re.updateMatrix(),W.setMatrixAt(We,re.matrix),W.setColorAt(We,Z.set(Me))}),W.castShadow=!1,W.receiveShadow=!0,O.add(W),W}let A=()=>t(4925976,{roughness:.55}),w=zu(),T=Nt-je;w.repeat.set(T,ot-xe.z1),i(new wt(T,ot-xe.z1).rotateX(-Math.PI/2),t(14274752,{map:w,roughness:1}),0,0,(ot+xe.z1)/2,s,u);let P=zu();P.repeat.set(Fe.x-xe.x0,xe.z1-Nn),i(new wt(Fe.x-xe.x0,xe.z1-Nn).rotateX(-Math.PI/2),t(14274752,{map:P,roughness:1}),(xe.x0+Fe.x)/2,0,(Nn+xe.z1)/2,s,u);let b=t(11774098,{roughness:1}),E=Hu();E.repeat.set((xe.x1-xe.x0)/1.6,(Nn-xe.z0)/1.6),i(new wt(xe.x1-xe.x0,Nn-xe.z0).rotateX(-Math.PI/2),t(16777215,{map:E,roughness:.55}),(xe.x0+xe.x1)/2,xe.floor,(xe.z0+Nn)/2,s,u),r(Fe.x-xe.x0,-xe.floor,.02,b,(xe.x0+Fe.x)/2,xe.floor/2,Nn-.01,s,u),r(Fe.x-xe.x0,.035,.06,A(),(xe.x0+Fe.x)/2,0,Nn+.025,s,u),r(Fe.x-xe.x0,.035,.03,A(),(xe.x0+Fe.x)/2,xe.floor+.0175,Nn-.035,s,u);let U=t(15327695,{roughness:.95,side:Mt}),N=t(9345712,{roughness:.95,side:Mt}),H=t(4925976,{roughness:.55}),D=t(15986922,{roughness:.9,side:Mt,emissive:15986662,emissiveIntensity:.3});function B(R,O,X,W,{m:re=U,y0:Z=0,top:de=null,base:J=!0}={}){let L=[0,1];de===null&&(O-Dn)*(W-Dn)<0&&L.splice(1,0,(Dn-O)/(W-O));let Q=[],ye=[];for(let Me=0;Me<L.length-1;Me++){let We=R+(X-R)*L[Me],et=O+(W-O)*L[Me],Ze=R+(X-R)*L[Me+1],st=O+(W-O)*L[Me+1],ve=Q.length/3;Q.push(We,Z,et,Ze,Z,st,Ze,de??_c(st),st,We,de??_c(et),et),ye.push(ve,ve+1,ve+2,ve,ve+2,ve+3)}let pe=new Dt;if(pe.setAttribute("position",new pt(Q,3)),pe.setIndex(ye),pe.computeVertexNormals(),i(pe,re,0,0,0,s,u),J){let Me=Math.hypot(X-R,W-O),We=r(Me,.09,.024,H,(R+X)/2,Z+.045,(O+W)/2,s,u);We.rotation.y=Math.atan2(-(W-O),X-R)}}B(je,ot,je,$e.z1),B(je,$e.z0,je,Tt),B(je,$e.z1,je,$e.z0,{top:$e.sill}),B(je,$e.z1,je,$e.z0,{y0:$e.head,base:!1}),B(je,Tt,ut.x0,Tt),B(ut.x1,Tt,yt.x0,Tt),B(ut.x0,Tt,ut.x1,Tt,{y0:ut.h,base:!1}),B(yt.x0,Tt,yt.x0,yt.z1);{let[R,O]=zi.open;B(yt.x0,yt.z1,R,yt.z1),B(O,yt.z1,Nt,yt.z1),B(R,yt.z1,O,yt.z1,{y0:zi.head,base:!1})}B(Nt,yt.z1,Nt,ot),B(Nt,ot,li.x1,ot),B(li.x0,ot,je,ot),B(li.x1,ot,li.x0,ot,{top:li.sill}),B(li.x1,ot,li.x0,ot,{y0:li.head,base:!1});{let R=new Dt;R.setAttribute("position",new pt([je,Ar,ot,Nt,Ar,ot,Nt,Bi,Dn,je,Bi,Dn,Nt,Bi,Tt-kt,je,Bi,Tt-kt],3)),R.setIndex([0,1,2,0,2,3,3,2,4,3,4,5]),R.computeVertexNormals(),i(R,D,0,0,0,s,u)}for(let R of[ut.x0,ut.x1])r(.03,ut.h-xe.floor,kt+.02,H,R+(R===ut.x0?.015:-.015),(ut.h+xe.floor)/2,Tt-kt/2,s,u);r(ut.x1-ut.x0,.03,kt+.02,H,(ut.x0+ut.x1)/2,ut.h-.015,Tt-kt/2,s,u);for(let[R,O]of[[Tt+.012,0],[xe.z1-.012,xe.floor]]){for(let X of[ut.x0-.035,ut.x1+.035])r(.07,ut.h+.07-O,.02,H,X,(ut.h+.07+O)/2,R,s,u);r(ut.x1-ut.x0+.14,.07,.02,H,(ut.x0+ut.x1)/2,ut.h+.035,R,s,u)}let z={m:N,y0:xe.floor,top:xe.ceil},$=Fe.x+Fe.n*Fe.run,te=[];B(xe.x0,xe.z1,xe.x0,xe.z0,z),B(xe.x0,xe.z0,xe.x1,xe.z0,z);{let[R,O]=rs.open,X=rs.head,W=xe.x1;B(W,xe.z0,W,R,z),B(W,O,W,Fe.z0,z),B(W,R,W,O,{...z,y0:X,base:!1});for(let re of[R,O])r(kt+.02,X-xe.floor,.03,H,W+kt/2,(X+xe.floor)/2,re+(re===R?.015:-.015),s,u);r(kt+.02,.03,O-R,H,W+kt/2,X-.015,(R+O)/2,s,u);for(let re of[R-.035,O+.035])r(.02,X+.07-xe.floor,.07,H,W-.012,(X+.07+xe.floor)/2,re,s,u);r(.02,.07,O-R+.14,H,W-.012,X+.035,(R+O)/2,s,u)}B(xe.x0,xe.z1,ut.x0,xe.z1,z),B(ut.x0,xe.z1,ut.x1,xe.z1,{...z,y0:ut.h,base:!1}),B(ut.x1,xe.z1,$,xe.z1,{m:N,y0:0,top:Fe.ceil,base:!1});{let R=Fe,O=R.rise/R.run,X=L=>.9+(L-R.x)*O,W=rs.ceil,re=Math.min($,R.x+(W-.9)/O),Z=new ci([[xe.x1,xe.floor],[$,xe.floor],[$,W],[re,W],[xe.x1,X(xe.x1)]].map(([L,Q])=>new Ee(L,Q)));i(new Mr(Z),N,0,0,R.z0,s,u),B(xe.x1,R.z0,$,R.z0,{m:N,y0:W,top:R.ceil,base:!1});let de=Math.hypot(re-xe.x1,(re-xe.x1)*O),J=r(de,.04,.14,H,(xe.x1+re)/2,(X(xe.x1)+X(re))/2+.02,R.z0,s,u);J.rotation.z=Math.atan(O),te.push(xe.x1,X(xe.x1),re,W)}B(Fe.x,Fe.z0,xe.x1,Fe.z0,{m:N,y0:xe.ceil,top:Fe.ceil,base:!1}),B(Fe.x,Fe.z0,Fe.x,Fe.z1,{m:N,y0:xe.ceil,top:Fe.ceil,base:!1}),B($,Fe.z0,$,Fe.z1,{m:t(4014930,{roughness:1,side:Mt}),y0:0,top:Fe.ceil,base:!1});{let R=new ci([[xe.x0,xe.z0],[xe.x1,xe.z0],[xe.x1,Fe.z0],[Fe.x,Fe.z0],[Fe.x,xe.z1],[xe.x0,xe.z1]].map(([O,X])=>new Ee(O,-X)));i(new Mr(R).rotateX(-Math.PI/2),D,0,xe.ceil,0,s,u),i(new wt($-Fe.x,Fe.z1-Fe.z0).rotateX(Math.PI/2),D,(Fe.x+$)/2,Fe.ceil,(Fe.z0+Fe.z1)/2,s,u)}for(let R of Sp)m.push({...R,wall:!0});{let R=Fe,O=(R.z0+R.z1)/2,X=R.z1-R.z0;for(let Z=0;Z<R.n;Z++){let de=R.x+Z*R.run,J=Z*R.rise;r(R.run,J-xe.floor,X-.02,b,de+R.run/2,(J+xe.floor)/2,O),f.push({x0:de,x1:de+R.run,z0:R.z0,z1:R.z1,y1:J,name:"stairs"})}m.push({x0:R.x,x1:$,z0:R.z0,z1:R.z1});let W=Math.hypot(xe.x1-R.x,(xe.x1-R.x)/R.run*R.rise),re=r(W,.05,.05,H,(R.x+xe.x1)/2,.85+(xe.x1-R.x)/R.run*R.rise/2,R.z0+.03,s,u);re.rotation.z=Math.atan(R.rise/R.run),o(.08,.95-xe.floor,.08,H,R.x+.04,xe.floor,R.z0+.04),m.push({x0:R.x,x1:R.x+.08,z0:R.z0,z1:R.z0+.08})}let Y={x0:je,x1:yt.x0,z:Dn,w:bp,low:Ds,top:Lo};{let R=t(2890772,{roughness:.7}),O=t(1381653,{roughness:.45});r(Y.x1-Y.x0-.01,Lo-Ds,bp,R,(Y.x0+Y.x1)/2,(Ds+Lo)/2,Dn,s,u);for(let X of[je+.5,-1.45,yt.x0-.5])r(.06,Bi-Lo,.06,R,X,(Bi+Lo)/2,Dn,s,u);r(3.4,.025,.04,O,-1.3,Ds-.0125,Dn,s,u);for(let[X,W,re]of[[-2.7,1,.5],[-2,0,-.4],[-1.3,1,.3],[-.6,0,-.5],[.1,1,.4]]){let Z=new dt;Z.position.set(X,Ds-.1,Dn),Z.rotation.x=re,s.add(Z),c(.05,.035,.11,O,0,-.09,0,Z,14,u),W&&i(new kn(.045,14).rotateX(Math.PI/2),n(16769709,2.5),0,-.091,0,Z,{cast:!1,receive:!1})}}let ue=new cc(16773596,9076076,1.2);s.add(ue);let ce=new Er(16773340,1.3);ce.position.set(1.2,9,1.8),ce.target.position.set(0,0,-.6),s.add(ce,ce.target),Object.assign(ce.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:14}),ce.castShadow=!0,ce.shadow.mapSize.set(1024,1024),ce.shadow.bias=-5e-4,ce.shadow.normalBias=.02;for(let R of[-2.3,-.3]){let O=new Ln(16767392,5,7,1.5);O.position.set(R,Ds-.3,Dn+.2),s.add(O)}{let R=new Ln(16773341,3,5,1.5);R.position.set(-.3,xe.ceil-.25,-4.7),s.add(R),e.push(R),i(new At(.16,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2),n(16773590,1.2),-.3,xe.ceil,-4.7,s,{cast:!1,receive:!1})}let Se,ae,me;{let R=l(je+.65,-2.15),O=t(1526316,{roughness:.95});i(new kn(.62,32).rotateX(-Math.PI/2),t(7214112,{roughness:1}),0,.006,0,R,u),c(.05,.06,.5,t(4862494),0,0,0,R,10);let X=[[.62,.6,.3],[.52,.55,.68],[.42,.5,1.04],[.31,.45,1.36],[.2,.42,1.64]];for(let[L,Q,ye]of X)i(new ai(L,Q,16),O,0,ye+Q/2,0,R);let W=[16765803,16730698,5431418,5217279,16748504].map(L=>new Ve(L)),re=[],Z=[];for(let[L,[Q,ye,pe]]of X.entries())for(let Me=0;Me<44-L*7;Me++){let We=h()*Math.PI*2,et=.08+h()*.8,Ze=Q*(1-et)+.015;re.push([Math.sin(We)*Ze,pe+ye*et,Math.cos(We)*Ze]),Me%4===0&&Z.push([.05,.05,.05,Math.sin(We+.4)*(Ze+.01),pe+ye*et-.03,Math.cos(We+.4)*(Ze+.01),[14278115,12597547,15253578,15921386][Me%3+L%2]])}Se=new pi(new At(.021,6,4),new Xt({toneMapped:!1}),re.length);let de=new Et;re.forEach((L,Q)=>{de.position.set(...L),de.updateMatrix(),Se.setMatrixAt(Q,de.matrix),Se.setColorAt(Q,W[Q%W.length])}),Se.castShadow=Se.receiveShadow=!1,Se.raycast=()=>{},R.add(Se),ae=Se.instanceColor.array.slice(),M(Z,R,t(16777215,{roughness:.3,metalness:.4})).raycast=()=>{},i(new sc(.09),t(14673390,{roughness:.2,metalness:.8,emissive:10135224,emissiveIntensity:.6}),0,2.13,0,R,u).scale.set(1,1.25,.35),me=new Ln(16756936,1.8,3.2,1.6),me.position.set(.35,1.1,.45),R.add(me),x("Christmas tree",R,{under:.3})}let Ce=8223864,De=t(Ce,{roughness:1}),Ie=t(8947586,{roughness:1}),Pe=t(2366488,{roughness:.6}),Ue=1;function be(R,{arm:O=0,corner:X=0}={}){let W=new dt;for(let L of[-R/2+.1,0,R/2-.1])for(let Q of[-Ue/2+.1,Ue/2-.1])o(.1,.15,.1,Pe,L,0,Q,W);a(R,.2,Ue,De,0,.15,0,W,.04),a(R,.5,.26,De,0,.35,-Ue/2+.13,W,.08),O&&a(.22,.31,Ue,De,O*(R/2-.11),.35,0,W,.07),X&&a(.26,.5,Ue-.26,De,X*(R/2-.13),.35,.13,W,.08);let re=-R/2+(X<0?.26:O<0?.22:0),Z=R/2-(X>0?.26:O>0?.22:0),de=Math.max(1,Math.round((Z-re)/.85)),J=(Z-re)/de;for(let L=0;L<de;L++){let Q=re+J*(L+.5);a(J-.015,.15,Ue-.27,Ie,Q,.35,.13,W,.05);let ye=a(J-.08,.4,.2,Ie,Q+(h()-.5)*.06,.5,-Ue/2+.37,W,.08);ye.rotation.x=-.18-h()*.16,ye.rotation.z=(h()-.5)*.14}return W}let He=(R,O,X,W=0,re=0)=>(R.position.set(O,re,X),R.rotation.y=W,s.add(R),R);{let R=He(be(3.4,{arm:1,corner:-1}),je+.75+Ue/2,ot-1.7,Math.PI/2);for(let[X,W,re]of[[1.25,.02,.2],[.85,.12,-.3]]){let Z=a(.42,.42,.13,t(15328214,{roughness:1}),X,.5,W,R,.05);Z.rotation.x=-.35,Z.rotation.z=re}x("Couch (long run)",R,{under:.15}),x("Couch (short run)",He(be(1.65,{arm:-1}),je+.75+Ue+.825,ot-Ue/2,Math.PI),{under:.15});let O=l(je+.75+Ue+.45,ot-3.4+.475);for(let X of[-.35,.35])for(let W of[-.37,.37])o(.1,.15,.1,Pe,X,0,W,O);a(.9,.2,.95,De,0,.15,0,O,.04),a(.88,.15,.93,Ie,0,.35,0,O,.05),x("Couch (chaise)",O,{under:.15})}function G(R,O,X,W,re=!0,Z=!1){let de=Z?l((O+X)/2,ot-.07,Math.PI):l(je+.07,(O+X)/2,Math.PI/2),J=X-O,L=2.2;c(.012,.012,J+.1,t(1842204,{roughness:.4,metalness:.5}),0,0,0,de,8,u).rotation.z=Math.PI/2,de.children[0].position.set(0,L+.03,0);for(let[Q,ye,pe,Me]of W){let We=(ye-Q)*J,et=new wt(We,L-.04,Math.max(8,Math.round(We*26)),1),Ze=et.attributes.position;for(let st=0;st<Ze.count;st++)Ze.setZ(st,Math.sin(Ze.getX(st)*30)*.03);et.computeVertexNormals(),i(et,t(pe,{roughness:1,side:Mt,...Me?{transparent:!0,opacity:.86}:{}}),-((Q+ye)/2-.5)*J,.04+(L-.04)/2,0,de,u)}return re&&i(new wt(J-.1,1.5),t(1053724,{roughness:.3}),0,1.25,-.055,de,u),x(R,de,{drive:!1})}G("Bay window curtains",-1.4,ot-.25,[[0,.15,3816773],[.85,1,3816773]],!1);let Te,ge,Ae=0,he,Ne;{let R=je,O=je-$e.deep,X=t(15987180,{roughness:.5}),W=ve=>new Xt({color:ve}),re=W(10135748);for(let ve of[$e.z0,$e.z1])B(O,ve,R,ve,{y0:$e.sill,top:$e.head,base:!1});i(new wt($e.deep,$e.z1-$e.z0).rotateX(Math.PI/2),D,(O+R)/2,$e.head,($e.z0+$e.z1)/2,s,u),o($e.deep+.06,.04,$e.z1-$e.z0,X,(O+R)/2+.03,$e.sill-.04,($e.z0+$e.z1)/2,s,u);let Z=i(new wt($e.z1-$e.z0,$e.head-$e.sill).rotateY(Math.PI/2),new In({color:14674160,transparent:!0,opacity:.12,roughness:.05,metalness:.1,side:Mt,depthWrite:!1}),O,($e.sill+$e.head)/2,($e.z0+$e.z1)/2,s,u);Z.name="bay window glass";let de=4,J=($e.z1-$e.z0)/de;for(let ve=0;ve<=de;ve++)r(.05,$e.head-$e.sill,.06,X,O+.02,($e.sill+$e.head)/2,$e.z0+ve*J,s,u);for(let ve of[$e.sill+.02,$e.head-.02,$e.sill+($e.head-$e.sill)*.62])r(.05,.05,$e.z1-$e.z0,X,O+.02,ve,($e.z0+$e.z1)/2,s,u);let L=-.45,Q=($e.z0+$e.z1)/2;i(new wt(64,84).rotateX(-Math.PI/2),re,je-22,L,6,s,u),r(14,4,.3,W(3159615),je+7,L-2,ot+.15,s,u);{let ve=li,Ye=(ve.x0+ve.x1)/2;i(new wt(ve.x1-ve.x0,ve.head-ve.sill),new In({color:14674160,transparent:!0,opacity:.12,roughness:.05,side:Mt,depthWrite:!1}),Ye,(ve.sill+ve.head)/2,ot+.05,s,u).name="skinny window glass";for(let nt of[ve.x0,ve.x1])r(.05,ve.head-ve.sill,kt+.02,X,nt,(ve.sill+ve.head)/2,ot+.05,s,u);for(let nt of[ve.sill,ve.head,ve.sill+(ve.head-ve.sill)*.62])r(ve.x1-ve.x0,.05,kt+.02,X,Ye,nt,ot+.05,s,u)}i(new wt(5,70).rotateX(-Math.PI/2),W(7306132),je-15,L+.01,Q,s,u),r(.3,4,70,W(3159615),je-.15,L-2,Q,s,u);{let ve=[je-4,L,6],Ye=26,nt=new At(Ye,40,20,0,Math.PI*2,0,Math.PI/2),vt=[],Yt=new Ve,Vt=new Ve(1911368),Rn=new Ve(197900),Re=nt.attributes.position;for(let ne=0;ne<Re.count;ne++)Yt.copy(Vt).lerp(Rn,Math.min(1,Math.max(0,Re.getY(ne)/Ye)*1.6)),vt.push(Yt.r,Yt.g,Yt.b);nt.setAttribute("color",new pt(vt,3));let ke=i(nt,new Xt({vertexColors:!0,side:un,fog:!1,depthWrite:!1}),...ve,s,u);ke.renderOrder=-1,ke.raycast=()=>{};let Je=Fi(9),Xe=[];for(let ne=0;ne<220;ne++){let se=Je()*Math.PI*2,oe=.15+Je()*1.3,Oe=Ye-.5;Xe.push(ve[0]+Math.cos(se)*Math.cos(oe)*Oe,ve[1]+Math.sin(oe)*Oe,ve[2]+Math.sin(se)*Math.cos(oe)*Oe)}let tt=new Dt;tt.setAttribute("position",new pt(Xe,3));let Ht=new Cs(tt,new es({color:13621503,size:.09,transparent:!0,opacity:.6,depthWrite:!1}));Ht.raycast=()=>{},s.add(Ht);let I=new dt;I.position.set(je-21,3.7,Q-1.2),I.rotation.y=Math.PI/2,s.add(I);let j=(ne,se,oe={})=>new Xt({color:se,transparent:!0,depthWrite:!1,fog:!1,...oe});for(let[ne,se]of[[4.2,.07],[3,.12],[2.1,.22]])i(new kn(ne,40),j(ne,11453695,{opacity:se,blending:ho}),0,0,-.02,I,u);i(new kn(1.5,48),new Xt({color:16184031,fog:!1}),0,0,0,I,u);for(let[ne,se,oe]of[[-.45,.35,.32],[.35,-.2,.42],[.55,.6,.2],[-.2,-.65,.25],[-.75,-.1,.18]])i(new kn(oe,24),j(oe,13222829,{opacity:.55}),ne,se,.01,I,u);I.traverse(ne=>{ne.raycast=()=>{}})}let ye=Fi(77),pe=(ve,Ye,nt)=>{let vt=l(ve,Ye,ye()*6,L);c(.08,.1,nt*.2,W(2168591),0,0,0,vt,6,u);for(let Yt=0;Yt<3;Yt++){let Vt=nt*(.32-Yt*.08),Rn=nt*(.15+Yt*.25);i(new ai(Vt,nt*.4,9),W(860182),0,Rn+nt*.2,0,vt,u),i(new ai(Vt*.75,nt*.18,9),re,0,Rn+nt*.36,0,vt,u)}};for(let[ve,Ye,nt]of[[-9,-5.5,4.5],[-11,7.5,5.5],[-7.5,10,3.8],[-21,-13,6],[-21,13,6.5],[-13,-12,5],[-1.5,9.5,4.5],[-4.5,12,5.5]])pe(je+ve+3.6,Ye,nt);let Me=[],We=[16726843,3932010,5213183,16765503,16743136];for(let[ve,Ye,nt]of[[-11,8,2759962],[9.5,9,2304563],[22,7,2959910]]){let vt=l(je-20,ve,0,L);o(5,3.2,Ye,W(nt),0,0,0,vt,u),i(new Jn(.01,3.4,1.8,4,1).rotateY(Math.PI/4),re,0,3.2+.9,0,vt,u).scale.set(1,1,Ye/4.8);for(let Vt of[-Ye/3.2,Ye/3.2])r(.05,.85,1.1,W(16761962),2.52,1.7,Vt,vt,u);r(.05,1.9,.9,W(3810326),2.52,.95,0,vt,u),r(.12,.18,.12,W(16773312),2.6,2.2,.7,vt,u),i(new kn(.9,20).rotateY(Math.PI/2),new Xt({color:16767392,transparent:!0,opacity:.18,blending:ho,depthWrite:!1}),2.64,2.2,.7,vt,u);for(let Vt=0;Vt<=Math.round(Ye/.35);Vt++){let Rn=-Ye/2+Vt*Ye/Math.round(Ye/.35);Me.push([vt.position.x+2.6,L+3.15+Vt%2*-.06,ve+Rn])}for(let Vt=0;Vt<6;Vt++)Me.push([vt.position.x+2.6,L+3.15-Vt*.5,ve-Ye/2+.05],[vt.position.x+2.6,L+3.15-Vt*.5,ve+Ye/2-.05])}he=new pi(new At(.11,6,4),new Xt({toneMapped:!1}),Me.length);{let ve=new Et;Me.forEach((Ye,nt)=>{ve.position.set(...Ye),ve.updateMatrix(),he.setMatrixAt(nt,ve.matrix),he.setColorAt(nt,new Ve(We[nt%We.length]))})}he.raycast=()=>{},s.add(he),Ne=he.instanceColor.array.slice();{let ve=l(je-4.2,.3,-Math.PI/2,L),Ye=W(657930);i(new At(.42,18,12),re,0,.36,0,ve,u),i(new At(.31,18,12),re,0,.98,0,ve,u),i(new At(.22,18,12),re,0,1.43,0,ve,u);for(let vt of[-.08,.08])i(new At(.025,8,6),Ye,vt,1.48,.2,ve,u);for(let[vt,Yt]of[[.92,.3],[1.04,.29],[.6,.4]])i(new At(.03,8,6),Ye,0,vt,Yt,ve,u);let nt=i(new ai(.035,.22,10),W(10111506),0,1.42,.3,ve,u);nt.rotation.x=Math.PI/2;for(let vt of[-1,1]){let Yt=c(.014,.02,.6,W(2759954),vt*.28,1,0,ve,5,u);Yt.rotation.z=-vt*1}c(.17,.17,.03,Ye,0,1.6,0,ve,16,u),c(.12,.12,.22,Ye,0,1.62,0,ve,16,u),i(new wn(.2,.045,8,18).rotateX(Math.PI/2),W(8000025),0,1.24,0,ve,u),o(.08,.32,.03,W(8000025),.12,.92,.22,ve,u)}let et=3e3,Ze=new Float32Array(et*3);ge=new Float32Array(et);for(let ve=0;ve<et;ve++){let Ye=ve%4===3;Ze[ve*3]=Ye?je-5+ye()*9:je-.5-ye()*14,Ze[ve*3+1]=L+ye()*6,Ze[ve*3+2]=Ye?ot+.5+ye()*9:Q+(ye()-.5)*18,ge[ve]=.6+ye()*.7}let st=new Dt;st.setAttribute("position",new Lt(Ze,3)),Te=new Cs(st,new es({color:16777215,size:.07,transparent:!0,opacity:.9,depthWrite:!1})),Te.raycast=()=>{},Te.frustumCulled=!1,s.add(Te)}G("Curtain (by the gallery)",li.x0-.1,li.x1+.1,[[0,.3,3816773]],!1,!0);{let R=l(je+.22,Dn),O=t(9080726,{roughness:.4,metalness:.6}),X=Ds,W=2.28,re=W+.5,Z=(L,Q,ye=.004)=>{let pe=new C().subVectors(Q,L),Me=i(new Jn(ye,ye,pe.length(),5),O,(L.x+Q.x)/2,(L.y+Q.y)/2,(L.z+Q.z)/2,R,u);return Me.quaternion.setFromUnitVectors(new C(0,1,0),pe.normalize()),Me.name="cord",Me};for(let L of[0,2.1,4.2])Z(new C(Math.sin(L)*.12,W+.2,Math.cos(L)*.12),new C(0,re,0));Z(new C(0,re,0),new C(0,X-.04,0),.005),i(new wn(.022,.006,6,14),O,0,X-.03,0,R,u).name="cord",c(.008,.008,.03,O,0,X-.03,0,R,6,u).name="cord",i(new wn(.018,.005,6,12).rotateX(Math.PI/2),O,0,re,0,R,u).name="cord",i(new At(.13,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2),t(9212569,{roughness:.8}),0,W+.13,0,R).name="pot",o(.25,.012,.25,t(3877404,{roughness:1}),0,W+.12,0,R,u).name="pot";let de=[t(5081674,{roughness:.8}),t(12571552,{roughness:.8})],J=Fi(5);for(let L=0;L<16;L++){let Q=J()*6.28,ye=.08+J()*.16,pe=i(new Is(.05,0),de[L%3?0:1],Math.sin(Q)*ye,W+.13-J()*(ye*2.2),Math.cos(Q)*ye,R,u);pe.scale.set(1,.35,.8),pe.rotation.set(J()*3,J()*3,0)}x("Hanging plant",R,{drive:!1,under:1.85})}let V=-1.3,v=-Math.PI/2;{let R=l(yt.x0-.004,V,v);r(1.9,1.08,.05,t(855311,{roughness:.35}),0,1.56,.03,R),i(new wt(1.86,1.04),t(526604,{roughness:.12,metalness:.5}),0,1.56,.056,R,u),x("TV",R,{flat:!0})}let S;{let R=l(yt.x0-.24,V,v),O=t(1512986,{roughness:.5}),X=t(16777215,{map:_p(),roughness:.8});o(1.25,.04,.44,O,0,.83,0,R),o(1.15,.46,.4,O,0,.37,0,R),o(1.15,.03,.36,O,0,.15,0,R);for(let Z of[-.55,.55])for(let de of[-.17,.17])o(.05,.37,.05,O,Z,0,de,R);for(let Z of[-1,1])for(let[de,J]of[[-.085,.69],[.085,.69],[-.085,.51],[.085,.51]])i(new wt(.15,.16),X,Z*.37+de,J,.202,R,u);for(let Z of[.7,.5])r(.3,.17,.01,t(1973538,{roughness:.5}),0,Z,.204,R,u),i(new At(.014,8,6),t(657930,{metalness:.6,roughness:.3}),0,Z,.215,R,u);let W=.87;c(.1,.1,.03,O,-.42,W,0,R),c(.1,.1,.03,O,-.42,W+.22,0,R),c(.095,.095,.19,new In({color:4156415,emissive:2772479,emissiveIntensity:1.4,transparent:!0,opacity:.75,roughness:.1}),-.42,W+.03,0,R,20,u);for(let[Z,de]of[[-.45,16740272],[-.4,8052991],[-.43,11832575]])c(.012,.02,.08,n(de,1),Z,W+.035,(Z+.42)*2,R,6,u);S=new Ln(5995519,1.4,2.2,1.7),S.position.set(-.42,W+.15,.2),R.add(S),e.push(S),o(.12,.13,.12,t(16777215,{map:Mp(),roughness:.6}),-.04,W,.02,R),i(new ai(.04,.07,6),t(16777215),-.04,W+.165,.02,R,u);let re=o(.19,.16,.02,t(15987178,{roughness:.6}),.16,W,-.02,R);re.rotation.x=-.18,i(new wt(.11,.09),t(3493998,{roughness:.6}),0,0,.011,re,u),c(.05,.065,.13,t(14866114,{roughness:.8}),.4,W,-.03,R,14);for(let Z=0;Z<6;Z++)i(new Is(.035,0),t(5929574,{roughness:.9}),.4+(h()-.5)*.14,W+.17+h()*.12,-.03+(h()-.5)*.1,R,u);c(.03,.03,.08,t(14203048,{roughness:.2,transparent:!0,opacity:.8}),.3,W,.1,R,10,u),i(new ai(.03,.08,8),t(3107658),.22,W+.04,.12,R,u),x("TV console",R,{under:.15})}{let R=l(yt.x0-.006,V+.1,v);r(.6,.14,.012,t(14275782,{roughness:.5}),0,.17,.006,R,u);for(let O=0;O<9;O++)r(.56,.006,.004,t(5591626),0,.115+O*.014,.014,R,u);x("Wall register",R,{flat:!0})}{let R=l(yt.x0-.3,Tt+.32);c(.27,.24,.3,t(13616045,{roughness:1}),0,0,0,R,18),i(new At(.24,14,10),t(10133158,{roughness:1}),0,.36,0,R).scale.set(1,.75,1),x("Blanket basket",R)}{let R=l(yt.x0-.24,-.4,v),O=t(14674158,{transparent:!0,opacity:.45,roughness:.2});for(let[X,W]of[[0,15764090],[.2,9425860]])o(.4,.17,.3,O,0,X,0,R),o(.42,.025,.32,t(W,{roughness:.5}),0,X+.17,0,R),M(Array.from({length:10},(re,Z)=>[.05+h()*.04,.04,.05,(h()-.5)*.3,X+.03+Z%3*.04,(h()-.5)*.2,[15023678,3711337,3244750,16179294,16777215][Z%5]]),R);x("Lego bins",R)}{let R=l(yt.x0-.14,-.06);c(.08,.08,.3,t(15921904,{roughness:.4}),0,.05,0,R,14),i(new ai(.08,.14,14),t(14034984,{roughness:.4}),0,.42,0,R),c(.085,.085,.04,t(2842544,{roughness:.4}),0,.16,0,R,14);for(let W of[0,2.1,4.2])o(.02,.12,.09,t(14034984,{roughness:.4}),Math.sin(W)*.09,0,Math.cos(W)*.09,R).rotation.y=W+Math.PI/2;x("Toy rocket",R);let O=l(yt.x0-.2,.3,.25),X=t(1513242,{roughness:.6});o(.3,.02,.2,X,0,0,0,O);for(let[W,re,Z,de]of[[.3,.015,0,-.1],[.3,.015,0,.1],[.015,.2,-.15,0],[.015,.2,.15,0]])o(W,.26,re,X,Z,0,de,O);M([[.08,.06,.08,-.05,.06,0,9323693],[.07,.05,.07,.06,.05,.02,3711337]],O),x("Black bin",O)}let F=l((ut.x0+ut.x1)/2,Tt+.012);i(new Jn(.34,.34,.05,40).rotateX(Math.PI/2),[t(3022872,{roughness:.5,metalness:.3}),t(3022872),t(3022872)],0,2.55,.025,F,u),i(new wn(.31,.035,10,40),t(3811870,{roughness:.4,metalness:.4}),0,2.55,.05,F,u),i(new kn(.285,40),t(16777215,{map:yp(),roughness:.7}),0,2.55,.052,F,u);let q=(R,O)=>{let X=new dt;return X.position.set(0,2.55,.058),F.add(X),r(O,R,.006,t(1380621),0,R/2-.03,0,X,u),X},K=q(.15,.022),ee=q(.23,.014);x("Clock",F,{flat:!0});let we=(R,O,X,W,re,Z=.075,de=.115)=>{let J=l(O,X,W);r(Z,de,.008,t(16052970,{roughness:.5}),0,re,.004,J,u),r(.012,.03,.01,t(15131350),0,re,.01,J,u),x(R,J,{flat:!0})};we("Light switch",(ut.x1+yt.x0)/2,Tt+.004,0,1.15),we("Thermostat",yt.x0+.18,yt.z1+.004,0,1.5,.12,.09);{let R=l(-.35,ot-.006,Math.PI),O=Fi(41),X=[],W=[],re=[1776413,15921386,9080726,7031344,4156018,12170406,2763310,10129276],Z=[7307154,9400164,6980978,10259046,8022662,8884890,9793658,6714730,10721930];for(let de=-2.75;de<2.7;){let J=.2+O()*.1,L=1.36+O()*.12;for(let Q=0;Q<(O()<.75?2:3)&&L<1.95;Q++){let ye=Math.min(J,.14+O()*.12),pe=Math.min(2.04-L,ye*(O()<.6?1.3:.78));if(pe<.12)break;let Me=de+J/2+(O()-.5)*.04,We=re[Math.floor(O()*re.length)];X.push([ye,pe,.03,Me,L+pe/2,.015,We]),W.push([ye-.07,pe-.07,.004,Me,L+pe/2,.032,Z[Math.floor(O()*Z.length)]]),W.push([ye-.04,pe-.04,.002,Me,L+pe/2,.0305,15723229]),L+=pe+.05+O()*.05}de+=J+.05+O()*.06}M(X,R,t(16777215,{roughness:.5})),M(W,R,t(16777215,{roughness:.7})),x("Gallery wall",R,{flat:!0}),R.userData.frames=X.length}{let R=l(.18,ot-.3,Math.PI),O=t(1578778,{roughness:.5});o(.5,.03,.5,O,0,.55,0,R),o(.46,.02,.46,O,0,.2,0,R);for(let re of[-.22,.22])for(let Z of[-.22,.22])o(.04,.55,.04,O,re,0,Z,R);let X=t(9409688,{roughness:.5});c(.1,.12,.04,X,0,.58,0,R),c(.05,.1,.16,X,0,.62,0,R),c(.09,.05,.12,X,0,.78,0,R),c(.015,.015,.2,X,0,.9,0,R,8),i(new Jn(.2,.25,.3,24,1,!0),t(15129798,{roughness:1,side:Mt,emissive:16769446,emissiveIntensity:.35}),0,1.2,0,R);let W=new Ln(16768166,1.6,3,1.6);W.position.set(0,1.15,0),R.add(W),e.push(W),x("Lamp table",R,{under:.2})}{let R=l(1,ot-.2,Math.PI),O=t(14929832,{roughness:.7}),X=t(16052712,{roughness:.6}),W=t(10475716,{roughness:.6}),re=t(15758186,{roughness:.5});o(.8,.5,.34,X,0,.04,0,R);for(let Z of[-.37,.37])o(.04,.04,.3,O,Z,0,0,R);o(.84,.03,.36,O,0,.54,0,R),o(.3,.28,.02,W,-.2,.14,.175,R),r(.18,.12,.01,t(2763310,{roughness:.2}),-.2,.3,.19,R,u);for(let Z of[-.3,-.2,-.1])c(.018,.018,.02,re,Z,.47,.17,R,10,u).rotation.x=Math.PI/2;o(.28,.36,.02,X,.2,.1,.175,R),c(.06,.05,.05,t(13159632,{metalness:.5,roughness:.3}),.2,.57,.02,R,14),o(.8,.5,.02,O,0,.57,-.16,R),o(.84,.03,.2,O,0,.82,-.07,R),o(.84,.03,.22,O,0,1.07,-.06,R),o(.34,.2,.18,W,.22,.85,-.07,R),r(.16,.11,.01,t(2763310,{roughness:.2}),.18,.95,.025,R,u),M([[.06,.07,.06,-.28,.885,-.07,15758186],[.06,.07,.06,-.19,.885,-.07,5224649],[.06,.07,.06,-.1,.885,-.07,15909198],[.09,.05,.09,-.3,.595,.06,15228298],[.1,.06,.1,.33,.6,.06,5214176]],R),x("Play kitchen",R)}{let R=l(1.92,ot-.32,Math.PI),O=t(14034984,{roughness:.45});a(.52,.26,.34,O,0,.06,0,R,.08),o(.5,.03,.32,t(16053488,{roughness:.4}),0,.32,0,R);for(let X of[-.2,.2])c(.05,.05,.03,t(2236962),X,.02,.15,R,12).rotation.x=Math.PI/2,c(.015,.015,.46,t(12106946,{roughness:.4}),X,.35,-.12,R,8);o(.48,.1,.03,t(2845872,{roughness:.5}),0,.78,-.12,R),o(.5,.03,.05,O,0,.88,-.12,R),M([[.07,.07,.07,-.14,.385,.02,15902659],[.07,.07,.07,0,.385,.02,16049072],[.07,.07,.07,.14,.385,.02,8079914]],R),x("Ice-cream cart",R)}{let R=l(2.6,ot-.45,2.9);a(.3,.38,.14,t(5667402,{roughness:.9}),0,0,0,R,.05),a(.2,.16,.05,t(9080726,{roughness:.9}),0,.06,.09,R,.02),x("Backpack",R);let O=l(3.2,ot-.3),X=t(2763310,{roughness:.4,metalness:.5});for(let[re,Z,de,J]of[[.44,.01,0,-.15],[.44,.01,0,.15],[.01,.3,-.22,0],[.01,.3,.22,0]])o(re,.2,Z,X,de,0,J,O);M([[.14,.1,.12,-.1,.07,0,2845872],[.12,.14,.1,.08,.09,.04,15253578],[.1,.08,.1,.02,.2,-.05,14034984],[.16,.06,.1,-.05,.17,.06,16052712]],O),x("Wire basket of toys",O);let W=l(3.7,ot-.22);o(.46,.24,.3,t(15921386,{roughness:.5}),0,0,0,W),o(.48,.03,.32,t(5214176,{roughness:.5}),0,.24,0,W),x("Toy box",W)}{let R=l(Nt-.006,1.5,v),O=vp();O.repeat.set(1,6);let X=t(16777215,{map:O,roughness:.25,emissive:2763302,emissiveIntensity:.5});for(let W of[-.46,.46])i(new wt(.86,1.9),X,W,1,.012,R,u);for(let[W,re,Z,de]of[[1.96,.08,0,2.03],[1.96,.06,0,.03],[.08,2.05,-.94,1.025],[.08,2.05,.94,1.025],[.07,2,0,1]])r(W,re,.05,H,Z,de,.025,R,u);r(.02,.16,.03,t(1710618),-.08,1,.06,R,u),x("Sliding glass door",R,{flat:!0})}{let R=l(Nt-1.05,1.6);i(new wn(.27,.1,10,24).rotateX(Math.PI/2),t(7215152,{roughness:1}),0,.1,0,R).scale.set(1,1,.9),c(.26,.26,.06,t(7215152,{roughness:1}),0,0,0,R,20),a(.3,.07,.24,t(15313344,{roughness:1}),.02,.06,0,R,.03),x("Pet bed",R);let X=l(Nt-.3,1.8,Math.PI/2);o(.32,.008,.14,t(13616820,{roughness:.5}),0,0,0,X,u);for(let W=0;W<9;W++)o(.012,.01,.1,t(4867646),-.12+W*.03,0,0,X,u);x("Floor vent",X,{flat:!0})}{let R=je+.36,O=l(R-.05,.75);c(.16,.18,.05,t(2845872,{roughness:.4}),0,0,0,O,16),c(.025,.025,.62,t(15909198,{roughness:.4}),0,.05,0,O,8);for(let[de,J]of[14034984,15764480,3711337,3244750,13975436].entries()){let L=o(.3-de*.03,.03,.09,t(J,{roughness:.4}),de%2?.03:-.03,.14+de*.11,0,O);L.rotation.y=de*.9}x("Toy tower",O);let X=l(R+.05,1.45,.5),W=t(4165461,{roughness:1});i(new At(.16,12,8),W,0,.14,0,X).scale.set(1.3,.8,.9),i(new At(.08,10,8),W,.2,.26,0,X),i(new ai(.06,.24,8).rotateZ(Math.PI/2),W,-.28,.1,0,X),x("Dinosaur",X);let re=l(R,2.2);o(.42,.26,.32,t(14674158,{transparent:!0,opacity:.5,roughness:.2}),0,0,0,re),M(Array.from({length:8},(de,J)=>[.07+h()*.05,.07,.07,(h()-.5)*.28,.05+J%3*.06,(h()-.5)*.2,[15023678,3711337,3244750,16179294,13975436][J%5]]),re),x("Alley toy bin",re);let Z=l(R+.1,-.1);i(new At(.09,14,10),t(15226426,{roughness:.5}),0,.09,0,Z),x("Ball",Z)}let k=xe.floor;{let R=l(-.45,-4.75,0,k);o(.85,.008,1.5,t(15657696,{roughness:1}),0,0,0,R,u),o(.7,.009,1.3,t(14867920,{roughness:1}),0,0,0,R,u),x("Entry rug",R,{flat:!0});let O=l(-.35,xe.z0+.22,0,k);o(.9,.025,.36,t(1842206,{roughness:.6}),0,0,0,O),M([[.1,.09,.27,-.32,.07,0,15921386],[.1,.09,.27,-.2,.07,0,15921386],[.1,.08,.26,0,.065,0,9080726],[.1,.08,.26,.12,.065,0,9080726],[.09,.07,.2,.3,.06,.02,15228298],[.09,.07,.2,.4,.06,.02,15228298]],O),x("Shoe tray",O);let X=l(-.35,xe.z0+.006,0,k);r(1.3,.12,.025,t(9067051,{roughness:.6}),0,1.72,.0125,X,u),a(.42,.62,.16,t(15845842,{roughness:1}),-.35,1.06,.09,X,.07),a(.3,.46,.14,t(1973794,{roughness:.9}),.1,1.2,.08,X,.06),a(.2,.24,.08,t(2763312,{roughness:.9}),.42,1.3,.05,X,.03),x("Coat hooks",X,{flat:!0});let W=l(.75,-5.4,0,k);o(.3,.008,.12,t(3811868,{roughness:.5}),0,0,0,W,u),x("Mudroom vent",W,{flat:!0});let re=t(15921386,{roughness:.55}),Z=xe.x0+.012,de=2.05;for(let J of[-5.35,-4.6]){r(.03,de,.73,re,Z,k+de/2,J,s,u),r(.012,.36,.36,t(1711138,{roughness:.2}),Z+.012,k+1.55,J,s,u);let L=i(new wn(.11,.045,8,18).rotateY(Math.PI/2),t(3107642,{roughness:.9}),Z+.03,k+1.55,J,s,u);i(new wn(.11,.02,6,18).rotateY(Math.PI/2),t(13114922,{roughness:.6}),.03,0,0,L,u),i(new At(.02,8,6),t(1118481,{metalness:.6,roughness:.3}),Z+.035,k+1,J+(J<-5?.3:-.3),s,u)}r(.036,de+.08,.06,H,Z,k+de/2,-5.75,s,u),r(.036,de+.08,.06,H,Z,k+de/2,-4.2,s,u),r(.036,.08,1.6,H,Z,k+de+.04,-4.975,s,u);for(let J of[-3.52,-3.14]){r(.012,1.25,.2,t(1711658,{roughness:.15}),Z,1.25,J,s,u);for(let[L,Q,ye,pe]of[[1.37,.05,1.25,-.125],[1.37,.05,1.25,.125],[.05,.3,1.9,0],[.05,.3,.6,0]])r(.03,L,Q,H,Z,ye,J+pe,s,u)}r(.78,de,.03,t(10119732,{roughness:.5}),.9,k+de/2,xe.z0+.015,s,u),i(new At(.025,8,6),t(12098138,{metalness:.7,roughness:.3}),.6,k+1,xe.z0+.05,s,u)}{let R=t(2759184,{roughness:.6}),O=Re=>{let ke=Hu();return ke.repeat.set((Re.x1-Re.x0)/1.6,(Re.z1-Re.z0)/1.6),t(12099720,{map:ke,roughness:.55})},X=Re=>{i(new wt(Re.x1-Re.x0,Re.z1-Re.z0+kt).rotateX(-Math.PI/2),O(Re),(Re.x0+Re.x1)/2,Re.floor+.001,(Re.z0+Re.z1+kt)/2,s,u),i(new wt(Re.x1-Re.x0,Re.z1-Re.z0).rotateX(Math.PI/2),D,(Re.x0+Re.x1)/2,Re.ceil,(Re.z0+Re.z1)/2,s,u)},W=new Xt({colorWrite:!1,depthWrite:!1,side:Mt}),re=(Re,ke,Je,Xe)=>{i(Re,W,ke,Je,Xe,s,{cast:!1,receive:!1}).name="pane"},Z=zi,de=t(13225166,{roughness:.95,side:Mt}),J=(Z.z0+Z.z1)/2;X(Z),B(Z.x0,Z.z0,Z.x1,Z.z0,{m:de,top:Z.ceil}),B(Z.x1,Z.z0,Z.x1,Z.z1,{m:de,top:Z.ceil}),B(Z.x0,Z.z1,Z.x0,Z.z0,{m:de,top:Z.ceil}),B(Z.x1,Z.z1,Z.open[1],Z.z1,{m:de,top:Z.ceil}),B(Z.open[0],Z.z1,Z.x0,Z.z1,{m:de,top:Z.ceil}),B(Z.open[1],Z.z1,Z.open[0],Z.z1,{m:de,y0:Z.head,top:Z.ceil,base:!1});let L=(Z.open[0]+Z.open[1])/2+.3,Q=J+.05;i(new wt(2.4,2.1).rotateX(-Math.PI/2),t(9072462,{roughness:1}),L,.004,Q,s,u),o(1.15,.05,1.15,R,L,.88,Q),o(.3,.88,.3,R,L,0,Q),o(.8,.06,.8,R,L,0,Q);for(let Re of[-.48,.48])for(let ke of[-.48,.48])o(.06,.88,.06,R,L+Re,0,Q+ke);let ye=(Re,ke,Je)=>{let Xe=l(Re,ke,Je);for(let tt of[-.19,.19])for(let Ht of[-.19,.19])o(.04,.66,.04,R,tt,0,Ht,Xe);o(.42,.03,.42,R,0,.25,0,Xe),a(.42,.06,.42,t(14208438,{roughness:1}),0,.66,0,Xe,.02);for(let tt of[-.19,.19])o(.04,.5,.04,R,tt,.72,-.19,Xe);o(.42,.06,.03,R,0,1.16,-.19,Xe);for(let tt=0;tt<4;tt++)o(.035,.42,.02,R,-.12+tt*.08,.74,-.19,Xe)};ye(L-.3,Q-.72,0),ye(L+.3,Q-.72,0),ye(L-.3,Q+.72,Math.PI),ye(L+.3,Q+.72,Math.PI),ye(L-.72,Q,Math.PI/2),ye(L+.72,Q,-Math.PI/2),c(.04,.04,.1,t(15261900,{roughness:.3,transparent:!0,opacity:.8}),L,.93,Q,s,12,u);{let Re=L,ke=Q,Je=Z.ceil,Xe=t(1842206,{roughness:.5});c(.02,.02,.18,Xe,Re,Je-.18,ke,s,8,u),c(.13,.11,.12,Xe,Re,Je-.3,ke,s,16,u);for(let Ht=0;Ht<5;Ht++){let I=new dt;I.position.set(Re,Je-.26,ke),I.rotation.y=Ht/5*Math.PI*2+.3,s.add(I),r(.55,.012,.13,t(3023385,{roughness:.6}),.42,0,0,I,u)}i(new At(.1,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2),n(16773852,1.6),Re,Je-.32,ke,s,{cast:!1,receive:!1});let tt=new Ln(16773341,3.5,5,1.5);tt.position.set(Re,Je-.5,ke),s.add(tt),e.push(tt)}{let Re=t(15921386,{roughness:.5}),ke=t(2500138,{roughness:.25}),Je=Z.x0+.31,Xe=Z.z0+.95,tt=Z.z1-.25;o(.62,.88,tt-Xe,Re,Je,0,(Xe+tt)/2),o(.64,.04,tt-Xe+.02,ke,Je,.88,(Xe+tt)/2),o(.35,.75,tt-Xe,Re,Z.x0+.18,1.45,(Xe+tt)/2);for(let se=Xe+.3;se<tt;se+=.6)r(.01,.6,.01,t(8947848),Je+.315,.55,se,s,u),r(.01,.4,.01,t(8947848),Z.x0+.36,1.65,se,s,u);o(.72,1.85,.85,t(12106946,{roughness:.3,metalness:.7}),Z.x0+.37,0,Z.z0+.45);let Ht=Z.x1-.31,I=Z.z0+.3,j=Z.z1-.3;o(.62,.88,j-I,Re,Ht,0,(I+j)/2),o(.64,.04,j-I+.02,ke,Ht,.88,(I+j)/2);for(let se of[I+.4,j-.4])o(.35,.75,.8,Re,Z.x1-.18,1.45,se);for(let se=I+.3;se<j;se+=.6)r(.01,.6,.01,t(8947848),Ht-.315,.55,se,s,u);o(.5,.02,.6,t(855311,{roughness:.2}),Ht,.92,I+.55,s,u);let ne=new Ln(16773341,2.2,5,1.5);ne.position.set(Z.x1-1.6,Z.ceil-.3,J),s.add(ne),e.push(ne),i(new kn(.18,20).rotateX(Math.PI/2),n(16773852,1.4),Z.x1-1.6,Z.ceil-.01,J,s,{cast:!1,receive:!1})}{let Re=Z.x1-1.9,ke=t(1908774,{roughness:1});r(.85,2.05,.01,ke,Re,1.025,Z.z0+.004,s,u);for(let[Je,Xe,tt,Ht]of[[.06,2.1,-.45,1.05],[.06,2.1,.45,1.05],[.96,.06,0,2.08]])r(Je,Xe,.03,H,Re+tt,Ht,Z.z0+.015,s,u)}{let Re=l(Z.x1-.006,J,v);i(new wt(1,1.1),t(10466244,{roughness:.2,emissive:5398638,emissiveIntensity:.4}),0,1.5,.004,Re,u);for(let[ke,Je,Xe,tt]of[[1.1,.06,0,2.08],[1.1,.06,0,.92],[.06,1.2,-.52,1.5],[.06,1.2,.52,1.5]])r(ke,Je,.04,H,Xe,tt,.02,Re,u)}re(new Pn(Z.open[1]-Z.open[0],Z.head,.02),(Z.open[0]+Z.open[1])/2,Z.head/2,yt.z1-kt/2);let pe=rs,Me=pe.floor,We=t(2896704,{roughness:.95,side:Mt}),et=t(15789800,{roughness:.7}),Ze=(pe.z0+pe.z1)/2+.3,st=(pe.x0+pe.x1)/2-.2;X({...pe,z1:pe.z1-kt});let ve={m:We,y0:Me,top:pe.ceil,base:!1},[Ye,nt]=pe.open;B(pe.x0,pe.z0,pe.x1,pe.z0,ve),B(pe.x1,pe.z0,pe.x1,pe.z1,ve),B($,pe.z1,pe.x1,pe.z1,ve),B(pe.x0,pe.z1,pe.x0,nt,ve),B(pe.x0,Ye,pe.x0,pe.z0,ve),B(pe.x0,nt,pe.x0,Ye,{...ve,y0:pe.head});let vt=(Re,ke,Je,Xe)=>{let tt=Math.hypot(Je-Re,Xe-ke),Ht=Math.atan2(-(Xe-ke),Je-Re),I=(Xe-ke)/tt*.012,j=-(Je-Re)/tt*.012,ne=r(tt,.9,.02,et,(Re+Je)/2-I,Me+.45,(ke+Xe)/2-j,s,u);ne.rotation.y=Ht;let se=r(tt,.05,.04,H,(Re+Je)/2-I,Me+.92,(ke+Xe)/2-j,s,u);se.rotation.y=Ht};vt(pe.x0,pe.z0,pe.x1,pe.z0),vt(pe.x1,pe.z0,pe.x1,pe.z1),vt(pe.x1,pe.z1,$,pe.z1),vt(pe.x0,pe.z1,pe.x0,nt),vt(pe.x0,Ye,pe.x0,pe.z0);for(let[Re,ke,Je,Xe]of[[3.8,2.6,1842206,.004],[3.5,2.3,14078666,.005],[2.6,1.5,2829102,.006],[1.9,.8,12433582,.007]])i(new wt(Re,ke).rotateX(-Math.PI/2),t(Je,{roughness:1}),st,Me+Xe,Ze,s,u);let Yt=t(15855593,{roughness:.6}),Vt=t(15196630,{roughness:1});o(2.6,.06,1.1,t(3810840,{roughness:.5}),st,Me+.72,Ze);for(let Re of[-1.15,1.15])for(let ke of[-.45,.45])o(.09,.72,.09,Yt,st+Re,Me,Ze+ke);o(2.2,.08,.06,Yt,st,Me+.62,Ze);let Rn=(Re,ke,Je)=>{let Xe=l(Re,ke,Je,Me);for(let tt of[-.2,.2])for(let Ht of[-.2,.2])o(.04,.46,.04,Yt,tt,0,Ht,Xe);a(.46,.07,.44,Vt,0,.44,0,Xe,.02);for(let tt of[-.2,.2])o(.045,.6,.045,Yt,tt,.46,-.2,Xe);for(let tt of[.62,.78,.94])o(.4,.05,.02,Yt,0,tt,-.2,Xe)};for(let Re of[-.8,0,.8])Rn(st+Re,Ze-.75,0),Rn(st+Re,Ze+.75,Math.PI);Rn(st-1.55,Ze,-Math.PI/2),Rn(st+1.55,Ze,Math.PI/2);{let Re=st,ke=pe.z0;o(1.6,1.15,.3,t(9275e3,{roughness:1}),Re,Me,ke+.15),o(1.8,.08,.38,R,Re,Me+1.15,ke+.19),o(1.9,.05,.6,t(7301728,{roughness:1}),Re,Me,ke+.3),r(.8,.65,.02,t(789517,{roughness:1}),Re,Me+.42,ke+.31,s,u);for(let[Je,Xe]of[[-.12,.2],[.12,-.25]])c(.05,.05,.5,t(4862494),Re+Je,Me+.17,ke+.25,s,8,u).rotation.set(0,Xe,Math.PI/2);r(.5,.05,.06,n(16738842,.9),Re,Me+.12,ke+.26,s,u);for(let Je of[-.55,.55])c(.06,.08,.22,t(14208960,{roughness:.6}),Re+Je,Me+1.19,ke+.17,s,12)}{let Re=pe.x0+1.5,ke=pe.z1-.25,Je=t(4018499,{roughness:.55});o(1.7,.85,.45,Je,Re,Me,ke),o(1.74,.03,.48,R,Re,Me+.85,ke);for(let Xe of[-.6,.6])c(.06,.08,.35,t(15394524,{roughness:.4}),Re+Xe,Me+.88,ke,s,12),i(new Jn(.15,.18,.24,20,1,!0),t(16184298,{roughness:1,side:Mt,emissive:16771520,emissiveIntensity:.4}),Re+Xe,Me+1.35,ke,s,u)}for(let Re of[pe.z0+.45,pe.z1-.45]){let ke=l(pe.x1-.25,Re,v,Me),Je=t(2038295,{roughness:.5});o(.9,1.95,.42,Je,0,0,0,ke);for(let Xe of[-.21,.21])i(new wt(.34,1),t(2765112,{roughness:.1,metalness:.4}),Xe,1.35,.212,ke,u)}{let Re=l(pe.x1-.01,Ze,v,Me);r(1,.7,.03,t(7031344,{roughness:.5}),0,1.75,.015,Re,u),M([[.94,.3,.005,0,1.92,.032,9418712],[.94,.22,.005,0,1.68,.032,5208634],[.94,.16,.005,0,1.49,.032,4157322]],Re)}{let Re=t(1381653,{roughness:.4,metalness:.5}),ke=Me+1.75;c(.006,.006,pe.ceil-ke,Re,st,ke,Ze,s,6,u),r(1,.03,.03,Re,st,ke,Ze,s,u);for(let tt of[-.45,-.15,.15,.45])i(new At(.045,8,6),n(16767392,2.2),st+tt,ke-.06,Ze,s,{cast:!1,receive:!1});let Je=new Ln(16767392,3.5,6,1.5);Je.position.set(st,ke-.2,Ze),s.add(Je),e.push(Je);let Xe=new Ln(16770240,1.6,5,1.5);Xe.position.set(pe.x1-1,pe.ceil-.4,Ze),s.add(Xe),e.push(Xe)}re(new Pn(.02,pe.head-Me,nt-Ye),xe.x1+kt/2,(pe.head+Me)/2,(Ye+nt)/2);{let[Re,ke,Je,Xe]=te,tt=new ci([[Re,ke],[Je,Xe],[Re,Xe]].map(([Ht,I])=>new Ee(Ht,I)));re(new Mr(tt),0,0,Fe.z0)}B(xe.x1,xe.z0,xe.x1,Fe.z0,{m:N,y0:xe.ceil,top:pe.ceil,base:!1})}function fe(R){if(R.at.updateMatrixWorld(!0),R.gone){for(let{b:O}of R.boxes)O.x0=O.x1=O.z0=O.z1=-1e4;return}for(let{b:O,corners:X}of R.boxes){let W=X.map(re=>p.copy(re).applyMatrix4(R.at.matrixWorld).clone());O.x0=Math.min(...W.map(re=>re.x)),O.x1=Math.max(...W.map(re=>re.x)),O.z0=Math.min(...W.map(re=>re.z)),O.z1=Math.max(...W.map(re=>re.z)),O.pts=[0,1,3,2].map(re=>[W[re].x,W[re].z])}}let ie=R=>({x:+R.at.position.x.toFixed(3),z:+R.at.position.z.toFixed(3),ry:+R.at.rotation.y.toFixed(4),...R.gone?{gone:!0}:{}});function _e(R,O){R.at.position.x=O.x,R.at.position.z=O.z,R.at.rotation.y=O.ry,R.at.position.y=Do(O.x,O.z)+(R.lift||0),R.gone=!!O.gone,R.at.visible=!R.gone,fe(R)}function le(R){R.start=ie(R),Yr[R.name]&&_e(R,Yr[R.name])}let Be={mat:t,glow:n,mesh:i,box:r,boxAt:o,rbAt:a,cyl:c,group:l,thing:x,boxes:M,flyBoxes:f,bumpers:m,own:_};for(let R of g)le(R);y=!0;function Ge(){{let Z=performance.now()/1e3,de=Math.min(.1,Ae?Z-Ae:0);Ae=Z;let J=Te.geometry.attributes.position.array;for(let Q=0;Q<ge.length;Q++)J[Q*3+1]-=ge[Q]*de,J[Q*3+2]+=Math.sin(Z*.7+Q)*.15*de,J[Q*3+1]<-.45&&(J[Q*3+1]+=6);Te.geometry.attributes.position.needsUpdate=!0;let L=he.instanceColor.array;for(let Q=0;Q<Ne.length;Q+=3){let ye=.45+.55*Math.max(0,Math.sin(Z*1.6+Q*.37));L[Q]=Ne[Q]*ye,L[Q+1]=Ne[Q+1]*ye,L[Q+2]=Ne[Q+2]*ye}he.instanceColor.needsUpdate=!0}let R=new Date,O=R.getMinutes()+R.getSeconds()/60,X=R.getHours()%12+O/60,W=performance.now()/1e3;ee.rotation.z=-O/60*Math.PI*2,K.rotation.z=-X/12*Math.PI*2;let re=Se.instanceColor.array;for(let Z=0;Z<ae.length;Z+=3){let de=.35+.65*Math.max(0,Math.sin(W*2.2+Z*.57));re[Z]=ae[Z]*de,re[Z+1]=ae[Z+1]*de,re[Z+2]=ae[Z+2]*de}Se.instanceColor.needsUpdate=!0,me.intensity=1.7+Math.sin(W*1.3)*.25,S.intensity=1.3+Math.sin(W*2.1)*.15}return{id:iM,name:sM,hemi:ue,extras:e,things:g,setPose:_e,poseOf:ie,flyBoxes:f,bumpers:m,update:Ge,kit:Be,room:{x0:je,x1:Nt,z0:Tt,z1:ot,ceil:Ar,tvBlock:yt,door:{...ut,z:Tt},mud:xe},whole:{...rM},ceil:Bi,ceilLow:Ar,ceilingAt:aM,floorAt:Do,vaultAt:_c,solid:Sp,stairs:Fe,beam:Y,plan:cM,seekStart:vc,spawns:oM,tvAt:new C(yt.x0-.1,1.56,V),labels:new dt}}var Tp={id:"livingroom",sky:725024,exposure:1,async make(s){let e=Ep(s);return{B:e,edit:{...e,layout:Yr},whole:e.whole,start:{x:vc[0],z:vc[1],yaw:Math.PI}}}};var lM=/\/play\/[\w-]+-lab\//.test(location.pathname);if(lM)for(let s of["getItem","setItem","removeItem"]){let e=Storage.prototype[s];Storage.prototype[s]=function(t,...n){return e.call(this,`lab:${t}`,...n)}}var wp=Math.pow(2,-24),Mc=Symbol("SKIP_GENERATION");function uM(s){return s.index?s.index.count:s.attributes.position.count}function xi(s){return uM(s)/3}function hM(s,e=ArrayBuffer){return s>65535?new Uint32Array(new e(4*s)):new Uint16Array(new e(2*s))}function Ap(s,e){if(!s.index){let t=s.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=hM(t,n);s.setIndex(new Lt(i,1));for(let r=0;r<t;r++)i[r]=r}}function ku(s){let e=xi(s),t=s.drawRange,n=t.start/3,i=(t.start+t.count)/3,r=Math.max(0,n),o=Math.min(e,i)-r;return[{offset:Math.floor(r),count:Math.floor(o)}]}function Vu(s){if(!s.groups||!s.groups.length)return ku(s);let e=[],t=new Set,n=s.drawRange,i=n.start/3,r=(n.start+n.count)/3;for(let a of s.groups){let c=a.start/3,l=(a.start+a.count)/3;t.add(Math.max(i,c)),t.add(Math.min(r,l))}let o=Array.from(t.values()).sort((a,c)=>a-c);for(let a=0;a<o.length-1;a++){let c=o[a],l=o[a+1];e.push({offset:Math.floor(c),count:Math.floor(l-c)})}return e}function Rp(s){if(s.groups.length===0)return!1;let e=xi(s),t=Vu(s).sort((r,o)=>r.offset-o.offset),n=t[t.length-1];n.count=Math.min(e-n.offset,n.count);let i=0;return t.forEach(({count:r})=>i+=r),e!==i}function bc(s,e,t,n,i){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,h=-1/0,u=1/0,f=1/0,m=1/0,g=-1/0,y=-1/0,d=-1/0;for(let p=e*6,_=(e+t)*6;p<_;p+=6){let x=s[p+0],M=s[p+1],A=x-M,w=x+M;A<r&&(r=A),w>c&&(c=w),x<u&&(u=x),x>g&&(g=x);let T=s[p+2],P=s[p+3],b=T-P,E=T+P;b<o&&(o=b),E>l&&(l=E),T<f&&(f=T),T>y&&(y=T);let U=s[p+4],N=s[p+5],H=U-N,D=U+N;H<a&&(a=H),D>h&&(h=D),U<m&&(m=U),U>d&&(d=U)}n[0]=r,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=h,i[0]=u,i[1]=f,i[2]=m,i[3]=g,i[4]=y,i[5]=d}function Cp(s,e=null,t=null,n=null){let i=s.attributes.position,r=s.index?s.index.array:null,o=xi(s),a=i.normalized,c;e===null?(c=new Float32Array(o*6*4),t=0,n=o):(c=e,t=t||0,n=n||o);let l=i.array,h=i.offset||0,u=3;i.isInterleavedBufferAttribute&&(u=i.data.stride);let f=["getX","getY","getZ"];for(let m=t;m<t+n;m++){let g=m*3,y=m*6,d=g+0,p=g+1,_=g+2;r&&(d=r[d],p=r[p],_=r[_]),a||(d=d*u+h,p=p*u+h,_=_*u+h);for(let x=0;x<3;x++){let M,A,w;a?(M=i[f[x]](d),A=i[f[x]](p),w=i[f[x]](_)):(M=l[d+x],A=l[p+x],w=l[_+x]);let T=M;A<T&&(T=A),w<T&&(T=w);let P=M;A>P&&(P=A),w>P&&(P=w);let b=(P-T)/2,E=x*2;c[y+E+0]=T+b,c[y+E+1]=b+(Math.abs(T)+b)*wp}}return c}function Rt(s,e,t){return t.min.x=e[s],t.min.y=e[s+1],t.min.z=e[s+2],t.max.x=e[s+3],t.max.y=e[s+4],t.max.z=e[s+5],t}function Gu(s){let e=-1,t=-1/0;for(let n=0;n<3;n++){let i=s[n+3]-s[n];i>t&&(t=i,e=n)}return e}function Wu(s,e){e.set(s)}function Xu(s,e,t){let n,i;for(let r=0;r<3;r++){let o=r+3;n=s[r],i=e[r],t[r]=n<i?n:i,n=s[o],i=e[o],t[o]=n>i?n:i}}function No(s,e,t){for(let n=0;n<3;n++){let i=e[s+2*n],r=e[s+2*n+1],o=i-r,a=i+r;o<t[n]&&(t[n]=o),a>t[n+3]&&(t[n+3]=a)}}function Rr(s){let e=s[3]-s[0],t=s[4]-s[1],n=s[5]-s[2];return 2*(e*t+t*n+n*e)}var Hi=32,dM=(s,e)=>s.candidate-e.candidate,os=new Array(Hi).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),Sc=new Float32Array(6);function Lp(s,e,t,n,i,r){let o=-1,a=0;if(r===0)o=Gu(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(r===1)o=Gu(s),o!==-1&&(a=pM(t,n,i,o));else if(r===2){let c=Rr(s),l=1.25*i,h=n*6,u=(n+i)*6;for(let f=0;f<3;f++){let m=e[f],d=(e[f+3]-m)/Hi;if(i<Hi/4){let p=[...os];p.length=i;let _=0;for(let M=h;M<u;M+=6,_++){let A=p[_];A.candidate=t[M+2*f],A.count=0;let{bounds:w,leftCacheBounds:T,rightCacheBounds:P}=A;for(let b=0;b<3;b++)P[b]=1/0,P[b+3]=-1/0,T[b]=1/0,T[b+3]=-1/0,w[b]=1/0,w[b+3]=-1/0;No(M,t,w)}p.sort(dM);let x=i;for(let M=0;M<x;M++){let A=p[M];for(;M+1<x&&p[M+1].candidate===A.candidate;)p.splice(M+1,1),x--}for(let M=h;M<u;M+=6){let A=t[M+2*f];for(let w=0;w<x;w++){let T=p[w];A>=T.candidate?No(M,t,T.rightCacheBounds):(No(M,t,T.leftCacheBounds),T.count++)}}for(let M=0;M<x;M++){let A=p[M],w=A.count,T=i-A.count,P=A.leftCacheBounds,b=A.rightCacheBounds,E=0;w!==0&&(E=Rr(P)/c);let U=0;T!==0&&(U=Rr(b)/c);let N=1+1.25*(E*w+U*T);N<l&&(o=f,l=N,a=A.candidate)}}else{for(let x=0;x<Hi;x++){let M=os[x];M.count=0,M.candidate=m+d+x*d;let A=M.bounds;for(let w=0;w<3;w++)A[w]=1/0,A[w+3]=-1/0}for(let x=h;x<u;x+=6){let w=~~((t[x+2*f]-m)/d);w>=Hi&&(w=Hi-1);let T=os[w];T.count++,No(x,t,T.bounds)}let p=os[Hi-1];Wu(p.bounds,p.rightCacheBounds);for(let x=Hi-2;x>=0;x--){let M=os[x],A=os[x+1];Xu(M.bounds,A.rightCacheBounds,M.rightCacheBounds)}let _=0;for(let x=0;x<Hi-1;x++){let M=os[x],A=M.count,w=M.bounds,P=os[x+1].rightCacheBounds;A!==0&&(_===0?Wu(w,Sc):Xu(w,Sc,Sc)),_+=A;let b=0,E=0;_!==0&&(b=Rr(Sc)/c);let U=i-_;U!==0&&(E=Rr(P)/c);let N=1+1.25*(b*_+E*U);N<l&&(o=f,l=N,a=M.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function pM(s,e,t,n){let i=0;for(let r=e,o=e+t;r<o;r++)i+=s[r*6+n*2];return i/t}var Cr=class{constructor(){this.boundingData=new Float32Array(6)}};function Dp(s,e,t,n,i,r){let o=n,a=n+i-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&t[o*6+l]<c;)o++;for(;o<=a&&t[a*6+l]>=c;)a--;if(o<a){for(let h=0;h<3;h++){let u=e[o*3+h];e[o*3+h]=e[a*3+h],e[a*3+h]=u}for(let h=0;h<6;h++){let u=t[o*6+h];t[o*6+h]=t[a*6+h],t[a*6+h]=u}o++,a--}else return o}}function Np(s,e,t,n,i,r){let o=n,a=n+i-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&t[o*6+l]<c;)o++;for(;o<=a&&t[a*6+l]>=c;)a--;if(o<a){let h=s[o];s[o]=s[a],s[a]=h;for(let u=0;u<6;u++){let f=t[o*6+u];t[o*6+u]=t[a*6+u],t[a*6+u]=f}o++,a--}else return o}}function qt(s,e){return e[s+15]===65535}function jt(s,e){return e[s+6]}function en(s,e){return e[s+14]}function hn(s){return s+8}function fn(s,e){return e[s+6]}function Ec(s,e){return e[s+7]}var Up,Uo,Tc,Op,mM=Math.pow(2,32);function wc(s){return"count"in s?1:1+wc(s.left)+wc(s.right)}function Fp(s,e,t){return Up=new Float32Array(t),Uo=new Uint32Array(t),Tc=new Uint16Array(t),Op=new Uint8Array(t),qu(s,e)}function qu(s,e){let t=s/4,n=s/2,i="count"in e,r=e.boundingData;for(let o=0;o<6;o++)Up[t+o]=r[o];if(i)if(e.buffer){let o=e.buffer;Op.set(new Uint8Array(o),s);for(let a=s,c=s+o.byteLength;a<c;a+=32){let l=a/2;qt(l,Tc)||(Uo[a/4+6]+=t)}return s+o.byteLength}else{let o=e.offset,a=e.count;return Uo[t+6]=o,Tc[n+14]=a,Tc[n+15]=65535,s+32}else{let o=e.left,a=e.right,c=e.splitAxis,l;if(l=qu(s+32,o),l/4>mM)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return Uo[t+6]=l/4,l=qu(l,a),Uo[t+7]=c,l}}function gM(s,e){let t=(s.index?s.index.count:s.attributes.position.count)/3,n=t>2**16,i=n?4:2,r=e?new SharedArrayBuffer(t*i):new ArrayBuffer(t*i),o=n?new Uint32Array(r):new Uint16Array(r);for(let a=0,c=o.length;a<c;a++)o[a]=a;return o}function xM(s,e,t,n,i){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:c,onProgress:l,indirect:h}=i,u=s._indirectBuffer,f=s.geometry,m=f.index?f.index.array:null,g=h?Np:Dp,y=xi(f),d=new Float32Array(6),p=!1,_=new Cr;return bc(e,t,n,_.boundingData,d),M(_,t,n,d),_;function x(A){l&&l(A/y)}function M(A,w,T,P=null,b=0){if(!p&&b>=r&&(p=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(f))),T<=a||b>=r)return x(w+T),A.offset=w,A.count=T,A;let E=Lp(A.boundingData,P,e,w,T,c);if(E.axis===-1)return x(w+T),A.offset=w,A.count=T,A;let U=g(u,m,e,w,T,E);if(U===w||U===w+T)x(w+T),A.offset=w,A.count=T;else{A.splitAxis=E.axis;let N=new Cr,H=w,D=U-w;A.left=N,bc(e,H,D,N.boundingData,d),M(N,H,D,d,b+1);let B=new Cr,z=U,$=T-D;A.right=B,bc(e,z,$,B.boundingData,d),M(B,z,$,d,b+1)}return A}}function Bp(s,e){let t=s.geometry;e.indirect&&(s._indirectBuffer=gM(t,e.useSharedArrayBuffer),Rp(t)&&!e.verbose&&console.warn('MeshBVH: Provided geometry contains groups that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),s._indirectBuffer||Ap(t,e);let n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=Cp(t),r=e.indirect?ku(t):Vu(t);s._roots=r.map(o=>{let a=xM(s,i,o.offset,o.count,e),c=wc(a),l=new n(32*c);return Fp(0,a,l),l})}var Un=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,i=-1/0;for(let r=0,o=e.length;r<o;r++){let c=e[r][t];n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}setFromPoints(e,t){let n=1/0,i=-1/0;for(let r=0,o=t.length;r<o;r++){let a=t[r],c=e.dot(a);n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}isSeparated(e){return this.min>e.max||e.min>this.max}};Un.prototype.setFromBox=function(){let s=new C;return function(t,n){let i=n.min,r=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let h=0;h<=1;h++){s.x=i.x*c+r.x*(1-c),s.y=i.y*l+r.y*(1-l),s.z=i.z*h+r.z*(1-h);let u=t.dot(s);o=Math.min(u,o),a=Math.max(u,a)}this.min=o,this.max=a}}();var iS=function(){let s=new Un;return function(t,n){let i=t.points,r=t.satAxes,o=t.satBounds,a=n.points,c=n.satAxes,l=n.satBounds;for(let h=0;h<3;h++){let u=o[h],f=r[h];if(s.setFromPoints(f,a),u.isSeparated(s))return!1}for(let h=0;h<3;h++){let u=l[h],f=c[h];if(s.setFromPoints(f,i),u.isSeparated(s))return!1}}}();var yM=function(){let s=new C,e=new C,t=new C;return function(i,r,o){let a=i.start,c=s,l=r.start,h=e;t.subVectors(a,l),s.subVectors(i.end,i.start),e.subVectors(r.end,r.start);let u=t.dot(h),f=h.dot(c),m=h.dot(h),g=t.dot(c),d=c.dot(c)*m-f*f,p,_;d!==0?p=(u*f-g*m)/d:p=0,_=(u+p*f)/m,o.x=p,o.y=_}}(),Fo=function(){let s=new Ee,e=new C,t=new C;return function(i,r,o,a){yM(i,r,s);let c=s.x,l=s.y;if(c>=0&&c<=1&&l>=0&&l<=1){i.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let h;c<0?h=i.start:h=i.end;let u;l<0?u=r.start:u=r.end;let f=e,m=t;if(i.closestPointToPoint(u,!0,e),r.closestPointToPoint(h,!0,t),f.distanceToSquared(u)<=m.distanceToSquared(h)){o.copy(f),a.copy(u);return}else{o.copy(h),a.copy(m);return}}}}(),zp=function(){let s=new C,e=new C,t=new zn,n=new vn;return function(r,o){let{radius:a,center:c}=r,{a:l,b:h,c:u}=o;if(n.start=l,n.end=h,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a||(n.start=l,n.end=u,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a)||(n.start=h,n.end=u,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a))return!0;let y=o.getPlane(t);if(Math.abs(y.distanceToPoint(c))<=a){let p=y.projectPoint(c,e);if(o.containsPoint(p))return!0}return!1}}();var _M=1e-15;function Yu(s){return Math.abs(s)<_M}var pn=class extends En{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new C),this.satBounds=new Array(4).fill().map(()=>new Un),this.points=[this.a,this.b,this.c],this.sphere=new Tn,this.plane=new zn,this.needsUpdate=!0}intersectsSphere(e){return zp(e,this)}update(){let e=this.a,t=this.b,n=this.c,i=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,i);let l=r[1],h=o[1];l.subVectors(e,t),h.setFromPoints(l,i);let u=r[2],f=o[2];u.subVectors(t,n),f.setFromPoints(u,i);let m=r[3],g=o[3];m.subVectors(n,e),g.setFromPoints(m,i),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};pn.prototype.closestPointToSegment=function(){let s=new C,e=new C,t=new vn;return function(i,r=null,o=null){let{start:a,end:c}=i,l=this.points,h,u=1/0;for(let f=0;f<3;f++){let m=(f+1)%3;t.start.copy(l[f]),t.end.copy(l[m]),Fo(t,i,s,e),h=s.distanceToSquared(e),h<u&&(u=h,r&&r.copy(s),o&&o.copy(e))}return this.closestPointToPoint(a,s),h=a.distanceToSquared(s),h<u&&(u=h,r&&r.copy(s),o&&o.copy(a)),this.closestPointToPoint(c,s),h=c.distanceToSquared(s),h<u&&(u=h,r&&r.copy(s),o&&o.copy(c)),Math.sqrt(u)}}();pn.prototype.intersectsTriangle=function(){let s=new pn,e=new Array(3),t=new Array(3),n=new Un,i=new Un,r=new C,o=new C,a=new C,c=new C,l=new C,h=new vn,u=new vn,f=new vn,m=new C;function g(y,d,p){let _=y.points,x=0,M=-1;for(let A=0;A<3;A++){let{start:w,end:T}=h;w.copy(_[A]),T.copy(_[(A+1)%3]),h.delta(o);let P=Yu(d.distanceToPoint(w));if(Yu(d.normal.dot(o))&&P){p.copy(h),x=2;break}let b=d.intersectLine(h,m);if(!b&&P&&m.copy(w),(b||P)&&!Yu(m.distanceTo(T))){if(x<=1)(x===1?p.start:p.end).copy(m),P&&(M=x);else if(x>=2){(M===1?p.start:p.end).copy(m),x=2;break}if(x++,x===2&&M===-1)break}}return x}return function(d,p=null,_=!1){this.needsUpdate&&this.update(),d.isExtendedTriangle?d.needsUpdate&&d.update():(s.copy(d),s.update(),d=s);let x=this.plane,M=d.plane;if(Math.abs(x.normal.dot(M.normal))>1-1e-10){let A=this.satBounds,w=this.satAxes;t[0]=d.a,t[1]=d.b,t[2]=d.c;for(let b=0;b<4;b++){let E=A[b],U=w[b];if(n.setFromPoints(U,t),E.isSeparated(n))return!1}let T=d.satBounds,P=d.satAxes;e[0]=this.a,e[1]=this.b,e[2]=this.c;for(let b=0;b<4;b++){let E=T[b],U=P[b];if(n.setFromPoints(U,e),E.isSeparated(n))return!1}for(let b=0;b<4;b++){let E=w[b];for(let U=0;U<4;U++){let N=P[U];if(r.crossVectors(E,N),n.setFromPoints(r,e),i.setFromPoints(r,t),n.isSeparated(i))return!1}}return p&&(_||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),p.start.set(0,0,0),p.end.set(0,0,0)),!0}else{let A=g(this,M,u);if(A===1&&d.containsPoint(u.end))return p&&(p.start.copy(u.end),p.end.copy(u.end)),!0;if(A!==2)return!1;let w=g(d,x,f);if(w===1&&this.containsPoint(f.end))return p&&(p.start.copy(f.end),p.end.copy(f.end)),!0;if(w!==2)return!1;if(u.delta(a),f.delta(c),a.dot(c)<0){let H=f.start;f.start=f.end,f.end=H}let T=u.start.dot(a),P=u.end.dot(a),b=f.start.dot(a),E=f.end.dot(a),U=P<b,N=T<E;return T!==E&&b!==P&&U===N?!1:(p&&(l.subVectors(u.start,f.start),l.dot(a)>0?p.start.copy(u.start):p.start.copy(f.start),l.subVectors(u.end,f.end),l.dot(a)<0?p.end.copy(u.end):p.end.copy(f.end)),!0)}}}();pn.prototype.distanceToPoint=function(){let s=new C;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}}();pn.prototype.distanceToTriangle=function(){let s=new C,e=new C,t=["a","b","c"],n=new vn,i=new vn;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let h=1/0;for(let u=0;u<3;u++){let f,m=t[u],g=o[m];this.closestPointToPoint(g,s),f=g.distanceToSquared(s),f<h&&(h=f,a&&a.copy(s),c&&c.copy(g));let y=this[m];o.closestPointToPoint(y,s),f=y.distanceToSquared(s),f<h&&(h=f,a&&a.copy(y),c&&c.copy(s))}for(let u=0;u<3;u++){let f=t[u],m=t[(u+1)%3];n.set(this[f],this[m]);for(let g=0;g<3;g++){let y=t[g],d=t[(g+1)%3];i.set(o[y],o[d]),Fo(n,i,s,e);let p=s.distanceToSquared(e);p<h&&(h=p,a&&a.copy(s),c&&c.copy(e))}}return Math.sqrt(h)}}();var Kt=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new C,this.max=new C,this.matrix=new ze,this.invMatrix=new ze,this.points=new Array(8).fill().map(()=>new C),this.satAxes=new Array(3).fill().map(()=>new C),this.satBounds=new Array(3).fill().map(()=>new Un),this.alignedSatBounds=new Array(3).fill().map(()=>new Un),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Kt.prototype.update=function(){return function(){let e=this.matrix,t=this.min,n=this.max,i=this.points;for(let l=0;l<=1;l++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){let f=1*l|2*h|4*u,m=i[f];m.x=l?n.x:t.x,m.y=h?n.y:t.y,m.z=u?n.z:t.z,m.applyMatrix4(e)}let r=this.satBounds,o=this.satAxes,a=i[0];for(let l=0;l<3;l++){let h=o[l],u=r[l],f=1<<l,m=i[f];h.subVectors(a,m),u.setFromPoints(h,i)}let c=this.alignedSatBounds;c[0].setFromPointsField(i,"x"),c[1].setFromPointsField(i,"y"),c[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}}();Kt.prototype.intersectsBox=function(){let s=new Un;return function(t){this.needsUpdate&&this.update();let n=t.min,i=t.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(s.min=n.x,s.max=i.x,a[0].isSeparated(s)||(s.min=n.y,s.max=i.y,a[1].isSeparated(s))||(s.min=n.z,s.max=i.z,a[2].isSeparated(s)))return!1;for(let c=0;c<3;c++){let l=o[c],h=r[c];if(s.setFromBox(l,t),h.isSeparated(s))return!1}return!0}}();Kt.prototype.intersectsTriangle=function(){let s=new pn,e=new Array(3),t=new Un,n=new Un,i=new C;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(s.copy(o),s.update(),o=s);let a=this.satBounds,c=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let f=0;f<3;f++){let m=a[f],g=c[f];if(t.setFromPoints(g,e),m.isSeparated(t))return!1}let l=o.satBounds,h=o.satAxes,u=this.points;for(let f=0;f<3;f++){let m=l[f],g=h[f];if(t.setFromPoints(g,u),m.isSeparated(t))return!1}for(let f=0;f<3;f++){let m=c[f];for(let g=0;g<4;g++){let y=h[g];if(i.crossVectors(m,y),t.setFromPoints(i,e),n.setFromPoints(i,u),t.isSeparated(n))return!1}}return!0}}();Kt.prototype.closestPointToPoint=function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}}();Kt.prototype.distanceToPoint=function(){let s=new C;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}}();Kt.prototype.distanceToBox=function(){let s=["x","y","z"],e=new Array(12).fill().map(()=>new vn),t=new Array(12).fill().map(()=>new vn),n=new C,i=new C;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(i),this.closestPointToPoint(i,n),o.closestPointToPoint(n,i),c&&c.copy(n),l&&l.copy(i)),0;let h=a*a,u=o.min,f=o.max,m=this.points,g=1/0;for(let d=0;d<8;d++){let p=m[d];i.copy(p).clamp(u,f);let _=p.distanceToSquared(i);if(_<g&&(g=_,c&&c.copy(p),l&&l.copy(i),_<h))return Math.sqrt(_)}let y=0;for(let d=0;d<3;d++)for(let p=0;p<=1;p++)for(let _=0;_<=1;_++){let x=(d+1)%3,M=(d+2)%3,A=p<<x|_<<M,w=1<<d|p<<x|_<<M,T=m[A],P=m[w];e[y].set(T,P);let E=s[d],U=s[x],N=s[M],H=t[y],D=H.start,B=H.end;D[E]=u[E],D[U]=p?u[U]:f[U],D[N]=_?u[N]:f[U],B[E]=f[E],B[U]=p?u[U]:f[U],B[N]=_?u[N]:f[U],y++}for(let d=0;d<=1;d++)for(let p=0;p<=1;p++)for(let _=0;_<=1;_++){i.x=d?f.x:u.x,i.y=p?f.y:u.y,i.z=_?f.z:u.z,this.closestPointToPoint(i,n);let x=i.distanceToSquared(n);if(x<g&&(g=x,c&&c.copy(n),l&&l.copy(i),x<h))return Math.sqrt(x)}for(let d=0;d<12;d++){let p=e[d];for(let _=0;_<12;_++){let x=t[_];Fo(p,x,n,i);let M=n.distanceToSquared(i);if(M<g&&(g=M,c&&c.copy(n),l&&l.copy(i),M<h))return Math.sqrt(M)}}return Math.sqrt(g)}}();var as=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var $u=class extends as{constructor(){super(()=>new pn)}},An=new $u;var Zu=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},_t=new Zu;var cs,Ir,Pr=[],Rc=new as(()=>new gt);function Hp(s,e,t,n,i,r){cs=Rc.getPrimitive(),Ir=Rc.getPrimitive(),Pr.push(cs,Ir),_t.setBuffer(s._roots[e]);let o=Ku(0,s.geometry,t,n,i,r);_t.clearBuffer(),Rc.releasePrimitive(cs),Rc.releasePrimitive(Ir),Pr.pop(),Pr.pop();let a=Pr.length;return a>0&&(Ir=Pr[a-1],cs=Pr[a-2]),o}function Ku(s,e,t,n,i=null,r=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=_t,h=s*2;if(qt(h,c)){let f=jt(s,l),m=en(h,c);return Rt(s,a,cs),n(f,m,!1,o,r+s,cs)}else{let E=function(N){let{uint16Array:H,uint32Array:D}=_t,B=N*2;for(;!qt(B,H);)N=hn(N),B=N*2;return jt(N,D)},U=function(N){let{uint16Array:H,uint32Array:D}=_t,B=N*2;for(;!qt(B,H);)N=fn(N,D),B=N*2;return jt(N,D)+en(B,H)},f=hn(s),m=fn(s,l),g=f,y=m,d,p,_,x;if(i&&(_=cs,x=Ir,Rt(g,a,_),Rt(y,a,x),d=i(_),p=i(x),p<d)){g=m,y=f;let N=d;d=p,p=N,_=x}_||(_=cs,Rt(g,a,_));let M=qt(g*2,c),A=t(_,M,d,o+1,r+g),w;if(A===2){let N=E(g),D=U(g)-N;w=n(N,D,!0,o+1,r+g,_)}else w=A&&Ku(g,e,t,n,i,r,o+1);if(w)return!0;x=Ir,Rt(y,a,x);let T=qt(y*2,c),P=t(x,T,p,o+1,r+y),b;if(P===2){let N=E(y),D=U(y)-N;b=n(N,D,!0,o+1,r+y,x)}else b=P&&Ku(y,e,t,n,i,r,o+1);return!!b}}var Bo=new C,ju=new C;function kp(s,e,t={},n=0,i=1/0){let r=n*n,o=i*i,a=1/0,c=null;if(s.shapecast({boundsTraverseOrder:h=>(Bo.copy(e).clamp(h.min,h.max),Bo.distanceToSquared(e)),intersectsBounds:(h,u,f)=>f<a&&f<o,intersectsTriangle:(h,u)=>{h.closestPointToPoint(e,Bo);let f=e.distanceToSquared(Bo);return f<a&&(ju.copy(Bo),a=f,c=u),f<r}}),a===1/0)return null;let l=Math.sqrt(a);return t.point?t.point.copy(ju):t.point=ju.clone(),t.distance=l,t.faceIndex=c,t}var Lr=new C,Dr=new C,Nr=new C,Cc=new Ee,Pc=new Ee,Ic=new Ee,Vp=new C,Gp=new C,Wp=new C,Lc=new C;function MM(s,e,t,n,i,r){let o;return r===un?o=s.intersectTriangle(n,t,e,!0,i):o=s.intersectTriangle(e,t,n,r!==Mt,i),o===null?null:{distance:s.origin.distanceTo(i),point:i.clone()}}function bM(s,e,t,n,i,r,o,a,c){Lr.fromBufferAttribute(e,r),Dr.fromBufferAttribute(e,o),Nr.fromBufferAttribute(e,a);let l=MM(s,Lr,Dr,Nr,Lc,c);if(l){n&&(Cc.fromBufferAttribute(n,r),Pc.fromBufferAttribute(n,o),Ic.fromBufferAttribute(n,a),l.uv=En.getInterpolation(Lc,Lr,Dr,Nr,Cc,Pc,Ic,new Ee)),i&&(Cc.fromBufferAttribute(i,r),Pc.fromBufferAttribute(i,o),Ic.fromBufferAttribute(i,a),l.uv1=En.getInterpolation(Lc,Lr,Dr,Nr,Cc,Pc,Ic,new Ee)),t&&(Vp.fromBufferAttribute(t,r),Gp.fromBufferAttribute(t,o),Wp.fromBufferAttribute(t,a),l.normal=En.getInterpolation(Lc,Lr,Dr,Nr,Vp,Gp,Wp,new C),l.normal.dot(s.direction)>0&&l.normal.multiplyScalar(-1));let h={a:r,b:o,c:a,normal:new C,materialIndex:0};En.getNormal(Lr,Dr,Nr,h.normal),l.face=h,l.faceIndex=r}return l}function Ur(s,e,t,n,i){let r=n*3,o=r+0,a=r+1,c=r+2,l=s.index;s.index&&(o=l.getX(o),a=l.getX(a),c=l.getX(c));let{position:h,normal:u,uv:f,uv1:m}=s.attributes,g=bM(t,h,u,f,m,o,a,c,e);return g?(g.faceIndex=n,i&&i.push(g),g):null}function Ut(s,e,t,n){let i=s.a,r=s.b,o=s.c,a=e,c=e+1,l=e+2;t&&(a=t.getX(a),c=t.getX(c),l=t.getX(l)),i.x=n.getX(a),i.y=n.getY(a),i.z=n.getZ(a),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function Xp(s,e,t,n,i,r){let{geometry:o,_indirectBuffer:a}=s;for(let c=n,l=n+i;c<l;c++)Ur(o,e,t,c,r)}function qp(s,e,t,n,i){let{geometry:r,_indirectBuffer:o}=s,a=1/0,c=null;for(let l=n,h=n+i;l<h;l++){let u;u=Ur(r,e,t,l),u&&u.distance<a&&(c=u,a=u.distance)}return c}function Yp(s,e,t,n,i,r,o){let{geometry:a}=t,{index:c}=a,l=a.attributes.position;for(let h=s,u=e+s;h<u;h++){let f;if(f=h,Ut(o,f*3,c,l),o.needsUpdate=!0,n(o,f,i,r))return!0}return!1}function $p(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position,r,o,a,c,l=0,h=s._roots;for(let f=0,m=h.length;f<m;f++)r=h[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),u(0,l),l+=r.byteLength;function u(f,m,g=!1){let y=f*2;if(a[y+15]===65535){let p=o[f+6],_=a[y+14],x=1/0,M=1/0,A=1/0,w=-1/0,T=-1/0,P=-1/0;for(let b=3*p,E=3*(p+_);b<E;b++){let U=n[b],N=i.getX(U),H=i.getY(U),D=i.getZ(U);N<x&&(x=N),N>w&&(w=N),H<M&&(M=H),H>T&&(T=H),D<A&&(A=D),D>P&&(P=D)}return c[f+0]!==x||c[f+1]!==M||c[f+2]!==A||c[f+3]!==w||c[f+4]!==T||c[f+5]!==P?(c[f+0]=x,c[f+1]=M,c[f+2]=A,c[f+3]=w,c[f+4]=T,c[f+5]=P,!0):!1}else{let p=f+8,_=o[f+6],x=p+m,M=_+m,A=g,w=!1,T=!1;e?A||(w=e.has(x),T=e.has(M),A=!w&&!T):(w=!0,T=!0);let P=A||w,b=A||T,E=!1;P&&(E=u(p,m,A));let U=!1;b&&(U=u(_,m,A));let N=E||U;if(N)for(let H=0;H<3;H++){let D=p+H,B=_+H,z=c[D],$=c[D+3],te=c[B],Y=c[B+3];c[f+H]=z<te?z:te,c[f+H+3]=$>Y?$:Y}return N}}}var Zp=new gt;function ti(s,e,t,n){return Rt(s,e,Zp),t.intersectBox(Zp,n)}function Kp(s,e,t,n,i,r){let{geometry:o,_indirectBuffer:a}=s;for(let c=n,l=n+i;c<l;c++){let h=a?a[c]:c;Ur(o,e,t,h,r)}}function Jp(s,e,t,n,i){let{geometry:r,_indirectBuffer:o}=s,a=1/0,c=null;for(let l=n,h=n+i;l<h;l++){let u;u=Ur(r,e,t,o?o[l]:l),u&&u.distance<a&&(c=u,a=u.distance)}return c}function jp(s,e,t,n,i,r,o){let{geometry:a}=t,{index:c}=a,l=a.attributes.position;for(let h=s,u=e+s;h<u;h++){let f;if(f=t.resolveTriangleIndex(h),Ut(o,f*3,c,l),o.needsUpdate=!0,n(o,f,i,r))return!0}return!1}var Qp=new C;function em(s,e,t,n,i){_t.setBuffer(s._roots[e]),Qu(0,s,t,n,i),_t.clearBuffer()}function Qu(s,e,t,n,i){let{float32Array:r,uint16Array:o,uint32Array:a}=_t,c=s*2;if(qt(c,o)){let h=jt(s,a),u=en(c,o);Xp(e,t,n,h,u,i)}else{let h=hn(s);ti(h,r,n,Qp)&&Qu(h,e,t,n,i);let u=fn(s,a);ti(u,r,n,Qp)&&Qu(u,e,t,n,i)}}var tm=new C,SM=["x","y","z"];function nm(s,e,t,n){_t.setBuffer(s._roots[e]);let i=eh(0,s,t,n);return _t.clearBuffer(),i}function eh(s,e,t,n){let{float32Array:i,uint16Array:r,uint32Array:o}=_t,a=s*2;if(qt(a,r)){let l=jt(s,o),h=en(a,r);return qp(e,t,n,l,h)}else{let l=Ec(s,o),h=SM[l],f=n.direction[h]>=0,m,g;f?(m=hn(s),g=fn(s,o)):(m=fn(s,o),g=hn(s));let d=ti(m,i,n,tm)?eh(m,e,t,n):null;if(d){let x=d.point[h];if(f?x<=i[g+l]:x>=i[g+l+3])return d}let _=ti(g,i,n,tm)?eh(g,e,t,n):null;return d&&_?d.distance<=_.distance?d:_:d||_||null}}var Dc=new gt,Or=new pn,Fr=new pn,zo=new ze,im=new Kt,Nc=new Kt;function sm(s,e,t,n){_t.setBuffer(s._roots[e]);let i=th(0,s,t,n);return _t.clearBuffer(),i}function th(s,e,t,n,i=null){let{float32Array:r,uint16Array:o,uint32Array:a}=_t,c=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),im.set(t.boundingBox.min,t.boundingBox.max,n),i=im),qt(c,o)){let h=e.geometry,u=h.index,f=h.attributes.position,m=t.index,g=t.attributes.position,y=jt(s,a),d=en(c,o);if(zo.copy(n).invert(),t.boundsTree)return Rt(s,r,Nc),Nc.matrix.copy(zo),Nc.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:_=>Nc.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(n),_.b.applyMatrix4(n),_.c.applyMatrix4(n),_.needsUpdate=!0;for(let x=y*3,M=(d+y)*3;x<M;x+=3)if(Ut(Fr,x,u,f),Fr.needsUpdate=!0,_.intersectsTriangle(Fr))return!0;return!1}});for(let p=y*3,_=(d+y)*3;p<_;p+=3){Ut(Or,p,u,f),Or.a.applyMatrix4(zo),Or.b.applyMatrix4(zo),Or.c.applyMatrix4(zo),Or.needsUpdate=!0;for(let x=0,M=m.count;x<M;x+=3)if(Ut(Fr,x,m,g),Fr.needsUpdate=!0,Or.intersectsTriangle(Fr))return!0}}else{let h=s+8,u=a[s+6];return Rt(h,r,Dc),!!(i.intersectsBox(Dc)&&th(h,e,t,n,i)||(Rt(u,r,Dc),i.intersectsBox(Dc)&&th(u,e,t,n,i)))}}var Uc=new ze,nh=new Kt,Ho=new Kt,EM=new C,TM=new C,wM=new C,AM=new C;function rm(s,e,t,n={},i={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),nh.set(e.boundingBox.min,e.boundingBox.max,t),nh.needsUpdate=!0;let a=s.geometry,c=a.attributes.position,l=a.index,h=e.attributes.position,u=e.index,f=An.getPrimitive(),m=An.getPrimitive(),g=EM,y=TM,d=null,p=null;i&&(d=wM,p=AM);let _=1/0,x=null,M=null;return Uc.copy(t).invert(),Ho.matrix.copy(Uc),s.shapecast({boundsTraverseOrder:A=>nh.distanceToBox(A),intersectsBounds:(A,w,T)=>T<_&&T<o?(w&&(Ho.min.copy(A.min),Ho.max.copy(A.max),Ho.needsUpdate=!0),!0):!1,intersectsRange:(A,w)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:P=>Ho.distanceToBox(P),intersectsBounds:(P,b,E)=>E<_&&E<o,intersectsRange:(P,b)=>{for(let E=P,U=P+b;E<U;E++){Ut(m,3*E,u,h),m.a.applyMatrix4(t),m.b.applyMatrix4(t),m.c.applyMatrix4(t),m.needsUpdate=!0;for(let N=A,H=A+w;N<H;N++){Ut(f,3*N,l,c),f.needsUpdate=!0;let D=f.distanceToTriangle(m,g,d);if(D<_&&(y.copy(g),p&&p.copy(d),_=D,x=N,M=E),D<r)return!0}}}});{let T=xi(e);for(let P=0,b=T;P<b;P++){Ut(m,3*P,u,h),m.a.applyMatrix4(t),m.b.applyMatrix4(t),m.c.applyMatrix4(t),m.needsUpdate=!0;for(let E=A,U=A+w;E<U;E++){Ut(f,3*E,l,c),f.needsUpdate=!0;let N=f.distanceToTriangle(m,g,d);if(N<_&&(y.copy(g),p&&p.copy(d),_=N,x=E,M=P),N<r)return!0}}}}}),An.releasePrimitive(f),An.releasePrimitive(m),_===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=_,n.faceIndex=x,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Uc),y.applyMatrix4(Uc),i.distance=y.sub(i.point).length(),i.faceIndex=M),n)}function om(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position,r,o,a,c,l=0,h=s._roots;for(let f=0,m=h.length;f<m;f++)r=h[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),u(0,l),l+=r.byteLength;function u(f,m,g=!1){let y=f*2;if(a[y+15]===65535){let p=o[f+6],_=a[y+14],x=1/0,M=1/0,A=1/0,w=-1/0,T=-1/0,P=-1/0;for(let b=p,E=p+_;b<E;b++){let U=3*s.resolveTriangleIndex(b);for(let N=0;N<3;N++){let H=U+N;H=n?n[H]:H;let D=i.getX(H),B=i.getY(H),z=i.getZ(H);D<x&&(x=D),D>w&&(w=D),B<M&&(M=B),B>T&&(T=B),z<A&&(A=z),z>P&&(P=z)}}return c[f+0]!==x||c[f+1]!==M||c[f+2]!==A||c[f+3]!==w||c[f+4]!==T||c[f+5]!==P?(c[f+0]=x,c[f+1]=M,c[f+2]=A,c[f+3]=w,c[f+4]=T,c[f+5]=P,!0):!1}else{let p=f+8,_=o[f+6],x=p+m,M=_+m,A=g,w=!1,T=!1;e?A||(w=e.has(x),T=e.has(M),A=!w&&!T):(w=!0,T=!0);let P=A||w,b=A||T,E=!1;P&&(E=u(p,m,A));let U=!1;b&&(U=u(_,m,A));let N=E||U;if(N)for(let H=0;H<3;H++){let D=p+H,B=_+H,z=c[D],$=c[D+3],te=c[B],Y=c[B+3];c[f+H]=z<te?z:te,c[f+H+3]=$>Y?$:Y}return N}}}var am=new C;function cm(s,e,t,n,i){_t.setBuffer(s._roots[e]),ih(0,s,t,n,i),_t.clearBuffer()}function ih(s,e,t,n,i){let{float32Array:r,uint16Array:o,uint32Array:a}=_t,c=s*2;if(qt(c,o)){let h=jt(s,a),u=en(c,o);Kp(e,t,n,h,u,i)}else{let h=hn(s);ti(h,r,n,am)&&ih(h,e,t,n,i);let u=fn(s,a);ti(u,r,n,am)&&ih(u,e,t,n,i)}}var lm=new C,RM=["x","y","z"];function um(s,e,t,n){_t.setBuffer(s._roots[e]);let i=sh(0,s,t,n);return _t.clearBuffer(),i}function sh(s,e,t,n){let{float32Array:i,uint16Array:r,uint32Array:o}=_t,a=s*2;if(qt(a,r)){let l=jt(s,o),h=en(a,r);return Jp(e,t,n,l,h)}else{let l=Ec(s,o),h=RM[l],f=n.direction[h]>=0,m,g;f?(m=hn(s),g=fn(s,o)):(m=fn(s,o),g=hn(s));let d=ti(m,i,n,lm)?sh(m,e,t,n):null;if(d){let x=d.point[h];if(f?x<=i[g+l]:x>=i[g+l+3])return d}let _=ti(g,i,n,lm)?sh(g,e,t,n):null;return d&&_?d.distance<=_.distance?d:_:d||_||null}}var Oc=new gt,Br=new pn,zr=new pn,ko=new ze,hm=new Kt,Fc=new Kt;function fm(s,e,t,n){_t.setBuffer(s._roots[e]);let i=rh(0,s,t,n);return _t.clearBuffer(),i}function rh(s,e,t,n,i=null){let{float32Array:r,uint16Array:o,uint32Array:a}=_t,c=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),hm.set(t.boundingBox.min,t.boundingBox.max,n),i=hm),qt(c,o)){let h=e.geometry,u=h.index,f=h.attributes.position,m=t.index,g=t.attributes.position,y=jt(s,a),d=en(c,o);if(ko.copy(n).invert(),t.boundsTree)return Rt(s,r,Fc),Fc.matrix.copy(ko),Fc.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:_=>Fc.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(n),_.b.applyMatrix4(n),_.c.applyMatrix4(n),_.needsUpdate=!0;for(let x=y,M=d+y;x<M;x++)if(Ut(zr,3*e.resolveTriangleIndex(x),u,f),zr.needsUpdate=!0,_.intersectsTriangle(zr))return!0;return!1}});for(let p=y,_=d+y;p<_;p++){let x=e.resolveTriangleIndex(p);Ut(Br,3*x,u,f),Br.a.applyMatrix4(ko),Br.b.applyMatrix4(ko),Br.c.applyMatrix4(ko),Br.needsUpdate=!0;for(let M=0,A=m.count;M<A;M+=3)if(Ut(zr,M,m,g),zr.needsUpdate=!0,Br.intersectsTriangle(zr))return!0}}else{let h=s+8,u=a[s+6];return Rt(h,r,Oc),!!(i.intersectsBox(Oc)&&rh(h,e,t,n,i)||(Rt(u,r,Oc),i.intersectsBox(Oc)&&rh(u,e,t,n,i)))}}var Bc=new ze,oh=new Kt,Vo=new Kt,CM=new C,PM=new C,IM=new C,LM=new C;function dm(s,e,t,n={},i={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),oh.set(e.boundingBox.min,e.boundingBox.max,t),oh.needsUpdate=!0;let a=s.geometry,c=a.attributes.position,l=a.index,h=e.attributes.position,u=e.index,f=An.getPrimitive(),m=An.getPrimitive(),g=CM,y=PM,d=null,p=null;i&&(d=IM,p=LM);let _=1/0,x=null,M=null;return Bc.copy(t).invert(),Vo.matrix.copy(Bc),s.shapecast({boundsTraverseOrder:A=>oh.distanceToBox(A),intersectsBounds:(A,w,T)=>T<_&&T<o?(w&&(Vo.min.copy(A.min),Vo.max.copy(A.max),Vo.needsUpdate=!0),!0):!1,intersectsRange:(A,w)=>{if(e.boundsTree){let T=e.boundsTree;return T.shapecast({boundsTraverseOrder:P=>Vo.distanceToBox(P),intersectsBounds:(P,b,E)=>E<_&&E<o,intersectsRange:(P,b)=>{for(let E=P,U=P+b;E<U;E++){let N=T.resolveTriangleIndex(E);Ut(m,3*N,u,h),m.a.applyMatrix4(t),m.b.applyMatrix4(t),m.c.applyMatrix4(t),m.needsUpdate=!0;for(let H=A,D=A+w;H<D;H++){let B=s.resolveTriangleIndex(H);Ut(f,3*B,l,c),f.needsUpdate=!0;let z=f.distanceToTriangle(m,g,d);if(z<_&&(y.copy(g),p&&p.copy(d),_=z,x=H,M=E),z<r)return!0}}}})}else{let T=xi(e);for(let P=0,b=T;P<b;P++){Ut(m,3*P,u,h),m.a.applyMatrix4(t),m.b.applyMatrix4(t),m.c.applyMatrix4(t),m.needsUpdate=!0;for(let E=A,U=A+w;E<U;E++){let N=s.resolveTriangleIndex(E);Ut(f,3*N,l,c),f.needsUpdate=!0;let H=f.distanceToTriangle(m,g,d);if(H<_&&(y.copy(g),p&&p.copy(d),_=H,x=E,M=P),H<r)return!0}}}}}),An.releasePrimitive(f),An.releasePrimitive(m),_===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=_,n.faceIndex=x,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Bc),y.applyMatrix4(Bc),i.distance=y.sub(i.point).length(),i.faceIndex=M),n)}function pm(){return typeof SharedArrayBuffer<"u"}var Go=new _t.constructor,zc=new _t.constructor,ls=new as(()=>new gt),Hr=new gt,kr=new gt,ah=new gt,ch=new gt,lh=!1;function mm(s,e,t,n){if(lh)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");lh=!0;let i=s._roots,r=e._roots,o,a=0,c=0,l=new ze().copy(t).invert();for(let h=0,u=i.length;h<u;h++){Go.setBuffer(i[h]),c=0;let f=ls.getPrimitive();Rt(0,Go.float32Array,f),f.applyMatrix4(l);for(let m=0,g=r.length;m<g&&(zc.setBuffer(r[h]),o=ui(0,0,t,l,n,a,c,0,0,f),zc.clearBuffer(),c+=r[m].length,!o);m++);if(ls.releasePrimitive(f),Go.clearBuffer(),a+=i[h].length,o)break}return lh=!1,o}function ui(s,e,t,n,i,r=0,o=0,a=0,c=0,l=null,h=!1){let u,f;h?(u=zc,f=Go):(u=Go,f=zc);let m=u.float32Array,g=u.uint32Array,y=u.uint16Array,d=f.float32Array,p=f.uint32Array,_=f.uint16Array,x=s*2,M=e*2,A=qt(x,y),w=qt(M,_),T=!1;if(w&&A)h?T=i(jt(e,p),en(e*2,_),jt(s,g),en(s*2,y),c,o+e,a,r+s):T=i(jt(s,g),en(s*2,y),jt(e,p),en(e*2,_),a,r+s,c,o+e);else if(w){let P=ls.getPrimitive();Rt(e,d,P),P.applyMatrix4(t);let b=hn(s),E=fn(s,g);Rt(b,m,Hr),Rt(E,m,kr);let U=P.intersectsBox(Hr),N=P.intersectsBox(kr);T=U&&ui(e,b,n,t,i,o,r,c,a+1,P,!h)||N&&ui(e,E,n,t,i,o,r,c,a+1,P,!h),ls.releasePrimitive(P)}else{let P=hn(e),b=fn(e,p);Rt(P,d,ah),Rt(b,d,ch);let E=l.intersectsBox(ah),U=l.intersectsBox(ch);if(E&&U)T=ui(s,P,t,n,i,r,o,a,c+1,l,h)||ui(s,b,t,n,i,r,o,a,c+1,l,h);else if(E)if(A)T=ui(s,P,t,n,i,r,o,a,c+1,l,h);else{let N=ls.getPrimitive();N.copy(ah).applyMatrix4(t);let H=hn(s),D=fn(s,g);Rt(H,m,Hr),Rt(D,m,kr);let B=N.intersectsBox(Hr),z=N.intersectsBox(kr);T=B&&ui(P,H,n,t,i,o,r,c,a+1,N,!h)||z&&ui(P,D,n,t,i,o,r,c,a+1,N,!h),ls.releasePrimitive(N)}else if(U)if(A)T=ui(s,b,t,n,i,r,o,a,c+1,l,h);else{let N=ls.getPrimitive();N.copy(ch).applyMatrix4(t);let H=hn(s),D=fn(s,g);Rt(H,m,Hr),Rt(D,m,kr);let B=N.intersectsBox(Hr),z=N.intersectsBox(kr);T=B&&ui(b,H,n,t,i,o,r,c,a+1,N,!h)||z&&ui(b,D,n,t,i,o,r,c,a+1,N,!h),ls.releasePrimitive(N)}}return T}var Hc=new Kt,gm=new gt,DM={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0},Wo=class s{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,i=e._roots,r=e._indirectBuffer,o=n.getIndex(),a;return t.cloneBuffers?a={roots:i.map(c=>c.slice()),index:o.array.slice(),indirectBuffer:r?r.slice():null}:a={roots:i,index:o.array,indirectBuffer:r},a}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};let{index:i,roots:r,indirectBuffer:o}=e,a=new s(t,{...n,[Mc]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=t.getIndex();if(c===null){let l=new Lt(e.index,1,!1);t.setIndex(l)}else c.array!==i&&(c.array.set(i),c.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(t=Object.assign({...DM,[Mc]:!1},t),t.useSharedArrayBuffer&&!pm())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=e,this._roots=null,this._indirectBuffer=null,t[Mc]||(Bp(this,t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new gt)));let{_indirectBuffer:n}=this;this.resolveTriangleIndex=t.indirect?i=>n[i]:i=>i}refit(e=null){return(this.indirect?om:$p)(this,e)}traverse(e,t=0){let n=this._roots[t],i=new Uint32Array(n),r=new Uint16Array(n);o(0);function o(a,c=0){let l=a*2,h=r[l+15]===65535;if(h){let u=i[a+6],f=r[l+14];e(c,h,new Float32Array(n,a*4,6),u,f)}else{let u=a+32/4,f=i[a+6],m=i[a+7];e(c,h,new Float32Array(n,a*4,6),m)||(o(u,c+1),o(f,c+1))}}}raycast(e,t=Hn){let n=this._roots,i=this.geometry,r=[],o=t.isMaterial,a=Array.isArray(t),c=i.groups,l=o?t.side:t,h=this.indirect?cm:em;for(let u=0,f=n.length;u<f;u++){let m=a?t[c[u].materialIndex].side:l,g=r.length;if(h(this,u,m,e,r),a){let y=c[u].materialIndex;for(let d=g,p=r.length;d<p;d++)r[d].face.materialIndex=y}}return r}raycastFirst(e,t=Hn){let n=this._roots,i=this.geometry,r=t.isMaterial,o=Array.isArray(t),a=null,c=i.groups,l=r?t.side:t,h=this.indirect?um:nm;for(let u=0,f=n.length;u<f;u++){let m=o?t[c[u].materialIndex].side:l,g=h(this,u,m,e);g!=null&&(a==null||g.distance<a.distance)&&(a=g,o&&(g.face.materialIndex=c[u].materialIndex))}return a}intersectsGeometry(e,t){let n=!1,i=this._roots,r=this.indirect?fm:sm;for(let o=0,a=i.length;o<a&&(n=r(this,o,e,t),!n);o++);return n}shapecast(e){let t=An.getPrimitive(),n=this.indirect?jp:Yp,{boundsTraverseOrder:i,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=e;if(o&&a){let u=o;o=(f,m,g,y,d)=>u(f,m,g,y,d)?!0:n(f,m,this,a,g,y,t)}else o||(a?o=(u,f,m,g)=>n(u,f,this,a,m,g,t):o=(u,f,m)=>m);let c=!1,l=0,h=this._roots;for(let u=0,f=h.length;u<f;u++){let m=h[u];if(c=Hp(this,u,r,o,i,l),c)break;l+=m.byteLength}return An.releasePrimitive(t),c}bvhcast(e,t,n){let{intersectsRanges:i,intersectsTriangles:r}=n,o=An.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?g=>{let y=this.resolveTriangleIndex(g);Ut(o,y*3,a,c)}:g=>{Ut(o,g*3,a,c)},h=An.getPrimitive(),u=e.geometry.index,f=e.geometry.attributes.position,m=e.indirect?g=>{let y=e.resolveTriangleIndex(g);Ut(h,y*3,u,f)}:g=>{Ut(h,g*3,u,f)};if(r){let g=(y,d,p,_,x,M,A,w)=>{for(let T=p,P=p+_;T<P;T++){m(T),h.a.applyMatrix4(t),h.b.applyMatrix4(t),h.c.applyMatrix4(t),h.needsUpdate=!0;for(let b=y,E=y+d;b<E;b++)if(l(b),o.needsUpdate=!0,r(o,h,b,T,x,M,A,w))return!0}return!1};if(i){let y=i;i=function(d,p,_,x,M,A,w,T){return y(d,p,_,x,M,A,w,T)?!0:g(d,p,_,x,M,A,w,T)}}else i=g}return mm(this,e,t,i)}intersectsBox(e,t){return Hc.set(e.min,e.max,t),Hc.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Hc.intersectsBox(n),intersectsTriangle:n=>Hc.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},i={},r=0,o=1/0){return(this.indirect?dm:rm)(this,e,t,n,i,r,o)}closestPointToPoint(e,t={},n=0,i=1/0){return kp(this,e,t,n,i)}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{Rt(0,new Float32Array(n),gm),e.union(gm)}),e}};var xm=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var ym=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`;var ST=`
	${xm}
	${ym}
`;var Vc={real:{h:1.8,r:.21,step:.27,walk:1.5,run:3.6,jump:.5,g:9.8,cam:2.4},micro:{h:.175,r:.035,step:.03,walk:.32,run:.9,jump:.3,g:4,cam:.45}},_m=(s,e,t)=>Object.fromEntries(Object.keys(s).map(n=>[n,s[n]*(e[n]/s[n])**t])),UM=s=>{for(let e=s;e;e=e.parent)if(!e.visible)return!1;return!0};function uh(s,e,{skip:t=/^(sky|outside|dust|screen|string lights|sunbeam)$/,pad:n=1.5,top:i=12}={}){s.updateMatrixWorld(!0);let r=[],o=new C,a=new C,c=new C,l=new ze,h=e.x0-n,u=e.x1+n,f=e.z0-n,m=e.z1+n,g=T=>[o,a,c].every(T);s.traverse(T=>{if(!T.isMesh||T.isSkinnedMesh||t.test(T.name)||T.userData.ghost||!UM(T))return;let P=T.geometry,b=P.attributes.position,E=P.index,U=E?E.count:b.count;for(let N=0;N<(T.isInstancedMesh?T.count:1);N++){T.isInstancedMesh?(T.getMatrixAt(N,l),l.premultiply(T.matrixWorld)):l.copy(T.matrixWorld);for(let H=0;H+2<U;H+=3)[o,a,c].forEach((D,B)=>D.fromBufferAttribute(b,E?E.getX(H+B):H+B).applyMatrix4(l)),!(g(D=>D.x<h)||g(D=>D.x>u)||g(D=>D.z<f)||g(D=>D.z>m)||g(D=>D.y>i)||g(D=>D.y<-3))&&r.push(o.x,o.y,o.z,a.x,a.y,a.z,c.x,c.y,c.z)}});let y=new Dt;y.setAttribute("position",new Lt(new Float32Array(r),3));let d=new Wo(y),p=new Li,_=new vn,x=new gt,M=new C,A=new C,w=new C;return{count:r.length/9,bvh:d,ray(T,P){return p.origin.copy(T),p.direction.copy(P),d.raycastFirst(p,Mt)?.distance??1/0},push(T,P,b,E,U=5){let N=0;for(let H=0;H<U;H++){_.start.set(T.x,T.y+b+P,T.z),_.end.set(T.x,Math.max(T.y+b+P+1e-4,T.y+E-P),T.z),x.makeEmpty(),x.expandByPoint(_.start),x.expandByPoint(_.end),x.expandByScalar(P);let D=0,B=0,z=0;if(d.shapecast({intersectsBounds:$=>$.intersectsBox(x),intersectsTriangle:$=>{let te=$.closestPointToSegment(_,M,A);if(te>=P-1e-6||P-te<=D)return!1;let Y=A.x-M.x,ue=A.z-M.z,ce=Math.hypot(Y,ue);return(ce<1e-5||te<1e-5)&&($.getNormal(w),Y=w.x,ue=w.z,ce=Math.hypot(Y,ue),ce<.001&&(Y=1,ue=0,ce=1)),D=P-te,B=Y/ce,z=ue/ce,!1}}),N=D,D<1e-5)break;T.x+=B*(D+1e-5),T.z+=z*(D+1e-5)}return N}}}var OM=new C(0,-1,0),kc=new C(0,1,0);function vm(s,e,t=null){let n=new C,i=new C,r={at:new C(e.x,e.y??0,e.z),vy:0,ground:!0,heading:e.yaw??0,speed:0,deep:0},o=r.at.clone(),a=(f,m,g)=>{let y=s.ray(n.set(f,m,g),OM);return y===1/0?null:m-y};function c(f,m,g,y){let d=a(f,m+y.step,g);return d===null||Math.abs(d-m)>y.step||(i.set(f,d,g),s.ray(n.set(f,d+y.step,g),kc)<y.h-y.step)||s.push(i,y.r,y.step,y.h,1)>1e-5?null:d}function l(f,m=null,g=3){let{x:y,y:d,z:p}=r.at,_=[d,d-.2,d-.45,d-.8,0],x=null;for(let M=0;M<=g;M+=.08)for(let A=0,w=M?20:1;A<w;A++){let T=A/w*Math.PI*2,P=y+Math.cos(T)*M,b=p+Math.sin(T)*M;for(let E of _){let U=c(P,E,b,f);if(U===null)continue;let N=new C(P-y,0,b-p),H=N.length();if(m&&H>.01&&s.ray(n.set(y,d+m.h*.6,p),N.normalize())<H){x??=[P,U,b];continue}return r.at.set(P,U,b),r.vy=0,r.deep=0,o.copy(r.at),!0}}return x?(r.at.set(...x),r.vy=0,r.deep=0,o.copy(r.at),!0):!1}let h=f=>r.ground?(r.vy=Math.sqrt(2*f.g*f.jump),r.ground=!1,!0):!1;function u(f,m,g,y,d){let p=Math.min(1,Math.hypot(m,g)),_=p>.08?(y?d.run:d.walk)*p:0;if(r.speed+=(_-r.speed)*(1-Math.exp(-f*10)),p>.08){let b=Math.atan2(m,g)-r.heading;r.heading+=Math.atan2(Math.sin(b),Math.cos(b))*(1-Math.exp(-f*12))}let x=p>.08?m/Math.hypot(m,g):Math.sin(r.heading),M=p>.08?g/Math.hypot(m,g):Math.cos(r.heading),A=r.speed*f,w=Math.max(1,Math.ceil(A/(d.r*.5)));for(let b=0;b<w;b++){let{x:E,z:U}=r.at;r.at.x+=x*A/w,r.at.z+=M*A/w,t&&(r.at.x=Math.min(t.x1-d.r,Math.max(t.x0+d.r,r.at.x)),r.at.z=Math.min(t.z1-d.r,Math.max(t.z0+d.r,r.at.z)));let N=s.ray(n.set(r.at.x,r.at.y+d.step,r.at.z),kc)+d.step,H=s.push(r.at,d.r,d.step,Math.max(d.step+d.r*2,Math.min(d.h,N-.01))),D=a(r.at.x,r.at.y+d.step,r.at.z),B=D!==null&&D>r.at.y+.001&&s.ray(n.set(r.at.x,D+d.step,r.at.z),kc)<d.h-d.step;if(H>d.r*.25&&H>=r.deep-1e-4||D===null||B){r.at.x=E,r.at.z=U;break}r.deep=H}let T=r.at.y;if(!r.ground){let b=r.vy*f;if(b>0){let E=s.ray(n.set(r.at.x,r.at.y+d.h*.5,r.at.z),kc)-d.h*.5;b>=E&&(b=Math.max(0,E-.001),r.vy=0)}r.at.y+=b,r.vy-=d.g*f}let P=a(r.at.x,Math.max(T,r.at.y)+d.step,r.at.z);P!==null&&(r.ground?P>=r.at.y-d.step*1.2?r.at.y+=(P-r.at.y)*(1-Math.exp(-f*22)):(r.ground=!1,r.vy=0):r.vy<=0&&r.at.y<=P&&(r.at.y=P,r.vy=0,r.ground=!0)),r.ground&&P!==null?o.copy(r.at):(r.at.y<o.y-12||P===null&&!r.ground&&r.vy<-3)&&(r.at.copy(o),r.vy=0,r.ground=!0)}return Object.assign(r,{step:u,jump:h,settle:l,fits:c,floorUnder:a})}function hh(s,e,t,n){let i=new C().subVectors(t,e),r=i.length(),o=s.ray(e,i.normalize());return Math.max(0,Math.min(1,(o-n)/r))}function fh(s,e){if(e===Qd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Co||e===pc){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Co)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Gr=class extends Oi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _h(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Lh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ss.extractUrlBase(e);o=ss.resolveURL(l,this.path)}else o=ss.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ao(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Tm){try{o[xt.KHR_BINARY_GLTF]=new Dh(e)}catch(u){i&&i(u);return}r=JSON.parse(o[xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Hh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case xt.KHR_MATERIALS_UNLIT:o[u]=new xh;break;case xt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Nh(r,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:o[u]=new Uh;break;case xt.KHR_MESH_QUANTIZATION:o[u]=new Oh;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function FM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},gh=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ve(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],rn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Er(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ln(h),l.distance=u;break;case"spot":l=new lc(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,hs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},xh=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return Xt}extendParams(e,t,n){let i=[];e.color=new Ve(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],rn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,St))}return Promise.all(i)}},yh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},_h=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(a,a)}return Promise.all(r)}},vh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Mh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ve(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],rn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,St)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},bh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Sh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ve().setRGB(a[0],a[1],a[2],rn),Promise.all(r)}},Eh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Th=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ve().setRGB(a[0],a[1],a[2],rn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,St)),Promise.all(r)}},wh=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ah=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Rh=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ch=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ph=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ih=class{constructor(e){this.name=xt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(m){return m.buffer}):o.ready.then(function(){let m=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(m),h,u,f,i.mode,i.filter),m})})}else return null}},Lh=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==ni.TRIANGLES&&l.mode!==ni.TRIANGLE_STRIP&&l.mode!==ni.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,m=[];for(let g of u){let y=new ze,d=new C,p=new Ft,_=new C(1,1,1),x=new pi(g.geometry,g.material,f);for(let M=0;M<f;M++)c.TRANSLATION&&d.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,M),c.SCALE&&_.fromBufferAttribute(c.SCALE,M),x.setMatrixAt(M,y.compose(d,p,_));for(let M in c)if(M==="_COLOR_0"){let A=c[M];x.instanceColor=new Rs(A.array,A.itemSize,A.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,c[M]);Et.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),m.push(x)}return h.isGroup?(h.clear(),h.add(...m),h):m[0]}))}},Tm="glTF",Xo=12,Mm={JSON:1313821514,BIN:5130562},Dh=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Tm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Xo,r=new DataView(e,Xo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Mm.JSON){let l=new Uint8Array(e,Xo+o,a);this.content=n.decode(l)}else if(c===Mm.BIN){let l=Xo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Nh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Bh[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Bh[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],m=Vr[f.componentType];l[u]=m.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(m){for(let g in m.attributes){let y=m.attributes[g],d=c[g];d!==void 0&&(y.normalized=d)}u(m)},a,l,rn,f)})})}},Uh=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Oh=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},Gc=class extends ts{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,m=f*u,g=e*l,y=g-l,d=-2*m+3*f,p=m-f,_=1-d,x=p-f+u;for(let M=0;M!==a;M++){let A=o[y+M+a],w=o[y+M+c]*h,T=o[g+M+a],P=o[g+M]*h;r[M]=_*A+x*w+d*T+p*P}return r}},BM=new Ft,Fh=class extends Gc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return BM.fromArray(r).normalize().toArray(r),r}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bm={9728:tn,9729:Sn,9984:Pa,9985:Cu,9986:so,9987:Qi},Sm={33071:_n,33648:fo,10497:Ci},dh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},us={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},zM={CUBICSPLINE:void 0,LINEAR:Ts,STEP:mr},ph={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function HM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new In({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hn})),s.DefaultMaterial}function Ns(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function hs(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function kM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function VM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function GM(s){let e,t=s.extensions&&s.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+mh(t.attributes):e=s.indices+":"+mh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+mh(s.targets[n]);return e}function mh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function zh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function WM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var XM=new ze,Hh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new FM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new ac(this.options.manager):this.textureLoader=new uc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ao(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ns(r,a,i),hs(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ss.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=dh[i.type],a=Vr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Lt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=dh[i.type],l=Vr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,m=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,y,d;if(m&&m!==u){let p=Math.floor(f/m),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,x=t.cache.get(_);x||(y=new l(a,p*m,i.count*m/h),x=new _r(y,m/h),t.cache.add(_,x)),d=new As(x,c,f%m/h,g)}else a===null?y=new l(i.count*c):y=new l(a,f,i.count*c),d=new Lt(y,c,g);if(i.sparse!==void 0){let p=dh.SCALAR,_=Vr[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,A=new _(o[1],x,i.sparse.count*p),w=new l(o[2],M,i.sparse.count*c);a!==null&&(d=new Lt(d.array.slice(),d.itemSize,d.normalized));for(let T=0,P=A.length;T<P;T++){let b=A[T];if(d.setX(b,w[T*c]),c>=2&&d.setY(b,w[T*c+1]),c>=3&&d.setZ(b,w[T*c+2]),c>=4&&d.setW(b,w[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return d})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=bm[f.magFilter]||Sn,h.minFilter=bm[f.minFilter]||Qi,h.wrapS=Sm[f.wrapS]||Ci,h.wrapT=Sm[f.wrapT]||Ci,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,m){let g=f;t.isImageBitmapLoader===!0&&(g=function(y){let d=new dn(y);d.needsUpdate=!0,f(d)}),t.load(ss.resolveURL(u,r.path),g,void 0,m)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),u.userData.mimeType=o.mimeType||WM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[xt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new es,Cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Mo,Cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return In}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[xt.KHR_MATERIALS_UNLIT]){let u=i[xt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ve(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],rn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,St)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Mt);let h=r.alphaMode||ph.OPAQUE;if(h===ph.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ph.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Xt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ee(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Xt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Xt){let u=r.emissiveFactor;a.emissive=new Ve().setRGB(u[0],u[1],u[2],rn)}return r.emissiveTexture!==void 0&&o!==Xt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,St)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),hs(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ns(i,u,r),u})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Em(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=GM(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Em(new Dt,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?HM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let m=0,g=h.length;m<g;m++){let y=h[m],d=o[m],p,_=l[m];if(d.mode===ni.TRIANGLES||d.mode===ni.TRIANGLE_STRIP||d.mode===ni.TRIANGLE_FAN||d.mode===void 0)p=r.isSkinnedMesh===!0?new $a(y,_):new Zt(y,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),d.mode===ni.TRIANGLE_STRIP?p.geometry=fh(p.geometry,pc):d.mode===ni.TRIANGLE_FAN&&(p.geometry=fh(p.geometry,Co));else if(d.mode===ni.LINES)p=new Ka(y,_);else if(d.mode===ni.LINE_STRIP)p=new vr(y,_);else if(d.mode===ni.LINE_LOOP)p=new Ja(y,_);else if(d.mode===ni.POINTS)p=new Cs(y,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+d.mode);Object.keys(p.geometry.morphAttributes).length>0&&VM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),hs(p,r),d.extensions&&Ns(i,p,d),t.assignFinalMaterial(p),u.push(p)}for(let m=0,g=u.length;m<g;m++)t.associations.set(u[m],{meshes:e,primitives:m});if(u.length===1)return r.extensions&&Ns(i,u[0],r),u[0];let f=new dt;r.extensions&&Ns(i,f,r),t.associations.set(f,{meshes:e});for(let m=0,g=u.length;m<g;m++)f.add(u[m]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new sn(Tr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new yr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),hs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new ze;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Za(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let m=i.channels[u],g=i.samplers[m.sampler],y=m.target,d=y.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,_=i.parameters!==void 0?i.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",d)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(g),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],m=u[1],g=u[2],y=u[3],d=u[4],p=[];for(let _=0,x=f.length;_<x;_++){let M=f[_],A=m[_],w=g[_],T=y[_],P=d[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let b=n._createAnimationTracks(M,A,w,T,P);if(b)for(let E=0;E<b.length;E++)p.push(b[E])}return new br(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(m){m.isSkinnedMesh&&m.bind(f,XM)});for(let m=0,g=u.length;m<g;m++)h.add(u[m]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new vo:l.length>1?h=new dt:l.length===1?h=l[0]:h=new Et,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),hs(h,r),r.extensions&&Ns(n,h,r),r.matrix!==void 0){let u=new ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new dt;n.name&&(r.name=i.createUniqueName(n.name)),hs(r,n),n.extensions&&Ns(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,m]of i.associations)(f instanceof Cn||f instanceof dn)&&u.set(f,m);return h.traverse(f=>{let m=i.associations.get(f);m!=null&&u.set(f,m)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];us[r.path]===us.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(us[r.path]){case us.weights:l=Ni;break;case us.rotation:l=gi;break;case us.position:case us.scale:l=Ui;break;default:switch(n.itemSize){case 1:l=Ni;break;case 2:case 3:default:l=Ui;break}break}let h=i.interpolation!==void 0?zM[i.interpolation]:Ts,u=this._getArrayFromAccessor(n);for(let f=0,m=c.length;f<m;f++){let g=new l(c[f]+"."+us[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=zh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof gi?Fh:Gc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function qM(s,e,t){let n=e.attributes,i=new gt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),a.normalized){let h=zh(Vr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new C,c=new C;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],m=f.min,g=f.max;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),f.normalized){let y=zh(Vr[f.componentType]);c.multiplyScalar(y)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Tn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Em(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Bh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return bt.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`),hs(s,e),qM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?kM(s,e.targets,t):s})}function wm(s){s.traverse(e=>{if(!e.isMesh)return;e.castShadow=!0,e.frustumCulled=!1,e.isSkinnedMesh&&e.normalizeSkinWeights();let t=e.material;t.transparent=!1,t.depthWrite=!0,t.alphaTest=/short02|eye|brow|high-poly/.test(t.name)?.5:0,/high-poly/.test(t.name)&&(t.roughness=.12,t.metalness=0),/brow/.test(t.name)&&(t.alphaTest=.25,t.side=Mt,t.roughness=.75,t.metalness=0,t.emissive.set(1839884)),/body|ears|lips/.test(t.name)&&(t.roughness=.62)})}var Wr=new C(1,0,0),YM=new C(0,1,0),Am=-1,fs=(s,e)=>new Ft().setFromAxisAngle(s,e);async function Rm(s){let e=await new Promise((p,_)=>new Gr().parse(s,"",p,_)),t=e.scene;wm(t),t.updateMatrixWorld(!0);let n=new gt().setFromObject(t),i=n.max.y-n.min.y,r={},o={},a={},c={};t.traverse(p=>{p.isBone&&(r[p.name]=p),p.castShadow=!1});for(let[p,_]of Object.entries(r))o[p]=_.getWorldQuaternion(new Ft),a[p]=_.quaternion.clone(),c[p]=_.getWorldPosition(new C);let l={};for(let p of["l","r"]){let _=c[`lowerarm_${p}`].clone().sub(c[`upperarm_${p}`]).normalize();l[p]=new Ft().setFromUnitVectors(_,new C(Math.sign(_.x)*.16,-1,.02).normalize())}let h={};for(let p of["l","r"]){let _=c[`hand_${p}`].clone().sub(c[`lowerarm_${p}`]).normalize();h[p]=new Ft().setFromUnitVectors(_,new C(Math.sign(_.x)*.06,-1,.06).normalize())}for(let p of["l","r"]){let _=c[`index_01_${p}`].clone().sub(c[`pinky_01_${p}`]).normalize().multiplyScalar(p==="l"?Am:-Am);for(let x of["index","middle","ring","pinky"])for(let M of["01","02","03"]){let A=`${x}_${M}_${p}`;r[A]&&r[A].quaternion.copy(a[A]).multiply(fs(_.clone().applyQuaternion(o[A].clone().invert()).normalize(),.55))}}let u=new dt,f=new dt;u.add(t),t.position.y=-n.min.y,u.scale.setScalar(1/i),f.add(u);let m=0,g=0,y=0,d=new Ft;return{root:f,update(p,_,x=!1){y+=p,g+=(_-g)*(1-Math.exp(-p*12)),m+=p*(4.2+3.4*g)*(g>.02?1:0)*Math.min(1,.45+g);let M=x?.7:Math.sin(m),A=x?.4:Math.cos(m),w=x?.8:g,T={},P=(E,U,N)=>{let H=r[E];H&&(T[E]=N,H.quaternion.copy(d.copy(T[U]||o[U]).invert().multiply(N)))};for(let[E,U]of[["l",1],["r",-1]]){let N=-.5*w*M*U,H=.95*w*Math.max(0,A*U)+.08*w+(x?.35:0);P(`thigh_${E}`,"pelvis",fs(Wr,N).multiply(o[`thigh_${E}`])),P(`calf_${E}`,`thigh_${E}`,fs(Wr,N+H).multiply(o[`calf_${E}`])),P(`foot_${E}`,`calf_${E}`,fs(Wr,Math.max(-.2,Math.min(.35,N*.4+H*.25))).multiply(o[`foot_${E}`]))}let b=fs(YM,.1*w*M).multiply(fs(Wr,.012*Math.sin(y*1.7)));r.spine_02&&r.spine_02.quaternion.copy(d.copy(o[r.spine_02.parent.name]).invert().multiply(b).multiply(o.spine_02));for(let[E,U]of[["l",1],["r",-1]]){let N=.45*w*M*U,H=.1+.28*w+.18*w*Math.max(0,-M*U),D=r[`clavicle_${E}`];f.updateMatrixWorld(!0);let B=f.getWorldQuaternion(new Ft).invert(),z=B.multiply(D.getWorldQuaternion(new Ft)),$=fs(Wr,N).multiply(l[E]).multiply(o[`upperarm_${E}`]),te=fs(Wr,N-H).multiply(h[E]),Y=te.clone().multiply(o[`lowerarm_${E}`]);r[`upperarm_${E}`].quaternion.copy(z.invert().multiply($)),r[`lowerarm_${E}`].quaternion.copy($.clone().invert().multiply(Y)),r[`hand_${E}`].quaternion.copy(Y.clone().invert().multiply(te.clone().multiply(o[`hand_${E}`])))}u.position.y=-.01*w*Math.abs(M),u.rotation.x=.05*Math.min(1,g*.6)}}}var zt=(s,e={})=>new In({color:s,roughness:.6,...e}),mt=(s,e,t=0,n=0,i=0)=>{let r=new Zt(s,e);return r.position.set(t,n,i),r.castShadow=!0,r.receiveShadow=!0,r},hi=(s,e,t,n=28,i=!1)=>new Jn(s,e,t,n,1,i),Gn=(s,e,t)=>new Pn(s,e,t),$M=(s,e,t,n)=>{let i=new ci,r=s/2,o=e/2;return i.moveTo(-r+t,-o),i.lineTo(r-t,-o),i.quadraticCurveTo(r,-o,r,-o+t),i.lineTo(r,o-t),i.quadraticCurveTo(r,o,r-t,o),i.lineTo(-r+t,o),i.quadraticCurveTo(-r,o,-r,o-t),i.lineTo(-r,-o+t),i.quadraticCurveTo(-r,-o,-r+t,-o),new wo(i,{depth:n-.003,bevelSize:.0015,bevelThickness:.0015,bevelSegments:2}).translate(0,0,-n/2+.0015)};function ZM({spots:s,marks:e}){let[t,n,i]=e.glass,r=new dt,o=new dt,a=-.062,c=n-a;o.position.set(i,0,0),r.add(o);let l=zt(16777215,{transparent:!0,opacity:.16,roughness:.05,side:Mt,depthWrite:!1}),h=mt(hi(t*.9,t*.87,c*.74),zt(14254610,{roughness:.25,emissive:10112e3,emissiveIntensity:.35}),0,a+.008+c*.37);o.add(mt(hi(t,t*.95,c,28,!0),l,0,a+c/2),mt(hi(t*.95,t*.92,.009),l,0,a+.004),h);let u=zt(16774882,{roughness:1,emissive:16773328,emissiveIntensity:.32});o.add(mt(hi(t*.91,t*.9,c*.2),u,0,a+.008+c*.84));for(let m=0;m<9;m++){let g=m*2.4,y=t*.6*Math.sqrt(m/9),d=mt(new At(.015,10,8),u,Math.cos(g)*y,n-.012,Math.sin(g)*y);d.scale.y=.7,o.add(d)}let f=mt(new wn(.034,.0075,8,20,Math.PI),zt(15265520,{transparent:!0,opacity:.55,roughness:.1}),-t*.96,.004);return f.rotation.z=Math.PI/2,f.scale.set(1.15,.95,1),o.add(f),s.Right.add(r),{objects:[r]}}var kh,KM=()=>{if(kh)return kh;let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"#fff"),t.addColorStop(.4,"#ffffff88"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.fillRect(0,0,64,64),kh=new mi(s)};function JM({root:s,bones:e,spots:t,marks:n}){let i=new dt,r=new C,o=new Ft,a=.098,c=.04,l=document.createElement("canvas");l.width=64,l.height=128;let h=l.getContext("2d");h.fillStyle="#e9e2d0",h.fillRect(0,0,64,128),h.strokeStyle="#b9ae95";for(let w=-3;w<9;w++)h.beginPath(),h.moveTo(0,w*18),h.lineTo(64,w*18+34),h.stroke();let u=h.createLinearGradient(0,0,0,30);u.addColorStop(0,"#1c1410"),u.addColorStop(.5,"#6b5a45"),u.addColorStop(1,"#6b5a4500"),h.fillStyle=u,h.fillRect(0,0,64,30);let f=new mi(l);f.colorSpace=St;let m=zt(2757128,{emissive:16734738,emissiveIntensity:1}),g=mt(new Is(.0112,1),m,0,a);g.scale.y=.75,i.add(mt(hi(.0122,.0046,a+c,18),zt(16777215,{map:f,roughness:.95}),0,(a-c)/2),g,mt(new wn(.0112,.0022,6,16),zt(1840144,{roughness:1}),0,a-.002)),i.children[2].rotation.x=Math.PI/2,t.RightTips.add(i);let y=Array.from({length:34},()=>{let w=new Ya(new _o({map:KM(),color:15330286,transparent:!0,opacity:0,depthWrite:!1}));return w.visible=!1,w.userData={t:9,life:1,v:new C,size:.1,a:.3},w}),d=0,p=0,_=0;(s.parent??s).add(...y);let M=(w,T,P,b,E)=>{let U=y[d++%y.length],N=U.userData;U.position.copy(w),N.v.copy(T),N.t=0,N.life=b,N.size=P,N.a=E,U.visible=!0},A=w=>(Math.random()-.5)*w;return{objects:[i,...y],textures:[f],update(w,T){let P=s.scale.x,b=T>n.draw[0]&&T<n.draw[1],E=T>n.breath[0]&&T<n.breath[1];if(m.emissiveIntensity+=((b?4.5:1)-m.emissiveIntensity)*Math.min(1,w*6),(p-=w)<0&&(p=.19,M(i.localToWorld(r.set(0,a+.006,0)),new C(A(.03),.16,A(.03)).multiplyScalar(P),.022*P,1.5,.26)),E&&(_-=w)<0){_=.075,e.Mouth.getWorldPosition(r);let U=new C(0,0,1).applyQuaternion(e.Head.getWorldQuaternion(o));M(r,U.multiplyScalar(.42).add(new C(A(.1),-.02+A(.08),A(.1))).multiplyScalar(P),.045*P,1.5,.42)}for(let U of y){let N=U.userData;if(!U.visible)continue;N.t+=w;let H=N.t/N.life;if(H>=1){U.visible=!1;continue}N.v.multiplyScalar(Math.exp(-1.6*w)),N.v.y+=.07*P*w,U.position.addScaledVector(N.v,w),U.scale.setScalar(N.size*(1+4.2*H)),U.material.opacity=N.a*(1-H)*Math.min(1,H*8)}}}}function jM({root:s,spots:e,marks:t,hands:n,driver:i}){let r=new dt,o=t.club,a=zt(13225942,{metalness:.85,roughness:.25}),c=zt(1382171,{roughness:.3,metalness:.3}),l=o-.008;r.add(mt(hi(.0068,.0052,l-.16,12),a,0,.16+(l-.16)/2),mt(hi(.0098,.0118,.27,14),zt(1776414,{roughness:.95}),0,.045));let h=new dt;if(h.position.y=o,h.quaternion.fromArray(t.head),r.add(h),i){let _=mt(new At(.05,24,16),c,-.03,.008,.022);_.scale.set(.92,.54,1.12);let x=mt(Gn(.006,.046,.088),a,.012,.005,.022);x.rotation.z=.16,h.add(_,x)}else{let _=new ci;_.moveTo(.01,-.021),_.lineTo(-.07,-.021),_.quadraticCurveTo(-.092,-.019,-.09,.01),_.quadraticCurveTo(-.088,.046,-.068,.044),_.lineTo(.004,.008),_.quadraticCurveTo(.012,.002,.01,-.021);let x=new dt,M=new wo(_,{depth:.009,bevelSize:.003,bevelThickness:.003,bevelSegments:2});x.rotation.set(0,Math.PI/2,.42,"ZYX"),x.add(mt(M,zt(11844290,{metalness:.8,roughness:.32}),0,0,-.006));for(let A=0;A<6;A++)x.add(mt(Gn(.052,.0014,.001),zt(4869975),-.044,-.012+A*.0066,.0062));h.add(x,mt(hi(.0085,.0085,.03,12),c,0,.02)),h.children[1].quaternion.copy(h.quaternion).invert(),h.children[1].position.set(0,-.045,0).applyQuaternion(h.children[1].quaternion)}e.Left.add(r);let u=i?.036:.0214,f=mt(new At(.0214,20,14),zt(16777215,{roughness:.35}),t.ball[0]+.036,u,t.ball[2]+(i?.018:.04)),m=mt(hi(.006,.002,.02,8),zt(15325616),f.position.x,.008,f.position.z),g=f.position.clone(),y=new C,d=-1;m.visible=!!i,s.add(f,m);let p;return n?.traverse(_=>{let x=_.geometry?.attributes.position,M=_.geometry?.attributes.color;if(!M||p)return;let A=s.scale.x&&e.gloveFrom,w=M.clone();for(let T=0;T<x.count;T++)x.getX(T)>A&&w.setXYZ(T,1,.98,.94);p={g:_.geometry,c:M},_.geometry.setAttribute("color",w)}),{objects:[r,f,m],ball:f,undo(){p?.g.setAttribute("color",p.c)},strike(){d=0,i?y.set(26,8.5,0):y.set(21,12.5,0)},tee(){d=-1,f.position.copy(g),f.visible=!0},update(_,x,M){d>=0&&(d+=_,f.position.addScaledVector(y,_),y.y-=9.8*_,f.position.y<.021&&(f.position.y=.021,y.y=Math.abs(y.y)*.4,y.x*=.7),d>5&&(f.visible=!1)),(M==="GolfReady"&&d>0||M==="Golf"&&d>0&&x<.3)&&this.tee()}}}function QM({root:s,marks:e}){let t=new dt,n=zt(9067060,{roughness:.55}),i=zt(2303532,{roughness:.5,metalness:.3}),r=zt(13883098,{metalness:.15,roughness:.42}),o=zt(3810328,{roughness:.7}),a=e.desk,c=e.keys[2],l=e.seat,h=c-.165;t.add(mt(Gn(1.12,.028,.52),n,0,a-.014,h+.26));for(let b of[-.5,.5])for(let E of[h+.05,h+.47])t.add(mt(Gn(.036,a-.028,.036),i,b,(a-.028)/2,E));t.add(mt(Gn(.98,a*.45,.014),n,0,a*.72,h+.47));let u=document.createElement("canvas");u.width=256,u.height=160;let f=u.getContext("2d"),m=new mi(u);m.colorSpace=St;let g=[],y=0;t.add(mt(Gn(.36,.012,.235),r,0,a+.006,c+.006),mt(Gn(.285,.003,.1),i,0,a+.0125,c+.035),mt(Gn(.1,.002,.06),zt(10133672,{metalness:.5,roughness:.4}),0,a+.0125,c-.062));let d=new pi(Gn(.0195,.004,.0165),zt(3817288,{roughness:.7}),48),p=new ze;for(let b=0;b<48;b++)d.setMatrixAt(b,p.makeTranslation((b%12-5.5)*.0232,a+.015,c+.035+(Math.floor(b/12)-1.5)*.0225));t.add(d);let _=new dt;_.position.set(0,a+.01,c+.12),_.rotation.x=.3;let x=new Zt(new wt(.338,.218),new Xt({map:m}));x.position.set(0,.124,-.0062),x.rotation.y=Math.PI,_.add(mt($M(.36,.245,.014,.007),r,0,.1225,-5e-4),x),t.add(_);let M=mt(hi(.03,.027,.075,20),zt(2046515),-.36,a+.0375,c+.02),A=mt(new wn(.02,.005,8,16),M.material,-.392,a+.038,c+.02);t.add(M,A),t.add(mt(Gn(.4,.05,.38),o,0,l-.025,-.02),mt(hi(.022,.022,l-.09,14),r,0,(l-.05)/2+.02,-.03));let w=mt(Gn(.38,.42,.045),o,0,l+.27,-.225);w.rotation.x=-.1,t.add(w,mt(Gn(.06,.16,.02),i,0,l+.03,-.215));for(let b=0;b<5;b++){let E=b/5*Math.PI*2,U=mt(Gn(.028,.022,.22),i,Math.sin(E)*.11,.035,-.03+Math.cos(E)*.11);U.rotation.y=E,t.add(U,mt(new At(.018,10,8),i,Math.sin(E)*.215,.018,-.03+Math.cos(E)*.215))}s.add(t);let T=()=>{f.fillStyle="#10161f",f.fillRect(0,0,256,160),f.fillStyle="#26313f",f.fillRect(0,0,256,14),["#ff5f57","#febc2e","#28c840"].forEach((b,E)=>{f.fillStyle=b,f.beginPath(),f.arc(10+E*11,7,3,0,7),f.fill()}),g.slice(-14).forEach((b,E)=>b.forEach(([U,N,H])=>{f.fillStyle=H,f.fillRect(U,22+E*9.6,N,4)})),m.needsUpdate=!0};for(let b=0;b<9;b++)g.push(P());T();function P(){let b=10+12*Math.floor(Math.random()*4);return Array.from({length:1+Math.floor(Math.random()*4)},()=>{let E=14+Math.random()*40,U=[b,E,["#8bd5ca","#eed49f","#c6a0f6","#a6da95","#cad3f5"][Math.floor(Math.random()*5)]];return b+=E+6,U}).filter(E=>E[0]+E[1]<250)}return{objects:[t],textures:[m],update(b,E){let U=E%6/6;(U<.6||U>.8)&&(y-=b)<0&&(y=.55,g.push(P()),g.length>20&&g.shift(),T())}}}function eb({spots:s,marks:e,root:t}){let i=mt(new At(.1085,32,20),zt(1456320,{roughness:.15})),r=zt(329228),o=new C;i.castShadow=!0;for(let[c,l]of[[-.13,.2],[.13,.2],[0,-.2]]){let h=mt(new kn(.013,16),r);o.set(Math.sin(c),Math.cos(c)*Math.cos(l),Math.cos(c)*Math.sin(l)).normalize(),h.position.copy(o).multiplyScalar(.1085+6e-4),h.quaternion.setFromUnitVectors(new C(0,0,1),o),i.add(h)}s.RightBall.add(i);let a=!1;return{objects:[i],ball:i,update(c,l){!a&&l>=e.hit&&(a=!0,t.attach(i)),a&&(i.position.z+=c*6,i.position.y+=(.1085-i.position.y)*Math.min(1,c*14),i.rotation.x+=c*20,i.visible=i.position.z<14)}}}function tb({spots:s,marks:e,root:t}){let n=mt(new At(e.r,32,20),zt(13789470,{roughness:.75})),i=zt(1708556);for(let[a,c]of[[0,0],[Math.PI/2,0],[0,Math.PI/2]]){let l=mt(new wn(e.r,.0022,6,48),i);l.rotation.set(a,c,0),n.add(l)}s.RightShot.add(n);let r=!1,o=new C(0,5,3.9);return{objects:[n],ball:n,update(a,c){!r&&c>=e.hit&&(r=!0,t.attach(n)),r&&(o.y-=9.8*a,n.position.addScaledVector(o,a),n.rotation.x-=a*9,n.position.y<e.r&&(n.position.y=e.r,o.y=Math.abs(o.y)*.7))}}}var nb={pint:ZM,joint:JM,club:jM,desk:QM,ball:eb,basketball:tb};function Cm(s,e){let t=nb[s](e);return Object.assign(t,{kind:s,update:t.update??(()=>{}),dispose(){t.undo?.();for(let n of t.objects)n.removeFromParent(),n.traverse(i=>{i.isSprite?i.material.dispose():i.isMesh&&(i.geometry.dispose(),i.material.dispose())});for(let n of t.textures??[])n.dispose()}})}var Pm=1.27,Im=3.4,qo="mixamorig",Ot=()=>new C,mn=()=>new Ft,Lm=["Jump","Wave","Golf","ThumbsUp","FlipOff","Bowl","Shoot"],Wc=["Drink","Smoke"],Dm=["Left","Right"];async function Nm(s,{height:e=1.65,hat:t}={}){let n=new Gr,i=typeof s=="string"?await n.loadAsync(s):await n.parseAsync(s,""),r=i.scene,o=r.getObjectByName("Head"),a=0;o.traverse(v=>{v.isMesh&&(v.geometry.computeBoundingBox(),a=Math.max(a,v.geometry.boundingBox.max.y))});let c=e/1.65*1.629/a;r.traverse(v=>{v.isMesh&&(v.castShadow=!0,v.frustumCulled=!1)});let l=r.getObjectByName("Cap");l.visible=t??!r.getObjectByName("Jacket");let h=Object.fromEntries((i.parser.json.animations??[]).map(v=>[v.name,v.extras??{}])),u=r.getObjectByName(qo+"Hips"),f={};u.traverse(v=>{v.isBone&&(f[v.name.slice(qo.length)]=v)});let m=Object.keys(f),g=Object.fromEntries(m.map(v=>[v,f[v].quaternion.clone()])),y=u.position.clone();r.updateMatrixWorld(!0);let d=Object.fromEntries(m.map(v=>[v,f[v].getWorldQuaternion(mn())])),p=()=>{let v=new Et;v.add(u.clone(!0));let S={};return v.traverse(F=>{F.name.startsWith(qo)&&(S[F.name.slice(qo.length)]=F)}),{o:v,b:S,mix:new hc(v)}},_=p(),x=p(),M=Object.fromEntries(i.animations.filter(v=>v.name!=="Grip").map(v=>[v.name,_.mix.clipAction(v)])),A=Object.fromEntries(i.animations.filter(v=>Wc.includes(v.name)).map(v=>[v.name,x.mix.clipAction(v)]));for(let v of Lm)M[v].setLoop(Iu),M[v].clampWhenFinished=!0;let w=v=>v.startsWith("Right")&&!/Leg|Foot|Toe/.test(v),T=m.filter(v=>w(v)||v==="Neck"||v==="Head"),P=/^(Left|Right)Hand(Thumb|Index|Middle|Ring|Pinky)\d$/,b={};for(let v of i.animations.find(S=>S.name==="Grip")?.tracks??[]){let S=/^mixamorig(.+)\.quaternion$/.exec(v.name);S&&P.test(S[1])&&(b[S[1]]=mn().fromArray(v.values))}let E={};for(let v of Dm){let S=Ot().set(v==="Left"?1:-1,0,0),F=Ot().set(0,0,1),q=E[v]=new dt;q.quaternion.copy(d[v+"HandProp"]).invert().multiply(mn().setFromRotationMatrix(new ze().makeBasis(S,F,Ot().crossVectors(S,F)))),f[v+"HandProp"].add(q)}if(E.gloveFrom=f.LeftHand.getWorldPosition(Ot()).x-.035,h.Smoke?.tips){let v=E.RightTips=new dt,S=f.RightHand;v.position.copy(S.worldToLocal(Ot().fromArray(h.Smoke.tips))),v.quaternion.copy(d.RightHand).invert().multiply(mn().setFromUnitVectors(Ot().set(0,1,0),Ot().fromArray(h.Smoke.lit).normalize())),S.add(v)}for(let[v,S]of[["RightBall",h.Bowl],["RightShot",h.Shoot]])if(S?.hold){let F=E[v]=new dt,q=f.RightHand;F.position.copy(q.worldToLocal(Ot().fromArray(S.hold))),F.quaternion.copy(d.RightHand).invert(),q.add(F)}r.scale.setScalar(c);let U=M.Idle,N=null,H=null,D=0,B=null,z=!1,$=null,te=0;U.play();let Y=(v,S=.18)=>{v!==U&&(v.reset().setEffectiveWeight(1).play(),U.crossFadeTo(v,S,!1),U=v)},ue=()=>{B&&(B.dispose(),B=null)},ce=(v,S)=>{let F={Drink:"pint",Smoke:"joint",Work:"desk",Golf:"club",GolfReady:"club",Bowl:"ball",Shoot:"basketball"}[v];B?.kind!==F&&(ue(),F&&(B=Cm(F,{root:r,bones:f,spots:E,marks:h[v],hands:r.getObjectByName("Hands"),driver:S})))};_.mix.addEventListener("finished",v=>{v.action===U&&(N=null)});let Se={},ae={},me={at:null,w:0,q:mn()},Ce={},De=Ot(),Ie={Left:!1,Right:!1},Pe={a:Ot(),b:Ot(),c:Ot(),d:Ot(),e:Ot(),n:Ot(),m:Ot(),q:mn(),r:mn(),s:mn(),p:mn()},Ue=(v,S)=>v.isObject3D?v.getWorldPosition(S):S.copy(v),be=(v,S)=>{v.parent.getWorldQuaternion(Pe.p),v.getWorldQuaternion(Pe.r).premultiply(S),v.quaternion.copy(Pe.p.invert().multiply(Pe.r)),v.updateWorldMatrix(!1,!0)},He=(v,S)=>{v.parent.getWorldQuaternion(Pe.p),v.quaternion.copy(Pe.p.invert().multiply(S)),v.updateWorldMatrix(!1,!0)},G={Left:["LeftArm","LeftForeArm","LeftHand"],Right:["RightArm","RightForeArm","RightHand"],LeftFoot:["LeftUpLeg","LeftLeg","LeftFoot"],RightFoot:["RightUpLeg","RightLeg","RightFoot"]};function Te(v,S){let[F,q,K]=G[v].map(L=>f[L]),ee=v.endsWith("Foot"),we=S.w*S.w*(3-2*S.w),k=K.getWorldQuaternion(mn());S.turn&&!ee&&S.to.isObject3D?k.slerp(S.to.getWorldQuaternion(Pe.s).multiply(Pe.q.copy(E[v].quaternion).invert()).multiply(Pe.r.copy(f[v+"HandProp"].quaternion).invert()),we):S.turn?.isQuaternion&&k.slerp(r.getWorldQuaternion(Pe.s).multiply(S.turn).multiply(d[K.name.slice(qo.length)]),we),He(K,k);let fe=ee||S.wrist?K:E[v],ie=Ue(S.to,Ot()).sub(fe.getWorldPosition(Pe.a)).add(K.getWorldPosition(Pe.b));ie.copy(Pe.b.clone().lerp(ie,we));let _e=F.getWorldPosition(Ot()),le=q.getWorldPosition(Ot()),Be=K.getWorldPosition(Ot()),Ge=_e.distanceTo(le),R=le.distanceTo(Be),O=ie.clone().sub(_e),X=Math.min((Ge+R)*.998,Math.max(Math.abs(Ge-R)*1.02+1e-4,O.length()));O.normalize();let W=S.elbow?Ot().copy(S.elbow).applyQuaternion(r.getWorldQuaternion(Pe.s)):le.clone().sub(_e.clone().add(Be).multiplyScalar(.5));S.elbow||W.addScaledVector(Ot().set(0,ee?0:-.8,ee?1:-.6).applyQuaternion(r.getWorldQuaternion(Pe.s)),(Ge+R)*(ee?.3:.12)),W.addScaledVector(O,-W.dot(O)).normalize();let re=(Ge*Ge-R*R+X*X)/(2*X),Z=_e.clone().addScaledVector(O,re).addScaledVector(W,Math.sqrt(Math.max(0,Ge*Ge-re*re))),de=_e.clone().addScaledVector(O,X),J=(L,Q,ye,pe)=>{let Me=Q.clone().sub(L).normalize(),We=Ot().crossVectors(Me,ye.clone().sub(Q));return We.lengthSq()<1e-9&&We.crossVectors(Me,W).negate(),We.normalize(),pe.setFromRotationMatrix(new ze().makeBasis(Me,Ot().crossVectors(We,Me),We))};be(F,J(_e,Z,de,mn()).multiply(J(_e,le,Be,mn()).invert())),q.getWorldPosition(le),K.getWorldPosition(Be),be(q,Pe.q.setFromUnitVectors(Be.sub(le).normalize(),de.sub(le).normalize())),He(K,k)}let ge=(v,S,F,q=7)=>Math.abs(S-v)<.002?S:v+(S-v)*(1-Math.exp(-q*F)),Ae=v=>G[v]?[v]:(()=>{throw new Error(`reach: no limb called ${v}: Left, Right, LeftFoot or RightFoot`)})();function he(v){let S=_.b,F=x.b;te=ge(te,$?.on?1:0,v),$&&!$.on&&!te&&($=null);for(let q of m){let K=f[q].quaternion.copy(S[q].quaternion);$?.q[q]&&K.slerp(Pe.q.fromArray($.q[q]),te)}if(u.position.copy(S.Hips.position),$&&u.position.lerp(Pe.a.fromArray($.hips),te),D>0){let q=D*D*(3-2*D);for(let K of T)f[K].quaternion.slerp(F[K].quaternion,q);Ne||f.Spine1.quaternion.slerp(F.Spine1.quaternion,q)}for(let q in Ce)r.getWorldQuaternion(Pe.s),be(f[q],Pe.q.copy(Pe.s).multiply(Ce[q]).multiply(Pe.s.invert()));if(De.lengthSq()&&(r.updateMatrixWorld(!0),u.position.copy(u.parent.worldToLocal(r.localToWorld(r.worldToLocal(u.getWorldPosition(Ot())).add(De))))),r.updateMatrixWorld(!0),me.w=ge(me.w,me.at?1:0,v,6),me.w&&(me.at||me.last)){let q=f.Head.getWorldPosition(Pe.a);q.y+=.19*r.scale.y,me.at&&(me.last||=Ot()).copy(Ue(me.at,Pe.b));let K=Pe.b.copy(me.last).sub(q).applyQuaternion(r.getWorldQuaternion(Pe.s).invert()),ee=Tr.clamp(Math.atan2(K.x,K.z),-1.2,1.2),we=Tr.clamp(-Math.atan2(K.y,Math.hypot(K.x,K.z)),-.7,.7),k=r.getWorldQuaternion(mn()).multiply(Pe.q.setFromEuler(new ws(we,ee,0,"YXZ"))).multiply(d.Head),fe=f.Head.getWorldQuaternion(mn()).slerp(k,me.w);me.q.slerp(fe,me.on?1-Math.exp(-10*v):1),me.on=!0;let ie=me.q.clone().multiply(f.Head.getWorldQuaternion(mn()).invert());be(f.Neck,mn().slerp(ie,.33)),He(f.Head,me.q)}else me.on=!1;for(let q in Se){let K=Se[q];K.w=ge(K.w,K.off?0:K.weight,v,K.speed),K.off&&!K.w?delete Se[q]:Te(q,K)}for(let q of Dm){let K=ae[q]??={v:0,w:0},ee=K.to??(Ie[q]?1:null);if(K.w=ge(K.w,ee===null?0:1,v,14),ee!==null&&(K.v=ge(K.v,ee,v,14)),K.w)for(let we in b)we.startsWith(q)&&f[we].quaternion.slerp(Pe.q.copy(g[we]).slerp(b[we],K.v),K.w)}}let Ne=!1,V={root:r,mixer:_.mix,actions:M,cap:l,marks:h,spots:E,onHit:null,get doing(){return H??N},get prop(){return B},bone:v=>f[v]??null,hold(v,S="Right"){E[S].add(v),Ie[S]=!0},drop(v="Right"){E[v].clear(),Ie[v]=!1},play(v,{prop:S=!0,club:F}={}){if(!M[v])throw new Error(`play: no move called ${v}: ${Object.keys(M).join(", ")}`);if(Wc.includes(v)){if(H===v)return V.stop();N=null;for(let q of Wc)q!==v&&A[q].stop();A[v].reset().setEffectiveWeight(1).play(),H=v,D=Math.min(D,.3),S&&ce(v);return}if(N===v&&!Lm.includes(v))return V.stop();if(v==="Jump"&&H){N=v,Y(M[v],.12);return}H=null,N=v,z=!1,S?ce(v,F==="driver"):ue(),U===M[v]&&M[v].reset(),Y(M[v],v==="Golf"&&U===M.GolfReady?.05:.16)},frame(v,S,{go:F=!1,...q}={}){N!==v&&V.play(v,q);let K=M[v];K.paused=!F,K.time=Math.min(S,K.getClip().duration-1e-4)},stop(){N=H=null},reach(v,S,F={}){for(let q of Ae(v))S?Se[q]={w:Se[q]?.w??0,weight:1,speed:8,...F,to:S}:Se[q]&&(Se[q].off=!0)},look(v){me.at=v??null},fingers(v,S){(ae[v]??={v:0,w:0}).to=S??void 0},turn(v,S=0,F=0,q=0){if(!f[v])throw new Error(`turn: no bone called ${v}`);S===null||!(S||F||q)?delete Ce[v]:Ce[v]=mn().setFromEuler(new ws(...[S,F,q].map(Tr.degToRad),"YXZ"))},shift(v=0,S=0,F=0){De.set(v??0,S,F)},pose(v){if(v===void 0)return{hips:u.position.toArray().map(S=>+S.toFixed(4)),q:Object.fromEntries(m.filter(S=>!/Prop|Pinch|Mouth/.test(S)).map(S=>[S,f[S].quaternion.toArray().map(F=>+F.toFixed(4))]))};v?$={...v,on:!0}:$&&($.on=!1)},move(v,S,F){Ne=v>0,Ne&&N&&N!=="Jump"&&(N=null);let q=v>.7,K=Ne?q?Im*v:Pm*Math.max(.5,v/.5):0;if(N||(Y(Ne?q?M.Run:M.Walk:M.Idle,U===M.Golf?.5:.18),U.timeScale=Ne?K/(q?Im:Pm):1),Ne){let ee=Math.atan2(Math.sin(S-r.rotation.y),Math.cos(S-r.rotation.y));r.rotation.y+=ee*(1-Math.exp(-12*F)),r.position.x+=Math.sin(r.rotation.y)*K*c*F,r.position.z+=Math.cos(r.rotation.y)*K*c*F}if(D=Math.min(1,Math.max(0,D+(H?F:-F)*4)),!H&&!D)for(let ee of Wc)A[ee].stop();if(_.mix.update(F),x.mix.update(F),he(F),B&&!H&&!(N&&["Work","Golf","GolfReady","Bowl","Shoot"].includes(N))&&ue(),N==="Golf"&&!z&&M.Golf.time>=h.Golf.hit){z=!0;let ee=r.localToWorld(Ot().fromArray(h.Golf.ball));B?.strike?.(),V.onHit?.(ee)}B?.update(F,H?A[H].time:U.time,H??N)}};return he(0),V}var Um={outfits:["tux"],full:!1,public:!1};var Yo={drink:"Drink",smoke:"Smoke",work:"Work",golf:"Golf",golfready:"GolfReady",bowl:"Bowl",shoot:"Shoot",thumbsup:"ThumbsUp",flipoff:"FlipOff",wave:"Wave",cheer:"Cheer",sit:"Sit",jump:"Jump"},Om=["Drink","Smoke","FlipOff"],Vh=Um.outfits,Fm={},sb=s=>String(s).toLowerCase().replace(/[^a-z]/g,""),Xc=()=>new C,Gh=s=>Array.isArray(s)?Xc().fromArray(s):s.isObject3D?s.getWorldPosition(Xc()):Xc().copy(s),rb=s=>Fm[s]??=new Promise((e,t)=>{let n=document.createElement("script");n.src=`sean/${s}.js`,n.onload=()=>{let i=atob(window.SEAN_3D[s]),r=new Uint8Array(i.length);for(let o=0;o<i.length;o++)r[o]=i.charCodeAt(o);delete window.SEAN_3D[s],n.remove(),e(r.buffer)},n.onerror=()=>{n.remove(),delete Fm[s],t(new Error(`Sean isn't here: no sean/${s}.js beside the page (npm run build puts it there; on a web page he has to be let out first: add-sean.sh <game> --public)`))},document.head.append(n)});async function Bm(s,{outfit:e=Vh[0],height:t=1.65,at:n=[0,0,0],facing:i=0,hat:r,kids:o=!1}={}){if(!Vh.includes(e))throw new Error(`addSean: this game has ${Vh.join(", ")}, not ${e} (add-sean.sh <game> ${e})`);let a=await Nm((await rb(e)).slice(0),{height:t,hat:r}),{root:c}=a,l=Object.keys(Yo).filter(y=>!o||!Om.includes(Yo[y]));c.position.copy(Gh(n)),c.rotation.y=i,s.add(c);let h=null,u=null,f=()=>{let y=h;h=null,y?.done()},m=y=>{let d=u;u=null,d?.done(y)},g=a.play;return o&&(a.play=(y,d)=>{Om.includes(y)||g(y,d)}),Object.assign(a,{outfit:e,moves:l,do(y,{seconds:d,...p}={}){if(f(),!y)return a.stop(),Promise.resolve();let _=sb(y);if(!Yo[_])throw new Error(`sean.do: no ${y}. He can: ${l.join(", ")}`);return l.includes(_)?(a.doing&&a.stop(),a.play(Yo[_],p),new Promise(x=>{h={clip:Yo[_],left:d??1/0,done:x}})):Promise.resolve()},walkTo(y,{run:d=!1,near:p=.08}={}){return m(!1),new Promise(_=>{u={to:Gh(y),v:d?1:.5,near:p*t/1.65,done:_}})},face(y){let d=Gh(y).sub(c.getWorldPosition(Xc()));c.rotation.y=Math.atan2(d.x,d.z)},update(y,d){y=Math.min(y,.1);let p=d?Math.min(1,Math.hypot(d.x,d.z)):0,_=p?Math.atan2(d.x,d.z):0;if(p<.05&&(p=0),p&&u&&m(!1),u){let x=u.to.x-c.position.x,M=u.to.z-c.position.z,A=Math.hypot(x,M),w=(u.v>.7?3.4:1.27)*t/1.65*y;if(A<=Math.max(u.near,w))m(!0);else{p=u.v,_=Math.atan2(x,M);let T=Math.abs(Math.atan2(Math.sin(_-c.rotation.y),Math.cos(_-c.rotation.y)));T>.5&&(c.rotation.y+=Math.sign(Math.sin(_-c.rotation.y))*Math.min(T,7*y),p=0)}}a.move(p,_,y),h&&(h.left-=y,h.left<=0&&a.stop(),(a.doing!==h.clip||h.left<=0)&&f())},remove(){f(),m(!1),a.stop(),a.move(0,0,0),c.removeFromParent(),c.traverse(y=>{if(y.isMesh){y.geometry.dispose();for(let d of[y.material].flat())d.dispose()}})}})}var Wh=[{id:"attic",map:"mp_attic",name:"The Attic",icon:"\u{1FAB5}"},{id:"basement",map:"mp_basement",name:"The Basement",icon:"\u{1F9F1}"},{id:"livingroom",map:"mp_livingroom",name:"The Living Room",icon:"\u{1F6CB}\uFE0F"},{id:"college",map:"mp_college",name:"College Days",icon:"\u{1F393}"},{id:"pool",map:"mp_pool",name:"The Pool",icon:"\u{1F3CA}"}];var Yh=s=>`${s.id}-layout`,yi=[.05,.25,0],qc=Math.PI/12,Xh=s=>Math.round(s*1e3)/1e3;function ob(s){try{return JSON.parse(localStorage.getItem(Yh(s))||"{}")||{}}catch{return{}}}function km(s){let e=ob(s),t=0;for(let n of s.things)e[n.name]&&(s.setPose(n,e[n.name]),t++);return t}function Vm(s){let e={};for(let t of s.things){let n=s.poseOf(t),i=t.start;(n.gone||Math.abs(n.x-i.x)>.001||Math.abs(n.z-i.z)>.001||Math.abs(n.ry-i.ry)>5e-4||Math.abs((n.y??0)-(i.y??0))>.001)&&(e[t.name]=n)}return e}var qh=s=>{try{let e=Vm(s);for(let t of s.things)s.layout[t.name]&&!e[t.name]&&(e[t.name]=s.poseOf(t));localStorage.setItem(Yh(s),JSON.stringify(e))}catch{}},ab=(s,e)=>s.layout[e.name]||e.start;function Gm(s,e,t=new Set([e])){let n=o=>s.poseOf(o).y??o.at.position.y,i=ki(e),r=n(e)+(i.list.at(-1)?.y??0);for(let o of s.things){let a=n(o);if(t.has(o)||o.wall||e.wall||!!o.gone!=!!e.gone||a<.02||a>r+.05||a<=n(e))continue;let[c,l]=Wm(e,o.at.position.x,o.at.position.z);c>i.x0&&c<i.x1&&l>i.z0&&l<i.z1&&(t.add(o),Gm(s,o,t))}return[...t].filter(o=>o!==e)}var zm=new fc,cb=new C(0,-1,0);function Hm(s,e,t,n,i){let r=s.things.filter(l=>!l.gone&&!l.wall&&!i.has(l)).map(l=>l.at),o=new C(e,Math.max(1,n+.1),t),a=r[0]?.parent;if(!a)return 0;a.updateWorldMatrix(!0,!1),zm.set(a.localToWorld(o.clone()),cb);let c=zm.intersectObjects(r,!0)[0];return c?Math.max(0,a.worldToLocal(c.point.clone()).y):0}var Xr=(s,e,t)=>{let n=Math.cos(s.at.rotation.y),i=Math.sin(s.at.rotation.y);return[s.at.position.x+e*n+t*i,s.at.position.z-e*i+t*n]},Wm=(s,e,t)=>{let n=Math.cos(s.at.rotation.y),i=Math.sin(s.at.rotation.y),r=e-s.at.position.x,o=t-s.at.position.z;return[r*n-o*i,r*i+o*n]},lb=/Cylinder|Cone|Sphere|Circle|Torus|Icosahedron|Octahedron/;function ub(s){let e=[...s].sort((r,o)=>r[0]-o[0]||r[1]-o[1]),t=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]),n=[],i=[];for(let r of e){for(;n.length>1&&t(n[n.length-2],n[n.length-1],r)<=0;)n.pop();n.push(r)}for(let r of e.reverse()){for(;i.length>1&&t(i[i.length-2],i[i.length-1],r)<=0;)i.pop();i.push(r)}return n.slice(0,-1).concat(i.slice(0,-1))}function ki(s){if(s._shapes)return s._shapes;let e=[],t=new ze,n=new ze,i=new ze,r=new C,o=new Ve;s.at.updateMatrixWorld(!0),t.copy(s.at.matrixWorld).invert(),s.at.traverse(u=>{if(!u.isMesh||!u.geometry)return;let f=u.geometry;u.isSkinnedMesh?u.computeBoundingBox():f.boundingBox||f.computeBoundingBox();let m=u.isSkinnedMesh?u.boundingBox:f.boundingBox,g=Array.isArray(u.material)?u.material[1]||u.material[0]:u.material,y=m.max.x-m.min.x,d=m.max.z-m.min.z,p=lb.test(f.type)&&Math.abs(y-d)<.15*Math.max(y,d),_=p?Array.from({length:14},(M,A)=>[(m.min.x+m.max.x)/2+Math.cos(A/14*6.2832)*y/2,(m.min.y+m.max.y)/2,(m.min.z+m.max.z)/2+Math.sin(A/14*6.2832)*d/2]):[m.min.x,m.max.x].flatMap(M=>[m.min.y,m.max.y].flatMap(A=>[m.min.z,m.max.z].map(w=>[M,A,w])));n.multiplyMatrices(t,u.matrixWorld);let x=u.isInstancedMesh?Math.min(u.count,200):1;for(let M=0;M<x;M++){u.isInstancedMesh?(u.getMatrixAt(M,i),i.premultiply(n),u.instanceColor?u.getColorAt(M,o):o.copy(g.color||o.set(8947848))):(i.copy(n),o.copy(g.emissive&&g.emissiveIntensity>.9&&g.emissive.getHex()?g.emissive:g.color||o.set(8947848)));let A=-1/0,w=_.map(T=>(r.set(...T).applyMatrix4(i),A=Math.max(A,r.y),[r.x,r.z]));e.push({pts:p?w:ub(w),y:A,color:`#${o.getHexString(St)}`,a:g.transparent?Math.max(.35,g.opacity):1})}}),e.sort((u,f)=>u.y-f.y);let a=1/0,c=-1/0,l=1/0,h=-1/0;for(let u of e)for(let[f,m]of u.pts)a=Math.min(a,f),c=Math.max(c,f),l=Math.min(l,m),h=Math.max(h,m);return e.length||(a=l=-.1,c=h=.1),s._shapes={list:e,x0:a,x1:c,z0:l,z1:h}}var hb=`
#map-ed { position: fixed; inset: 0; z-index: 60; background: #1a2130; color: #fff; font: 600 14px/1.25 system-ui, -apple-system, sans-serif; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; touch-action: none; overscroll-behavior: none; }
#map-ed canvas { position: absolute; inset: 0; width: 100%; height: 100%; touch-action: none; }
#map-ed button { font: inherit; color: #fff; background: rgba(38,58,92,0.96); border: 1px solid rgba(255,255,255,0.28); border-radius: 10px; padding: 8px 10px; min-width: 44px; min-height: 40px; cursor: pointer; touch-action: manipulation; white-space: nowrap; flex: none; }
#map-ed button:active, #map-ed button.on { background: #ffd23f; color: #1d3557; }
#map-ed button:disabled { opacity: 0.35; }
#map-ed button.go { background: #2b8a3e; } #map-ed button.red { background: #b02a37; }
#map-ed .top { position: absolute; left: 0; right: 0; top: 0; display: flex; gap: 8px; align-items: center; padding: calc(env(safe-area-inset-top) + 6px) calc(env(safe-area-inset-right) + 8px) 6px calc(env(safe-area-inset-left) + 8px); background: rgba(12,18,30,0.86); }
#map-ed .top .what { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
#map-ed .top .what small { opacity: 0.75; font-weight: 500; }
#map-ed .bar { position: absolute; left: 0; right: 0; bottom: 0; display: flex; gap: 6px; padding: 6px calc(env(safe-area-inset-right) + 8px) calc(env(safe-area-inset-bottom) + 6px) calc(env(safe-area-inset-left) + 8px); background: rgba(12,18,30,0.86); overflow-x: auto; touch-action: pan-x; scrollbar-width: none; }
#map-ed .bar::-webkit-scrollbar { display: none; }
@media (orientation: portrait) { #map-ed .bar { flex-wrap: wrap; overflow: visible; } }
#map-ed .sheet { position: absolute; inset: 0; display: none; align-items: center; justify-content: center; background: rgba(8,12,20,0.7); z-index: 2; }
#map-ed .sheet.on { display: flex; }
#map-ed .card { background: #202a3e; border: 1px solid rgba(255,255,255,0.25); border-radius: 14px; padding: 12px; width: min(560px, 92vw); max-height: 86vh; display: flex; flex-direction: column; gap: 8px; }
#map-ed .card h3 { margin: 0; font: 800 17px system-ui; display: flex; justify-content: space-between; align-items: center; }
#map-ed .card p { margin: 0; font-weight: 500; opacity: 0.9; }
#map-ed .rows { overflow-y: auto; touch-action: pan-y; -webkit-overflow-scrolling: touch; display: flex; flex-direction: column; gap: 4px; }
#map-ed .rows button { text-align: left; min-height: 38px; }
#map-ed .rows button.gone { opacity: 0.55; }
#map-ed textarea { width: 100%; box-sizing: border-box; height: 30vh; background: #111827; color: #d7e3ff; border: 1px solid rgba(255,255,255,0.25); border-radius: 8px; font: 12px/1.3 ui-monospace, Menlo, monospace; padding: 6px; -webkit-user-select: text; user-select: text; touch-action: pan-y; }
#map-ed .btns { display: flex; gap: 6px; flex-wrap: wrap; }
#map-ed .toast { position: absolute; left: 50%; bottom: 120px; transform: translateX(-50%); background: #ffd23f; color: #1d3557; padding: 7px 14px; border-radius: 999px; font-weight: 800; opacity: 0; transition: opacity 0.25s; pointer-events: none; z-index: 3; white-space: nowrap; }
#map-ed .toast.on { opacity: 1; }`;function Xm(s,{onChange:e=()=>{},onClose:t=()=>{}}={}){if(document.getElementById("map-ed")?.remove(),!document.getElementById("map-ed-css")){let V=document.createElement("style");V.id="map-ed-css",V.textContent=hb,document.head.appendChild(V)}let n=document.createElement("div");n.id="map-ed",n.innerHTML=`<canvas></canvas>
    <div class="top"><div class="what"></div><button data-a="fit" title="Fit the whole map">\u2922</button><button class="go" data-a="done">\u2714 Done</button></div>
    <div class="bar">
      <button data-a="ccw" title="Turn 15\xB0 left (Q)">\u27F2 15\xB0</button><button data-a="cw" title="Turn 15\xB0 right (E)">\u27F3 15\xB0</button><button data-a="quarter" title="A quarter turn (R)">\u21BB 90\xB0</button>
      <button data-a="higher" title="Raise it 5 cm (PageUp)">\u2B06 Raise</button><button data-a="lower" title="Lower it 5 cm (PageDown)">\u2B07 Lower</button>
      <button data-a="hide" title="Hide it, or bring it back (H)">\u{1F648} Hide</button><button data-a="undo" title="Undo (Ctrl+Z)">\u21A9\uFE0E Undo</button>
      <button data-a="snap" title="Snap to the grid"></button><button data-a="list">\u2630 Things</button><button data-a="reset">\u267B\uFE0E Reset</button><button class="go" data-a="share">\u{1F4E4} Save / Share</button>
    </div>
    <div class="sheet" data-s="list"><div class="card"><h3>\u2630 Every thing <button data-a="close">\u2715</button></h3><div class="rows"></div></div></div>
    <div class="sheet" data-s="reset"><div class="card"><h3>\u267B\uFE0E Back to the layout as built <button data-a="close">\u2715</button></h3><p>Puts things back where the map's own files have them. Undo brings one back.</p><div class="btns"><button data-a="reset-one">Just the picked thing</button><button class="red" data-a="reset-all">Everything</button></div></div></div>
    <div class="sheet" data-s="share"><div class="card"><h3>\u{1F4E4} Save / Share the layout <button data-a="close">\u2715</button></h3><p>It's already saved on this device, and the game here uses it. To keep it for good, everywhere: send this to Claude (it goes in <b>${s.id.replace("mp_","")}/src/layout.js</b>).</p><textarea readonly></textarea><div class="btns"><button class="go" data-a="copy">\u{1F4CB} Copy</button><button data-a="send">\u{1F4E4} Share\u2026</button><button data-a="download">\u2B07\uFE0E Download</button></div></div></div>
    <div class="toast"></div>`,document.body.appendChild(n);let i=n.querySelector("canvas"),r=i.getContext("2d"),o=n.querySelector(".what"),a=V=>n.querySelector(`[data-a="${V}"]`),c=s.plan,l=s.whole,h=s.bounds||l,u={x:(l.x0+l.x1)/2,z:(l.z0+l.z1)/2,ppm:60},f=null,m=0,g=0,y=0,d={t:48,b:60},p=0,_=!0,x=[],M=V=>g/2+(V-u.x)*u.ppm,A=V=>d.t+(y-d.t-d.b)/2+(V-u.z)*u.ppm,w=V=>u.x+(V-g/2)/u.ppm,T=V=>u.z+(V-(d.t+(y-d.t-d.b)/2))/u.ppm;function P(){u.ppm=Math.min(g/(l.x1-l.x0+2*.4),(y-d.t-d.b)/(l.z1-l.z0+2*.4)),u.x=(l.x0+l.x1)/2,u.z=(l.z0+l.z1)/2}function b(){let V=n.getBoundingClientRect(),v=Math.min(globalThis.devicePixelRatio||1,2),S=!g;g=V.width,y=V.height,i.width=Math.round(g*v),i.height=Math.round(y*v),r.setTransform(v,0,0,v,0,0),d={t:n.querySelector(".top").offsetHeight||48,b:n.querySelector(".bar").offsetHeight||60},S&&P(),U()}function E(){let V=ki(f),v=(V.x0+V.x1)/2,S=(q,K)=>{let[ee,we]=Xr(f,v,q),[k,fe]=Xr(f,v,q+K/u.ppm);return{fx:M(ee),fy:A(we),x:M(k),y:A(fe)}},F=S(V.z1,30);return F.x<36||F.x>g-14||F.y<d.t+28||F.y>y-d.b-14?S(V.z0,-30):F}function U(){if(!_)return;r.clearRect(0,0,g,y),r.fillStyle="#1a2130",r.fillRect(0,0,g,y);let V=ie=>{r.beginPath(),ie.forEach(([_e,le],Be)=>Be?r.lineTo(M(_e),A(le)):r.moveTo(M(_e),A(le))),r.closePath()};for(let ie of c.rooms)V(ie.pts),r.fillStyle=ie.color,r.fill();let[v,S]=c.origin,F=u.ppm>=36?.25:1,q=w(0),K=w(g),ee=T(0),we=T(y);for(let ie=Math.ceil((q-v)/F);v+ie*F<=K;ie++){let _e=M(v+ie*F),le=Math.abs(ie*F%1)<1e-6;r.strokeStyle=le?"rgba(20,30,50,0.42)":"rgba(20,30,50,0.14)",r.lineWidth=le?1.2:1,r.beginPath(),r.moveTo(_e,0),r.lineTo(_e,y),r.stroke()}for(let ie=Math.ceil((ee-S)/F);S+ie*F<=we;ie++){let _e=A(S+ie*F),le=Math.abs(ie*F%1)<1e-6;r.strokeStyle=le?"rgba(20,30,50,0.42)":"rgba(20,30,50,0.14)",r.lineWidth=le?1.2:1,r.beginPath(),r.moveTo(0,_e),r.lineTo(g,_e),r.stroke()}r.save(),r.beginPath(),r.rect(0,0,g,y);for(let ie of c.rooms)ie.pts.slice().reverse().forEach(([_e,le],Be)=>Be?r.lineTo(M(_e),A(le)):r.moveTo(M(_e),A(le))),r.closePath();r.fillStyle="rgba(26,33,48,0.9)",r.fill("evenodd"),r.restore();for(let ie of c.rooms)V(ie.pts),r.strokeStyle="#0c111b",r.lineWidth=Math.max(2,u.ppm*.07),r.lineJoin="round",r.stroke();{let ie=c.rooms.find(_e=>_e.name==="Doorway");ie&&(V(ie.pts),r.fillStyle=ie.color,r.fill())}r.font=`italic 600 ${Math.max(10,Math.min(15,u.ppm*.2))}px system-ui`,r.textAlign="center",r.textBaseline="middle";for(let[ie,_e,le,Be]of c.labels)r.save(),r.translate(M(_e),A(le)),Be&&r.rotate(-Math.PI/2),r.fillStyle="rgba(160,180,215,0.8)",r.fillText(ie,0,0),r.restore();let k=[...s.things].sort((ie,_e)=>(ki(ie).list.at(-1)?.y??0)-(ki(_e).list.at(-1)?.y??0));for(let ie of k){let _e=ki(ie);r.globalAlpha=ie.gone?.18:1;for(let le of _e.list)r.beginPath(),le.pts.forEach(([Be,Ge],R)=>{let[O,X]=Xr(ie,Be,Ge);R?r.lineTo(M(O),A(X)):r.moveTo(M(O),A(X))}),r.closePath(),r.globalAlpha=(ie.gone?.18:1)*le.a,r.fillStyle=le.color,r.fill(),r.globalAlpha=(ie.gone?.18:1)*.35,r.strokeStyle="#0c111b",r.lineWidth=.6,r.stroke();r.globalAlpha=1}for(let ie of k){let _e=ki(ie),le=[[_e.x0,_e.z0],[_e.x1,_e.z0],[_e.x1,_e.z1],[_e.x0,_e.z1]].map(([W,re])=>Xr(ie,W,re)),Be=ie===f;if((Be||ie.gone)&&(V(le),r.setLineDash(Be?[]:[4,4]),r.strokeStyle=Be?"#ffd23f":"rgba(255,255,255,0.5)",r.lineWidth=Be?3:1,r.stroke(),r.setLineDash([])),Be&&!ie.wall){let W=E();r.beginPath(),r.moveTo(W.fx,W.fy),r.lineTo(W.x,W.y),r.stroke(),r.beginPath(),r.arc(W.x,W.y,12,0,7),r.fillStyle="#ffd23f",r.fill(),r.font="800 17px system-ui",r.fillStyle="#1d3557",r.fillText("\u27F3",W.x,W.y+1)}let[Ge,R]=Xr(ie,(_e.x0+_e.x1)/2,(_e.z0+_e.z1)/2),O=u.ppm*Math.max(_e.x1-_e.x0,_e.z1-_e.z0),X=Be||u.ppm>=64&&O>34?`${ie.id} ${ie.name}${ie.gone?" \u{1F648}":""}`:u.ppm>=24||Be?String(ie.id):"";X&&(r.font=`${Be?800:700} ${Be?13:11}px system-ui`,r.lineWidth=3,r.strokeStyle="rgba(12,17,27,0.85)",r.strokeText(X,M(Ge),A(R)),r.fillStyle=Be?"#ffd23f":ie.gone?"rgba(255,255,255,0.6)":"#fff",r.fillText(X,M(Ge),A(R)))}r.font="700 10px system-ui",r.fillStyle="rgba(12,18,30,0.8)",r.fillRect(0,d.t,g,14),r.fillRect(0,d.t,22,y-d.t-d.b),r.fillStyle="#b9c7e6";let fe=u.ppm>=28?1:2;for(let ie=Math.ceil((q-v)/fe);v+ie*fe<=K;ie++)r.fillText(`${ie*fe}`,M(v+ie*fe),d.t+7);for(let ie=Math.ceil((ee-S)/fe);S+ie*fe<=we;ie++){let _e=A(S+ie*fe);_e>d.t+20&&_e<y-d.b-6&&r.fillText(`${ie*fe}`,11,_e)}if(r.fillText("m",11,d.t+7),f){let ie=s.poseOf(f);o.innerHTML=`<b>#${f.id} ${f.name}</b>${f.gone?" \u{1F648} hidden":""} <small>\xB7 ${(ie.x-v).toFixed(2)} m right, ${(ie.z-S).toFixed(2)} m down, ${Math.round((ie.ry*180/Math.PI%360+360)%360)}\xB0${ie.y>.005?`, ${ie.y.toFixed(2)} m up`:""}</small>`}else o.innerHTML=`<b>\u{1F5FA}\uFE0F ${s.name}</b> <small>\xB7 drag a thing to move it, its \u27F3 to turn it</small>`;for(let ie of["ccw","cw","quarter","higher","lower","hide"])a(ie).disabled=!f||!!f.wall&&/cw|quarter/.test(ie)||/er$/.test(ie)&&ie!=="quarter"&&s.poseOf(f).y===void 0;a("hide").textContent=f?.gone?"\u{1F441} Show":"\u{1F648} Hide",a("undo").disabled=!x.length,a("snap").textContent=yi[m]?`\u{1F9F2} Snap ${yi[m]*100} cm`:"\u{1F9F2} Snap off",a("snap").classList.toggle("on",!!yi[m])}let N=()=>{p||(p=requestAnimationFrame(()=>{p=0,U()}))},H=V=>({...V,x:Math.min(h.x1,Math.max(h.x0,V.x)),z:Math.min(h.z1,Math.max(h.z0,V.z))}),D=V=>{let v=s.poseOf(V),S=Gm(s,V).map(q=>({t:q,p:s.poseOf(q)})),F={t:V,p:v,on:S,own:new Set([V,...S.map(q=>q.t)])};return!V.wall&&s.lands!==!1&&(V.start.y??0)>.02&&(F.off=v.y-Hm(s,v.x,v.z,v.y,F.own)),F},B=V=>{x.push(V),x.length>200&&x.shift()};function z(V,v){v=H(v),V.t.wall&&s.wallPose&&(v={...v,...s.wallPose(V.t,v)});let S=(ee,we)=>{s.setPose(ee,{x:Xh(we.x),z:Xh(we.z),ry:we.ry,y:Xh(we.y??0),...we.gone?{gone:!0}:{}}),e(ee)};S(V.t,v);let F=v.ry-V.p.ry,q=Math.cos(F),K=Math.sin(F);for(let ee of V.on){let we=ee.p.x-V.p.x,k=ee.p.z-V.p.z;S(ee.t,{x:v.x+we*q+k*K,z:v.z-we*K+k*q,ry:ee.p.ry+F,y:(ee.p.y??0)+(v.y??0)-(V.p.y??0),gone:v.gone})}qh(s),N()}let $=V=>[{t:V.t,p:V.p},...V.on];function te(V){if(!f)return;let v=D(f);B($(v)),z(v,V({...v.p}))}let Y=V=>yi[m]?Math.round(V/yi[m])*yi[m]:V,ue=V=>{f&&!f.wall&&te(v=>({...v,ry:Math.round((v.ry+V)/(Math.PI/180))*(Math.PI/180)}))},ce=V=>te(v=>({...v,y:Math.max(Math.min(0,v.y??0),Math.min(3,(v.y??0)+V))}));function Se(){if(!f)return;let V=!f.gone;te(v=>({...v,gone:V})),De(V?`\u{1F648} ${f.name} hidden (\u2630 Things brings it back)`:`\u{1F441} ${f.name} is back`)}function ae(){let V=x.pop();if(V){for(let{t:v,p:S}of V)s.setPose(v,S),e(v);f=V[0].t,qh(s),N()}}function me(V){let v=V?s.things:f?[f]:[];v.length&&B(v.map(S=>({t:S,p:s.poseOf(S)})));for(let S of v)s.setPose(S,{...ab(s,S)}),e(S);qh(s),N(),De(V?"\u267B\uFE0E Everything is back as built":v.length?`\u267B\uFE0E ${v[0].name} is back as built`:"Pick a thing first")}let Ce=0;function De(V){let v=n.querySelector(".toast");v.textContent=V,v.classList.add("on"),clearTimeout(Ce),Ce=setTimeout(()=>v.classList.remove("on"),1800)}function Ie(V,v,S,F){let q=ki(V),[K,ee]=Wm(V,v,S);return!V.gone&&K>=q.x0-F&&K<=q.x1+F&&ee>=q.z0-F&&ee<=q.z1+F}function Pe(V,v){let S=w(V),F=T(v),q=K=>{let ee=ki(K);return(ee.x1-ee.x0+.02)*(ee.z1-ee.z0+.02)};for(let K of[2/u.ppm,12/u.ppm]){let ee=s.things.filter(we=>Ie(we,S,F,K)).sort((we,k)=>q(we)-q(k))[0];if(ee)return ee}return null}let Ue=new Map,be=null,He=null;i.addEventListener("pointerdown",V=>{V.preventDefault();try{i.setPointerCapture(V.pointerId)}catch{}if(Ue.set(V.pointerId,{x:V.clientX,y:V.clientY}),Ue.size===2){let[ee,we]=[...Ue.values()];He={d:Math.hypot(ee.x-we.x,ee.y-we.y),ppm:u.ppm,mx:w((ee.x+we.x)/2),mz:T((ee.y+we.y)/2)},be=null;return}let v=f&&!f.wall?E():null,S=v&&V.button!==2&&Math.hypot(V.clientX-v.x,V.clientY-v.y)<20,F=ee=>Math.atan2(w(V.clientX)-ee.at.position.x,T(V.clientY)-ee.at.position.z);if(S||V.button===2){let ee=S||f&&Ie(f,w(V.clientX),T(V.clientY),2/u.ppm)?f:Pe(V.clientX,V.clientY);ee&&(f=ee,N()),be=ee&&!ee.wall?{id:V.pointerId,x:V.clientX,y:V.clientY,t:ee,tap:ee,moved:!1,spin:!0,last:F(ee),by:0,G:D(ee),remembered:!1}:null;return}let q=Pe(V.clientX,V.clientY),K=f&&Ie(f,w(V.clientX),T(V.clientY),12/u.ppm)?f:q;be={id:V.pointerId,x:V.clientX,y:V.clientY,t:K,tap:q,moved:!1,G:K?D(K):null,vx:u.x,vz:u.z,remembered:!1}}),i.addEventListener("pointermove",V=>{let v=Ue.get(V.pointerId);if(!v)return;if(v.x=V.clientX,v.y=V.clientY,He&&Ue.size>=2){let[q,K]=[...Ue.values()],ee=Math.hypot(q.x-K.x,q.y-K.y);u.ppm=Math.max(14,Math.min(400,He.ppm*ee/He.d)),u.x+=He.mx-w((q.x+K.x)/2),u.z+=He.mz-T((q.y+K.y)/2),N();return}if(!be||be.id!==V.pointerId)return;let S=V.clientX-be.x,F=V.clientY-be.y;if(!(!be.moved&&Math.hypot(S,F)<(be.spin?3:7))){if(be.spin){if(be.moved=!0,Math.hypot(V.clientX-M(be.t.at.position.x),V.clientY-A(be.t.at.position.z))<6)return;let q=Math.atan2(w(V.clientX)-be.t.at.position.x,T(V.clientY)-be.t.at.position.z),K=q-be.last;be.last=q,be.by+=Math.atan2(Math.sin(K),Math.cos(K)),be.remembered||(B($(be.G)),be.remembered=!0);let ee=(V.shiftKey||!yi[m]?1:5)*Math.PI/180;z(be.G,{...be.G.p,ry:Math.round((be.G.p.ry+be.by)/ee)*ee});return}if(be.moved||(be.moved=!0,be.t&&(f=be.t)),be.t){be.remembered||(B($(be.G)),be.remembered=!0);let q=be.G,K=H({...q.p,x:q.p.x+Y(S/u.ppm),z:q.p.z+Y(F/u.ppm)});q.off!==void 0&&(K.y=Hm(s,K.x,K.z,q.p.y,q.own)+q.off),z(q,K)}else u.x=be.vx-S/u.ppm,u.z=be.vz-F/u.ppm,N()}});let G=V=>{Ue.delete(V.pointerId),Ue.size<2&&(He=null),be&&be.id===V.pointerId&&(be.moved||(f=be.tap,N()),be=null)};i.addEventListener("contextmenu",V=>V.preventDefault()),i.addEventListener("pointerup",G),i.addEventListener("pointercancel",G),i.addEventListener("wheel",V=>{V.preventDefault();let v=w(V.clientX),S=T(V.clientY);u.ppm=Math.max(14,Math.min(400,u.ppm*Math.exp(-V.deltaY*.0015))),u.x+=v-w(V.clientX),u.z+=S-T(V.clientY),N()},{passive:!1});let Te=V=>{for(let v of n.querySelectorAll(".sheet"))v.classList.toggle("on",v.dataset.s===V)},ge=()=>JSON.stringify((s.exportEdits||(V=>V))(Vm(s)),null,1);function Ae(){let V=n.querySelector(".rows");V.innerHTML=s.things.map(v=>`<button data-t="${v.id}" class="${v.gone?"gone":""}${v===f?" on":""}">#${v.id} ${v.name}${v.gone?" \u{1F648} hidden":""}</button>`).join(""),Te("list")}n.addEventListener("click",V=>{let v=V.target.closest("[data-t]");if(v){f=s.things.find(q=>q.id===+v.dataset.t),Te(null);let F=s.poseOf(f);u.x=F.x,u.z=F.z,N();return}if(V.target.classList.contains("sheet")){Te(null);return}let S=V.target.closest("[data-a]")?.dataset.a;if(S)if(S==="ccw")ue(qc);else if(S==="cw")ue(-qc);else if(S==="quarter")ue(-Math.PI/2);else if(S==="higher")ce(.05);else if(S==="lower")ce(-.05);else if(S==="hide")Se();else if(S==="undo")ae();else if(S==="snap")m=(m+1)%yi.length,N();else if(S==="fit")P(),N();else if(S==="list")Ae();else if(S==="reset")Te("reset");else if(S==="close")Te(null);else if(S==="reset-one")me(!1),Te(null);else if(S==="reset-all")me(!0),Te(null);else if(S==="share")n.querySelector("textarea").value=ge(),Te("share");else if(S==="copy"){let F=ge();(navigator.clipboard?navigator.clipboard.writeText(F).then(()=>!0,()=>!1):Promise.resolve(!1)).then(q=>{if(!q){let K=n.querySelector("textarea");K.focus(),K.select();try{q=document.execCommand("copy")}catch{}}De(q?"\u{1F4CB} Copied: paste it to Claude":"Select the text and copy it")})}else if(S==="send")navigator.share?navigator.share({title:`${s.id} layout`,text:ge()}).catch(()=>{}):De("No share sheet here: use Copy or Download");else if(S==="download"){let F=document.createElement("a");F.href=URL.createObjectURL(new Blob([ge()],{type:"application/json"})),F.download=`${Yh(s)}.json`,F.click(),setTimeout(()=>URL.revokeObjectURL(F.href),1e3)}else S==="done"&&Ne()});let he=V=>{if(!_||V.target.tagName==="TEXTAREA")return;let v=V.code,S={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[v],F=!0;if(S&&f){let q=V.shiftKey?.01:yi[m]||.01;te(K=>({...K,x:K.x+S[0]*q,z:K.z+S[1]*q}))}else v==="KeyQ"?ue(qc):v==="KeyE"?ue(-qc):v==="KeyR"?ue(-Math.PI/2):v==="PageUp"?ce(.05):v==="PageDown"?ce(-.05):v==="KeyH"||v==="Delete"||v==="Backspace"?Se():v==="KeyZ"&&(V.ctrlKey||V.metaKey)?ae():v==="Escape"?n.querySelector(".sheet.on")?Te(null):f?(f=null,N()):Ne():F=/^(Arrow|Key|Space|Digit)/.test(v)&&!V.metaKey&&!V.ctrlKey;F&&(V.preventDefault(),V.stopImmediatePropagation())};addEventListener("keydown",he,!0),addEventListener("resize",b);function Ne(){_&&(_=!1,removeEventListener("keydown",he,!0),removeEventListener("resize",b),cancelAnimationFrame(p),n.remove(),t())}return b(),{el:n,close:Ne,pick:V=>(f=s.things.find(v=>v.name===V)||null,N(),f),state:()=>({sel:f?.name||null,snap:yi[m],view:{...u},at:V=>{let v=s.things.find(K=>K.name===V);if(!v)return null;let S=ki(v),[F,q]=Xr(v,(S.x0+S.x1)/2,(S.z0+S.z1)/2);return[M(F),A(q)]},knob:()=>f&&!f.wall?E():null})}}var Wn=[{id:"life-changes",title:"Life Changes",artist:"Casey Veggies",file:"Casey Veggies Life Changes feat. Phil Beaudreau prod.The Futuristiks Dawaun Parker.mp3",at:79.156,len:50.4},{id:"acid-raindrops",title:"Acid Raindrops",artist:"People Under the Stairs",file:"People Under the Stairs - Acid Raindrops_320k.mp3",at:76.045,len:49.4},{id:"just-what-i-am",title:"Just What I Am",artist:"Kid Cudi",file:"Kid Cudi Just What I Am.mp3",at:74.395,len:51},{id:"balcony",title:"Thoughts From A Balcony",artist:"Mac Miller",file:"Thoughts From A Balcony Mac Miller Official Audio.mp3",at:50.155,len:50},{id:"thrift-shop",title:"Thrift Shop",artist:"Macklemore & Ryan Lewis",file:"Thrift Shop Macklemore Ryan Lewis feat.Wanz.mp3",at:22.7,len:50},{id:"blue-jeans",title:"Blue Jeans (RAC Remix)",artist:"Lana Del Rey",file:"Lana Del Rey Blue Jeans RAC Remix.mp3",at:40,len:50},{id:"new-noise",title:"New Noise",artist:"Refused",file:"New Noise Refused.mp3",at:64,len:50}];var ii={out:.7,gap:.35,open:.9},jT=ii.gap+ii.open,qm=.45,Us={model:"inverse",ref:1,rolloff:.9,panning:"equalpower"};var Os=(s,e=Wn.length)=>((s+1)%e+e)%e;function Ym(s){let e=null;try{e=typeof s=="string"?JSON.parse(s):s}catch{e=null}let t=Number.isInteger(e?.i)&&e.i>=0&&e.i<Wn.length?e.i:0;return{muted:e?.muted===!0,paused:!0,i:t}}var $m=(s,e,t,n,i,r)=>{s[`${e}X`]?(s[`${e}X`].value=t,s[`${e}Y`].value=n,s[`${e}Z`].value=i):r()},Zm=new WeakMap,Km=0,Jm=s=>s?Zm.get(s)||(Zm.set(s,++Km),Km):0,fb=s=>{let e=atob(s.slice(s.indexOf(",")+1)),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer};function jm({clips:s,audio:e,state:t,save:n=()=>{},onSong:i=()=>{}}){let r={...t},o=null,a=null,c=null,l=null,h=null,u=null,f=null,m=null,g=new Map,y=null,d=null,p=0,_=0,x=()=>n({i:r.i,muted:r.muted,paused:r.paused}),M=z=>{g.has(z)||g.set(z,new Promise(($,te)=>o.ctx.decodeAudioData(fb(s[Wn[z].id]),$,te)));for(let $ of[...g.keys()])$!==z&&$!==r.i&&$!==Os(r.i)&&g.delete($);return g.get(z)},A=1,w=()=>r.muted||r.paused?0:qm*A;function T(z){o=z;let{ctx:$}=o;a=$.createGain(),a.gain.value=0,l=$.createAnalyser(),l.fftSize=512,h=new Float32Array(l.fftSize),c=$.createGain(),c.connect(a),c.connect(l),d=$.createPanner(),Object.assign(d,{panningModel:Us.panning,distanceModel:Us.model,refDistance:Us.ref,rolloffFactor:Us.rolloff,maxDistance:1e3}),a.connect(d).connect(o.master),u=$.createBufferSource(),u.buffer=o.noise,u.loop=!0,m=$.createBiquadFilter(),m.type="bandpass",m.frequency.value=1500,m.Q.value=.9,f=$.createGain(),f.gain.value=0,u.connect(m).connect(f).connect(a),u.start()}function P(){let z=e();if(o&&(!z||z.ctx===o.ctx))return!0;if(!z)return!1;if(!o)return T(z),!0;let $=y?y.i:r.i,te=y?N():H;if(p++,g.clear(),y=null,T(z),a.gain.value=w(),D&&B.place(D),H=Math.min(te,Wn[$].len-1),r.i=$,!r.paused){let Y=o;M($).then(ue=>{o!==Y||r.paused||y||(y=b(ue,$,H,o.ctx.currentTime,!1),i(Wn[$]))},ue=>{g.delete($),console.warn("radio: the song won't carry over",ue)})}return!0}function b(z,$,te,Y,ue){let{ctx:ce}=o,Se=ce.createBufferSource();Se.buffer=z;let ae=ce.createBiquadFilter();ae.type="highpass";let me=ce.createBiquadFilter();me.type="lowpass";let Ce=ce.createGain();Se.connect(ae).connect(me).connect(Ce).connect(c),ue?(ae.frequency.setValueAtTime(650,Y),ae.frequency.exponentialRampToValueAtTime(20,Y+ii.open),me.frequency.setValueAtTime(2400,Y),me.frequency.exponentialRampToValueAtTime(2e4,Y+ii.open),Ce.gain.setValueAtTime(1e-4,Y),Ce.gain.exponentialRampToValueAtTime(1,Y+.3)):(ae.frequency.value=20,me.frequency.value=2e4,Ce.gain.setValueAtTime(1e-4,Y),Ce.gain.exponentialRampToValueAtTime(1,Y+.06)),Se.start(Y,te);let De={i:$,src:Se,hp:ae,lp:me,g:Ce,t0:Y,off:te,end:Y+(Wn[$].len-te)};return Se.onended=()=>{y===De&&!r.paused&&(y=null)},De}async function E(z){if(!P())return;let $=++p,{ctx:te}=o,Y=te.currentTime,ue=y;if(ue){ue.hp.frequency.cancelScheduledValues(Y),ue.hp.frequency.setValueAtTime(ue.hp.frequency.value,Y),ue.hp.frequency.exponentialRampToValueAtTime(700,Y+.25),ue.lp.frequency.cancelScheduledValues(Y),ue.lp.frequency.setValueAtTime(ue.lp.frequency.value,Y),ue.lp.frequency.exponentialRampToValueAtTime(2200,Y+.25),ue.g.gain.cancelScheduledValues(Y),ue.g.gain.setValueAtTime(Math.max(1e-4,ue.g.gain.value),Y),ue.g.gain.exponentialRampToValueAtTime(1e-4,Y+ii.out);try{ue.src.stop(Y+ii.out+.05)}catch{}}y=null,f.gain.cancelScheduledValues(Y),f.gain.setValueAtTime(f.gain.value,Y),f.gain.linearRampToValueAtTime(.16,Y+.12),f.gain.setValueAtTime(.16,Y+ii.gap+.1),f.gain.linearRampToValueAtTime(0,Y+ii.gap+.65),m.frequency.cancelScheduledValues(Y),m.frequency.setValueAtTime(900,Y),m.frequency.exponentialRampToValueAtTime(3400,Y+.3),m.frequency.exponentialRampToValueAtTime(1200,Y+ii.gap+.4),r.i=z,x();let ce;try{ce=await M(z)}catch(Se){g.delete(z),console.warn("radio: a clip that won't play",Wn[z].title,Se),$===p&&Os(z)!==z&&(_++,_<Wn.length&&E(Os(z)));return}_=0,$===p&&(y=b(ce,z,0,Math.max(o.ctx.currentTime,Y+ii.gap),!0),i(Wn[z]),M(Os(z)))}function U(){if(!y)return;let z=o.ctx.currentTime;y.g.gain.cancelScheduledValues(z),y.g.gain.setValueAtTime(y.g.gain.value,z),y.g.gain.linearRampToValueAtTime(0,z+.08);try{y.src.stop(z+.1)}catch{}}let N=()=>y?y.off+(o.ctx.currentTime-y.t0):0,H=0,D=null,B={get state(){return{...r}},get song(){return Wn[r.i]},start(){!P()||y||p||(a.gain.value=w(),r.paused||E(r.i))},toggle(){P()&&(r.paused=!r.paused,x(),r.paused?(y&&(H=N()),U(),y=null):M(r.i).then(z=>{r.paused||y||(y=b(z,r.i,Math.min(H,Wn[r.i].len-1),o.ctx.currentTime,!1),i(Wn[r.i]))}),a.gain.setTargetAtTime(w(),o.ctx.currentTime,.05))},next(){P()&&(r.paused=!1,H=0,E(Os(r.i)),a.gain.setTargetAtTime(w(),o.ctx.currentTime,.05))},replay(){P()&&(r.paused=!1,H=0,E(r.i),a.gain.setTargetAtTime(w(),o.ctx.currentTime,.05))},setMuted(z){r.muted=!!z,x(),o&&a.gain.setTargetAtTime(w(),o.ctx.currentTime,.08)},duck(z=1){A=Math.max(0,Math.min(1,z)),o&&a.gain.setTargetAtTime(w(),o.ctx.currentTime,.25)},get ducked(){return A},get debug(){let z=e(),$=0;if(l){l.getFloatTimeDomainData(h);let te=0;for(let Y=0;Y<h.length;Y++)te+=h[Y]*h[Y];$=Math.sqrt(te/h.length)}return{state:z?z.ctx.state:"none",mine:Jm(o&&o.ctx),cur:Jm(z&&z.ctx),deck:!!y,paused:r.paused,muted:r.muted,gain:a?a.gain.value:null,level:$}},place(z){D=z,d&&$m(d,"position",z.x,z.y,z.z,()=>d.setPosition(z.x,z.y,z.z))},listen(z,$,te){if(!o)return;let Y=o.ctx.listener;$m(Y,"position",z.x,z.y,z.z,()=>Y.setPosition(z.x,z.y,z.z)),Y.forwardX?(Y.forwardX.value=$.x,Y.forwardY.value=$.y,Y.forwardZ.value=$.z,Y.upX.value=te.x,Y.upY.value=te.y,Y.upZ.value=te.z):Y.setOrientation($.x,$.y,$.z,te.x,te.y,te.z)},tick(){if(o&&P(),!o||r.paused)return 0;if(y&&o.ctx.currentTime>=y.end-ii.out*.5){let $=y.i;y.end=1/0,E(Os($))}l.getFloatTimeDomainData(h);let z=0;for(let $=0;$<h.length;$+=2)z+=h[$]*h[$];return r.muted?0:Math.min(1,Math.sqrt(z/(h.length/2))*3.2)}};return B}Object.assign(Us,{panning:"HRTF",rolloff:1.3});function Qm(s,e,t,n){if(!s)return null;let i="walk:radio",r=new C,o=new C,a=new C,c=null,l=null,h=!1,u=null,f=null;try{f=localStorage.getItem(i)}catch{}let m=M=>{let A=l&&!l.state.paused;t.textContent=M||(A?`\u23F8 ${l.song.title}`:"\u{1F4FB} Play"),t.classList.toggle("on",!!A),n.hidden=!A},g=()=>{c&&!document.hidden&&c.ctx.state!=="running"&&c.ctx.resume().catch(()=>{})},y=()=>{try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let M=new(window.AudioContext||window.webkitAudioContext),A=M.createGain(),w=M.createBuffer(1,M.sampleRate,M.sampleRate),T=w.getChannelData(0);for(let P=0;P<T.length;P++)T[P]=Math.random()*2-1;A.gain.value=1.3,A.connect(M.destination),c={ctx:M,master:A,noise:w},document.addEventListener("visibilitychange",()=>document.hidden?M.suspend().catch(()=>{}):g());for(let P of["pointerdown","touchend","keydown"])addEventListener(P,g)},d=()=>new Promise((M,A)=>{let w=document.createElement("script");w.src="radio/radio.js?v=6a9ec39d",w.onload=M,w.onerror=()=>{w.remove(),A(new Error("songs"))},document.head.append(w)});t.hidden=!1,m();let p=null,_=()=>(c||y(),g(),p??=x());async function x(){if(!l){h=!0,m("\u{1F4FB} Loading\u2026");try{await d()}catch{h=!1,p=null,m("\u{1F4FB} Try again");return}l=jm({clips:globalThis.__MG_RADIO,audio:()=>c,state:Ym(f),save:M=>{try{localStorage.setItem(i,JSON.stringify(M))}catch{}},onSong:()=>m()}),h=!1,m()}}return t.onclick=async()=>{let M=!h;await _(),!(!l||!M)&&(l.toggle(),m())},n.onclick=()=>{g(),l?.next(),m()},{ready:_,turn(){l&&(l.state.paused?l.toggle():l.next(),m())},get audio(){return c},get radio(){return l},tick(){if(!l)return;u!==s.off&&l.setMuted(u=s.off),s.at.getWorldPosition(r),r.y+=.12,l.place(r),e.updateMatrixWorld(),e.getWorldPosition(a),e.getWorldDirection(o);let M=new C(0,1,0).transformDirection(e.matrixWorld);l.listen(a,o,M),s.level=l.tick()}}}var $h=new Error("stopped"),db=(s,e)=>Math.atan2(Math.sin(s-e),Math.cos(s-e)),e0=s=>s*s*(3-2*s);function pb(s,e,t,n,i,r=.15){let o=(T,P)=>T*4096+P,a=Math.ceil((i.x1-i.x0)/r),c=Math.ceil((i.z1-i.z0)/r),l=T=>i.x0+T*r,h=T=>i.z0+T*r,u=T=>[Math.round((T.x-i.x0)/r),Math.round((T.z-i.z0)/r)],f=new Map,m=(T,P)=>{let b=o(T,P),E=f.get(b);if(E===void 0){let U=T<1||P<1||T>=a||P>=c?null:s.fits(l(T),0,h(P),n);f.set(b,E=U!==null&&U<.1)}return E},[g,y]=u(e),[d,p]=u(t),_=[[0,g,y]],x=new Map([[o(g,y),0]]),M=new Map,A=[1/0,g,y];for(let T=0;_.length&&T<4e3;T++){let P=0;for(let H=1;H<_.length;H++)_[H][0]<_[P][0]&&(P=H);let[,b,E]=_.splice(P,1)[0],U=x.get(o(b,E)),N=Math.hypot(b-d,E-p);if(N<A[0]&&(A=[N,b,E]),N<1)break;for(let H=-1;H<=1;H++)for(let D=-1;D<=1;D++){if(!H&&!D)continue;let B=b+H,z=E+D;if(!m(B,z)||H&&D&&!(m(B,E)&&m(b,z)))continue;let $=o(B,z),te=U+Math.hypot(H,D);te<(x.get($)??1/0)-1e-6&&(x.set($,te),M.set($,[b,E]),_.push([te+Math.hypot(B-d,z-p),B,z]))}}let w=[];for(let T=[A[1],A[2]];T;T=M.get(o(...T)))w.unshift([l(T[0]),h(T[1])]);return w.length>1?w.slice(1):[]}function t0(s,e){let t=null,n=null,i=!1,r=0,{me:o}=s,a=new C,c=y=>new Promise((d,p)=>{if(i&&!n?.last)return p($h);n={tick:y,ok:d,no:p}}),l=y=>new Promise(d=>{n={tick:y,ok:d,no:d,last:!0}}),h=(y,d,p,_,x,M)=>{let A=o.at.clone(),w=o.heading,T=Math.hypot(y-A.x,d-A.z),P=_??Math.max(.35,T/1.1),b=x??A.y,E=0;return U=>{E=Math.min(1,E+U/P);let N=e0(E);return o.at.set(A.x+(y-A.x)*N,A.y+(b-A.y)*N,A.z+(d-A.z)*N),o.heading=w+db(p,w)*e0(Math.min(1,E*1.4)),o.speed=!M&&T>.3&&E<.92?s.sz().walk*.6:0,o.vy=0,o.ground=!0,E>=1}},u={me:o,scene:s.scene,get sean(){return s.sean()},async go(y,d,p){let _=pb(o,o.at,{x:y,z:d},s.sz(),s.whole),x=0,M=0;_.length&&await c(A=>{for(;x<_.length&&Math.hypot(_[x][0]-o.at.x,_[x][1]-o.at.z)<(x===_.length-1?.06:.16);)x++;if(x>=_.length||M>1.2)return!0;let w=_[x][0]-o.at.x,T=_[x][1]-o.at.z,P=Math.hypot(w,T),b=o.at.x+o.at.z;return o.step(A,w/P,T/P,!1,s.sz()),M=Math.abs(o.at.x+o.at.z-b)<1e-4?M+A:0,!1}),await u.glide(y,d,p)},glide:(y,d,p=o.heading,_,x)=>c(h(y,d,p,_,x)),ease(y,d,p,_,x){return o.speed=0,c(h(y,d,p,_,x,!0))},wait:y=>c(d=>(o.speed=0,(y-=d)<=0)),every(y,d=1/0){let p=0;return c(_=>(o.speed=0,p+=_,y(p,_),p>=d))},view(y=0,d=0,p){s.turnTo(o.heading+Math.PI+y,p),r=d},by(y,d,p,_=0){return y.at.updateWorldMatrix(!0,!1),y.at.localToWorld(new C(d,_,p))}};async function f(y){t&&await g(),t=y,i=!1,s.changed();let d={p:null};u.back=(x,M)=>{d.p=[x,M]};try{await y.run(u)}catch(x){x!==$h&&console.error(x)}let p=u.sean;if(p){p.do(),p.pose(null),p.look(null),p.shift(0,0,0);for(let x of["Left","Right","LeftFoot","RightFoot"])p.reach(x,null);for(let x of["Left","Right"])p.fingers(x,null),p.drop(x);for(let x of["Spine","Spine1","Spine2"])p.turn(x)}r=0,d.p&&await l(h(...d.p,o.heading,void 0,0)),o.settle(s.sz()),n=null,t=null,i=!1,s.changed();let _=m;m=null,_?.()}let m=null,g=()=>new Promise(y=>{if(!t)return y();let d=m;if(m=()=>{d?.(),y()},i=!0,n&&!n.last){let p=n;n=null,p.no($h)}});return{get now(){return t},get low(){return r},stop:g,run:f,can:()=>!!s.sean()&&s.size()==="real",list:()=>e.filter(y=>y.near()),close(){let y=null,d=1.25;for(let p of e){let _=p.near();if(!_)continue;let x=Math.hypot(_.x-o.at.x,_.z-o.at.z);x<d&&(d=x,y=p)}return y},drive(y){if(!t)return!1;s.input()>.35&&!i&&g();let d=n;return d&&d.tick(y)&&(n===d&&(n=null),d.ok()),!0}}}var Zh=new URLSearchParams(location.search),at=s=>document.querySelector(s),n0=(s,e)=>{try{if(e===void 0)return localStorage.getItem(`walk:${s}`);localStorage.setItem(`walk:${s}`,e)}catch{return null}},mb=s=>new Promise((e,t)=>{let n=document.createElement("script");n.src=s,n.onload=e,n.onerror=()=>t(new Error(`couldn't load ${s}`)),document.head.append(n)});async function i0(s){let e=Wh.find(k=>k.id===s.id),t=matchMedia("(hover: hover) and (pointer: fine)").matches,n=(Zh.get("shot")||"").split(",").map(Number),i=n.length>=6&&n.every(Number.isFinite),r=new yo({canvas:at("#view"),antialias:!0}),o=Math.min(devicePixelRatio||1,t?2:1.5);r.setPixelRatio(o),r.toneMapping=Ru,r.toneMappingExposure=s.exposure??1,r.shadowMap.enabled=!0,r.shadowMap.type=Au;let a=new qa;a.background=new Ve(s.sky);let c=new sn(62,1,.05,s.far??120);c.layers.enable(1);let{B:l,whole:h,start:u,edit:f,own:m,doings:g}=await s.make(a);f&&km(f),l.update?.(0);let y=uh(a,h),d=vm(y,u,h);r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;let p=null,_=new dt;a.add(_);let x={},M=null,A=(()=>{let k=document.createElement("canvas");k.width=k.height=64;let fe=k.getContext("2d"),ie=fe.createRadialGradient(32,32,4,32,32,31);ie.addColorStop(0,"rgba(0,0,0,.55)"),ie.addColorStop(1,"rgba(0,0,0,0)"),fe.fillStyle=ie,fe.fillRect(0,0,64,64);let _e=new Zt(new wt(.42,.42).rotateX(-Math.PI/2),new Xt({map:new mi(k),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return _e.renderOrder=1,a.add(_e),_e})();function w(k){if(x[k]){M=k;for(let fe in x)x[fe].root.visible=fe===k;U()}}await mb("golfman.js").then(()=>Rm(Uint8Array.from(atob(window.GOLFMAN),k=>k.charCodeAt(0)).buffer)).then(k=>{delete window.GOLFMAN,x.golfman={name:"\u{1F3CC}\uFE0F Golfman",root:k.root,update:k.update},_.add(k.root)});{let k=new dt;k.visible=!1,_.add(k),Bm(k,{outfit:"tux",height:1}).then(fe=>{fe.root.traverse(ie=>{ie.castShadow=!1}),x.sean={name:"\u{1F3A9} Sean",root:k,kit:fe,jump:()=>fe.do("jump"),update:(ie,_e)=>{_.updateMatrixWorld(!0),fe.update(ie,_e>.05?{x:0,z:_e>1.02?1:Math.min(.69,_e*.5)}:null),fe.root.position.set(0,0,0),fe.root.rotation.y=0}},(Zh.get("who")||n0("walker")||"sean")==="sean"?w("sean"):U()},fe=>{console.info(String(fe.message).split(":")[0]),window.WALK&&(WALK.noSean=!0)})}let T=Zh.get("size")==="micro"?"micro":"real",P={...Vc[T]},b=null;function E(k){if(p?.now){p.stop();return}if(b||k===T)return;let fe={...P};k==="real"&&d.settle(Vc.real,P),T=k,b={a:fe,b:Vc[k],t:0},U()}d.settle(P);let U=()=>{at("#size").textContent=T==="real"?"\u{1F50E} Go micro":"\u{1F9CD} Real size",at("#size").classList.toggle("on",T==="micro"),at("#who").hidden=Object.keys(x).length<2,M&&(at("#who").textContent=x[M].name)};w("golfman"),at("#level").innerHTML=`${e.icon} ${e.name} \u25BE<small>${e.map}</small>`,document.title=`${e.name} \xB7 Walkthrough`,at("#list").innerHTML=Wh.map(k=>`<button data-to="${k.id}" class="${k.id===s.id?"on":""}"><b>${k.icon}</b><span>${k.name}<small>${k.map}</small></span></button>`).join(""),at("#level").onclick=()=>{at("#menu").hidden=!1},at("#menu").onclick=k=>{let fe=k.target.closest("[data-to]")?.dataset.to;if(fe&&fe!==s.id){let ie=new URL(location.href);ie.search=`?level=${fe}&size=${T}`,location.href=ie.href}else at("#menu").hidden=!0},at("#size").onclick=()=>E(T==="real"?"micro":"real"),at("#who").onclick=()=>{if(p?.now)return;let k=Object.keys(x);w(k[(k.indexOf(M)+1)%k.length]),n0("walker",M)};let N=async()=>{await p?.stop(),d.at.set(u.x,u.y??0,u.z),d.heading=u.yaw,d.vy=0,d.ground=!0,d.settle(P),te=u.yaw+Math.PI,Y=.3};at("#home").onclick=N;let H=!1;at("#run").onclick=()=>{H=!H,at("#run").classList.toggle("on",H)};let D=()=>{d.jump(P)&&x[M]?.jump?.()};at("#jump").addEventListener("pointerdown",k=>{k.preventDefault(),D()}),t&&(at("#hint").textContent="WASD or arrows: walk \xB7 Shift: run \xB7 Space: jump \xB7 drag: look \xB7 wheel: closer");let B=()=>setTimeout(()=>at("#hint").classList.add("off"),2500),z=null;at("#edit").hidden=!f&&!m;let $=async()=>{if(z||(await p?.stop(),z))return;me.clear(),ce.x=ce.y=0,ae.style.transform="";let k=()=>{z=null,l.whole&&Object.assign(h,l.whole),_.visible=A.visible=!1,Object.assign(y,uh(a,h)),_.visible=A.visible=!0,r.shadowMap.needsUpdate=!0,d.settle(P)};z=m?m(k):Xm(f,{onClose:k})};at("#edit").onclick=$;let te=u.yaw+Math.PI,Y=.3,ue=1,ce={x:0,y:0,id:null},Se=at("#stick"),ae=at("#stick i"),me=new Set,Ce=new Map,De=k=>{let fe=Se.getBoundingClientRect(),ie=fe.width/2,_e=(k.clientX-fe.left-ie)/ie,le=(k.clientY-fe.top-ie)/ie,Be=Math.hypot(_e,le);Be>1&&(_e/=Be,le/=Be),ce.x=_e,ce.y=le,ae.style.transform=`translate(${_e*ie*.6}px, ${le*ie*.6}px)`};Se.addEventListener("pointerdown",k=>{k.preventDefault(),ce.id=k.pointerId;try{Se.setPointerCapture(k.pointerId)}catch{}De(k),B()}),Se.addEventListener("pointermove",k=>{k.pointerId===ce.id&&De(k)});for(let k of["pointerup","pointercancel"])Se.addEventListener(k,fe=>{fe.pointerId===ce.id&&(ce.id=null,ce.x=ce.y=0,ae.style.transform="")});let Ie=at("#view");Ie.addEventListener("pointerdown",k=>{k.preventDefault(),Ce.set(k.pointerId,[k.clientX,k.clientY]);try{Ie.setPointerCapture(k.pointerId)}catch{}B()}),Ie.addEventListener("pointermove",k=>{let fe=Ce.get(k.pointerId);if(!fe)return;let ie=t?.006:.008;te-=(k.clientX-fe[0])*ie,Y=Math.max(-.5,Math.min(1.3,Y+(k.clientY-fe[1])*ie)),fe[0]=k.clientX,fe[1]=k.clientY});for(let k of["pointerup","pointercancel"])Ie.addEventListener(k,fe=>Ce.delete(fe.pointerId));Ie.addEventListener("wheel",k=>{k.preventDefault(),ue=Math.max(.5,Math.min(2,ue*Math.exp(k.deltaY*.001)))},{passive:!1}),addEventListener("keydown",k=>{k.metaKey||k.ctrlKey||(/^(Key[WASD]|Arrow|Shift|Space)/.test(k.code)?(k.code==="Space"&&!k.repeat&&D(),me.add(k.code),k.preventDefault(),B()):k.code==="KeyM"&&!k.repeat?at("#size").click():k.code==="KeyC"&&!k.repeat?at("#who").click():k.code==="KeyR"&&N())}),addEventListener("keyup",k=>me.delete(k.code)),addEventListener("blur",()=>{me.clear()});let Pe=Qm(l.speaker,c,at("#music"),at("#next")),Ue=g?.(Pe),be=()=>Math.max(Math.hypot(ce.x,ce.y),["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].some(k=>me.has(k))?1:0),He=null,G=null,Te=.3;p=Ue&&t0({me:d,scene:a,whole:h,sz:()=>P,sean:()=>M==="sean"?x.sean.kit:null,size:()=>b?"changing":T,input:be,turnTo:(k,fe)=>{G=k,Te=fe??.3},changed:()=>{He=void 0}},Ue);let ge=k=>{at("#todo").hidden=!0,k.tap?.(),B(),p.run(k)};at("#do").onclick=()=>{T!=="real"&&E("real"),at("#dolist").innerHTML=p.list().map(k=>`<button data-do="${k.id}"><b>${k.icon}</b><span>${k.name}</span></button>`).join(""),at("#todo").hidden=!1},at("#todo").onclick=k=>{let fe=k.target.closest("[data-do]")?.dataset.do;fe?ge(Ue.find(ie=>ie.id===fe)):at("#todo").hidden=!0},at("#here").onclick=()=>{p.now?p.stop():He&&ge(He)},addEventListener("keydown",k=>{k.code==="KeyE"&&!k.repeat&&!z&&!at("#here").hidden&&at("#here").click()});let Ae=()=>{if(!p)return;at("#do").hidden=!x.sean||M!=="sean";let k=p.now||(p.can()?p.close():null);k!==He&&(He=k,at("#here").hidden=!k,k&&(at("#here").textContent=p.now?"\u270B Stop":`${k.icon} ${k.name}${t?" (E)":""}`))},he=new C,Ne=new C,V=new C,v=1,S=0;function F(k,fe=null){if(b){b.t=Math.min(1,b.t+k/.9);let Q=b.t*b.t*(3-2*b.t);P=_m(b.a,b.b,Q),b.t>=1&&(P={...b.b},b=null)}let ie=(...Q)=>Q.some(ye=>me.has(ye))?1:0,_e=fe?fe.x:ce.x+ie("KeyD","ArrowRight")-ie("KeyA","ArrowLeft"),le=fe?fe.y:ce.y+ie("KeyS","ArrowDown")-ie("KeyW","ArrowUp"),Be=Math.hypot(_e,le);if(Be>1&&(_e/=Be,le/=Be),Ae(),G!==null){let Q=Math.atan2(Math.sin(G-te),Math.cos(G-te));te+=Q*(1-Math.exp(-k*3)),Y+=(Te-Y)*(1-Math.exp(-k*3)),(Math.abs(Q)<.02||Ce.size)&&(G=null)}S+=((p?.low??0)-S)*(1-Math.exp(-k*4));let Ge=-Math.sin(te),R=-Math.cos(te),O=Ge*-le-R*_e,X=R*-le+Ge*_e;p?.drive(k)||d.step(k,O,X,fe?fe.run:H||ie("ShiftLeft","ShiftRight"),P),_.position.copy(d.at),_.rotation.y=d.heading,_.scale.setScalar(P.h),M&&x[M].update(k,Math.min(1.35,d.speed/P.walk),!d.ground);let W=d.ground?d.at.y:d.floorUnder(d.at.x,d.at.y+P.step,d.at.z);A.visible=W!==null,W!==null&&(A.position.set(d.at.x,W+P.h*.006,d.at.z),A.scale.setScalar(P.h));let re=P.cam*ue,Z=Math.max(.018,P.r*.5),de=(Q,ye)=>Q.set(he.x+Math.sin(te)*Math.cos(ye)*re,he.y+Math.sin(ye)*re,he.z+Math.cos(te)*Math.cos(ye)*re);he.set(d.at.x,d.at.y+P.h*.86-S,d.at.z),de(Ne,Y);let J=hh(y,he,Ne,Z);if(J<.5){let Q=hh(y,he,de(V,Math.max(Y,1.05)),Z);Q>J+.1&&(J=Q,Ne.copy(V))}v=J<v?J:v+(J-v)*(1-Math.exp(-k*5));let L=Math.max(.06,v);c.position.lerpVectors(he,Ne,L),c.near=Math.max(.01,P.h*.035),c.updateProjectionMatrix(),c.lookAt(he.x,he.y-P.h*.06,he.z),_.visible=L>.17,l.update?.(k,d.at),i&&(_.visible=A.visible=!1,c.fov=n[6]||60,c.near=.03,c.updateProjectionMatrix(),c.position.fromArray(n),c.lookAt(n[3],n[4],n[5])),r.render(a,c)}let q=()=>{let k=innerWidth,fe=innerHeight;r.setSize(k,fe,!1),c.aspect=k/fe,c.fov=k<fe?72:62,c.updateProjectionMatrix()};addEventListener("resize",q),q(),i&&document.body.classList.add("still"),U(),at("#load").remove();let K=performance.now(),ee=0,we=!1;(function k(fe=performance.now()){requestAnimationFrame(k);let ie=(fe-K)/1e3;if(K=fe,Pe?.tick(),!(we||z||document.hidden)&&(F(Math.max(0,Math.min(.05,ie))),ee=ie>.034&&ie<.5?ee+ie:Math.max(0,ee-ie),ee>3)){ee=0;let _e=l.extras.filter(le=>le.visible);if(o>1)o=1,r.setPixelRatio(1),q();else if(_e.length)for(let le of _e.slice(-Math.ceil(_e.length/2)))le.visible=!1}})(),window.WALK={level:s.id,me:d,S:y,B:l,E:f,music:Pe,acts:p,begin:k=>ge(Ue.find(fe=>fe.id===k)),scene:a,cam:c,renderer:r,who:x,frame:F,resize:E,pick:w,home:N,edit:$,editor:()=>z,hold:k=>{we=k},look:(k,fe=Y)=>{te=k,Y=fe},size:()=>T,now:()=>M,sz:()=>P}}i0(Tp);})();
