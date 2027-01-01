(()=>{var Gr={};var bu="160";var Wm=0,Yh=1,Xm=2;var Bd=1,Su=2,Ei=3,Hn=0,un=1,ve=2;var Yi=0,rr=1,ao=2,Zh=3,$h=4,qm=5,ys=100,Ym=101,Zm=102,Kh=103,Jh=104,$m=200,Km=201,Jm=202,jm=203,Pl=204,Il=205,Qm=206,t0=207,e0=208,n0=209,i0=210,s0=211,r0=212,o0=213,a0=214,c0=0,l0=1,u0=2,Ta=3,h0=4,f0=5,d0=6,p0=7,zd=0,m0=1,g0=2,Zi=0,x0=1,y0=2,_0=3,Eu=4,v0=5,M0=6,jh="attached",b0="detached",Hd=300,cr=301,lr=302,Ll=303,Dl=304,lc=306,Ai=1e3,_n=1001,co=1002,en=1003,wa=1004;var to=1005;var Sn=1006,Tu=1007;var Ji=1008;var $i=1009,S0=1010,E0=1011,wu=1012,kd=1013,Xi=1014,Ti=1015,lo=1016,Vd=1017,Gd=1018,vs=1020,T0=1021,Xn=1023,w0=1024,A0=1025,Ms=1026,ur=1027,R0=1028,Wd=1029,C0=1030,Xd=1031,qd=1033,Yc=33776,Zc=33777,$c=33778,Kc=33779,Qh=35840,tf=35841,ef=35842,nf=35843,Yd=36196,sf=37492,rf=37496,of=37808,af=37809,cf=37810,lf=37811,uf=37812,hf=37813,ff=37814,df=37815,pf=37816,mf=37817,gf=37818,xf=37819,yf=37820,_f=37821,Jc=36492,vf=36494,Mf=36495,P0=36283,bf=36284,Sf=36285,Ef=36286,Au=2200,I0=2201,L0=2202,hr=2300,Ss=2301,jc=2302,tr=2400,er=2401,Aa=2402,Ru=2500,D0=2501,Zd=0,uc=1,To=2,$d=3e3,bs=3001,N0=3200,U0=3201,Kd=0,O0=1,qn="",be="srgb",rn="srgb-linear",Cu="display-p3",hc="display-p3-linear",Ra="linear",Be="srgb",Ca="rec709",Pa="p3";var Ds=7680;var Tf=519,F0=512,B0=513,z0=514,Jd=515,H0=516,k0=517,V0=518,G0=519,Nl=35044;var wf="300 es",Ul=1035,wi=2e3,Ia=2001,Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Af=1234567,eo=Math.PI/180,fr=180/Math.PI;function Yn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[s&255]+xn[s>>8&255]+xn[s>>16&255]+xn[s>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function nn(s,t,e){return Math.max(t,Math.min(e,s))}function Pu(s,t){return(s%t+t)%t}function W0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function X0(s,t,e){return s!==t?(e-s)/(t-s):0}function no(s,t,e){return(1-e)*s+e*t}function q0(s,t,e,n){return no(s,t,1-Math.exp(-e*n))}function Y0(s,t=1){return t-Math.abs(Pu(s,t*2)-t)}function Z0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function $0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function K0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function J0(s,t){return s+Math.random()*(t-s)}function j0(s){return s*(.5-Math.random())}function Q0(s){s!==void 0&&(Af=s);let t=Af+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tg(s){return s*eo}function eg(s){return s*fr}function Ol(s){return(s&s-1)===0&&s!==0}function ng(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function La(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ig(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function hi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Re(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Mr={DEG2RAD:eo,RAD2DEG:fr,generateUUID:Yn,clamp:nn,euclideanModulo:Pu,mapLinear:W0,inverseLerp:X0,lerp:no,damp:q0,pingpong:Y0,smoothstep:Z0,smootherstep:$0,randInt:K0,randFloat:J0,randFloatSpread:j0,seededRandom:Q0,degToRad:tg,radToDeg:eg,isPowerOfTwo:Ol,ceilPowerOfTwo:ng,floorPowerOfTwo:La,setQuaternionFromProperEuler:ig,normalize:Re,denormalize:hi},Et=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],y=i[0],m=i[3],p=i[6],v=i[1],x=i[4],M=i[7],A=i[2],T=i[5],w=i[8];return r[0]=o*y+a*v+c*A,r[3]=o*m+a*x+c*T,r[6]=o*p+a*M+c*w,r[1]=l*y+h*v+u*A,r[4]=l*m+h*x+u*T,r[7]=l*p+h*M+u*w,r[2]=f*y+d*v+g*A,r[5]=f*m+d*x+g*T,r[8]=f*p+d*M+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(i*l-h*n)*y,t[2]=(a*n-i*o)*y,t[3]=f*y,t[4]=(h*e-i*c)*y,t[5]=(i*r-a*e)*y,t[6]=d*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qc.makeScale(t,e)),this}rotate(t){return this.premultiply(Qc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new he;function jd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function uo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function sg(){let s=uo("canvas");return s.style.display="block",s}var Rf={};function io(s){s in Rf||(Rf[s]=!0,console.warn(s))}var Cf=new he().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Pf=new he().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Wo={[rn]:{transfer:Ra,primaries:Ca,toReference:s=>s,fromReference:s=>s},[be]:{transfer:Be,primaries:Ca,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[hc]:{transfer:Ra,primaries:Pa,toReference:s=>s.applyMatrix3(Pf),fromReference:s=>s.applyMatrix3(Cf)},[Cu]:{transfer:Be,primaries:Pa,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Pf),fromReference:s=>s.applyMatrix3(Cf).convertLinearToSRGB()}},rg=new Set([rn,hc]),Me={enabled:!0,_workingColorSpace:rn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!rg.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=Wo[t].toReference,i=Wo[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Wo[s].primaries},getTransfer:function(s){return s===qn?Ra:Wo[s].transfer}};function or(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function tl(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ns,Da=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ns===void 0&&(Ns=uo("canvas")),Ns.width=t.width,Ns.height=t.height;let n=Ns.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ns}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=uo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=or(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(or(e[n]/255)*255):e[n]=or(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},og=0,Na=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Yn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(el(i[o].image)):r.push(el(i[o]))}else r=el(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function el(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Da.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ag=0,dn=class s extends Ri{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=_n,i=_n,r=Sn,o=Ji,a=Xn,c=$i,l=s.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Yn(),this.name="",this.source=new Na(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(io("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===bs?be:qn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ai:t.x=t.x-Math.floor(t.x);break;case _n:t.x=t.x<0?0:1;break;case co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ai:t.y=t.y-Math.floor(t.y);break;case _n:t.y=t.y<0?0:1;break;case co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return io("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===be?bs:$d}set encoding(t){io("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===bs?be:qn}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Hd;dn.DEFAULT_ANISOTROPY=1;var Pe=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,M=(d+1)/2,A=(p+1)/2,T=(h+f)/4,w=(u+y)/4,D=(g+m)/4;return x>M&&x>A?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=T/n,r=w/n):M>A?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=T/i,r=D/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=w/r,i=D/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-y)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fl=class extends Ri{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let i={width:t,height:e,depth:1};n.encoding!==void 0&&(io("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===bs?be:qn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new dn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Na(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends Fl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ua=class extends dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bl=class extends dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=y;return}if(u!==y||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*y,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let A=Math.sqrt(x),T=Math.atan2(A,p*v);m=Math.sin(m*T)/A,a=Math.sin(a*T)/A}let M=a*v;if(c=c*m+f*M,l=l*m+d*M,h=h*m+g*M,u=u*m+y*M,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(If.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(If.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nl.copy(this).projectOnVector(t),this.sub(nl)}reflect(t){return this.sub(nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nl=new C,If=new Fe,me=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xo.copy(n.boundingBox)),Xo.applyMatrix4(t.matrixWorld),this.union(Xo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wr),qo.subVectors(this.max,Wr),Us.subVectors(t.a,Wr),Os.subVectors(t.b,Wr),Fs.subVectors(t.c,Wr),Hi.subVectors(Os,Us),ki.subVectors(Fs,Os),ds.subVectors(Us,Fs);let e=[0,-Hi.z,Hi.y,0,-ki.z,ki.y,0,-ds.z,ds.y,Hi.z,0,-Hi.x,ki.z,0,-ki.x,ds.z,0,-ds.x,-Hi.y,Hi.x,0,-ki.y,ki.x,0,-ds.y,ds.x,0];return!il(e,Us,Os,Fs,qo)||(e=[1,0,0,0,1,0,0,0,1],!il(e,Us,Os,Fs,qo))?!1:(Yo.crossVectors(Hi,ki),e=[Yo.x,Yo.y,Yo.z],il(e,Us,Os,Fs,qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},yi=[new C,new C,new C,new C,new C,new C,new C,new C],ei=new C,Xo=new me,Us=new C,Os=new C,Fs=new C,Hi=new C,ki=new C,ds=new C,Wr=new C,qo=new C,Yo=new C,ps=new C;function il(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ps.fromArray(s,r);let a=i.x*Math.abs(ps.x)+i.y*Math.abs(ps.y)+i.z*Math.abs(ps.z),c=t.dot(ps),l=e.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var cg=new me,Xr=new C,sl=new C,Tn=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cg.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);let e=Xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Xr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(sl)),this.expandByPoint(Xr.copy(t.center).sub(sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new C,rl=new C,Zo=new C,Vi=new C,ol=new C,$o=new C,al=new C,Pi=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){rl.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(rl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Zo),a=Vi.dot(this.direction),c=-Vi.dot(Zo),l=Vi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(rl).addScaledVector(Zo,f),d}intersectSphere(t,e){_i.subVectors(t.center,this.origin);let n=_i.dot(this.direction),i=_i.dot(_i)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,i,r){ol.subVectors(e,t),$o.subVectors(n,t),al.crossVectors(ol,$o);let o=this.direction.dot(al),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,t);let c=a*this.direction.dot($o.crossVectors(Vi,$o));if(c<0)return null;let l=a*this.direction.dot(ol.cross(Vi));if(l<0||c+l>o)return null;let h=-a*Vi.dot(al);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class s{constructor(t,e,n,i,r,o,a,c,l,h,u,f,d,g,y,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,f,d,g,y,m)}set(t,e,n,i,r,o,a,c,l,h,u,f,d,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),o=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-y*l,e[9]=-a*c,e[2]=y-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,y=l*u;e[0]=f+y*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=y+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,y=l*u;e[0]=f-y*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+y,e[1]=c*u,e[5]=y*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=y-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lg,t,ug)}lookAt(t,e,n){let i=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Gi.crossVectors(n,Fn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Gi.crossVectors(n,Fn)),Gi.normalize(),Ko.crossVectors(Fn,Gi),i[0]=Gi.x,i[4]=Ko.x,i[8]=Fn.x,i[1]=Gi.y,i[5]=Ko.y,i[9]=Fn.y,i[2]=Gi.z,i[6]=Ko.z,i[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],v=n[3],x=n[7],M=n[11],A=n[15],T=i[0],w=i[4],D=i[8],S=i[12],E=i[1],U=i[5],N=i[9],k=i[13],L=i[2],z=i[6],$=i[10],et=i[14],at=i[3],nt=i[7],xt=i[11],mt=i[15];return r[0]=o*T+a*E+c*L+l*at,r[4]=o*w+a*U+c*z+l*nt,r[8]=o*D+a*N+c*$+l*xt,r[12]=o*S+a*k+c*et+l*mt,r[1]=h*T+u*E+f*L+d*at,r[5]=h*w+u*U+f*z+d*nt,r[9]=h*D+u*N+f*$+d*xt,r[13]=h*S+u*k+f*et+d*mt,r[2]=g*T+y*E+m*L+p*at,r[6]=g*w+y*U+m*z+p*nt,r[10]=g*D+y*N+m*$+p*xt,r[14]=g*S+y*k+m*et+p*mt,r[3]=v*T+x*E+M*L+A*at,r[7]=v*w+x*U+M*z+A*nt,r[11]=v*D+x*N+M*$+A*xt,r[15]=v*S+x*k+M*et+A*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],y=t[7],m=t[11],p=t[15];return g*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+y*(+e*c*d-e*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-i*a*h-e*c*u+e*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],y=t[13],m=t[14],p=t[15],v=u*m*l-y*f*l+y*c*d-a*m*d-u*c*p+a*f*p,x=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,M=h*y*l-g*u*l+g*a*d-o*y*d-h*a*p+o*u*p,A=g*u*c-h*y*c-g*a*f+o*y*f+h*a*m-o*u*m,T=e*v+n*x+i*M+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=v*w,t[1]=(y*f*r-u*m*r-y*i*d+n*m*d+u*i*p-n*f*p)*w,t[2]=(a*m*r-y*c*r+y*i*l-n*m*l-a*i*p+n*c*p)*w,t[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*w,t[4]=x*w,t[5]=(h*m*r-g*f*r+g*i*d-e*m*d-h*i*p+e*f*p)*w,t[6]=(g*c*r-o*m*r-g*i*l+e*m*l+o*i*p-e*c*p)*w,t[7]=(o*f*r-h*c*r+h*i*l-e*f*l-o*i*d+e*c*d)*w,t[8]=M*w,t[9]=(g*u*r-h*y*r-g*n*d+e*y*d+h*n*p-e*u*p)*w,t[10]=(o*y*r-g*a*r+g*n*l-e*y*l-o*n*p+e*a*p)*w,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*w,t[12]=A*w,t[13]=(h*y*i-g*u*i+g*n*f-e*y*f-h*n*m+e*u*m)*w,t[14]=(g*a*i-o*y*i-g*n*c+e*y*c+o*n*m-e*a*m)*w,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,y=o*h,m=o*u,p=a*u,v=c*l,x=c*h,M=c*u,A=n.x,T=n.y,w=n.z;return i[0]=(1-(y+p))*A,i[1]=(d+M)*A,i[2]=(g-x)*A,i[3]=0,i[4]=(d-M)*T,i[5]=(1-(f+p))*T,i[6]=(m+v)*T,i[7]=0,i[8]=(g+x)*w,i[9]=(m-v)*w,i[10]=(1-(f+y))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Bs.set(i[0],i[1],i[2]).length(),o=Bs.set(i[4],i[5],i[6]).length(),a=Bs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],ni.copy(this);let l=1/r,h=1/o,u=1/a;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,e.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=wi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),d,g;if(a===wi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ia)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=wi){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*l,d=(n+i)*h,g,y;if(a===wi)g=(o+r)*u,y=-2*u;else if(a===Ia)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bs=new C,ni=new zt,lg=new C(0,0,0),ug=new C(1,1,1),Gi=new C,Ko=new C,Fn=new C,Lf=new zt,Df=new Fe,Es=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Df.setFromEuler(this),this.setFromQuaternion(Df,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Es.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hg=0,Nf=new C,zs=new Fe,vi=new zt,Jo=new C,qr=new C,fg=new C,dg=new Fe,Uf=new C(1,0,0),Of=new C(0,1,0),Ff=new C(0,0,1),pg={type:"added"},mg={type:"removed"},Se=class s extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new Es,n=new Fe,i=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new zt},normalMatrix:{value:new he}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(Uf,t)}rotateY(t){return this.rotateOnAxis(Of,t)}rotateZ(t){return this.rotateOnAxis(Ff,t)}translateOnAxis(t,e){return Nf.copy(t).applyQuaternion(this.quaternion),this.position.add(Nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uf,t)}translateY(t){return this.translateOnAxis(Of,t)}translateZ(t){return this.translateOnAxis(Ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jo.copy(t):Jo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(qr,Jo,this.up):vi.lookAt(Jo,qr,this.up),this.quaternion.setFromRotationMatrix(vi),i&&(vi.extractRotation(i.matrixWorld),zs.setFromRotationMatrix(vi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(pg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mg)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,fg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,dg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Se.DEFAULT_UP=new C(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new C,Mi=new C,cl=new C,bi=new C,Hs=new C,ks=new C,Bf=new C,ll=new C,ul=new C,hl=new C,jo=!1,En=class s{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ii.subVectors(t,e),i.cross(ii);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ii.subVectors(i,e),Mi.subVectors(n,e),cl.subVectors(t,e);let o=ii.dot(ii),a=ii.dot(Mi),c=ii.dot(cl),l=Mi.dot(Mi),h=Mi.dot(cl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getUV(t,e,n,i,r,o,a,c){return jo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),jo=!0),this.getInterpolation(t,e,n,i,r,o,a,c)}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bi.x),c.addScaledVector(o,bi.y),c.addScaledVector(a,bi.z),c)}static isFrontFacing(t,e,n,i){return ii.subVectors(n,e),Mi.subVectors(t,e),ii.cross(Mi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),ii.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return jo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),jo=!0),s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Hs.subVectors(i,n),ks.subVectors(r,n),ll.subVectors(t,n);let c=Hs.dot(ll),l=ks.dot(ll);if(c<=0&&l<=0)return e.copy(n);ul.subVectors(t,i);let h=Hs.dot(ul),u=ks.dot(ul);if(h>=0&&u<=h)return e.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Hs,o);hl.subVectors(t,r);let d=Hs.dot(hl),g=ks.dot(hl);if(g>=0&&d<=g)return e.copy(r);let y=d*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ks,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Bf.subVectors(r,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(Bf,a);let p=1/(m+y+f);return o=y*p,a=f*p,e.copy(n).addScaledVector(Hs,o).addScaledVector(ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function fl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Me.workingColorSpace){if(t=Pu(t,1),e=nn(e,0,1),n=nn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=fl(o,r,t+1/3),this.g=fl(o,r,t),this.b=fl(o,r,t-1/3)}return Me.toWorkingColorSpace(this,i),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){let n=Qd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}copyLinearToSRGB(t){return this.r=tl(t.r),this.g=tl(t.g),this.b=tl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return Me.fromWorkingColorSpace(yn.copy(this),t),Math.round(nn(yn.r*255,0,255))*65536+Math.round(nn(yn.g*255,0,255))*256+Math.round(nn(yn.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.fromWorkingColorSpace(yn.copy(this),e);let n=yn.r,i=yn.g,r=yn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.fromWorkingColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=be){Me.fromWorkingColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,i=yn.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(Qo);let n=no(Wi.h,Qo.h,e),i=no(Wi.s,Qo.s,e),r=no(Wi.l,Qo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Vt;Vt.NAMES=Qd;var gg=0,Cn=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=rr,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Il,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pl&&(n.blendSrc=this.blendSrc),this.blendDst!==Il&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ta&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Xe=class extends Cn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=zd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Qe=new C,ta=new Et,Ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array),r=Re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nl&&(t.usage=this.usage),t}};var Oa=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fa=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}};var xg=0,Wn=new zt,dl=new Se,Vs=new C,Bn=new me,Yr=new me,ln=new C,Le=class s extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jd(t)?Fa:Oa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return dl.lookAt(t),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new de(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new me);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Yr.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Bn.min,Yr.min),Bn.expandByPoint(ln),ln.addVectors(Bn.max,Yr.max),Bn.expandByPoint(ln)):(Bn.expandByPoint(Yr.min),Bn.expandByPoint(Yr.max))}Bn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ln.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ln));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ln.fromBufferAttribute(a,l),c&&(Vs.fromBufferAttribute(t,l),ln.add(Vs)),i=Math.max(i,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,i=e.position.array,r=e.normal.array,o=e.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let E=0;E<a;E++)l[E]=new C,h[E]=new C;let u=new C,f=new C,d=new C,g=new Et,y=new Et,m=new Et,p=new C,v=new C;function x(E,U,N){u.fromArray(i,E*3),f.fromArray(i,U*3),d.fromArray(i,N*3),g.fromArray(o,E*2),y.fromArray(o,U*2),m.fromArray(o,N*2),f.sub(u),d.sub(u),y.sub(g),m.sub(g);let k=1/(y.x*m.y-m.x*y.y);isFinite(k)&&(p.copy(f).multiplyScalar(m.y).addScaledVector(d,-y.y).multiplyScalar(k),v.copy(d).multiplyScalar(y.x).addScaledVector(f,-m.x).multiplyScalar(k),l[E].add(p),l[U].add(p),l[N].add(p),h[E].add(v),h[U].add(v),h[N].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let E=0,U=M.length;E<U;++E){let N=M[E],k=N.start,L=N.count;for(let z=k,$=k+L;z<$;z+=3)x(n[z+0],n[z+1],n[z+2])}let A=new C,T=new C,w=new C,D=new C;function S(E){w.fromArray(r,E*3),D.copy(w);let U=l[E];A.copy(U),A.sub(w.multiplyScalar(w.dot(U))).normalize(),T.crossVectors(D,U);let k=T.dot(h[E])<0?-1:1;c[E*4]=A.x,c[E*4+1]=A.y,c[E*4+2]=A.z,c[E*4+3]=k}for(let E=0,U=M.length;E<U;++E){let N=M[E],k=N.start,L=N.count;for(let z=k,$=k+L;z<$;z+=3)S(n[z+0]),S(n[z+1]),S(n[z+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,u=new C;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Ie(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zf=new zt,ms=new Pi,ea=new Tn,Hf=new C,Gs=new C,Ws=new C,Xs=new C,pl=new C,na=new C,ia=new Et,sa=new Et,ra=new Et,kf=new C,Vf=new C,Gf=new C,oa=new C,aa=new C,$e=class extends Se{constructor(t=new Le,e=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){na.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(pl.fromBufferAttribute(u,t),o?na.addScaledVector(pl,h):na.addScaledVector(pl.sub(e),h))}e.add(na)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(ea.containsPoint(ms.origin)===!1&&(ms.intersectSphere(ea,Hf)===null||ms.origin.distanceToSquared(Hf)>(t.far-t.near)**2))&&(zf.copy(r).invert(),ms.copy(t.ray).applyMatrix4(zf),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,A=x;M<A;M+=3){let T=a.getX(M),w=a.getX(M+1),D=a.getX(M+2);i=ca(this,p,t,n,l,h,u,T,w,D),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let v=a.getX(m),x=a.getX(m+1),M=a.getX(m+2);i=ca(this,o,t,n,l,h,u,v,x,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,A=x;M<A;M+=3){let T=M,w=M+1,D=M+2;i=ca(this,p,t,n,l,h,u,T,w,D),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let v=m,x=m+1,M=m+2;i=ca(this,o,t,n,l,h,u,v,x,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function yg(s,t,e,n,i,r,o,a){let c;if(t.side===un?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Hn,a),c===null)return null;aa.copy(a),aa.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(aa);return l<e.near||l>e.far?null:{distance:l,point:aa.clone(),object:s}}function ca(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Gs),s.getVertexPosition(c,Ws),s.getVertexPosition(l,Xs);let h=yg(s,t,e,n,Gs,Ws,Xs,oa);if(h){i&&(ia.fromBufferAttribute(i,a),sa.fromBufferAttribute(i,c),ra.fromBufferAttribute(i,l),h.uv=En.getInterpolation(oa,Gs,Ws,Xs,ia,sa,ra,new Et)),r&&(ia.fromBufferAttribute(r,a),sa.fromBufferAttribute(r,c),ra.fromBufferAttribute(r,l),h.uv1=En.getInterpolation(oa,Gs,Ws,Xs,ia,sa,ra,new Et),h.uv2=h.uv1),o&&(kf.fromBufferAttribute(o,a),Vf.fromBufferAttribute(o,c),Gf.fromBufferAttribute(o,l),h.normal=En.getInterpolation(oa,Gs,Ws,Xs,kf,Vf,Gf,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new C,materialIndex:0};En.getNormal(Gs,Ws,Xs,u.normal),h.face=u}return h}var Pn=class s extends Le{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function g(y,m,p,v,x,M,A,T,w,D,S){let E=M/w,U=A/D,N=M/2,k=A/2,L=T/2,z=w+1,$=D+1,et=0,at=0,nt=new C;for(let xt=0;xt<$;xt++){let mt=xt*U-k;for(let wt=0;wt<z;wt++){let ot=wt*E-N;nt[y]=ot*v,nt[m]=mt*x,nt[p]=L,l.push(nt.x,nt.y,nt.z),nt[y]=0,nt[m]=0,nt[p]=T>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(wt/w),u.push(1-xt/D),et+=1}}for(let xt=0;xt<D;xt++)for(let mt=0;mt<w;mt++){let wt=f+mt+z*xt,ot=f+mt+z*(xt+1),dt=f+(mt+1)+z*(xt+1),Ct=f+(mt+1)+z*xt;c.push(wt,ot,Ct),c.push(ot,dt,Ct),at+=6}a.addGroup(d,at,S),d+=at,f+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function dr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function bn(s){let t={};for(let e=0;e<s.length;e++){let n=dr(s[e]);for(let i in n)t[i]=n[i]}return t}function _g(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function tp(s){return s.getRenderTarget()===null?s.outputColorSpace:Me.workingColorSpace}var vg={clone:dr,merge:bn},Mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ii=class extends Cn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mg,this.fragmentShader=bg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=_g(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ba=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=wi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},sn=class extends Ba{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(eo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qs=-90,Ys=1,zl=class extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new sn(qs,Ys,t,e);i.layers=this.layers,this.add(i);let r=new sn(qs,Ys,t,e);r.layers=this.layers,this.add(r);let o=new sn(qs,Ys,t,e);o.layers=this.layers,this.add(o);let a=new sn(qs,Ys,t,e);a.layers=this.layers,this.add(a);let c=new sn(qs,Ys,t,e);c.layers=this.layers,this.add(c);let l=new sn(qs,Ys,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===wi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},za=class extends dn{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:cr,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hl=class extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(io("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===bs?be:qn),this.texture=new za(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Pn(5,5,5),r=new Ii({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Yi});r.uniforms.tEquirect.value=e;let o=new $e(i,r),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Sn),new zl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},ml=new C,Sg=new C,Eg=new he,zn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ml.subVectors(n,e).cross(Sg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ml),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Eg.getNormalMatrix(t),i=this.coplanarPoint(ml).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new Tn,la=new C,fo=class{constructor(t=new zn,e=new zn,n=new zn,i=new zn,r=new zn,o=new zn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wi){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],y=i[10],m=i[11],p=i[12],v=i[13],x=i[14],M=i[15];if(n[0].setComponents(c-r,f-l,m-d,M-p).normalize(),n[1].setComponents(c+r,f+l,m+d,M+p).normalize(),n[2].setComponents(c+o,f+h,m+g,M+v).normalize(),n[3].setComponents(c-o,f-h,m-g,M-v).normalize(),n[4].setComponents(c-a,f-u,m-y,M-x).normalize(),e===wi)n[5].setComponents(c+a,f+u,m+y,M+x).normalize();else if(e===Ia)n[5].setComponents(a,u,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(la.x=i.normal.x>0?t.max.x:t.min.x,la.y=i.normal.y>0?t.max.y:t.min.y,la.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ep(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Tg(s,t){let e=t.isWebGL2,n=new WeakMap;function i(l,h){let u=l.array,f=l.usage,d=u.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,u,f),l.onUploadCallback();let y;if(u instanceof Float32Array)y=s.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)y=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=s.SHORT;else if(u instanceof Uint32Array)y=s.UNSIGNED_INT;else if(u instanceof Int32Array)y=s.INT;else if(u instanceof Int8Array)y=s.BYTE;else if(u instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,h,u){let f=h.array,d=h._updateRange,g=h.updateRanges;if(s.bindBuffer(u,l),d.count===-1&&g.length===0&&s.bufferSubData(u,0,f),g.length!==0){for(let y=0,m=g.length;y<m;y++){let p=g[y];e?s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(e?s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(s.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,i(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var Te=class s extends Le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let x=0;x<l;x++){let M=x*u-r;g.push(M,-v,0),y.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let x=v+l*p,M=v+l*(p+1),A=v+1+l*(p+1),T=v+1+l*p;d.push(x,M,T),d.push(M,A,T)}this.setIndex(d),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(y,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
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
#endif`,Rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lg=`#ifdef USE_AOMAP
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
#endif`,Dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ng=`#ifdef USE_BATCHING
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
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zg=`#ifdef USE_IRIDESCENCE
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
#endif`,Hg=`#ifdef USE_BUMPMAP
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,$g=`#define PI 3.141592653589793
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
} // validated`,Kg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jg=`vec3 transformedNormal = objectNormal;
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
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ix=`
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
}`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ox=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dx=`#ifdef USE_GRADIENTMAP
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
}`,px=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,mx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yx=`uniform bool receiveShadow;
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
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ex=`PhysicalMaterial material;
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
#endif`,Tx=`struct PhysicalMaterial {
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
}`,wx=`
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
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Px=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Lx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ux=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ox=`#if defined( USE_POINTS_UV )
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
#endif`,Fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hx=`#ifdef USE_MORPHNORMALS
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
#endif`,kx=`#ifdef USE_MORPHTARGETS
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
#endif`,Vx=`#ifdef USE_MORPHTARGETS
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
#endif`,Gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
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
#endif`,$x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ty=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ey=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ny=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ry=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ly=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uy=`float getShadowMask() {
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
}`,hy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fy=`#ifdef USE_SKINNING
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
#endif`,dy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,py=`#ifdef USE_SKINNING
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
#endif`,my=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_y=`#ifdef USE_TRANSMISSION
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
#endif`,vy=`#ifdef USE_TRANSMISSION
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
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ey=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ty=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wy=`uniform sampler2D t2D;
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
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ry=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`#include <common>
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
}`,Ly=`#if DEPTH_PACKING == 3200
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
}`,Dy=`#define DISTANCE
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
}`,Ny=`#define DISTANCE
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Oy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fy=`uniform float scale;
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
}`,By=`uniform vec3 diffuse;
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
}`,zy=`#include <common>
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
}`,Hy=`uniform vec3 diffuse;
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
}`,ky=`#define LAMBERT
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
}`,Vy=`#define LAMBERT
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
}`,Gy=`#define MATCAP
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
}`,Wy=`#define MATCAP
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
}`,Xy=`#define NORMAL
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
}`,qy=`#define NORMAL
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
}`,Yy=`#define PHONG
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
}`,Zy=`#define PHONG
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
}`,$y=`#define STANDARD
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
}`,Ky=`#define STANDARD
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
}`,Jy=`#define TOON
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
}`,jy=`#define TOON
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
}`,Qy=`uniform float size;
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
}`,t_=`uniform vec3 diffuse;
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
}`,e_=`#include <common>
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
}`,n_=`uniform vec3 color;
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
}`,i_=`uniform float rotation;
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
}`,s_=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:wg,alphahash_pars_fragment:Ag,alphamap_fragment:Rg,alphamap_pars_fragment:Cg,alphatest_fragment:Pg,alphatest_pars_fragment:Ig,aomap_fragment:Lg,aomap_pars_fragment:Dg,batching_pars_vertex:Ng,batching_vertex:Ug,begin_vertex:Og,beginnormal_vertex:Fg,bsdfs:Bg,iridescence_fragment:zg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:kg,clipping_planes_pars_fragment:Vg,clipping_planes_pars_vertex:Gg,clipping_planes_vertex:Wg,color_fragment:Xg,color_pars_fragment:qg,color_pars_vertex:Yg,color_vertex:Zg,common:$g,cube_uv_reflection_fragment:Kg,defaultnormal_vertex:Jg,displacementmap_pars_vertex:jg,displacementmap_vertex:Qg,emissivemap_fragment:tx,emissivemap_pars_fragment:ex,colorspace_fragment:nx,colorspace_pars_fragment:ix,envmap_fragment:sx,envmap_common_pars_fragment:rx,envmap_pars_fragment:ox,envmap_pars_vertex:ax,envmap_physical_pars_fragment:_x,envmap_vertex:cx,fog_vertex:lx,fog_pars_vertex:ux,fog_fragment:hx,fog_pars_fragment:fx,gradientmap_pars_fragment:dx,lightmap_fragment:px,lightmap_pars_fragment:mx,lights_lambert_fragment:gx,lights_lambert_pars_fragment:xx,lights_pars_begin:yx,lights_toon_fragment:vx,lights_toon_pars_fragment:Mx,lights_phong_fragment:bx,lights_phong_pars_fragment:Sx,lights_physical_fragment:Ex,lights_physical_pars_fragment:Tx,lights_fragment_begin:wx,lights_fragment_maps:Ax,lights_fragment_end:Rx,logdepthbuf_fragment:Cx,logdepthbuf_pars_fragment:Px,logdepthbuf_pars_vertex:Ix,logdepthbuf_vertex:Lx,map_fragment:Dx,map_pars_fragment:Nx,map_particle_fragment:Ux,map_particle_pars_fragment:Ox,metalnessmap_fragment:Fx,metalnessmap_pars_fragment:Bx,morphcolor_vertex:zx,morphnormal_vertex:Hx,morphtarget_pars_vertex:kx,morphtarget_vertex:Vx,normal_fragment_begin:Gx,normal_fragment_maps:Wx,normal_pars_fragment:Xx,normal_pars_vertex:qx,normal_vertex:Yx,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:$x,clearcoat_normal_fragment_maps:Kx,clearcoat_pars_fragment:Jx,iridescence_pars_fragment:jx,opaque_fragment:Qx,packing:ty,premultiplied_alpha_fragment:ey,project_vertex:ny,dithering_fragment:iy,dithering_pars_fragment:sy,roughnessmap_fragment:ry,roughnessmap_pars_fragment:oy,shadowmap_pars_fragment:ay,shadowmap_pars_vertex:cy,shadowmap_vertex:ly,shadowmask_pars_fragment:uy,skinbase_vertex:hy,skinning_pars_vertex:fy,skinning_vertex:dy,skinnormal_vertex:py,specularmap_fragment:my,specularmap_pars_fragment:gy,tonemapping_fragment:xy,tonemapping_pars_fragment:yy,transmission_fragment:_y,transmission_pars_fragment:vy,uv_pars_fragment:My,uv_pars_vertex:by,uv_vertex:Sy,worldpos_vertex:Ey,background_vert:Ty,background_frag:wy,backgroundCube_vert:Ay,backgroundCube_frag:Ry,cube_vert:Cy,cube_frag:Py,depth_vert:Iy,depth_frag:Ly,distanceRGBA_vert:Dy,distanceRGBA_frag:Ny,equirect_vert:Uy,equirect_frag:Oy,linedashed_vert:Fy,linedashed_frag:By,meshbasic_vert:zy,meshbasic_frag:Hy,meshlambert_vert:ky,meshlambert_frag:Vy,meshmatcap_vert:Gy,meshmatcap_frag:Wy,meshnormal_vert:Xy,meshnormal_frag:qy,meshphong_vert:Yy,meshphong_frag:Zy,meshphysical_vert:$y,meshphysical_frag:Ky,meshtoon_vert:Jy,meshtoon_frag:jy,points_vert:Qy,points_frag:t_,shadow_vert:e_,shadow_frag:n_,sprite_vert:i_,sprite_frag:s_},Nt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},ui={basic:{uniforms:bn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:bn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:bn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:bn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:bn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:bn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:bn([Nt.points,Nt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:bn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:bn([Nt.common,Nt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:bn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:bn([Nt.sprite,Nt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:bn([Nt.common,Nt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:bn([Nt.lights,Nt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};ui.physical={uniforms:bn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var ua={r:0,b:0,g:0};function r_(s,t,e,n,i,r,o){let a=new Vt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(m,p){let v=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?e:t).get(x)),x===null?y(a,c):x&&x.isColor&&(y(x,1),v=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===lc)?(h===void 0&&(h=new $e(new Pn(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:dr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Me.getTransfer(x.colorSpace)!==Be,(u!==x||f!==x.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new $e(new Te(2,2),new Ii({name:"BackgroundMaterial",uniforms:dr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=Me.getTransfer(x.colorSpace)!==Be,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,d=s.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function y(m,p){m.getRGB(ua,tp(s)),n.buffers.color.setClear(ua.r,ua.g,ua.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),c=p,y(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,y(a,c)},render:g}}function o_(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function u(L,z,$,et,at){let nt=!1;if(o){let xt=y(et,$,z);l!==xt&&(l=xt,d(l.object)),nt=p(L,et,$,at),nt&&v(L,et,$,at)}else{let xt=z.wireframe===!0;(l.geometry!==et.id||l.program!==$.id||l.wireframe!==xt)&&(l.geometry=et.id,l.program=$.id,l.wireframe=xt,nt=!0)}at!==null&&e.update(at,s.ELEMENT_ARRAY_BUFFER),(nt||h)&&(h=!1,D(L,z,$,et),at!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(at).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function d(L){return n.isWebGL2?s.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return n.isWebGL2?s.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function y(L,z,$){let et=$.wireframe===!0,at=a[L.id];at===void 0&&(at={},a[L.id]=at);let nt=at[z.id];nt===void 0&&(nt={},at[z.id]=nt);let xt=nt[et];return xt===void 0&&(xt=m(f()),nt[et]=xt),xt}function m(L){let z=[],$=[],et=[];for(let at=0;at<i;at++)z[at]=0,$[at]=0,et[at]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:$,attributeDivisors:et,object:L,attributes:{},index:null}}function p(L,z,$,et){let at=l.attributes,nt=z.attributes,xt=0,mt=$.getAttributes();for(let wt in mt)if(mt[wt].location>=0){let dt=at[wt],Ct=nt[wt];if(Ct===void 0&&(wt==="instanceMatrix"&&L.instanceMatrix&&(Ct=L.instanceMatrix),wt==="instanceColor"&&L.instanceColor&&(Ct=L.instanceColor)),dt===void 0||dt.attribute!==Ct||Ct&&dt.data!==Ct.data)return!0;xt++}return l.attributesNum!==xt||l.index!==et}function v(L,z,$,et){let at={},nt=z.attributes,xt=0,mt=$.getAttributes();for(let wt in mt)if(mt[wt].location>=0){let dt=nt[wt];dt===void 0&&(wt==="instanceMatrix"&&L.instanceMatrix&&(dt=L.instanceMatrix),wt==="instanceColor"&&L.instanceColor&&(dt=L.instanceColor));let Ct={};Ct.attribute=dt,dt&&dt.data&&(Ct.data=dt.data),at[wt]=Ct,xt++}l.attributes=at,l.attributesNum=xt,l.index=et}function x(){let L=l.newAttributes;for(let z=0,$=L.length;z<$;z++)L[z]=0}function M(L){A(L,0)}function A(L,z){let $=l.newAttributes,et=l.enabledAttributes,at=l.attributeDivisors;$[L]=1,et[L]===0&&(s.enableVertexAttribArray(L),et[L]=1),at[L]!==z&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,z),at[L]=z)}function T(){let L=l.newAttributes,z=l.enabledAttributes;for(let $=0,et=z.length;$<et;$++)z[$]!==L[$]&&(s.disableVertexAttribArray($),z[$]=0)}function w(L,z,$,et,at,nt,xt){xt===!0?s.vertexAttribIPointer(L,z,$,at,nt):s.vertexAttribPointer(L,z,$,et,at,nt)}function D(L,z,$,et){if(n.isWebGL2===!1&&(L.isInstancedMesh||et.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let at=et.attributes,nt=$.getAttributes(),xt=z.defaultAttributeValues;for(let mt in nt){let wt=nt[mt];if(wt.location>=0){let ot=at[mt];if(ot===void 0&&(mt==="instanceMatrix"&&L.instanceMatrix&&(ot=L.instanceMatrix),mt==="instanceColor"&&L.instanceColor&&(ot=L.instanceColor)),ot!==void 0){let dt=ot.normalized,Ct=ot.itemSize,Lt=e.get(ot);if(Lt===void 0)continue;let Dt=Lt.buffer,Pt=Lt.type,Ut=Lt.bytesPerElement,vt=n.isWebGL2===!0&&(Pt===s.INT||Pt===s.UNSIGNED_INT||ot.gpuType===kd);if(ot.isInterleavedBufferAttribute){let kt=ot.data,H=kt.stride,bt=ot.offset;if(kt.isInstancedInterleavedBuffer){for(let ut=0;ut<wt.locationSize;ut++)A(wt.location+ut,kt.meshPerAttribute);L.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=kt.meshPerAttribute*kt.count)}else for(let ut=0;ut<wt.locationSize;ut++)M(wt.location+ut);s.bindBuffer(s.ARRAY_BUFFER,Dt);for(let ut=0;ut<wt.locationSize;ut++)w(wt.location+ut,Ct/wt.locationSize,Pt,dt,H*Ut,(bt+Ct/wt.locationSize*ut)*Ut,vt)}else{if(ot.isInstancedBufferAttribute){for(let kt=0;kt<wt.locationSize;kt++)A(wt.location+kt,ot.meshPerAttribute);L.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let kt=0;kt<wt.locationSize;kt++)M(wt.location+kt);s.bindBuffer(s.ARRAY_BUFFER,Dt);for(let kt=0;kt<wt.locationSize;kt++)w(wt.location+kt,Ct/wt.locationSize,Pt,dt,Ct*Ut,Ct/wt.locationSize*kt*Ut,vt)}}else if(xt!==void 0){let dt=xt[mt];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(wt.location,dt);break;case 3:s.vertexAttrib3fv(wt.location,dt);break;case 4:s.vertexAttrib4fv(wt.location,dt);break;default:s.vertexAttrib1fv(wt.location,dt)}}}}T()}function S(){N();for(let L in a){let z=a[L];for(let $ in z){let et=z[$];for(let at in et)g(et[at].object),delete et[at];delete z[$]}delete a[L]}}function E(L){if(a[L.id]===void 0)return;let z=a[L.id];for(let $ in z){let et=z[$];for(let at in et)g(et[at].object),delete et[at];delete z[$]}delete a[L.id]}function U(L){for(let z in a){let $=a[z];if($[L.id]===void 0)continue;let et=$[L.id];for(let at in et)g(et[at].object),delete et[at];delete $[L.id]}}function N(){k(),h=!0,l!==c&&(l=c,d(l.object))}function k(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:N,resetDefaultState:k,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:U,initAttributes:x,enableAttribute:M,disableUnusedAttributes:T}}function a_(s,t,e,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,f){if(f===0)return;let d,g;if(i)d=s,g="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,u,f),e.update(u,r,f)}function l(h,u,f){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let y=0;y<f;y++)g+=u[y];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function c_(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,M=o||t.has("OES_texture_float"),A=x&&M,T=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:M,floatVertexTextures:A,maxSamples:T}}function l_(s){let t=this,e=null,n=0,i=!1,r=!1,o=new zn,a=new he,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,x=v*4,M=p.clippingState||null;c.value=M,M=h(g,f,x,d);for(let A=0;A!==x;++A)M[A]=e[A];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=d+y*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,M=d;x!==y;++x,M+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function u_(s){let t=new WeakMap;function e(o,a){return a===Ll?o.mapping=cr:a===Dl&&(o.mapping=lr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ll||a===Dl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Hl(c.height/2);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var pr=class extends Ba{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nr=4,Wf=[.125,.215,.35,.446,.526,.582],_s=20,gl=new pr,Xf=new Vt,xl=null,yl=0,_l=0,xs=(1+Math.sqrt(5))/2,Zs=1/xs,qf=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,xs,Zs),new C(0,xs,-Zs),new C(Zs,0,xs),new C(-Zs,0,xs),new C(xs,Zs,0),new C(-xs,Zs,0)],Ha=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){xl=this._renderer.getRenderTarget(),yl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xl,yl,_l),t.scissorTest=!1,ha(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cr||t.mapping===lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xl=this._renderer.getRenderTarget(),yl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:lo,format:Xn,colorSpace:rn,depthBuffer:!1},i=Yf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h_(r)),this._blurMaterial=f_(r,t,e)}return i}_compileMaterial(t){let e=new $e(this._lodPlanes[0],t);this._renderer.compile(e,gl)}_sceneToCubeUV(t,e,n,i){let a=new sn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Xf),h.toneMapping=Zi,h.autoClear=!1;let d=new Xe({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new $e(new Pn,d),y=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,y=!0):(d.color.copy(Xf),y=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let x=this._cubeSize;ha(i,v*x,p>2?x:0,x,x),h.setRenderTarget(i),y&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===cr||t.mapping===lr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$f()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ha(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,gl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=qf[(i-1)%qf.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*_s-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):_s;m>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_s}`);let p=[],v=0;for(let w=0;w<_s;++w){let D=w/y,S=Math.exp(-D*D/2);p.push(S),w===0?v+=S:w<m&&(v+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let M=this._sizeLods[i],A=3*M*(i>x-nr?i-x+nr:0),T=4*(this._cubeSize-M);ha(e,A,T,3*M,2*M),c.setRenderTarget(e),c.render(u,gl)}};function h_(s){let t=[],e=[],n=[],i=s,r=s-nr+1+Wf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-nr?c=Wf[o-s+nr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,y=3,m=2,p=1,v=new Float32Array(y*g*d),x=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let T=0;T<d;T++){let w=T%3*2/3-1,D=T>2?0:-1,S=[w,D,0,w+2/3,D,0,w+2/3,D+1,0,w,D,0,w+2/3,D+1,0,w,D+1,0];v.set(S,y*g*T),x.set(f,m*g*T);let E=[T,T,T,T,T,T];M.set(E,p*g*T)}let A=new Le;A.setAttribute("position",new Ie(v,y)),A.setAttribute("uv",new Ie(x,m)),A.setAttribute("faceIndex",new Ie(M,p)),t.push(A),i>nr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Yf(s,t,e){let n=new Ci(s,t,e);return n.texture.mapping=lc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ha(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function f_(s,t,e){let n=new Float32Array(_s),i=new C(0,1,0);return new Ii({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Zf(){return new Ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function $f(){return new Ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Iu(){return`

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
	`}function d_(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ll||c===Dl,h=c===cr||c===lr;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Ha(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new Ha(s));let f=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function p_(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function m_(s,t,e,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)t.remove(y[m])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let y=d[g];for(let m=0,p=y.length;m<p;m++)t.update(y[m],s.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,y=0;if(d!==null){let v=d.array;y=d.version;for(let x=0,M=v.length;x<M;x+=3){let A=v[x+0],T=v[x+1],w=v[x+2];f.push(A,T,T,w,w,A)}}else if(g!==void 0){let v=g.array;y=g.version;for(let x=0,M=v.length/3-1;x<M;x+=3){let A=x+0,T=x+1,w=x+2;f.push(A,T,T,w,w,A)}}else return;let m=new(jd(f)?Fa:Oa)(f,1);m.version=y;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function g_(s,t,e,n){let i=n.isWebGL2,r;function o(d){r=d}let a,c;function l(d){a=d.type,c=d.bytesPerElement}function h(d,g){s.drawElements(r,g,a,d*c),e.update(g,r,1)}function u(d,g,y){if(y===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,d*c,y),e.update(g,r,y)}function f(d,g,y){if(y===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<y;p++)this.render(d[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,d,0,y);let p=0;for(let v=0;v<y;v++)p+=g[v];e.update(p,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function x_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function y_(s,t){return s[0]-t[0]}function __(s,t){return Math.abs(t[1])-Math.abs(s[1])}function v_(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,o=new Pe,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,y=r.get(h);if(y===void 0||y.count!==g){let L=function(){N.dispose(),r.delete(h),h.removeEventListener("dispose",L)};y!==void 0&&y.texture.dispose();let v=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],D=0;v===!0&&(D=1),x===!0&&(D=2),M===!0&&(D=3);let S=h.attributes.position.count*D,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let U=new Float32Array(S*E*4*g),N=new Ua(U,S,E,g);N.type=Ti,N.needsUpdate=!0;let k=D*4;for(let z=0;z<g;z++){let $=A[z],et=T[z],at=w[z],nt=S*E*4*z;for(let xt=0;xt<$.count;xt++){let mt=xt*k;v===!0&&(o.fromBufferAttribute($,xt),U[nt+mt+0]=o.x,U[nt+mt+1]=o.y,U[nt+mt+2]=o.z,U[nt+mt+3]=0),x===!0&&(o.fromBufferAttribute(et,xt),U[nt+mt+4]=o.x,U[nt+mt+5]=o.y,U[nt+mt+6]=o.z,U[nt+mt+7]=0),M===!0&&(o.fromBufferAttribute(at,xt),U[nt+mt+8]=o.x,U[nt+mt+9]=o.y,U[nt+mt+10]=o.z,U[nt+mt+11]=at.itemSize===4?o.w:1)}}y={count:g,texture:N,size:new Et(S,E)},r.set(h,y),h.addEventListener("dispose",L)}let m=0;for(let v=0;v<f.length;v++)m+=f[v];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",p),u.getUniforms().setValue(s,"morphTargetInfluences",f),u.getUniforms().setValue(s,"morphTargetsTexture",y.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}else{let d=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let x=0;x<d;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<d;x++){let M=g[x];M[0]=x,M[1]=f[x]}g.sort(__);for(let x=0;x<8;x++)x<d&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(y_);let y=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let M=a[x],A=M[0],T=M[1];A!==Number.MAX_SAFE_INTEGER&&T?(y&&h.getAttribute("morphTarget"+x)!==y[A]&&h.setAttribute("morphTarget"+x,y[A]),m&&h.getAttribute("morphNormal"+x)!==m[A]&&h.setAttribute("morphNormal"+x,m[A]),i[x]=T,p+=T):(y&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),i[x]=0)}let v=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",v),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function M_(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ka=class extends dn{constructor(t,e,n,i,r,o,a,c,l,h){if(h=h!==void 0?h:Ms,h!==Ms&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ms&&(n=Xi),n===void 0&&h===ur&&(n=vs),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:en,this.minFilter=c!==void 0?c:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},np=new dn,ip=new ka(1,1);ip.compareFunction=Jd;var sp=new Ua,rp=new Bl,op=new za,Kf=[],Jf=[],jf=new Float32Array(16),Qf=new Float32Array(9),td=new Float32Array(4);function br(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Kf[i];if(r===void 0&&(r=new Float32Array(i),Kf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function on(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function an(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function fc(s,t){let e=Jf[t];e===void 0&&(e=new Int32Array(t),Jf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function b_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function S_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2fv(this.addr,t),an(e,t)}}function E_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;s.uniform3fv(this.addr,t),an(e,t)}}function T_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4fv(this.addr,t),an(e,t)}}function w_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;td.set(n),s.uniformMatrix2fv(this.addr,!1,td),an(e,n)}}function A_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Qf.set(n),s.uniformMatrix3fv(this.addr,!1,Qf),an(e,n)}}function R_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;jf.set(n),s.uniformMatrix4fv(this.addr,!1,jf),an(e,n)}}function C_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function P_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2iv(this.addr,t),an(e,t)}}function I_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;s.uniform3iv(this.addr,t),an(e,t)}}function L_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4iv(this.addr,t),an(e,t)}}function D_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function N_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2uiv(this.addr,t),an(e,t)}}function U_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;s.uniform3uiv(this.addr,t),an(e,t)}}function O_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4uiv(this.addr,t),an(e,t)}}function F_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?ip:np;e.setTexture2D(t||r,i)}function B_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||rp,i)}function z_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||op,i)}function H_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||sp,i)}function k_(s){switch(s){case 5126:return b_;case 35664:return S_;case 35665:return E_;case 35666:return T_;case 35674:return w_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return I_;case 35669:case 35673:return L_;case 5125:return D_;case 36294:return N_;case 36295:return U_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return H_}}function V_(s,t){s.uniform1fv(this.addr,t)}function G_(s,t){let e=br(t,this.size,2);s.uniform2fv(this.addr,e)}function W_(s,t){let e=br(t,this.size,3);s.uniform3fv(this.addr,e)}function X_(s,t){let e=br(t,this.size,4);s.uniform4fv(this.addr,e)}function q_(s,t){let e=br(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Y_(s,t){let e=br(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Z_(s,t){let e=br(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function $_(s,t){s.uniform1iv(this.addr,t)}function K_(s,t){s.uniform2iv(this.addr,t)}function J_(s,t){s.uniform3iv(this.addr,t)}function j_(s,t){s.uniform4iv(this.addr,t)}function Q_(s,t){s.uniform1uiv(this.addr,t)}function tv(s,t){s.uniform2uiv(this.addr,t)}function ev(s,t){s.uniform3uiv(this.addr,t)}function nv(s,t){s.uniform4uiv(this.addr,t)}function iv(s,t,e){let n=this.cache,i=t.length,r=fc(e,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||np,r[o])}function sv(s,t,e){let n=this.cache,i=t.length,r=fc(e,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||rp,r[o])}function rv(s,t,e){let n=this.cache,i=t.length,r=fc(e,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||op,r[o])}function ov(s,t,e){let n=this.cache,i=t.length,r=fc(e,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||sp,r[o])}function av(s){switch(s){case 5126:return V_;case 35664:return G_;case 35665:return W_;case 35666:return X_;case 35674:return q_;case 35675:return Y_;case 35676:return Z_;case 5124:case 35670:return $_;case 35667:case 35671:return K_;case 35668:case 35672:return J_;case 35669:case 35673:return j_;case 5125:return Q_;case 36294:return tv;case 36295:return ev;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return ov}}var kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k_(e.type)}},Vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=av(e.type)}},Gl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},vl=/(\w+)(\])?(\[|\.)?/g;function ed(s,t){s.seq.push(t),s.map[t.id]=t}function cv(s,t,e){let n=s.name,i=n.length;for(vl.lastIndex=0;;){let r=vl.exec(n),o=vl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){ed(e,l===void 0?new kl(a,s,t):new Vl(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Gl(a),ed(e,u)),e=u}}}var ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);cv(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function nd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var lv=37297,uv=0;function hv(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function fv(s){let t=Me.getPrimaries(Me.workingColorSpace),e=Me.getPrimaries(s),n;switch(t===e?n="":t===Pa&&e===Ca?n="LinearDisplayP3ToLinearSRGB":t===Ca&&e===Pa&&(n="LinearSRGBToLinearDisplayP3"),s){case rn:case hc:return[n,"LinearTransferOETF"];case be:case Cu:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function id(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+hv(s.getShaderSource(t),o)}else return i}function dv(s,t){let e=fv(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function pv(s,t){let e;switch(t){case x0:e="Linear";break;case y0:e="Reinhard";break;case _0:e="OptimizedCineon";break;case Eu:e="ACESFilmic";break;case M0:e="AgX";break;case v0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function mv(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ir).join(`
`)}function gv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ir).join(`
`)}function xv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yv(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function ir(s){return s!==""}function sd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _v=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(s){return s.replace(_v,Mv)}var vv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Mv(s,t){let e=ae[t];if(e===void 0){let n=vv.get(t);if(n!==void 0)e=ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wl(e)}var bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(s){return s.replace(bv,Sv)}function Sv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ad(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ev(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Bd?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Su?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Tv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case cr:case lr:t="ENVMAP_TYPE_CUBE";break;case lc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wv(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case lr:t="ENVMAP_MODE_REFRACTION";break}return t}function Av(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case zd:t="ENVMAP_BLENDING_MULTIPLY";break;case m0:t="ENVMAP_BLENDING_MIX";break;case g0:t="ENVMAP_BLENDING_ADD";break}return t}function Rv(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Cv(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Ev(e),l=Tv(e),h=wv(e),u=Av(e),f=Rv(e),d=e.isWebGL2?"":mv(e),g=gv(e),y=xv(r),m=i.createProgram(),p,v,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(ir).join(`
`),p.length>0&&(p+=`
`),v=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(ir).join(`
`),v.length>0&&(v+=`
`)):(p=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),v=[d,ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?ae.tonemapping_pars_fragment:"",e.toneMapping!==Zi?pv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,dv("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ir).join(`
`)),o=Wl(o),o=sd(o,e),o=rd(o,e),a=Wl(a),a=sd(a,e),a=rd(a,e),o=od(o),a=od(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let M=x+p+o,A=x+v+a,T=nd(i,i.VERTEX_SHADER,M),w=nd(i,i.FRAGMENT_SHADER,A);i.attachShader(m,T),i.attachShader(m,w),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function D(N){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(m).trim(),L=i.getShaderInfoLog(T).trim(),z=i.getShaderInfoLog(w).trim(),$=!0,et=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,T,w);else{let at=id(i,T,"vertex"),nt=id(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+k+`
`+at+`
`+nt)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(L===""||z==="")&&(et=!1);et&&(N.diagnostics={runnable:$,programLog:k,vertexShader:{log:L,prefix:p},fragmentShader:{log:z,prefix:v}})}i.deleteShader(T),i.deleteShader(w),S=new ar(i,m),E=yv(i,m)}let S;this.getUniforms=function(){return S===void 0&&D(this),S};let E;this.getAttributes=function(){return E===void 0&&D(this),E};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(m,lv)),U},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=uv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=w,this}var Pv=0,Xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ql(t),e.set(t,n)),n}},ql=class{constructor(t){this.id=Pv++,this.code=t,this.usedTimes=0}};function Iv(s,t,e,n,i,r,o){let a=new ho,c=new Xl,l=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return S===0?"uv":`uv${S}`}function m(S,E,U,N,k){let L=N.fog,z=k.geometry,$=S.isMeshStandardMaterial?N.environment:null,et=(S.isMeshStandardMaterial?e:t).get(S.envMap||$),at=et&&et.mapping===lc?et.image.height:null,nt=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let xt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,mt=xt!==void 0?xt.length:0,wt=0;z.morphAttributes.position!==void 0&&(wt=1),z.morphAttributes.normal!==void 0&&(wt=2),z.morphAttributes.color!==void 0&&(wt=3);let ot,dt,Ct,Lt;if(nt){let se=ui[nt];ot=se.vertexShader,dt=se.fragmentShader}else ot=S.vertexShader,dt=S.fragmentShader,c.update(S),Ct=c.getVertexShaderID(S),Lt=c.getFragmentShaderID(S);let Dt=s.getRenderTarget(),Pt=k.isInstancedMesh===!0,Ut=k.isBatchedMesh===!0,vt=!!S.map,kt=!!S.matcap,H=!!et,bt=!!S.aoMap,ut=!!S.lightMap,X=!!S.bumpMap,Z=!!S.normalMap,St=!!S.displacementMap,B=!!S.emissiveMap,_=!!S.metalnessMap,b=!!S.roughnessMap,F=S.anisotropy>0,W=S.clearcoat>0,Y=S.iridescence>0,J=S.sheen>0,At=S.transmission>0,Mt=F&&!!S.anisotropyMap,It=W&&!!S.clearcoatMap,pt=W&&!!S.clearcoatNormalMap,Tt=W&&!!S.clearcoatRoughnessMap,ht=Y&&!!S.iridescenceMap,Ft=Y&&!!S.iridescenceThicknessMap,Gt=J&&!!S.sheenColorMap,R=J&&!!S.sheenRoughnessMap,O=!!S.specularMap,G=!!S.specularColorMap,V=!!S.specularIntensityMap,st=At&&!!S.transmissionMap,q=At&&!!S.thicknessMap,lt=!!S.gradientMap,j=!!S.alphaMap,I=S.alphaTest>0,Q=!!S.alphaHash,gt=!!S.extensions,ct=!!z.attributes.uv1,_t=!!z.attributes.uv2,Wt=!!z.attributes.uv3,te=Zi;return S.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(te=s.toneMapping),{isWebGL2:h,shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:ot,fragmentShader:dt,defines:S.defines,customVertexShaderID:Ct,customFragmentShaderID:Lt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Ut,instancing:Pt,instancingColor:Pt&&k.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Dt===null?s.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:rn,map:vt,matcap:kt,envMap:H,envMapMode:H&&et.mapping,envMapCubeUVHeight:at,aoMap:bt,lightMap:ut,bumpMap:X,normalMap:Z,displacementMap:f&&St,emissiveMap:B,normalMapObjectSpace:Z&&S.normalMapType===O0,normalMapTangentSpace:Z&&S.normalMapType===Kd,metalnessMap:_,roughnessMap:b,anisotropy:F,anisotropyMap:Mt,clearcoat:W,clearcoatMap:It,clearcoatNormalMap:pt,clearcoatRoughnessMap:Tt,iridescence:Y,iridescenceMap:ht,iridescenceThicknessMap:Ft,sheen:J,sheenColorMap:Gt,sheenRoughnessMap:R,specularMap:O,specularColorMap:G,specularIntensityMap:V,transmission:At,transmissionMap:st,thicknessMap:q,gradientMap:lt,opaque:S.transparent===!1&&S.blending===rr,alphaMap:j,alphaTest:I,alphaHash:Q,combine:S.combine,mapUv:vt&&y(S.map.channel),aoMapUv:bt&&y(S.aoMap.channel),lightMapUv:ut&&y(S.lightMap.channel),bumpMapUv:X&&y(S.bumpMap.channel),normalMapUv:Z&&y(S.normalMap.channel),displacementMapUv:St&&y(S.displacementMap.channel),emissiveMapUv:B&&y(S.emissiveMap.channel),metalnessMapUv:_&&y(S.metalnessMap.channel),roughnessMapUv:b&&y(S.roughnessMap.channel),anisotropyMapUv:Mt&&y(S.anisotropyMap.channel),clearcoatMapUv:It&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:pt&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:R&&y(S.sheenRoughnessMap.channel),specularMapUv:O&&y(S.specularMap.channel),specularColorMapUv:G&&y(S.specularColorMap.channel),specularIntensityMapUv:V&&y(S.specularIntensityMap.channel),transmissionMapUv:st&&y(S.transmissionMap.channel),thicknessMapUv:q&&y(S.thicknessMap.channel),alphaMapUv:j&&y(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Z||F),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,vertexUv1s:ct,vertexUv2s:_t,vertexUv3s:Wt,pointsUvs:k.isPoints===!0&&!!z.attributes.uv&&(vt||j),fog:!!L,useFog:S.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:k.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:wt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:te,useLegacyLights:s._useLegacyLights,decodeVideoTexture:vt&&S.map.isVideoTexture===!0&&Me.getTransfer(S.map.colorSpace)===Be,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ve,flipSided:S.side===un,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:gt&&S.extensions.derivatives===!0,extensionFragDepth:gt&&S.extensions.fragDepth===!0,extensionDrawBuffers:gt&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:gt&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:gt&&S.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function p(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let U in S.defines)E.push(U),E.push(S.defines[U]);return S.isRawShaderMaterial===!1&&(v(E,S),x(E,S),E.push(s.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function v(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function x(S,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),S.push(a.mask)}function M(S){let E=g[S.type],U;if(E){let N=ui[E];U=vg.clone(N.uniforms)}else U=S.uniforms;return U}function A(S,E){let U;for(let N=0,k=l.length;N<k;N++){let L=l[N];if(L.cacheKey===E){U=L,++U.usedTimes;break}}return U===void 0&&(U=new Cv(s,E,S,r),l.push(U)),U}function T(S){if(--S.usedTimes===0){let E=l.indexOf(S);l[E]=l[l.length-1],l.pop(),S.destroy()}}function w(S){c.remove(S)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:A,releaseProgram:T,releaseShaderCache:w,programs:l,dispose:D}}function Lv(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Dv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function cd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ld(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,g,y,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=m),t++,p}function a(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function c(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Dv),n.length>1&&n.sort(f||cd),i.length>1&&i.sort(f||cd)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Nv(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new ld,s.set(n,[o])):i>=r.length?(o=new ld,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Uv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Vt};break;case"SpotLight":e={position:new C,direction:new C,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function Ov(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Fv=0;function Bv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function zv(s,t){let e=new Uv,n=Ov(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new C);let r=new C,o=new zt,a=new zt;function c(h,u){let f=0,d=0,g=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let y=0,m=0,p=0,v=0,x=0,M=0,A=0,T=0,w=0,D=0,S=0;h.sort(Bv);let E=u===!0?Math.PI:1;for(let N=0,k=h.length;N<k;N++){let L=h[N],z=L.color,$=L.intensity,et=L.distance,at=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=z.r*$*E,d+=z.g*$*E,g+=z.b*$*E;else if(L.isLightProbe){for(let nt=0;nt<9;nt++)i.probe[nt].addScaledVector(L.sh.coefficients[nt],$);S++}else if(L.isDirectionalLight){let nt=e.get(L);if(nt.color.copy(L.color).multiplyScalar(L.intensity*E),L.castShadow){let xt=L.shadow,mt=n.get(L);mt.shadowBias=xt.bias,mt.shadowNormalBias=xt.normalBias,mt.shadowRadius=xt.radius,mt.shadowMapSize=xt.mapSize,i.directionalShadow[y]=mt,i.directionalShadowMap[y]=at,i.directionalShadowMatrix[y]=L.shadow.matrix,M++}i.directional[y]=nt,y++}else if(L.isSpotLight){let nt=e.get(L);nt.position.setFromMatrixPosition(L.matrixWorld),nt.color.copy(z).multiplyScalar($*E),nt.distance=et,nt.coneCos=Math.cos(L.angle),nt.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),nt.decay=L.decay,i.spot[p]=nt;let xt=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,xt.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[p]=xt.matrix,L.castShadow){let mt=n.get(L);mt.shadowBias=xt.bias,mt.shadowNormalBias=xt.normalBias,mt.shadowRadius=xt.radius,mt.shadowMapSize=xt.mapSize,i.spotShadow[p]=mt,i.spotShadowMap[p]=at,T++}p++}else if(L.isRectAreaLight){let nt=e.get(L);nt.color.copy(z).multiplyScalar($),nt.halfWidth.set(L.width*.5,0,0),nt.halfHeight.set(0,L.height*.5,0),i.rectArea[v]=nt,v++}else if(L.isPointLight){let nt=e.get(L);if(nt.color.copy(L.color).multiplyScalar(L.intensity*E),nt.distance=L.distance,nt.decay=L.decay,L.castShadow){let xt=L.shadow,mt=n.get(L);mt.shadowBias=xt.bias,mt.shadowNormalBias=xt.normalBias,mt.shadowRadius=xt.radius,mt.shadowMapSize=xt.mapSize,mt.shadowCameraNear=xt.camera.near,mt.shadowCameraFar=xt.camera.far,i.pointShadow[m]=mt,i.pointShadowMap[m]=at,i.pointShadowMatrix[m]=L.shadow.matrix,A++}i.point[m]=nt,m++}else if(L.isHemisphereLight){let nt=e.get(L);nt.skyColor.copy(L.color).multiplyScalar($*E),nt.groundColor.copy(L.groundColor).multiplyScalar($*E),i.hemi[x]=nt,x++}}v>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=g;let U=i.hash;(U.directionalLength!==y||U.pointLength!==m||U.spotLength!==p||U.rectAreaLength!==v||U.hemiLength!==x||U.numDirectionalShadows!==M||U.numPointShadows!==A||U.numSpotShadows!==T||U.numSpotMaps!==w||U.numLightProbes!==S)&&(i.directional.length=y,i.spot.length=p,i.rectArea.length=v,i.point.length=m,i.hemi.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=T+w-D,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=S,U.directionalLength=y,U.pointLength=m,U.spotLength=p,U.rectAreaLength=v,U.hemiLength=x,U.numDirectionalShadows=M,U.numPointShadows=A,U.numSpotShadows=T,U.numSpotMaps=w,U.numLightProbes=S,i.version=Fv++)}function l(h,u){let f=0,d=0,g=0,y=0,m=0,p=u.matrixWorldInverse;for(let v=0,x=h.length;v<x;v++){let M=h[v];if(M.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),f++}else if(M.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),a.identity(),o.copy(M.matrixWorld),o.premultiply(p),a.extractRotation(o),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:i}}function ud(s,t){let e=new zv(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Hv(s,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new ud(s,t),e.set(r,[c])):o>=a.length?(c=new ud(s,t),a.push(c)):c=a[o],c}function i(){e=new WeakMap}return{get:n,dispose:i}}var Yl=class extends Cn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=N0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zl=class extends Cn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vv=`uniform sampler2D shadow_pass;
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
}`;function Gv(s,t,e){let n=new fo,i=new Et,r=new Et,o=new Pe,a=new Yl({depthPacking:U0}),c=new Zl,l={},h=e.maxTextureSize,u={[Hn]:un,[un]:Hn,[ve]:ve},f=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:kv,fragmentShader:Vv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Le;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new $e(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bd;let p=this.type;this.render=function(T,w,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=s.getRenderTarget(),E=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Yi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=p!==Ei&&this.type===Ei,L=p===Ei&&this.type!==Ei;for(let z=0,$=T.length;z<$;z++){let et=T[z],at=et.shadow;if(at===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(at.autoUpdate===!1&&at.needsUpdate===!1)continue;i.copy(at.mapSize);let nt=at.getFrameExtents();if(i.multiply(nt),r.copy(at.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/nt.x),i.x=r.x*nt.x,at.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/nt.y),i.y=r.y*nt.y,at.mapSize.y=r.y)),at.map===null||k===!0||L===!0){let mt=this.type!==Ei?{minFilter:en,magFilter:en}:{};at.map!==null&&at.map.dispose(),at.map=new Ci(i.x,i.y,mt),at.map.texture.name=et.name+".shadowMap",at.camera.updateProjectionMatrix()}s.setRenderTarget(at.map),s.clear();let xt=at.getViewportCount();for(let mt=0;mt<xt;mt++){let wt=at.getViewport(mt);o.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),N.viewport(o),at.updateMatrices(et,mt),n=at.getFrustum(),M(w,D,at.camera,et,this.type)}at.isPointLightShadow!==!0&&this.type===Ei&&v(at,D),at.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,E,U)};function v(T,w){let D=t.update(y);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ci(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(w,null,D,f,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(w,null,D,d,y,null)}function x(T,w,D,S){let E=null,U=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)E=U;else if(E=D.isPointLight===!0?c:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let N=E.uuid,k=w.uuid,L=l[N];L===void 0&&(L={},l[N]=L);let z=L[k];z===void 0&&(z=E.clone(),L[k]=z,w.addEventListener("dispose",A)),E=z}if(E.visible=w.visible,E.wireframe=w.wireframe,S===Ei?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:u[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,D.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=s.properties.get(E);N.light=D}return E}function M(T,w,D,S,E){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===Ei)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);let k=t.update(T),L=T.material;if(Array.isArray(L)){let z=k.groups;for(let $=0,et=z.length;$<et;$++){let at=z[$],nt=L[at.materialIndex];if(nt&&nt.visible){let xt=x(T,nt,S,E);T.onBeforeShadow(s,T,w,D,k,xt,at),s.renderBufferDirect(D,null,k,xt,T,at),T.onAfterShadow(s,T,w,D,k,xt,at)}}}else if(L.visible){let z=x(T,L,S,E);T.onBeforeShadow(s,T,w,D,k,z,null),s.renderBufferDirect(D,null,k,z,T,null),T.onAfterShadow(s,T,w,D,k,z,null)}}let N=T.children;for(let k=0,L=N.length;k<L;k++)M(N[k],w,D,S,E)}function A(T){T.target.removeEventListener("dispose",A);for(let D in l){let S=l[D],E=T.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}function Wv(s,t,e){let n=e.isWebGL2;function i(){let I=!1,Q=new Pe,gt=null,ct=new Pe(0,0,0,0);return{setMask:function(_t){gt!==_t&&!I&&(s.colorMask(_t,_t,_t,_t),gt=_t)},setLocked:function(_t){I=_t},setClear:function(_t,Wt,te,$t,se){se===!0&&(_t*=$t,Wt*=$t,te*=$t),Q.set(_t,Wt,te,$t),ct.equals(Q)===!1&&(s.clearColor(_t,Wt,te,$t),ct.copy(Q))},reset:function(){I=!1,gt=null,ct.set(-1,0,0,0)}}}function r(){let I=!1,Q=null,gt=null,ct=null;return{setTest:function(_t){_t?Ut(s.DEPTH_TEST):vt(s.DEPTH_TEST)},setMask:function(_t){Q!==_t&&!I&&(s.depthMask(_t),Q=_t)},setFunc:function(_t){if(gt!==_t){switch(_t){case c0:s.depthFunc(s.NEVER);break;case l0:s.depthFunc(s.ALWAYS);break;case u0:s.depthFunc(s.LESS);break;case Ta:s.depthFunc(s.LEQUAL);break;case h0:s.depthFunc(s.EQUAL);break;case f0:s.depthFunc(s.GEQUAL);break;case d0:s.depthFunc(s.GREATER);break;case p0:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}gt=_t}},setLocked:function(_t){I=_t},setClear:function(_t){ct!==_t&&(s.clearDepth(_t),ct=_t)},reset:function(){I=!1,Q=null,gt=null,ct=null}}}function o(){let I=!1,Q=null,gt=null,ct=null,_t=null,Wt=null,te=null,$t=null,se=null;return{setTest:function(yt){I||(yt?Ut(s.STENCIL_TEST):vt(s.STENCIL_TEST))},setMask:function(yt){Q!==yt&&!I&&(s.stencilMask(yt),Q=yt)},setFunc:function(yt,Yt,ne){(gt!==yt||ct!==Yt||_t!==ne)&&(s.stencilFunc(yt,Yt,ne),gt=yt,ct=Yt,_t=ne)},setOp:function(yt,Yt,ne){(Wt!==yt||te!==Yt||$t!==ne)&&(s.stencilOp(yt,Yt,ne),Wt=yt,te=Yt,$t=ne)},setLocked:function(yt){I=yt},setClear:function(yt){se!==yt&&(s.clearStencil(yt),se=yt)},reset:function(){I=!1,Q=null,gt=null,ct=null,_t=null,Wt=null,te=null,$t=null,se=null}}}let a=new i,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,y=[],m=null,p=!1,v=null,x=null,M=null,A=null,T=null,w=null,D=null,S=new Vt(0,0,0),E=0,U=!1,N=null,k=null,L=null,z=null,$=null,et=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),at=!1,nt=0,xt=s.getParameter(s.VERSION);xt.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(xt)[1]),at=nt>=1):xt.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(xt)[1]),at=nt>=2);let mt=null,wt={},ot=s.getParameter(s.SCISSOR_BOX),dt=s.getParameter(s.VIEWPORT),Ct=new Pe().fromArray(ot),Lt=new Pe().fromArray(dt);function Dt(I,Q,gt,ct){let _t=new Uint8Array(4),Wt=s.createTexture();s.bindTexture(I,Wt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let te=0;te<gt;te++)n&&(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)?s.texImage3D(Q,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D(Q+te,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return Wt}let Pt={};Pt[s.TEXTURE_2D]=Dt(s.TEXTURE_2D,s.TEXTURE_2D,1),Pt[s.TEXTURE_CUBE_MAP]=Dt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Pt[s.TEXTURE_2D_ARRAY]=Dt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pt[s.TEXTURE_3D]=Dt(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Ut(s.DEPTH_TEST),c.setFunc(Ta),B(!1),_(Yh),Ut(s.CULL_FACE),Z(Yi);function Ut(I){f[I]!==!0&&(s.enable(I),f[I]=!0)}function vt(I){f[I]!==!1&&(s.disable(I),f[I]=!1)}function kt(I,Q){return d[I]!==Q?(s.bindFramebuffer(I,Q),d[I]=Q,n&&(I===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Q),I===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Q)),!0):!1}function H(I,Q){let gt=y,ct=!1;if(I)if(gt=g.get(Q),gt===void 0&&(gt=[],g.set(Q,gt)),I.isWebGLMultipleRenderTargets){let _t=I.texture;if(gt.length!==_t.length||gt[0]!==s.COLOR_ATTACHMENT0){for(let Wt=0,te=_t.length;Wt<te;Wt++)gt[Wt]=s.COLOR_ATTACHMENT0+Wt;gt.length=_t.length,ct=!0}}else gt[0]!==s.COLOR_ATTACHMENT0&&(gt[0]=s.COLOR_ATTACHMENT0,ct=!0);else gt[0]!==s.BACK&&(gt[0]=s.BACK,ct=!0);ct&&(e.isWebGL2?s.drawBuffers(gt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(gt))}function bt(I){return m!==I?(s.useProgram(I),m=I,!0):!1}let ut={[ys]:s.FUNC_ADD,[Ym]:s.FUNC_SUBTRACT,[Zm]:s.FUNC_REVERSE_SUBTRACT};if(n)ut[Kh]=s.MIN,ut[Jh]=s.MAX;else{let I=t.get("EXT_blend_minmax");I!==null&&(ut[Kh]=I.MIN_EXT,ut[Jh]=I.MAX_EXT)}let X={[$m]:s.ZERO,[Km]:s.ONE,[Jm]:s.SRC_COLOR,[Pl]:s.SRC_ALPHA,[i0]:s.SRC_ALPHA_SATURATE,[e0]:s.DST_COLOR,[Qm]:s.DST_ALPHA,[jm]:s.ONE_MINUS_SRC_COLOR,[Il]:s.ONE_MINUS_SRC_ALPHA,[n0]:s.ONE_MINUS_DST_COLOR,[t0]:s.ONE_MINUS_DST_ALPHA,[s0]:s.CONSTANT_COLOR,[r0]:s.ONE_MINUS_CONSTANT_COLOR,[o0]:s.CONSTANT_ALPHA,[a0]:s.ONE_MINUS_CONSTANT_ALPHA};function Z(I,Q,gt,ct,_t,Wt,te,$t,se,yt){if(I===Yi){p===!0&&(vt(s.BLEND),p=!1);return}if(p===!1&&(Ut(s.BLEND),p=!0),I!==qm){if(I!==v||yt!==U){if((x!==ys||T!==ys)&&(s.blendEquation(s.FUNC_ADD),x=ys,T=ys),yt)switch(I){case rr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ao:s.blendFunc(s.ONE,s.ONE);break;case Zh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $h:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case rr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ao:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Zh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $h:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,A=null,w=null,D=null,S.set(0,0,0),E=0,v=I,U=yt}return}_t=_t||Q,Wt=Wt||gt,te=te||ct,(Q!==x||_t!==T)&&(s.blendEquationSeparate(ut[Q],ut[_t]),x=Q,T=_t),(gt!==M||ct!==A||Wt!==w||te!==D)&&(s.blendFuncSeparate(X[gt],X[ct],X[Wt],X[te]),M=gt,A=ct,w=Wt,D=te),($t.equals(S)===!1||se!==E)&&(s.blendColor($t.r,$t.g,$t.b,se),S.copy($t),E=se),v=I,U=!1}function St(I,Q){I.side===ve?vt(s.CULL_FACE):Ut(s.CULL_FACE);let gt=I.side===un;Q&&(gt=!gt),B(gt),I.blending===rr&&I.transparent===!1?Z(Yi):Z(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),c.setFunc(I.depthFunc),c.setTest(I.depthTest),c.setMask(I.depthWrite),a.setMask(I.colorWrite);let ct=I.stencilWrite;l.setTest(ct),ct&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),F(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Ut(s.SAMPLE_ALPHA_TO_COVERAGE):vt(s.SAMPLE_ALPHA_TO_COVERAGE)}function B(I){N!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),N=I)}function _(I){I!==Wm?(Ut(s.CULL_FACE),I!==k&&(I===Yh?s.cullFace(s.BACK):I===Xm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):vt(s.CULL_FACE),k=I}function b(I){I!==L&&(at&&s.lineWidth(I),L=I)}function F(I,Q,gt){I?(Ut(s.POLYGON_OFFSET_FILL),(z!==Q||$!==gt)&&(s.polygonOffset(Q,gt),z=Q,$=gt)):vt(s.POLYGON_OFFSET_FILL)}function W(I){I?Ut(s.SCISSOR_TEST):vt(s.SCISSOR_TEST)}function Y(I){I===void 0&&(I=s.TEXTURE0+et-1),mt!==I&&(s.activeTexture(I),mt=I)}function J(I,Q,gt){gt===void 0&&(mt===null?gt=s.TEXTURE0+et-1:gt=mt);let ct=wt[gt];ct===void 0&&(ct={type:void 0,texture:void 0},wt[gt]=ct),(ct.type!==I||ct.texture!==Q)&&(mt!==gt&&(s.activeTexture(gt),mt=gt),s.bindTexture(I,Q||Pt[I]),ct.type=I,ct.texture=Q)}function At(){let I=wt[mt];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Mt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function It(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pt(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ft(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Gt(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function R(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function O(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function G(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function V(I){Ct.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Ct.copy(I))}function st(I){Lt.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),Lt.copy(I))}function q(I,Q){let gt=u.get(Q);gt===void 0&&(gt=new WeakMap,u.set(Q,gt));let ct=gt.get(I);ct===void 0&&(ct=s.getUniformBlockIndex(Q,I.name),gt.set(I,ct))}function lt(I,Q){let ct=u.get(Q).get(I);h.get(Q)!==ct&&(s.uniformBlockBinding(Q,ct,I.__bindingPointIndex),h.set(Q,ct))}function j(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},mt=null,wt={},d={},g=new WeakMap,y=[],m=null,p=!1,v=null,x=null,M=null,A=null,T=null,w=null,D=null,S=new Vt(0,0,0),E=0,U=!1,N=null,k=null,L=null,z=null,$=null,Ct.set(0,0,s.canvas.width,s.canvas.height),Lt.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Ut,disable:vt,bindFramebuffer:kt,drawBuffers:H,useProgram:bt,setBlending:Z,setMaterial:St,setFlipSided:B,setCullFace:_,setLineWidth:b,setPolygonOffset:F,setScissorTest:W,activeTexture:Y,bindTexture:J,unbindTexture:At,compressedTexImage2D:Mt,compressedTexImage3D:It,texImage2D:O,texImage3D:G,updateUBOMapping:q,uniformBlockBinding:lt,texStorage2D:Gt,texStorage3D:R,texSubImage2D:pt,texSubImage3D:Tt,compressedTexSubImage2D:ht,compressedTexSubImage3D:Ft,scissor:V,viewport:st,reset:j}}function Xv(s,t,e,n,i,r,o){let a=i.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(_,b){return d?new OffscreenCanvas(_,b):uo("canvas")}function y(_,b,F,W){let Y=1;if((_.width>W||_.height>W)&&(Y=W/Math.max(_.width,_.height)),Y<1||b===!0)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap){let J=b?La:Math.floor,At=J(Y*_.width),Mt=J(Y*_.height);u===void 0&&(u=g(At,Mt));let It=F?g(At,Mt):u;return It.width=At,It.height=Mt,It.getContext("2d").drawImage(_,0,0,At,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_.width+"x"+_.height+") to ("+At+"x"+Mt+")."),It}else return"data"in _&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_.width+"x"+_.height+")."),_;return _}function m(_){return Ol(_.width)&&Ol(_.height)}function p(_){return a?!1:_.wrapS!==_n||_.wrapT!==_n||_.minFilter!==en&&_.minFilter!==Sn}function v(_,b){return _.generateMipmaps&&b&&_.minFilter!==en&&_.minFilter!==Sn}function x(_){s.generateMipmap(_)}function M(_,b,F,W,Y=!1){if(a===!1)return b;if(_!==null){if(s[_]!==void 0)return s[_];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let J=b;if(b===s.RED&&(F===s.FLOAT&&(J=s.R32F),F===s.HALF_FLOAT&&(J=s.R16F),F===s.UNSIGNED_BYTE&&(J=s.R8)),b===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(J=s.R8UI),F===s.UNSIGNED_SHORT&&(J=s.R16UI),F===s.UNSIGNED_INT&&(J=s.R32UI),F===s.BYTE&&(J=s.R8I),F===s.SHORT&&(J=s.R16I),F===s.INT&&(J=s.R32I)),b===s.RG&&(F===s.FLOAT&&(J=s.RG32F),F===s.HALF_FLOAT&&(J=s.RG16F),F===s.UNSIGNED_BYTE&&(J=s.RG8)),b===s.RGBA){let At=Y?Ra:Me.getTransfer(W);F===s.FLOAT&&(J=s.RGBA32F),F===s.HALF_FLOAT&&(J=s.RGBA16F),F===s.UNSIGNED_BYTE&&(J=At===Be?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function A(_,b,F){return v(_,F)===!0||_.isFramebufferTexture&&_.minFilter!==en&&_.minFilter!==Sn?Math.log2(Math.max(b.width,b.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?b.mipmaps.length:1}function T(_){return _===en||_===wa||_===to?s.NEAREST:s.LINEAR}function w(_){let b=_.target;b.removeEventListener("dispose",w),S(b),b.isVideoTexture&&h.delete(b)}function D(_){let b=_.target;b.removeEventListener("dispose",D),U(b)}function S(_){let b=n.get(_);if(b.__webglInit===void 0)return;let F=_.source,W=f.get(F);if(W){let Y=W[b.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&E(_),Object.keys(W).length===0&&f.delete(F)}n.remove(_)}function E(_){let b=n.get(_);s.deleteTexture(b.__webglTexture);let F=_.source,W=f.get(F);delete W[b.__cacheKey],o.memory.textures--}function U(_){let b=_.texture,F=n.get(_),W=n.get(b);if(W.__webglTexture!==void 0&&(s.deleteTexture(W.__webglTexture),o.memory.textures--),_.depthTexture&&_.depthTexture.dispose(),_.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(F.__webglFramebuffer[Y]))for(let J=0;J<F.__webglFramebuffer[Y].length;J++)s.deleteFramebuffer(F.__webglFramebuffer[Y][J]);else s.deleteFramebuffer(F.__webglFramebuffer[Y]);F.__webglDepthbuffer&&s.deleteRenderbuffer(F.__webglDepthbuffer[Y])}else{if(Array.isArray(F.__webglFramebuffer))for(let Y=0;Y<F.__webglFramebuffer.length;Y++)s.deleteFramebuffer(F.__webglFramebuffer[Y]);else s.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&s.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&s.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let Y=0;Y<F.__webglColorRenderbuffer.length;Y++)F.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(F.__webglColorRenderbuffer[Y]);F.__webglDepthRenderbuffer&&s.deleteRenderbuffer(F.__webglDepthRenderbuffer)}if(_.isWebGLMultipleRenderTargets)for(let Y=0,J=b.length;Y<J;Y++){let At=n.get(b[Y]);At.__webglTexture&&(s.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(b[Y])}n.remove(b),n.remove(_)}let N=0;function k(){N=0}function L(){let _=N;return _>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+i.maxTextures),N+=1,_}function z(_){let b=[];return b.push(_.wrapS),b.push(_.wrapT),b.push(_.wrapR||0),b.push(_.magFilter),b.push(_.minFilter),b.push(_.anisotropy),b.push(_.internalFormat),b.push(_.format),b.push(_.type),b.push(_.generateMipmaps),b.push(_.premultiplyAlpha),b.push(_.flipY),b.push(_.unpackAlignment),b.push(_.colorSpace),b.join()}function $(_,b){let F=n.get(_);if(_.isVideoTexture&&St(_),_.isRenderTargetTexture===!1&&_.version>0&&F.__version!==_.version){let W=_.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(F,_,b);return}}e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+b)}function et(_,b){let F=n.get(_);if(_.version>0&&F.__version!==_.version){Ct(F,_,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+b)}function at(_,b){let F=n.get(_);if(_.version>0&&F.__version!==_.version){Ct(F,_,b);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+b)}function nt(_,b){let F=n.get(_);if(_.version>0&&F.__version!==_.version){Lt(F,_,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+b)}let xt={[Ai]:s.REPEAT,[_n]:s.CLAMP_TO_EDGE,[co]:s.MIRRORED_REPEAT},mt={[en]:s.NEAREST,[wa]:s.NEAREST_MIPMAP_NEAREST,[to]:s.NEAREST_MIPMAP_LINEAR,[Sn]:s.LINEAR,[Tu]:s.LINEAR_MIPMAP_NEAREST,[Ji]:s.LINEAR_MIPMAP_LINEAR},wt={[F0]:s.NEVER,[G0]:s.ALWAYS,[B0]:s.LESS,[Jd]:s.LEQUAL,[z0]:s.EQUAL,[V0]:s.GEQUAL,[H0]:s.GREATER,[k0]:s.NOTEQUAL};function ot(_,b,F){if(F?(s.texParameteri(_,s.TEXTURE_WRAP_S,xt[b.wrapS]),s.texParameteri(_,s.TEXTURE_WRAP_T,xt[b.wrapT]),(_===s.TEXTURE_3D||_===s.TEXTURE_2D_ARRAY)&&s.texParameteri(_,s.TEXTURE_WRAP_R,xt[b.wrapR]),s.texParameteri(_,s.TEXTURE_MAG_FILTER,mt[b.magFilter]),s.texParameteri(_,s.TEXTURE_MIN_FILTER,mt[b.minFilter])):(s.texParameteri(_,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(_,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(_===s.TEXTURE_3D||_===s.TEXTURE_2D_ARRAY)&&s.texParameteri(_,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(b.wrapS!==_n||b.wrapT!==_n)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(_,s.TEXTURE_MAG_FILTER,T(b.magFilter)),s.texParameteri(_,s.TEXTURE_MIN_FILTER,T(b.minFilter)),b.minFilter!==en&&b.minFilter!==Sn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(s.texParameteri(_,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(_,s.TEXTURE_COMPARE_FUNC,wt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let W=t.get("EXT_texture_filter_anisotropic");if(b.magFilter===en||b.minFilter!==to&&b.minFilter!==Ji||b.type===Ti&&t.has("OES_texture_float_linear")===!1||a===!1&&b.type===lo&&t.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||n.get(b).__currentAnisotropy)&&(s.texParameterf(_,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy)}}function dt(_,b){let F=!1;_.__webglInit===void 0&&(_.__webglInit=!0,b.addEventListener("dispose",w));let W=b.source,Y=f.get(W);Y===void 0&&(Y={},f.set(W,Y));let J=z(b);if(J!==_.__cacheKey){Y[J]===void 0&&(Y[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,F=!0),Y[J].usedTimes++;let At=Y[_.__cacheKey];At!==void 0&&(Y[_.__cacheKey].usedTimes--,At.usedTimes===0&&E(b)),_.__cacheKey=J,_.__webglTexture=Y[J].texture}return F}function Ct(_,b,F){let W=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(W=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(W=s.TEXTURE_3D);let Y=dt(_,b),J=b.source;e.bindTexture(W,_.__webglTexture,s.TEXTURE0+F);let At=n.get(J);if(J.version!==At.__version||Y===!0){e.activeTexture(s.TEXTURE0+F);let Mt=Me.getPrimaries(Me.workingColorSpace),It=b.colorSpace===qn?null:Me.getPrimaries(b.colorSpace),pt=b.colorSpace===qn||Mt===It?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Tt=p(b)&&m(b.image)===!1,ht=y(b.image,Tt,!1,i.maxTextureSize);ht=B(b,ht);let Ft=m(ht)||a,Gt=r.convert(b.format,b.colorSpace),R=r.convert(b.type),O=M(b.internalFormat,Gt,R,b.colorSpace,b.isVideoTexture);ot(W,b,Ft);let G,V=b.mipmaps,st=a&&b.isVideoTexture!==!0&&O!==Yd,q=At.__version===void 0||Y===!0,lt=A(b,ht,Ft);if(b.isDepthTexture)O=s.DEPTH_COMPONENT,a?b.type===Ti?O=s.DEPTH_COMPONENT32F:b.type===Xi?O=s.DEPTH_COMPONENT24:b.type===vs?O=s.DEPTH24_STENCIL8:O=s.DEPTH_COMPONENT16:b.type===Ti&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Ms&&O===s.DEPTH_COMPONENT&&b.type!==wu&&b.type!==Xi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=Xi,R=r.convert(b.type)),b.format===ur&&O===s.DEPTH_COMPONENT&&(O=s.DEPTH_STENCIL,b.type!==vs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=vs,R=r.convert(b.type))),q&&(st?e.texStorage2D(s.TEXTURE_2D,1,O,ht.width,ht.height):e.texImage2D(s.TEXTURE_2D,0,O,ht.width,ht.height,0,Gt,R,null));else if(b.isDataTexture)if(V.length>0&&Ft){st&&q&&e.texStorage2D(s.TEXTURE_2D,lt,O,V[0].width,V[0].height);for(let j=0,I=V.length;j<I;j++)G=V[j],st?e.texSubImage2D(s.TEXTURE_2D,j,0,0,G.width,G.height,Gt,R,G.data):e.texImage2D(s.TEXTURE_2D,j,O,G.width,G.height,0,Gt,R,G.data);b.generateMipmaps=!1}else st?(q&&e.texStorage2D(s.TEXTURE_2D,lt,O,ht.width,ht.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht.width,ht.height,Gt,R,ht.data)):e.texImage2D(s.TEXTURE_2D,0,O,ht.width,ht.height,0,Gt,R,ht.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){st&&q&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,O,V[0].width,V[0].height,ht.depth);for(let j=0,I=V.length;j<I;j++)G=V[j],b.format!==Xn?Gt!==null?st?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,G.width,G.height,ht.depth,Gt,G.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,O,G.width,G.height,ht.depth,0,G.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?e.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,G.width,G.height,ht.depth,Gt,R,G.data):e.texImage3D(s.TEXTURE_2D_ARRAY,j,O,G.width,G.height,ht.depth,0,Gt,R,G.data)}else{st&&q&&e.texStorage2D(s.TEXTURE_2D,lt,O,V[0].width,V[0].height);for(let j=0,I=V.length;j<I;j++)G=V[j],b.format!==Xn?Gt!==null?st?e.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,G.width,G.height,Gt,G.data):e.compressedTexImage2D(s.TEXTURE_2D,j,O,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?e.texSubImage2D(s.TEXTURE_2D,j,0,0,G.width,G.height,Gt,R,G.data):e.texImage2D(s.TEXTURE_2D,j,O,G.width,G.height,0,Gt,R,G.data)}else if(b.isDataArrayTexture)st?(q&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,O,ht.width,ht.height,ht.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Gt,R,ht.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,O,ht.width,ht.height,ht.depth,0,Gt,R,ht.data);else if(b.isData3DTexture)st?(q&&e.texStorage3D(s.TEXTURE_3D,lt,O,ht.width,ht.height,ht.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Gt,R,ht.data)):e.texImage3D(s.TEXTURE_3D,0,O,ht.width,ht.height,ht.depth,0,Gt,R,ht.data);else if(b.isFramebufferTexture){if(q)if(st)e.texStorage2D(s.TEXTURE_2D,lt,O,ht.width,ht.height);else{let j=ht.width,I=ht.height;for(let Q=0;Q<lt;Q++)e.texImage2D(s.TEXTURE_2D,Q,O,j,I,0,Gt,R,null),j>>=1,I>>=1}}else if(V.length>0&&Ft){st&&q&&e.texStorage2D(s.TEXTURE_2D,lt,O,V[0].width,V[0].height);for(let j=0,I=V.length;j<I;j++)G=V[j],st?e.texSubImage2D(s.TEXTURE_2D,j,0,0,Gt,R,G):e.texImage2D(s.TEXTURE_2D,j,O,Gt,R,G);b.generateMipmaps=!1}else st?(q&&e.texStorage2D(s.TEXTURE_2D,lt,O,ht.width,ht.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,Gt,R,ht)):e.texImage2D(s.TEXTURE_2D,0,O,Gt,R,ht);v(b,Ft)&&x(W),At.__version=J.version,b.onUpdate&&b.onUpdate(b)}_.__version=b.version}function Lt(_,b,F){if(b.image.length!==6)return;let W=dt(_,b),Y=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,_.__webglTexture,s.TEXTURE0+F);let J=n.get(Y);if(Y.version!==J.__version||W===!0){e.activeTexture(s.TEXTURE0+F);let At=Me.getPrimaries(Me.workingColorSpace),Mt=b.colorSpace===qn?null:Me.getPrimaries(b.colorSpace),It=b.colorSpace===qn||At===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let pt=b.isCompressedTexture||b.image[0].isCompressedTexture,Tt=b.image[0]&&b.image[0].isDataTexture,ht=[];for(let j=0;j<6;j++)!pt&&!Tt?ht[j]=y(b.image[j],!1,!0,i.maxCubemapSize):ht[j]=Tt?b.image[j].image:b.image[j],ht[j]=B(b,ht[j]);let Ft=ht[0],Gt=m(Ft)||a,R=r.convert(b.format,b.colorSpace),O=r.convert(b.type),G=M(b.internalFormat,R,O,b.colorSpace),V=a&&b.isVideoTexture!==!0,st=J.__version===void 0||W===!0,q=A(b,Ft,Gt);ot(s.TEXTURE_CUBE_MAP,b,Gt);let lt;if(pt){V&&st&&e.texStorage2D(s.TEXTURE_CUBE_MAP,q,G,Ft.width,Ft.height);for(let j=0;j<6;j++){lt=ht[j].mipmaps;for(let I=0;I<lt.length;I++){let Q=lt[I];b.format!==Xn?R!==null?V?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,I,0,0,Q.width,Q.height,R,Q.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,I,G,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,I,0,0,Q.width,Q.height,R,O,Q.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,I,G,Q.width,Q.height,0,R,O,Q.data)}}}else{lt=b.mipmaps,V&&st&&(lt.length>0&&q++,e.texStorage2D(s.TEXTURE_CUBE_MAP,q,G,ht[0].width,ht[0].height));for(let j=0;j<6;j++)if(Tt){V?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ht[j].width,ht[j].height,R,O,ht[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,G,ht[j].width,ht[j].height,0,R,O,ht[j].data);for(let I=0;I<lt.length;I++){let gt=lt[I].image[j].image;V?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,I+1,0,0,gt.width,gt.height,R,O,gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,I+1,G,gt.width,gt.height,0,R,O,gt.data)}}else{V?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,R,O,ht[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,G,R,O,ht[j]);for(let I=0;I<lt.length;I++){let Q=lt[I];V?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,I+1,0,0,R,O,Q.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,I+1,G,R,O,Q.image[j])}}}v(b,Gt)&&x(s.TEXTURE_CUBE_MAP),J.__version=Y.version,b.onUpdate&&b.onUpdate(b)}_.__version=b.version}function Dt(_,b,F,W,Y,J){let At=r.convert(F.format,F.colorSpace),Mt=r.convert(F.type),It=M(F.internalFormat,At,Mt,F.colorSpace);if(!n.get(b).__hasExternalTextures){let Tt=Math.max(1,b.width>>J),ht=Math.max(1,b.height>>J);Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?e.texImage3D(Y,J,It,Tt,ht,b.depth,0,At,Mt,null):e.texImage2D(Y,J,It,Tt,ht,0,At,Mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,_),Z(b)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,Y,n.get(F).__webglTexture,0,X(b)):(Y===s.TEXTURE_2D||Y>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,W,Y,n.get(F).__webglTexture,J),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pt(_,b,F){if(s.bindRenderbuffer(s.RENDERBUFFER,_),b.depthBuffer&&!b.stencilBuffer){let W=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(F||Z(b)){let Y=b.depthTexture;Y&&Y.isDepthTexture&&(Y.type===Ti?W=s.DEPTH_COMPONENT32F:Y.type===Xi&&(W=s.DEPTH_COMPONENT24));let J=X(b);Z(b)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,J,W,b.width,b.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,J,W,b.width,b.height)}else s.renderbufferStorage(s.RENDERBUFFER,W,b.width,b.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,_)}else if(b.depthBuffer&&b.stencilBuffer){let W=X(b);F&&Z(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,W,s.DEPTH24_STENCIL8,b.width,b.height):Z(b)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,W,s.DEPTH24_STENCIL8,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,_)}else{let W=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let Y=0;Y<W.length;Y++){let J=W[Y],At=r.convert(J.format,J.colorSpace),Mt=r.convert(J.type),It=M(J.internalFormat,At,Mt,J.colorSpace),pt=X(b);F&&Z(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,It,b.width,b.height):Z(b)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt,It,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,It,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(_,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,_),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),$(b.depthTexture,0);let W=n.get(b.depthTexture).__webglTexture,Y=X(b);if(b.depthTexture.format===Ms)Z(b)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,W,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,W,0);else if(b.depthTexture.format===ur)Z(b)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,W,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function vt(_){let b=n.get(_),F=_.isWebGLCubeRenderTarget===!0;if(_.depthTexture&&!b.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ut(b.__webglFramebuffer,_)}else if(F){b.__webglDepthbuffer=[];for(let W=0;W<6;W++)e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[W]),b.__webglDepthbuffer[W]=s.createRenderbuffer(),Pt(b.__webglDepthbuffer[W],_,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=s.createRenderbuffer(),Pt(b.__webglDepthbuffer,_,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function kt(_,b,F){let W=n.get(_);b!==void 0&&Dt(W.__webglFramebuffer,_,_.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&vt(_)}function H(_){let b=_.texture,F=n.get(_),W=n.get(b);_.addEventListener("dispose",D),_.isWebGLMultipleRenderTargets!==!0&&(W.__webglTexture===void 0&&(W.__webglTexture=s.createTexture()),W.__version=b.version,o.memory.textures++);let Y=_.isWebGLCubeRenderTarget===!0,J=_.isWebGLMultipleRenderTargets===!0,At=m(_)||a;if(Y){F.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(a&&b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer[Mt]=[];for(let It=0;It<b.mipmaps.length;It++)F.__webglFramebuffer[Mt][It]=s.createFramebuffer()}else F.__webglFramebuffer[Mt]=s.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer=[];for(let Mt=0;Mt<b.mipmaps.length;Mt++)F.__webglFramebuffer[Mt]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(J)if(i.drawBuffers){let Mt=_.texture;for(let It=0,pt=Mt.length;It<pt;It++){let Tt=n.get(Mt[It]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&_.samples>0&&Z(_)===!1){let Mt=J?b:[b];F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let It=0;It<Mt.length;It++){let pt=Mt[It];F.__webglColorRenderbuffer[It]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[It]);let Tt=r.convert(pt.format,pt.colorSpace),ht=r.convert(pt.type),Ft=M(pt.internalFormat,Tt,ht,pt.colorSpace,_.isXRRenderTarget===!0),Gt=X(_);s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt,Ft,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.RENDERBUFFER,F.__webglColorRenderbuffer[It])}s.bindRenderbuffer(s.RENDERBUFFER,null),_.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),Pt(F.__webglDepthRenderbuffer,_,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture),ot(s.TEXTURE_CUBE_MAP,b,At);for(let Mt=0;Mt<6;Mt++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let It=0;It<b.mipmaps.length;It++)Dt(F.__webglFramebuffer[Mt][It],_,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,It);else Dt(F.__webglFramebuffer[Mt],_,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);v(b,At)&&x(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(J){let Mt=_.texture;for(let It=0,pt=Mt.length;It<pt;It++){let Tt=Mt[It],ht=n.get(Tt);e.bindTexture(s.TEXTURE_2D,ht.__webglTexture),ot(s.TEXTURE_2D,Tt,At),Dt(F.__webglFramebuffer,_,Tt,s.COLOR_ATTACHMENT0+It,s.TEXTURE_2D,0),v(Tt,At)&&x(s.TEXTURE_2D)}e.unbindTexture()}else{let Mt=s.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(a?Mt=_.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Mt,W.__webglTexture),ot(Mt,b,At),a&&b.mipmaps&&b.mipmaps.length>0)for(let It=0;It<b.mipmaps.length;It++)Dt(F.__webglFramebuffer[It],_,b,s.COLOR_ATTACHMENT0,Mt,It);else Dt(F.__webglFramebuffer,_,b,s.COLOR_ATTACHMENT0,Mt,0);v(b,At)&&x(Mt),e.unbindTexture()}_.depthBuffer&&vt(_)}function bt(_){let b=m(_)||a,F=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let W=0,Y=F.length;W<Y;W++){let J=F[W];if(v(J,b)){let At=_.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Mt=n.get(J).__webglTexture;e.bindTexture(At,Mt),x(At),e.unbindTexture()}}}function ut(_){if(a&&_.samples>0&&Z(_)===!1){let b=_.isWebGLMultipleRenderTargets?_.texture:[_.texture],F=_.width,W=_.height,Y=s.COLOR_BUFFER_BIT,J=[],At=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=n.get(_),It=_.isWebGLMultipleRenderTargets===!0;if(It)for(let pt=0;pt<b.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){J.push(s.COLOR_ATTACHMENT0+pt),_.depthBuffer&&J.push(At);let Tt=Mt.__ignoreDepthValues!==void 0?Mt.__ignoreDepthValues:!1;if(Tt===!1&&(_.depthBuffer&&(Y|=s.DEPTH_BUFFER_BIT),_.stencilBuffer&&(Y|=s.STENCIL_BUFFER_BIT)),It&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]),Tt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[At]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[At])),It){let ht=n.get(b[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ht,0)}s.blitFramebuffer(0,0,F,W,0,0,F,W,Y,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,J)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),It)for(let pt=0;pt<b.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);let Tt=n.get(b[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,Tt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}}function X(_){return Math.min(i.maxSamples,_.samples)}function Z(_){let b=n.get(_);return a&&_.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function St(_){let b=o.render.frame;h.get(_)!==b&&(h.set(_,b),_.update())}function B(_,b){let F=_.colorSpace,W=_.format,Y=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||_.format===Ul||F!==rn&&F!==qn&&(Me.getTransfer(F)===Be?a===!1?t.has("EXT_sRGB")===!0&&W===Xn?(_.format=Ul,_.minFilter=Sn,_.generateMipmaps=!1):b=Da.sRGBToLinear(b):(W!==Xn||Y!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),b}this.allocateTextureUnit=L,this.resetTextureUnits=k,this.setTexture2D=$,this.setTexture2DArray=et,this.setTexture3D=at,this.setTextureCube=nt,this.rebindTextures=kt,this.setupRenderTarget=H,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Z}function qv(s,t,e){let n=e.isWebGL2;function i(r,o=qn){let a,c=Me.getTransfer(o);if(r===$i)return s.UNSIGNED_BYTE;if(r===Vd)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Gd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===S0)return s.BYTE;if(r===E0)return s.SHORT;if(r===wu)return s.UNSIGNED_SHORT;if(r===kd)return s.INT;if(r===Xi)return s.UNSIGNED_INT;if(r===Ti)return s.FLOAT;if(r===lo)return n?s.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===T0)return s.ALPHA;if(r===Xn)return s.RGBA;if(r===w0)return s.LUMINANCE;if(r===A0)return s.LUMINANCE_ALPHA;if(r===Ms)return s.DEPTH_COMPONENT;if(r===ur)return s.DEPTH_STENCIL;if(r===Ul)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===R0)return s.RED;if(r===Wd)return s.RED_INTEGER;if(r===C0)return s.RG;if(r===Xd)return s.RG_INTEGER;if(r===qd)return s.RGBA_INTEGER;if(r===Yc||r===Zc||r===$c||r===Kc)if(c===Be)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Yc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Zc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===$c)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Kc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Yc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Zc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===$c)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Kc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Qh||r===tf||r===ef||r===nf)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Qh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===tf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ef)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===nf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Yd)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===sf||r===rf)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===sf)return c===Be?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===rf)return c===Be?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===of||r===af||r===cf||r===lf||r===uf||r===hf||r===ff||r===df||r===pf||r===mf||r===gf||r===xf||r===yf||r===_f)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===of)return c===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===af)return c===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===cf)return c===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===lf)return c===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===uf)return c===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===hf)return c===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ff)return c===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===df)return c===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===pf)return c===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===mf)return c===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===gf)return c===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===xf)return c===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===yf)return c===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===_f)return c===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Jc||r===vf||r===Mf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Jc)return c===Be?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===vf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Mf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===P0||r===bf||r===Sf||r===Ef)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Jc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===bf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Sf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ef)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===vs?n?s.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var $l=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},fe=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yv={type:"move"},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yv)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kl=class extends Ri{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,y=e.getContextAttributes(),m=null,p=null,v=[],x=[],M=new Et,A=null,T=new sn;T.layers.enable(1),T.viewport=new Pe;let w=new sn;w.layers.enable(2),w.viewport=new Pe;let D=[T,w],S=new $l;S.layers.enable(1),S.layers.enable(2);let E=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let dt=v[ot];return dt===void 0&&(dt=new so,v[ot]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(ot){let dt=v[ot];return dt===void 0&&(dt=new so,v[ot]=dt),dt.getGripSpace()},this.getHand=function(ot){let dt=v[ot];return dt===void 0&&(dt=new so,v[ot]=dt),dt.getHandSpace()};function N(ot){let dt=x.indexOf(ot.inputSource);if(dt===-1)return;let Ct=v[dt];Ct!==void 0&&(Ct.update(ot.inputSource,ot.frame,l||o),Ct.dispatchEvent({type:ot.type,data:ot.inputSource}))}function k(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",L);for(let ot=0;ot<v.length;ot++){let dt=x[ot];dt!==null&&(x[ot]=null,v[ot].disconnect(dt))}E=null,U=null,t.setRenderTarget(m),d=null,f=null,u=null,i=null,p=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){a=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ot){l=ot},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(ot){if(i=ot,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",k),i.addEventListener("inputsourceschange",L),y.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(M),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let dt={antialias:i.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,dt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new Ci(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:$i,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let dt=null,Ct=null,Lt=null;y.depth&&(Lt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=y.stencil?ur:Ms,Ct=y.stencil?vs:Xi);let Dt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Dt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),p=new Ci(f.textureWidth,f.textureHeight,{format:Xn,type:$i,depthTexture:new ka(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0});let Pt=t.properties.get(p);Pt.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),wt.setContext(i),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function L(ot){for(let dt=0;dt<ot.removed.length;dt++){let Ct=ot.removed[dt],Lt=x.indexOf(Ct);Lt>=0&&(x[Lt]=null,v[Lt].disconnect(Ct))}for(let dt=0;dt<ot.added.length;dt++){let Ct=ot.added[dt],Lt=x.indexOf(Ct);if(Lt===-1){for(let Pt=0;Pt<v.length;Pt++)if(Pt>=x.length){x.push(Ct),Lt=Pt;break}else if(x[Pt]===null){x[Pt]=Ct,Lt=Pt;break}if(Lt===-1)break}let Dt=v[Lt];Dt&&Dt.connect(Ct)}}let z=new C,$=new C;function et(ot,dt,Ct){z.setFromMatrixPosition(dt.matrixWorld),$.setFromMatrixPosition(Ct.matrixWorld);let Lt=z.distanceTo($),Dt=dt.projectionMatrix.elements,Pt=Ct.projectionMatrix.elements,Ut=Dt[14]/(Dt[10]-1),vt=Dt[14]/(Dt[10]+1),kt=(Dt[9]+1)/Dt[5],H=(Dt[9]-1)/Dt[5],bt=(Dt[8]-1)/Dt[0],ut=(Pt[8]+1)/Pt[0],X=Ut*bt,Z=Ut*ut,St=Lt/(-bt+ut),B=St*-bt;dt.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(B),ot.translateZ(St),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert();let _=Ut+St,b=vt+St,F=X-B,W=Z+(Lt-B),Y=kt*vt/b*_,J=H*vt/b*_;ot.projectionMatrix.makePerspective(F,W,Y,J,_,b),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}function at(ot,dt){dt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(dt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(i===null)return;S.near=w.near=T.near=ot.near,S.far=w.far=T.far=ot.far,(E!==S.near||U!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),E=S.near,U=S.far);let dt=ot.parent,Ct=S.cameras;at(S,dt);for(let Lt=0;Lt<Ct.length;Lt++)at(Ct[Lt],dt);Ct.length===2?et(S,T,w):S.projectionMatrix.copy(T.projectionMatrix),nt(ot,S,dt)};function nt(ot,dt,Ct){Ct===null?ot.matrix.copy(dt.matrixWorld):(ot.matrix.copy(Ct.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(dt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(dt.projectionMatrix),ot.projectionMatrixInverse.copy(dt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=fr*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(ot){c=ot,f!==null&&(f.fixedFoveation=ot),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ot)};let xt=null;function mt(ot,dt){if(h=dt.getViewerPose(l||o),g=dt,h!==null){let Ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(p,d.framebuffer),t.setRenderTarget(p));let Lt=!1;Ct.length!==S.cameras.length&&(S.cameras.length=0,Lt=!0);for(let Dt=0;Dt<Ct.length;Dt++){let Pt=Ct[Dt],Ut=null;if(d!==null)Ut=d.getViewport(Pt);else{let kt=u.getViewSubImage(f,Pt);Ut=kt.viewport,Dt===0&&(t.setRenderTargetTextures(p,kt.colorTexture,f.ignoreDepthValues?void 0:kt.depthStencilTexture),t.setRenderTarget(p))}let vt=D[Dt];vt===void 0&&(vt=new sn,vt.layers.enable(Dt),vt.viewport=new Pe,D[Dt]=vt),vt.matrix.fromArray(Pt.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(Pt.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),Dt===0&&(S.matrix.copy(vt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Lt===!0&&S.cameras.push(vt)}}for(let Ct=0;Ct<v.length;Ct++){let Lt=x[Ct],Dt=v[Ct];Lt!==null&&Dt!==void 0&&Dt.update(Lt,dt,l||o)}xt&&xt(ot,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),g=null}let wt=new ep;wt.setAnimationLoop(mt),this.setAnimationLoop=function(ot){xt=ot},this.dispose=function(){}}};function Zv(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,tp(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $v(s,t,e,n){let i={},r={},o=[],a=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,x){let M=x.program;n.uniformBlockBinding(v,M)}function l(v,x){let M=i[v.id];M===void 0&&(g(v),M=h(v),i[v.id]=M,v.addEventListener("dispose",m));let A=x.program;n.updateUBOMapping(v,A);let T=t.render.frame;r[v.id]!==T&&(f(v),r[v.id]=T)}function h(v){let x=u();v.__bindingPointIndex=x;let M=s.createBuffer(),A=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,A,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,M),M}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let x=i[v.id],M=v.uniforms,A=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let T=0,w=M.length;T<w;T++){let D=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,E=D.length;S<E;S++){let U=D[S];if(d(U,T,S,A)===!0){let N=U.__offset,k=Array.isArray(U.value)?U.value:[U.value],L=0;for(let z=0;z<k.length;z++){let $=k[z],et=y($);typeof $=="number"||typeof $=="boolean"?(U.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,N+L,U.__data)):$.isMatrix3?(U.__data[0]=$.elements[0],U.__data[1]=$.elements[1],U.__data[2]=$.elements[2],U.__data[3]=0,U.__data[4]=$.elements[3],U.__data[5]=$.elements[4],U.__data[6]=$.elements[5],U.__data[7]=0,U.__data[8]=$.elements[6],U.__data[9]=$.elements[7],U.__data[10]=$.elements[8],U.__data[11]=0):($.toArray(U.__data,L),L+=et.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,U.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,x,M,A){let T=v.value,w=x+"_"+M;if(A[w]===void 0)return typeof T=="number"||typeof T=="boolean"?A[w]=T:A[w]=T.clone(),!0;{let D=A[w];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return A[w]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(v){let x=v.uniforms,M=0,A=16;for(let w=0,D=x.length;w<D;w++){let S=Array.isArray(x[w])?x[w]:[x[w]];for(let E=0,U=S.length;E<U;E++){let N=S[E],k=Array.isArray(N.value)?N.value:[N.value];for(let L=0,z=k.length;L<z;L++){let $=k[L],et=y($),at=M%A;at!==0&&A-at<et.boundary&&(M+=A-at),N.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=et.storage}}}let T=M%A;return T>0&&(M+=A-T),v.__size=M,v.__cache={},this}function y(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var po=class{constructor(t={}){let{canvas:e=sg(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),y=null,m=null,p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this._useLegacyLights=!1,this.toneMapping=Zi,this.toneMappingExposure=1;let x=this,M=!1,A=0,T=0,w=null,D=-1,S=null,E=new Pe,U=new Pe,N=null,k=new Vt(0),L=0,z=e.width,$=e.height,et=1,at=null,nt=null,xt=new Pe(0,0,z,$),mt=new Pe(0,0,z,$),wt=!1,ot=new fo,dt=!1,Ct=!1,Lt=null,Dt=new zt,Pt=new Et,Ut=new C,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function kt(){return w===null?et:1}let H=n;function bt(P,K){for(let tt=0;tt<P.length;tt++){let it=P[tt],rt=e.getContext(it,K);if(rt!==null)return rt}return null}try{let P={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bu}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",I,!1),e.addEventListener("webglcontextcreationerror",Q,!1),H===null){let K=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&K.shift(),H=bt(K,P),H===null)throw bt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&H instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ut,X,Z,St,B,_,b,F,W,Y,J,At,Mt,It,pt,Tt,ht,Ft,Gt,R,O,G,V,st;function q(){ut=new p_(H),X=new c_(H,ut,t),ut.init(X),G=new qv(H,ut,X),Z=new Wv(H,ut,X),St=new x_(H),B=new Lv,_=new Xv(H,ut,Z,B,X,G,St),b=new u_(x),F=new d_(x),W=new Tg(H,X),V=new o_(H,ut,W,X),Y=new m_(H,W,St,V),J=new M_(H,Y,W,St),Gt=new v_(H,X,_),Tt=new l_(B),At=new Iv(x,b,F,ut,X,V,Tt),Mt=new Zv(x,B),It=new Nv,pt=new Hv(ut,X),Ft=new r_(x,b,F,Z,J,f,c),ht=new Gv(x,J,X),st=new $v(H,St,X,Z),R=new a_(H,ut,St,X),O=new g_(H,ut,St,X),St.programs=At.programs,x.capabilities=X,x.extensions=ut,x.properties=B,x.renderLists=It,x.shadowMap=ht,x.state=Z,x.info=St}q();let lt=new Kl(x,H);this.xr=lt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let P=ut.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ut.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(P){P!==void 0&&(et=P,this.setSize(z,$,!1))},this.getSize=function(P){return P.set(z,$)},this.setSize=function(P,K,tt=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=P,$=K,e.width=Math.floor(P*et),e.height=Math.floor(K*et),tt===!0&&(e.style.width=P+"px",e.style.height=K+"px"),this.setViewport(0,0,P,K)},this.getDrawingBufferSize=function(P){return P.set(z*et,$*et).floor()},this.setDrawingBufferSize=function(P,K,tt){z=P,$=K,et=tt,e.width=Math.floor(P*tt),e.height=Math.floor(K*tt),this.setViewport(0,0,P,K)},this.getCurrentViewport=function(P){return P.copy(E)},this.getViewport=function(P){return P.copy(xt)},this.setViewport=function(P,K,tt,it){P.isVector4?xt.set(P.x,P.y,P.z,P.w):xt.set(P,K,tt,it),Z.viewport(E.copy(xt).multiplyScalar(et).floor())},this.getScissor=function(P){return P.copy(mt)},this.setScissor=function(P,K,tt,it){P.isVector4?mt.set(P.x,P.y,P.z,P.w):mt.set(P,K,tt,it),Z.scissor(U.copy(mt).multiplyScalar(et).floor())},this.getScissorTest=function(){return wt},this.setScissorTest=function(P){Z.setScissorTest(wt=P)},this.setOpaqueSort=function(P){at=P},this.setTransparentSort=function(P){nt=P},this.getClearColor=function(P){return P.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(P=!0,K=!0,tt=!0){let it=0;if(P){let rt=!1;if(w!==null){let Ot=w.texture.format;rt=Ot===qd||Ot===Xd||Ot===Wd}if(rt){let Ot=w.texture.type,qt=Ot===$i||Ot===Xi||Ot===wu||Ot===vs||Ot===Vd||Ot===Gd,Kt=Ft.getClearColor(),Qt=Ft.getClearAlpha(),ce=Kt.r,ie=Kt.g,re=Kt.b;qt?(d[0]=ce,d[1]=ie,d[2]=re,d[3]=Qt,H.clearBufferuiv(H.COLOR,0,d)):(g[0]=ce,g[1]=ie,g[2]=re,g[3]=Qt,H.clearBufferiv(H.COLOR,0,g))}else it|=H.COLOR_BUFFER_BIT}K&&(it|=H.DEPTH_BUFFER_BIT),tt&&(it|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",I,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),It.dispose(),pt.dispose(),B.dispose(),b.dispose(),F.dispose(),J.dispose(),V.dispose(),st.dispose(),At.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",se),lt.removeEventListener("sessionend",yt),Lt&&(Lt.dispose(),Lt=null),Yt.stop()};function j(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let P=St.autoReset,K=ht.enabled,tt=ht.autoUpdate,it=ht.needsUpdate,rt=ht.type;q(),St.autoReset=P,ht.enabled=K,ht.autoUpdate=tt,ht.needsUpdate=it,ht.type=rt}function Q(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function gt(P){let K=P.target;K.removeEventListener("dispose",gt),ct(K)}function ct(P){_t(P),B.remove(P)}function _t(P){let K=B.get(P).programs;K!==void 0&&(K.forEach(function(tt){At.releaseProgram(tt)}),P.isShaderMaterial&&At.releaseShaderCache(P))}this.renderBufferDirect=function(P,K,tt,it,rt,Ot){K===null&&(K=vt);let qt=rt.isMesh&&rt.matrixWorld.determinant()<0,Kt=Xt(P,K,tt,it,rt);Z.setMaterial(it,qt);let Qt=tt.index,ce=1;if(it.wireframe===!0){if(Qt=Y.getWireframeAttribute(tt),Qt===void 0)return;ce=2}let ie=tt.drawRange,re=tt.attributes.position,Je=ie.start*ce,On=(ie.start+ie.count)*ce;Ot!==null&&(Je=Math.max(Je,Ot.start*ce),On=Math.min(On,(Ot.start+Ot.count)*ce)),Qt!==null?(Je=Math.max(Je,0),On=Math.min(On,Qt.count)):re!=null&&(Je=Math.max(Je,0),On=Math.min(On,re.count));let cn=On-Je;if(cn<0||cn===1/0)return;V.setup(rt,it,Kt,tt,Qt);let xi,Ge=R;if(Qt!==null&&(xi=W.get(Qt),Ge=O,Ge.setIndex(xi)),rt.isMesh)it.wireframe===!0?(Z.setLineWidth(it.wireframeLinewidth*kt()),Ge.setMode(H.LINES)):Ge.setMode(H.TRIANGLES);else if(rt.isLine){let ue=it.linewidth;ue===void 0&&(ue=1),Z.setLineWidth(ue*kt()),rt.isLineSegments?Ge.setMode(H.LINES):rt.isLineLoop?Ge.setMode(H.LINE_LOOP):Ge.setMode(H.LINE_STRIP)}else rt.isPoints?Ge.setMode(H.POINTS):rt.isSprite&&Ge.setMode(H.TRIANGLES);if(rt.isBatchedMesh)Ge.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else if(rt.isInstancedMesh)Ge.renderInstances(Je,cn,rt.count);else if(tt.isInstancedBufferGeometry){let ue=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Gc=Math.min(tt.instanceCount,ue);Ge.renderInstances(Je,cn,Gc)}else Ge.render(Je,cn)};function Wt(P,K,tt){P.transparent===!0&&P.side===ve&&P.forceSinglePass===!1?(P.side=un,P.needsUpdate=!0,Rt(P,K,tt),P.side=Hn,P.needsUpdate=!0,Rt(P,K,tt),P.side=ve):Rt(P,K,tt)}this.compile=function(P,K,tt=null){tt===null&&(tt=P),m=pt.get(tt),m.init(),v.push(m),tt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(K.layers)&&(m.pushLight(rt),rt.castShadow&&m.pushShadow(rt))}),P!==tt&&P.traverseVisible(function(rt){rt.isLight&&rt.layers.test(K.layers)&&(m.pushLight(rt),rt.castShadow&&m.pushShadow(rt))}),m.setupLights(x._useLegacyLights);let it=new Set;return P.traverse(function(rt){let Ot=rt.material;if(Ot)if(Array.isArray(Ot))for(let qt=0;qt<Ot.length;qt++){let Kt=Ot[qt];Wt(Kt,tt,rt),it.add(Kt)}else Wt(Ot,tt,rt),it.add(Ot)}),v.pop(),m=null,it},this.compileAsync=function(P,K,tt=null){let it=this.compile(P,K,tt);return new Promise(rt=>{function Ot(){if(it.forEach(function(qt){B.get(qt).currentProgram.isReady()&&it.delete(qt)}),it.size===0){rt(P);return}setTimeout(Ot,10)}ut.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let te=null;function $t(P){te&&te(P)}function se(){Yt.stop()}function yt(){Yt.start()}let Yt=new ep;Yt.setAnimationLoop($t),typeof self<"u"&&Yt.setContext(self),this.setAnimationLoop=function(P){te=P,lt.setAnimationLoop(P),P===null?Yt.stop():Yt.start()},lt.addEventListener("sessionstart",se),lt.addEventListener("sessionend",yt),this.render=function(P,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(K),K=lt.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,K,w),m=pt.get(P,v.length),m.init(),v.push(m),Dt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),ot.setFromProjectionMatrix(Dt),Ct=this.localClippingEnabled,dt=Tt.init(this.clippingPlanes,Ct),y=It.get(P,p.length),y.init(),p.push(y),ne(P,K,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(at,nt),this.info.render.frame++,dt===!0&&Tt.beginShadows();let tt=m.state.shadowsArray;if(ht.render(tt,P,K),dt===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ft.render(y,P),m.setupLights(x._useLegacyLights),K.isArrayCamera){let it=K.cameras;for(let rt=0,Ot=it.length;rt<Ot;rt++){let qt=it[rt];_e(y,P,qt,qt.viewport)}}else _e(y,P,K);w!==null&&(_.updateMultisampleRenderTarget(w),_.updateRenderTargetMipmap(w)),P.isScene===!0&&P.onAfterRender(x,P,K),V.resetDefaultState(),D=-1,S=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?y=p[p.length-1]:y=null};function ne(P,K,tt,it){if(P.visible===!1)return;if(P.layers.test(K.layers)){if(P.isGroup)tt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(K);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ot.intersectsSprite(P)){it&&Ut.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Dt);let qt=J.update(P),Kt=P.material;Kt.visible&&y.push(P,qt,Kt,tt,Ut.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ot.intersectsObject(P))){let qt=J.update(P),Kt=P.material;if(it&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ut.copy(P.boundingSphere.center)):(qt.boundingSphere===null&&qt.computeBoundingSphere(),Ut.copy(qt.boundingSphere.center)),Ut.applyMatrix4(P.matrixWorld).applyMatrix4(Dt)),Array.isArray(Kt)){let Qt=qt.groups;for(let ce=0,ie=Qt.length;ce<ie;ce++){let re=Qt[ce],Je=Kt[re.materialIndex];Je&&Je.visible&&y.push(P,qt,Je,tt,Ut.z,re)}}else Kt.visible&&y.push(P,qt,Kt,tt,Ut.z,null)}}let Ot=P.children;for(let qt=0,Kt=Ot.length;qt<Kt;qt++)ne(Ot[qt],K,tt,it)}function _e(P,K,tt,it){let rt=P.opaque,Ot=P.transmissive,qt=P.transparent;m.setupLightsView(tt),dt===!0&&Tt.setGlobalState(x.clippingPlanes,tt),Ot.length>0&&Ye(rt,Ot,K,tt),it&&Z.viewport(E.copy(it)),rt.length>0&&Ve(rt,K,tt),Ot.length>0&&Ve(Ot,K,tt),qt.length>0&&Ve(qt,K,tt),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Ye(P,K,tt,it){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;let Ot=X.isWebGL2;Lt===null&&(Lt=new Ci(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")?lo:$i,minFilter:Ji,samples:Ot?4:0})),x.getDrawingBufferSize(Pt),Ot?Lt.setSize(Pt.x,Pt.y):Lt.setSize(La(Pt.x),La(Pt.y));let qt=x.getRenderTarget();x.setRenderTarget(Lt),x.getClearColor(k),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear();let Kt=x.toneMapping;x.toneMapping=Zi,Ve(P,tt,it),_.updateMultisampleRenderTarget(Lt),_.updateRenderTargetMipmap(Lt);let Qt=!1;for(let ce=0,ie=K.length;ce<ie;ce++){let re=K[ce],Je=re.object,On=re.geometry,cn=re.material,xi=re.group;if(cn.side===ve&&Je.layers.test(it.layers)){let Ge=cn.side;cn.side=un,cn.needsUpdate=!0,Rn(Je,tt,it,On,cn,xi),cn.side=Ge,cn.needsUpdate=!0,Qt=!0}}Qt===!0&&(_.updateMultisampleRenderTarget(Lt),_.updateRenderTargetMipmap(Lt)),x.setRenderTarget(qt),x.setClearColor(k,L),x.toneMapping=Kt}function Ve(P,K,tt){let it=K.isScene===!0?K.overrideMaterial:null;for(let rt=0,Ot=P.length;rt<Ot;rt++){let qt=P[rt],Kt=qt.object,Qt=qt.geometry,ce=it===null?qt.material:it,ie=qt.group;Kt.layers.test(tt.layers)&&Rn(Kt,K,tt,Qt,ce,ie)}}function Rn(P,K,tt,it,rt,Ot){P.onBeforeRender(x,K,tt,it,rt,Ot),P.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),rt.onBeforeRender(x,K,tt,it,P,Ot),rt.transparent===!0&&rt.side===ve&&rt.forceSinglePass===!1?(rt.side=un,rt.needsUpdate=!0,x.renderBufferDirect(tt,K,it,rt,P,Ot),rt.side=Hn,rt.needsUpdate=!0,x.renderBufferDirect(tt,K,it,rt,P,Ot),rt.side=ve):x.renderBufferDirect(tt,K,it,rt,P,Ot),P.onAfterRender(x,K,tt,it,rt,Ot)}function Rt(P,K,tt){K.isScene!==!0&&(K=vt);let it=B.get(P),rt=m.state.lights,Ot=m.state.shadowsArray,qt=rt.state.version,Kt=At.getParameters(P,rt.state,Ot,K,tt),Qt=At.getProgramCacheKey(Kt),ce=it.programs;it.environment=P.isMeshStandardMaterial?K.environment:null,it.fog=K.fog,it.envMap=(P.isMeshStandardMaterial?F:b).get(P.envMap||it.environment),ce===void 0&&(P.addEventListener("dispose",gt),ce=new Map,it.programs=ce);let ie=ce.get(Qt);if(ie!==void 0){if(it.currentProgram===ie&&it.lightsStateVersion===qt)return Jt(P,Kt),ie}else Kt.uniforms=At.getUniforms(P),P.onBuild(tt,Kt,x),P.onBeforeCompile(Kt,x),ie=At.acquireProgram(Kt,Qt),ce.set(Qt,ie),it.uniforms=Kt.uniforms;let re=it.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(re.clippingPlanes=Tt.uniform),Jt(P,Kt),it.needsLights=He(P),it.lightsStateVersion=qt,it.needsLights&&(re.ambientLightColor.value=rt.state.ambient,re.lightProbe.value=rt.state.probe,re.directionalLights.value=rt.state.directional,re.directionalLightShadows.value=rt.state.directionalShadow,re.spotLights.value=rt.state.spot,re.spotLightShadows.value=rt.state.spotShadow,re.rectAreaLights.value=rt.state.rectArea,re.ltc_1.value=rt.state.rectAreaLTC1,re.ltc_2.value=rt.state.rectAreaLTC2,re.pointLights.value=rt.state.point,re.pointLightShadows.value=rt.state.pointShadow,re.hemisphereLights.value=rt.state.hemi,re.directionalShadowMap.value=rt.state.directionalShadowMap,re.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,re.spotShadowMap.value=rt.state.spotShadowMap,re.spotLightMatrix.value=rt.state.spotLightMatrix,re.spotLightMap.value=rt.state.spotLightMap,re.pointShadowMap.value=rt.state.pointShadowMap,re.pointShadowMatrix.value=rt.state.pointShadowMatrix),it.currentProgram=ie,it.uniformsList=null,ie}function Ht(P){if(P.uniformsList===null){let K=P.currentProgram.getUniforms();P.uniformsList=ar.seqWithValue(K.seq,P.uniforms)}return P.uniformsList}function Jt(P,K){let tt=B.get(P);tt.outputColorSpace=K.outputColorSpace,tt.batching=K.batching,tt.instancing=K.instancing,tt.instancingColor=K.instancingColor,tt.skinning=K.skinning,tt.morphTargets=K.morphTargets,tt.morphNormals=K.morphNormals,tt.morphColors=K.morphColors,tt.morphTargetsCount=K.morphTargetsCount,tt.numClippingPlanes=K.numClippingPlanes,tt.numIntersection=K.numClipIntersection,tt.vertexAlphas=K.vertexAlphas,tt.vertexTangents=K.vertexTangents,tt.toneMapping=K.toneMapping}function Xt(P,K,tt,it,rt){K.isScene!==!0&&(K=vt),_.resetTextureUnits();let Ot=K.fog,qt=it.isMeshStandardMaterial?K.environment:null,Kt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:rn,Qt=(it.isMeshStandardMaterial?F:b).get(it.envMap||qt),ce=it.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ie=!!tt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),re=!!tt.morphAttributes.position,Je=!!tt.morphAttributes.normal,On=!!tt.morphAttributes.color,cn=Zi;it.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(cn=x.toneMapping);let xi=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ge=xi!==void 0?xi.length:0,ue=B.get(it),Gc=m.state.lights;if(dt===!0&&(Ct===!0||P!==S)){let Gn=P===S&&it.id===D;Tt.setState(it,P,Gn)}let Ze=!1;it.version===ue.__version?(ue.needsLights&&ue.lightsStateVersion!==Gc.state.version||ue.outputColorSpace!==Kt||rt.isBatchedMesh&&ue.batching===!1||!rt.isBatchedMesh&&ue.batching===!0||rt.isInstancedMesh&&ue.instancing===!1||!rt.isInstancedMesh&&ue.instancing===!0||rt.isSkinnedMesh&&ue.skinning===!1||!rt.isSkinnedMesh&&ue.skinning===!0||rt.isInstancedMesh&&ue.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&ue.instancingColor===!1&&rt.instanceColor!==null||ue.envMap!==Qt||it.fog===!0&&ue.fog!==Ot||ue.numClippingPlanes!==void 0&&(ue.numClippingPlanes!==Tt.numPlanes||ue.numIntersection!==Tt.numIntersection)||ue.vertexAlphas!==ce||ue.vertexTangents!==ie||ue.morphTargets!==re||ue.morphNormals!==Je||ue.morphColors!==On||ue.toneMapping!==cn||X.isWebGL2===!0&&ue.morphTargetsCount!==Ge)&&(Ze=!0):(Ze=!0,ue.__version=it.version);let hs=ue.currentProgram;Ze===!0&&(hs=Rt(it,K,rt));let Xh=!1,Vr=!1,Wc=!1,gn=hs.getUniforms(),fs=ue.uniforms;if(Z.useProgram(hs.program)&&(Xh=!0,Vr=!0,Wc=!0),it.id!==D&&(D=it.id,Vr=!0),Xh||S!==P){gn.setValue(H,"projectionMatrix",P.projectionMatrix),gn.setValue(H,"viewMatrix",P.matrixWorldInverse);let Gn=gn.map.cameraPosition;Gn!==void 0&&Gn.setValue(H,Ut.setFromMatrixPosition(P.matrixWorld)),X.logarithmicDepthBuffer&&gn.setValue(H,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&gn.setValue(H,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,Vr=!0,Wc=!0)}if(rt.isSkinnedMesh){gn.setOptional(H,rt,"bindMatrix"),gn.setOptional(H,rt,"bindMatrixInverse");let Gn=rt.skeleton;Gn&&(X.floatVertexTextures?(Gn.boneTexture===null&&Gn.computeBoneTexture(),gn.setValue(H,"boneTexture",Gn.boneTexture,_)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}rt.isBatchedMesh&&(gn.setOptional(H,rt,"batchingTexture"),gn.setValue(H,"batchingTexture",rt._matricesTexture,_));let Xc=tt.morphAttributes;if((Xc.position!==void 0||Xc.normal!==void 0||Xc.color!==void 0&&X.isWebGL2===!0)&&Gt.update(rt,tt,hs),(Vr||ue.receiveShadow!==rt.receiveShadow)&&(ue.receiveShadow=rt.receiveShadow,gn.setValue(H,"receiveShadow",rt.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(fs.envMap.value=Qt,fs.flipEnvMap.value=Qt.isCubeTexture&&Qt.isRenderTargetTexture===!1?-1:1),Vr&&(gn.setValue(H,"toneMappingExposure",x.toneMappingExposure),ue.needsLights&&ee(fs,Wc),Ot&&it.fog===!0&&Mt.refreshFogUniforms(fs,Ot),Mt.refreshMaterialUniforms(fs,it,et,$,Lt),ar.upload(H,Ht(ue),fs,_)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(ar.upload(H,Ht(ue),fs,_),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&gn.setValue(H,"center",rt.center),gn.setValue(H,"modelViewMatrix",rt.modelViewMatrix),gn.setValue(H,"normalMatrix",rt.normalMatrix),gn.setValue(H,"modelMatrix",rt.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let Gn=it.uniformsGroups;for(let qc=0,Gm=Gn.length;qc<Gm;qc++)if(X.isWebGL2){let qh=Gn[qc];st.update(qh,hs),st.bind(qh,hs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return hs}function ee(P,K){P.ambientLightColor.needsUpdate=K,P.lightProbe.needsUpdate=K,P.directionalLights.needsUpdate=K,P.directionalLightShadows.needsUpdate=K,P.pointLights.needsUpdate=K,P.pointLightShadows.needsUpdate=K,P.spotLights.needsUpdate=K,P.spotLightShadows.needsUpdate=K,P.rectAreaLights.needsUpdate=K,P.hemisphereLights.needsUpdate=K}function He(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(P,K,tt){B.get(P.texture).__webglTexture=K,B.get(P.depthTexture).__webglTexture=tt;let it=B.get(P);it.__hasExternalTextures=!0,it.__hasExternalTextures&&(it.__autoAllocateDepthBuffer=tt===void 0,it.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,K){let tt=B.get(P);tt.__webglFramebuffer=K,tt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(P,K=0,tt=0){w=P,A=K,T=tt;let it=!0,rt=null,Ot=!1,qt=!1;if(P){let Qt=B.get(P);Qt.__useDefaultFramebuffer!==void 0?(Z.bindFramebuffer(H.FRAMEBUFFER,null),it=!1):Qt.__webglFramebuffer===void 0?_.setupRenderTarget(P):Qt.__hasExternalTextures&&_.rebindTextures(P,B.get(P.texture).__webglTexture,B.get(P.depthTexture).__webglTexture);let ce=P.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(qt=!0);let ie=B.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ie[K])?rt=ie[K][tt]:rt=ie[K],Ot=!0):X.isWebGL2&&P.samples>0&&_.useMultisampledRTT(P)===!1?rt=B.get(P).__webglMultisampledFramebuffer:Array.isArray(ie)?rt=ie[tt]:rt=ie,E.copy(P.viewport),U.copy(P.scissor),N=P.scissorTest}else E.copy(xt).multiplyScalar(et).floor(),U.copy(mt).multiplyScalar(et).floor(),N=wt;if(Z.bindFramebuffer(H.FRAMEBUFFER,rt)&&X.drawBuffers&&it&&Z.drawBuffers(P,rt),Z.viewport(E),Z.scissor(U),Z.setScissorTest(N),Ot){let Qt=B.get(P.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+K,Qt.__webglTexture,tt)}else if(qt){let Qt=B.get(P.texture),ce=K||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Qt.__webglTexture,tt||0,ce)}D=-1},this.readRenderTargetPixels=function(P,K,tt,it,rt,Ot,qt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=B.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&qt!==void 0&&(Kt=Kt[qt]),Kt){Z.bindFramebuffer(H.FRAMEBUFFER,Kt);try{let Qt=P.texture,ce=Qt.format,ie=Qt.type;if(ce!==Xn&&G.convert(ce)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let re=ie===lo&&(ut.has("EXT_color_buffer_half_float")||X.isWebGL2&&ut.has("EXT_color_buffer_float"));if(ie!==$i&&G.convert(ie)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ie===Ti&&(X.isWebGL2||ut.has("OES_texture_float")||ut.has("WEBGL_color_buffer_float")))&&!re){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=P.width-it&&tt>=0&&tt<=P.height-rt&&H.readPixels(K,tt,it,rt,G.convert(ce),G.convert(ie),Ot)}finally{let Qt=w!==null?B.get(w).__webglFramebuffer:null;Z.bindFramebuffer(H.FRAMEBUFFER,Qt)}}},this.copyFramebufferToTexture=function(P,K,tt=0){let it=Math.pow(2,-tt),rt=Math.floor(K.image.width*it),Ot=Math.floor(K.image.height*it);_.setTexture2D(K,0),H.copyTexSubImage2D(H.TEXTURE_2D,tt,0,0,P.x,P.y,rt,Ot),Z.unbindTexture()},this.copyTextureToTexture=function(P,K,tt,it=0){let rt=K.image.width,Ot=K.image.height,qt=G.convert(tt.format),Kt=G.convert(tt.type);_.setTexture2D(tt,0),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,tt.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,tt.unpackAlignment),K.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,it,P.x,P.y,rt,Ot,qt,Kt,K.image.data):K.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,it,P.x,P.y,K.mipmaps[0].width,K.mipmaps[0].height,qt,K.mipmaps[0].data):H.texSubImage2D(H.TEXTURE_2D,it,P.x,P.y,qt,Kt,K.image),it===0&&tt.generateMipmaps&&H.generateMipmap(H.TEXTURE_2D),Z.unbindTexture()},this.copyTextureToTexture3D=function(P,K,tt,it,rt=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ot=P.max.x-P.min.x+1,qt=P.max.y-P.min.y+1,Kt=P.max.z-P.min.z+1,Qt=G.convert(it.format),ce=G.convert(it.type),ie;if(it.isData3DTexture)_.setTexture3D(it,0),ie=H.TEXTURE_3D;else if(it.isDataArrayTexture||it.isCompressedArrayTexture)_.setTexture2DArray(it,0),ie=H.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,it.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,it.unpackAlignment);let re=H.getParameter(H.UNPACK_ROW_LENGTH),Je=H.getParameter(H.UNPACK_IMAGE_HEIGHT),On=H.getParameter(H.UNPACK_SKIP_PIXELS),cn=H.getParameter(H.UNPACK_SKIP_ROWS),xi=H.getParameter(H.UNPACK_SKIP_IMAGES),Ge=tt.isCompressedTexture?tt.mipmaps[rt]:tt.image;H.pixelStorei(H.UNPACK_ROW_LENGTH,Ge.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ge.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,P.min.x),H.pixelStorei(H.UNPACK_SKIP_ROWS,P.min.y),H.pixelStorei(H.UNPACK_SKIP_IMAGES,P.min.z),tt.isDataTexture||tt.isData3DTexture?H.texSubImage3D(ie,rt,K.x,K.y,K.z,Ot,qt,Kt,Qt,ce,Ge.data):tt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),H.compressedTexSubImage3D(ie,rt,K.x,K.y,K.z,Ot,qt,Kt,Qt,Ge.data)):H.texSubImage3D(ie,rt,K.x,K.y,K.z,Ot,qt,Kt,Qt,ce,Ge),H.pixelStorei(H.UNPACK_ROW_LENGTH,re),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Je),H.pixelStorei(H.UNPACK_SKIP_PIXELS,On),H.pixelStorei(H.UNPACK_SKIP_ROWS,cn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,xi),rt===0&&it.generateMipmaps&&H.generateMipmap(ie),Z.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?_.setTextureCube(P,0):P.isData3DTexture?_.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?_.setTexture2DArray(P,0):_.setTexture2D(P,0),Z.unbindTexture()},this.resetState=function(){A=0,T=0,w=null,Z.reset(),V.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Cu?"display-p3":"srgb",e.unpackColorSpace=Me.workingColorSpace===hc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===be?bs:$d}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===bs?be:rn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Jl=class extends po{};Jl.prototype.isWebGL1Renderer=!0;var Va=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},mr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Mn=new C,Ts=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array),r=Re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},mo=class extends Cn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$s,Zr=new C,Ks=new C,Js=new C,js=new Et,$r=new Et,ap=new zt,fa=new C,Kr=new C,da=new C,hd=new Et,Ml=new Et,fd=new Et,Ga=class extends Se{constructor(t=new mo){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new Le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mr(e,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new Ts(n,3,0,!1)),$s.setAttribute("uv",new Ts(n,2,3,!1))}this.geometry=$s,this.material=t,this.center=new Et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),ap.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-Js.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;pa(fa.set(-.5,-.5,0),Js,o,Ks,i,r),pa(Kr.set(.5,-.5,0),Js,o,Ks,i,r),pa(da.set(.5,.5,0),Js,o,Ks,i,r),hd.set(0,0),Ml.set(1,0),fd.set(1,1);let a=t.ray.intersectTriangle(fa,Kr,da,!1,Zr);if(a===null&&(pa(Kr.set(-.5,.5,0),Js,o,Ks,i,r),Ml.set(0,1),a=t.ray.intersectTriangle(fa,da,Kr,!1,Zr),a===null))return;let c=t.ray.origin.distanceTo(Zr);c<t.near||c>t.far||e.push({distance:c,point:Zr.clone(),uv:En.getInterpolation(Zr,fa,Kr,da,hd,Ml,fd,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function pa(s,t,e,n,i,r){js.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?($r.x=r*js.x-i*js.y,$r.y=i*js.x+r*js.y):$r.copy(js),s.copy(t),s.x+=$r.x,s.y+=$r.y,s.applyMatrix4(ap)}var dd=new C,pd=new Pe,md=new Pe,Kv=new C,gd=new zt,ma=new C,bl=new Tn,xd=new zt,Sl=new Pi,Wa=class extends $e{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jh,this.bindMatrix=new zt,this.bindMatrixInverse=new zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new me),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ma),this.boundingBox.expandByPoint(ma)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ma),this.boundingSphere.expandByPoint(ma)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bl.copy(this.boundingSphere),bl.applyMatrix4(i),t.ray.intersectsSphere(bl)!==!1&&(xd.copy(i).invert(),Sl.copy(t.ray).applyMatrix4(xd),!(this.boundingBox!==null&&Sl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Sl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Pe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===b0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;pd.fromBufferAttribute(i.attributes.skinIndex,t),md.fromBufferAttribute(i.attributes.skinWeight,t),dd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=md.getComponent(r);if(o!==0){let a=pd.getComponent(r);gd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Kv.copy(dd).applyMatrix4(gd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}},go=class extends Se{constructor(){super(),this.isBone=!0,this.type="Bone"}},jl=class extends dn{constructor(t=null,e=1,n=1,i,r,o,a,c,l=en,h=en,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yd=new zt,Jv=new zt,Xa=class s{constructor(t=[],e=[]){this.uuid=Yn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Jv;yd.multiplyMatrices(a,e[r]),yd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new jl(e,t,t,Xn,Ti);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new go),this.bones.push(o),this.boneInverses.push(new zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},ws=class extends Ie{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qs=new zt,_d=new zt,ga=[],vd=new me,jv=new zt,Jr=new $e,jr=new Tn,fi=class extends $e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,jv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new me),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),vd.copy(t.boundingBox).applyMatrix4(Qs),this.boundingBox.union(vd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),jr.copy(t.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Qs),_d.multiplyMatrices(n,Qs),Jr.matrixWorld=_d,Jr.raycast(t,ga);for(let o=0,a=ga.length;o<a;o++){let c=ga[o];c.instanceId=r,c.object=this,e.push(c)}ga.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var xo=class extends Cn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Md=new C,bd=new C,Sd=new zt,El=new Pi,xa=new Tn,gr=class extends Se{constructor(t=new Le,e=new xo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Md.fromBufferAttribute(e,i-1),bd.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Md.distanceTo(bd);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(i),xa.radius+=r,t.ray.intersectsSphere(xa)===!1)return;Sd.copy(i).invert(),El.copy(t.ray).applyMatrix4(Sd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new C,h=new C,u=new C,f=new C,d=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let x=p,M=v-1;x<M;x+=d){let A=g.getX(x),T=g.getX(x+1);if(l.fromBufferAttribute(m,A),h.fromBufferAttribute(m,T),El.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let D=t.ray.origin.distanceTo(f);D<t.near||D>t.far||e.push({distance:D,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),v=Math.min(m.count,o.start+o.count);for(let x=p,M=v-1;x<M;x+=d){if(l.fromBufferAttribute(m,x),h.fromBufferAttribute(m,x+1),El.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let T=t.ray.origin.distanceTo(f);T<t.near||T>t.far||e.push({distance:T,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Ed=new C,Td=new C,qa=class extends gr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Ed.fromBufferAttribute(e,i),Td.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ed.distanceTo(Td);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ya=class extends gr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},ji=class extends Cn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wd=new zt,Ql=new Pi,ya=new Tn,_a=new C,As=class extends Se{constructor(t=new Le,e=new ji){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(i),ya.radius+=r,t.ray.intersectsSphere(ya)===!1)return;wd.copy(i).invert(),Ql.copy(t.ray).applyMatrix4(wd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,y=d;g<y;g++){let m=l.getX(g);_a.fromBufferAttribute(u,m),Ad(_a,m,c,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,y=d;g<y;g++)_a.fromBufferAttribute(u,g),Ad(_a,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ad(s,t,e,n,i,r,o){let a=Ql.distanceSqToPoint(s);if(a<e){let c=new C;Ql.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var di=class extends dn{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new Et:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,i=[],r=[],o=[],a=new C,c=new zt;for(let d=0;d<=t;d++){let g=d/t;i[d]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(nn(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(nn(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},yo=class extends Zn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let n=e||new Et,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tu=class extends yo{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Lu(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var va=new C,Tl=new Lu,wl=new Lu,Al=new Lu,eu=class extends Zn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(va.subVectors(i[0],i[1]).add(i[0]),l=va);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(va.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=va),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Tl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,y,m),wl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,y,m),Al.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Tl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),wl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Al.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Tl.calc(c),wl.calc(c),Al.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Qv(s,t){let e=1-s;return e*e*t}function t1(s,t){return 2*(1-s)*s*t}function e1(s,t){return s*s*t}function ro(s,t,e,n){return Qv(s,t)+t1(s,e)+e1(s,n)}function n1(s,t){let e=1-s;return e*e*e*t}function i1(s,t){let e=1-s;return 3*e*e*s*t}function s1(s,t){return 3*(1-s)*s*s*t}function r1(s,t){return s*s*s*t}function oo(s,t,e,n,i){return n1(s,t)+i1(s,e)+s1(s,n)+r1(s,i)}var Za=class extends Zn{constructor(t=new Et,e=new Et,n=new Et,i=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Et){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(t,i.x,r.x,o.x,a.x),oo(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nu=class extends Zn{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(t,i.x,r.x,o.x,a.x),oo(t,i.y,r.y,o.y,a.y),oo(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$a=class extends Zn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},iu=class extends Zn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends Zn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ro(t,i.x,r.x,o.x),ro(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},su=class extends Zn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ro(t,i.x,r.x,o.x),ro(t,i.y,r.y,o.y),ro(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Rd(a,c.x,l.x,h.x,u.x),Rd(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Et().fromArray(i))}return this}},ru=Object.freeze({__proto__:null,ArcCurve:tu,CatmullRomCurve3:eu,CubicBezierCurve:Za,CubicBezierCurve3:nu,EllipseCurve:yo,LineCurve:$a,LineCurve3:iu,QuadraticBezierCurve:Ka,QuadraticBezierCurve3:su,SplineCurve:Ja}),ou=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ru[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ru[i.type]().fromJSON(i))}return this}},ja=class extends ou{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $a(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Ka(this.currentPoint.clone(),new Et(t,e),new Et(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Za(this.currentPoint.clone(),new Et(t,e),new Et(n,i),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ja(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new yo(t,e,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var kn=class s extends Le{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new C,h=new Et;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$n=class s extends Le{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,y=[],m=n/2,p=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(d,2));function v(){let M=new C,A=new C,T=0,w=(e-t)/n;for(let D=0;D<=r;D++){let S=[],E=D/r,U=E*(e-t)+t;for(let N=0;N<=i;N++){let k=N/i,L=k*c+a,z=Math.sin(L),$=Math.cos(L);A.x=U*z,A.y=-E*n+m,A.z=U*$,u.push(A.x,A.y,A.z),M.set(z,w,$).normalize(),f.push(M.x,M.y,M.z),d.push(k,1-E),S.push(g++)}y.push(S)}for(let D=0;D<i;D++)for(let S=0;S<r;S++){let E=y[S][D],U=y[S+1][D],N=y[S+1][D+1],k=y[S][D+1];h.push(E,U,k),h.push(U,N,k),T+=6}l.addGroup(p,T,0),p+=T}function x(M){let A=g,T=new Et,w=new C,D=0,S=M===!0?t:e,E=M===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*E,0),f.push(0,E,0),d.push(.5,.5),g++;let U=g;for(let N=0;N<=i;N++){let L=N/i*c+a,z=Math.cos(L),$=Math.sin(L);w.x=S*$,w.y=m*E,w.z=S*z,u.push(w.x,w.y,w.z),f.push(0,E,0),T.x=z*.5+.5,T.y=$*.5*E+.5,d.push(T.x,T.y),g++}for(let N=0;N<i;N++){let k=A+N,L=U+N;M===!0?h.push(L,L+1,k):h.push(L+1,L,k),D+=3}l.addGroup(p,D,M===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},si=class s extends $n{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qa=class s extends Le{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let x=new C,M=new C,A=new C;for(let T=0;T<e.length;T+=3)d(e[T+0],x),d(e[T+1],M),d(e[T+2],A),c(x,M,A,v)}function c(v,x,M,A){let T=A+1,w=[];for(let D=0;D<=T;D++){w[D]=[];let S=v.clone().lerp(M,D/T),E=x.clone().lerp(M,D/T),U=T-D;for(let N=0;N<=U;N++)N===0&&D===T?w[D][N]=S:w[D][N]=S.clone().lerp(E,N/U)}for(let D=0;D<T;D++)for(let S=0;S<2*(T-D)-1;S++){let E=Math.floor(S/2);S%2===0?(f(w[D][E+1]),f(w[D+1][E]),f(w[D][E])):(f(w[D][E+1]),f(w[D+1][E+1]),f(w[D+1][E]))}}function l(v){let x=new C;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(v),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){let v=new C;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let M=m(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;o.push(M,1-A)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let x=o[v+0],M=o[v+2],A=o[v+4],T=Math.max(x,M,A),w=Math.min(x,M,A);T>.9&&w<.1&&(x<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,x){let M=v*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function g(){let v=new C,x=new C,M=new C,A=new C,T=new Et,w=new Et,D=new Et;for(let S=0,E=0;S<r.length;S+=9,E+=6){v.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),T.set(o[E+0],o[E+1]),w.set(o[E+2],o[E+3]),D.set(o[E+4],o[E+5]),A.copy(v).add(x).add(M).divideScalar(3);let U=m(A);y(T,E+0,v,U),y(w,E+2,x,U),y(D,E+4,M,U)}}function y(v,x,M,A){A<0&&v.x===1&&(o[x]=v.x-1),M.x===0&&M.z===0&&(o[x]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var ri=class extends ja{constructor(t){super(t),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ja().fromJSON(i))}return this}},o1={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=cp(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=h1(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let g=e;g<i;g+=e)u=s[g],f=s[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return _o(r,o,e,a,c,d,0),o}};function cp(s,t,e,n,i){let r,o;if(i===b1(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Cd(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Cd(r,s[r],s[r+1],o);return o&&dc(o,o.next)&&(Mo(o),o=o.next),o}function Rs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(dc(e,e.next)||We(e.prev,e,e.next)===0)){if(Mo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _o(s,t,e,n,i,r,o){if(!s)return;!o&&r&&g1(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?c1(s,n,i,r):a1(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),Mo(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=l1(Rs(s),t,e),_o(s,t,e,n,i,r,2)):o===2&&u1(s,t,e,n,i,r):_o(Rs(s),t,e,n,i,r,1);break}}}function a1(s){let t=s.prev,e=s,n=s.next;if(We(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=i>r?i>o?i:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&sr(i,a,r,c,o,l,g.x,g.y)&&We(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function c1(s,t,e,n){let i=s.prev,r=s,o=s.next;if(We(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,y=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,p=au(d,g,t,e,n),v=au(y,m,t,e,n),x=s.prevZ,M=s.nextZ;for(;x&&x.z>=p&&M&&M.z<=v;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&sr(a,h,c,u,l,f,x.x,x.y)&&We(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=y&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&sr(a,h,c,u,l,f,M.x,M.y)&&We(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&sr(a,h,c,u,l,f,x.x,x.y)&&We(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=y&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&sr(a,h,c,u,l,f,M.x,M.y)&&We(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function l1(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!dc(i,r)&&lp(i,n,n.next,r)&&vo(i,r)&&vo(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Mo(n),Mo(n.next),n=s=r),n=n.next}while(n!==s);return Rs(n)}function u1(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_1(o,a)){let c=up(o,a);o=Rs(o,o.next),c=Rs(c,c.next),_o(o,t,e,n,i,r,0),_o(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function h1(s,t,e,n){let i=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=cp(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(y1(l));for(i.sort(f1),r=0;r<i.length;r++)e=d1(i[r],e);return e}function f1(s,t){return s.x-t.x}function d1(s,t){let e=p1(s,t);if(!e)return t;let n=up(e,s);return Rs(n,n.next),Rs(e,e.next)}function p1(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&sr(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),vo(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&m1(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function m1(s,t){return We(s.prev,s,t.prev)<0&&We(t.next,s,s.next)<0}function g1(s,t,e,n){let i=s;do i.z===0&&(i.z=au(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,x1(i)}function x1(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function au(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function y1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function sr(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function _1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!v1(s,t)&&(vo(s,t)&&vo(t,s)&&M1(s,t)&&(We(s.prev,s,t.prev)||We(s,t.prev,t))||dc(s,t)&&We(s.prev,s,s.next)>0&&We(t.prev,t,t.next)>0)}function We(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function dc(s,t){return s.x===t.x&&s.y===t.y}function lp(s,t,e,n){let i=ba(We(s,t,e)),r=ba(We(s,t,n)),o=ba(We(e,n,s)),a=ba(We(e,n,t));return!!(i!==r&&o!==a||i===0&&Ma(s,e,t)||r===0&&Ma(s,n,t)||o===0&&Ma(e,s,n)||a===0&&Ma(e,t,n))}function Ma(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ba(s){return s>0?1:s<0?-1:0}function v1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&lp(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function vo(s,t){return We(s.prev,s,s.next)<0?We(s,t,s.next)>=0&&We(s,s.prev,t)>=0:We(s,t,s.prev)<0||We(s,s.next,t)<0}function M1(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function up(s,t){let e=new cu(s.i,s.x,s.y),n=new cu(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cd(s,t,e,n){let i=new cu(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Mo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function cu(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function b1(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Ki=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Pd(t),Id(n,t);let o=t.length;e.forEach(Pd);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Id(n,e[c]);let a=o1.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Pd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Id(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var bo=class s extends Le{constructor(t=new ri([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new de(i,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:S1,x,M=!1,A,T,w,D;p&&(x=p.getSpacedPoints(h),M=!0,f=!1,A=p.computeFrenetFrames(h,!1),T=new C,w=new C,D=new C),f||(m=0,d=0,g=0,y=0);let S=a.extractPoints(l),E=S.shape,U=S.holes;if(!Ki.isClockWise(E)){E=E.reverse();for(let H=0,bt=U.length;H<bt;H++){let ut=U[H];Ki.isClockWise(ut)&&(U[H]=ut.reverse())}}let k=Ki.triangulateShape(E,U),L=E;for(let H=0,bt=U.length;H<bt;H++){let ut=U[H];E=E.concat(ut)}function z(H,bt,ut){return bt||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(bt,ut)}let $=E.length,et=k.length;function at(H,bt,ut){let X,Z,St,B=H.x-bt.x,_=H.y-bt.y,b=ut.x-H.x,F=ut.y-H.y,W=B*B+_*_,Y=B*F-_*b;if(Math.abs(Y)>Number.EPSILON){let J=Math.sqrt(W),At=Math.sqrt(b*b+F*F),Mt=bt.x-_/J,It=bt.y+B/J,pt=ut.x-F/At,Tt=ut.y+b/At,ht=((pt-Mt)*F-(Tt-It)*b)/(B*F-_*b);X=Mt+B*ht-H.x,Z=It+_*ht-H.y;let Ft=X*X+Z*Z;if(Ft<=2)return new Et(X,Z);St=Math.sqrt(Ft/2)}else{let J=!1;B>Number.EPSILON?b>Number.EPSILON&&(J=!0):B<-Number.EPSILON?b<-Number.EPSILON&&(J=!0):Math.sign(_)===Math.sign(F)&&(J=!0),J?(X=-_,Z=B,St=Math.sqrt(W)):(X=B,Z=_,St=Math.sqrt(W/2))}return new Et(X/St,Z/St)}let nt=[];for(let H=0,bt=L.length,ut=bt-1,X=H+1;H<bt;H++,ut++,X++)ut===bt&&(ut=0),X===bt&&(X=0),nt[H]=at(L[H],L[ut],L[X]);let xt=[],mt,wt=nt.concat();for(let H=0,bt=U.length;H<bt;H++){let ut=U[H];mt=[];for(let X=0,Z=ut.length,St=Z-1,B=X+1;X<Z;X++,St++,B++)St===Z&&(St=0),B===Z&&(B=0),mt[X]=at(ut[X],ut[St],ut[B]);xt.push(mt),wt=wt.concat(mt)}for(let H=0;H<m;H++){let bt=H/m,ut=d*Math.cos(bt*Math.PI/2),X=g*Math.sin(bt*Math.PI/2)+y;for(let Z=0,St=L.length;Z<St;Z++){let B=z(L[Z],nt[Z],X);Dt(B.x,B.y,-ut)}for(let Z=0,St=U.length;Z<St;Z++){let B=U[Z];mt=xt[Z];for(let _=0,b=B.length;_<b;_++){let F=z(B[_],mt[_],X);Dt(F.x,F.y,-ut)}}}let ot=g+y;for(let H=0;H<$;H++){let bt=f?z(E[H],wt[H],ot):E[H];M?(w.copy(A.normals[0]).multiplyScalar(bt.x),T.copy(A.binormals[0]).multiplyScalar(bt.y),D.copy(x[0]).add(w).add(T),Dt(D.x,D.y,D.z)):Dt(bt.x,bt.y,0)}for(let H=1;H<=h;H++)for(let bt=0;bt<$;bt++){let ut=f?z(E[bt],wt[bt],ot):E[bt];M?(w.copy(A.normals[H]).multiplyScalar(ut.x),T.copy(A.binormals[H]).multiplyScalar(ut.y),D.copy(x[H]).add(w).add(T),Dt(D.x,D.y,D.z)):Dt(ut.x,ut.y,u/h*H)}for(let H=m-1;H>=0;H--){let bt=H/m,ut=d*Math.cos(bt*Math.PI/2),X=g*Math.sin(bt*Math.PI/2)+y;for(let Z=0,St=L.length;Z<St;Z++){let B=z(L[Z],nt[Z],X);Dt(B.x,B.y,u+ut)}for(let Z=0,St=U.length;Z<St;Z++){let B=U[Z];mt=xt[Z];for(let _=0,b=B.length;_<b;_++){let F=z(B[_],mt[_],X);M?Dt(F.x,F.y+x[h-1].y,x[h-1].x+ut):Dt(F.x,F.y,u+ut)}}}dt(),Ct();function dt(){let H=i.length/3;if(f){let bt=0,ut=$*bt;for(let X=0;X<et;X++){let Z=k[X];Pt(Z[2]+ut,Z[1]+ut,Z[0]+ut)}bt=h+m*2,ut=$*bt;for(let X=0;X<et;X++){let Z=k[X];Pt(Z[0]+ut,Z[1]+ut,Z[2]+ut)}}else{for(let bt=0;bt<et;bt++){let ut=k[bt];Pt(ut[2],ut[1],ut[0])}for(let bt=0;bt<et;bt++){let ut=k[bt];Pt(ut[0]+$*h,ut[1]+$*h,ut[2]+$*h)}}n.addGroup(H,i.length/3-H,0)}function Ct(){let H=i.length/3,bt=0;Lt(L,bt),bt+=L.length;for(let ut=0,X=U.length;ut<X;ut++){let Z=U[ut];Lt(Z,bt),bt+=Z.length}n.addGroup(H,i.length/3-H,1)}function Lt(H,bt){let ut=H.length;for(;--ut>=0;){let X=ut,Z=ut-1;Z<0&&(Z=H.length-1);for(let St=0,B=h+m*2;St<B;St++){let _=$*St,b=$*(St+1),F=bt+X+_,W=bt+Z+_,Y=bt+Z+b,J=bt+X+b;Ut(F,W,Y,J)}}}function Dt(H,bt,ut){c.push(H),c.push(bt),c.push(ut)}function Pt(H,bt,ut){vt(H),vt(bt),vt(ut);let X=i.length/3,Z=v.generateTopUV(n,i,X-3,X-2,X-1);kt(Z[0]),kt(Z[1]),kt(Z[2])}function Ut(H,bt,ut,X){vt(H),vt(bt),vt(X),vt(bt),vt(ut),vt(X);let Z=i.length/3,St=v.generateSideWallUV(n,i,Z-6,Z-3,Z-2,Z-1);kt(St[0]),kt(St[1]),kt(St[3]),kt(St[1]),kt(St[2]),kt(St[3])}function vt(H){i.push(c[H*3+0]),i.push(c[H*3+1]),i.push(c[H*3+2])}function kt(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return E1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ru[i.type]().fromJSON(i)),new s(n,t.options)}},S1={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new Et(r,o),new Et(a,c),new Et(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Et(o,1-c),new Et(l,1-u),new Et(f,1-g),new Et(y,1-p)]:[new Et(a,1-c),new Et(h,1-u),new Et(d,1-g),new Et(m,1-p)]}};function E1(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Cs=class s extends Qa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},tc=class s extends Qa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var xr=class s extends Le{constructor(t=new ri([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new de(i,3)),this.setAttribute("normal",new de(r,3)),this.setAttribute("uv",new de(o,2));function l(h){let u=i.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;Ki.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];Ki.isClockWise(v)===!0&&(g[m]=v.reverse())}let y=Ki.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];d=d.concat(v)}for(let m=0,p=d.length;m<p;m++){let v=d[m];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=y.length;m<p;m++){let v=y[m],x=v[0]+u,M=v[1]+u,A=v[2]+u;n.push(x,M,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return T1(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function T1(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var we=class s extends Le{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new C,f=new C,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let v=[],x=p/n,M=0;p===0&&o===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let A=0;A<=e;A++){let T=A/e;u.x=-t*Math.cos(i+T*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+T*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(T+M,1-x),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let x=h[p][v+1],M=h[p][v],A=h[p+1][v],T=h[p+1][v+1];(p!==0||o>0)&&d.push(x,M,T),(p!==n-1||c<Math.PI)&&d.push(M,A,T)}this.setIndex(d),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(y,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var wn=class s extends Le{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new C,u=new C,f=new C;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let y=g/i*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let y=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,v=(i+1)*d+g;o.push(y,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var In=class extends Cn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kd,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Kn=class extends In{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Sa(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function w1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function A1(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Ld(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let c=0;c!==t;++c)i[o++]=s[a+c]}return i}function hp(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}var Qi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lu=class extends Qi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tr,endingEnd:tr}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case er:r=t,a=2*e-n;break;case Aa:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case er:o=t,c=2*n-e;break;case Aa:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,v=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*y+.5*g,M=d*m-d*y;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+v*o[l+A]+x*o[c+A]+M*o[u+A];return r}},ec=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},uu=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Jn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sa(e,this.TimeBufferType),this.values=Sa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sa(t.times,Array),values:Sa(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new uu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case hr:e=this.InterpolantFactoryMethodDiscrete;break;case Ss:e=this.InterpolantFactoryMethodLinear;break;case jc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return Ss;case this.InterpolantFactoryMethodSmooth:return jc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&w1(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===jc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[f+g]||y!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Ss;var ts=class extends Jn{};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=hr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends Jn{};nc.prototype.ValueTypeName="color";var Li=class extends Jn{};Li.prototype.ValueTypeName="number";var hu=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Fe.slerpFlat(r,0,o,l-a,o,l,c);return r}},pi=class extends Jn{InterpolantFactoryMethodLinear(t){return new hu(this.times,this.values,this.getValueSize(),t)}};pi.prototype.ValueTypeName="quaternion";pi.prototype.DefaultInterpolation=Ss;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Jn{};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=hr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Jn{};Di.prototype.ValueTypeName="vector";var yr=class{constructor(t,e=-1,n,i=Ru){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Yn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(C1(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Jn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=A1(c);c=Ld(c,1,h),l=Ld(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Li(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,y){if(d.length!==0){let m=[],p=[];hp(d,m,p,g),m.length!==0&&y.push(new u(f,m,p))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let y=0;y<f[g].morphTargets.length;y++)d[f[g].morphTargets[y]]=-1;for(let y in d){let m=[],p=[];for(let v=0;v!==f[g].morphTargets.length;++v){let x=f[g];m.push(x.time),p.push(x.morphTarget===y?1:0)}i.push(new Li(".morphTargetInfluence["+y+"]",m,p))}c=d.length*o}else{let d=".bones["+e[u].name+"]";n(Di,d+".position",f,"pos",i),n(pi,d+".quaternion",f,"rot",i),n(Di,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function R1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Li;case"vector":case"vector2":case"vector3":case"vector4":return Di;case"color":return nc;case"quaternion":return pi;case"bool":case"boolean":return ts;case"string":return es}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function C1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=R1(s.type);if(s.times===void 0){let e=[],n=[];hp(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var qi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},fu=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},P1=new fu,Ni=class{constructor(t){this.manager=t!==void 0?t:P1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ni.DEFAULT_MATERIAL_NAME="__DEFAULT";var Si={},du=class extends Error{constructor(t,e){super(t),this.response=e}},So=class extends Ni{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=qi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Si[t]!==void 0){Si[t].push({onLoad:e,onProgress:n,onError:i});return}Si[t]=[],Si[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Si[t],u=l.body.getReader(),f=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),d=f?parseInt(f):0,g=d!==0,y=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:x,value:M})=>{if(x)p.close();else{y+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:d});for(let T=0,w=h.length;T<w;T++){let D=h[T];D.onProgress&&D.onProgress(A)}p.enqueue(M),v()}})}}});return new Response(m)}else throw new du(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{qi.add(t,l);let h=Si[t];delete Si[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Si[t];if(h===void 0)throw this.manager.itemError(t),l;delete Si[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var pu=class extends Ni{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=qi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=uo("img");function c(){h(),qi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var ic=class extends Ni{constructor(t){super(t)}load(t,e,n,i){let r=new dn,o=new pu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},_r=class extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},sc=class extends _r{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Rl=new zt,Dd=new C,Nd=new C,Eo=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fo,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Dd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dd),Nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nd),e.updateMatrixWorld(),Rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},mu=class extends Eo{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=fr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},rc=class extends _r{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new mu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ud=new zt,Qr=new C,Cl=new C,gu=class extends Eo{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Et(4,2),this._viewportCount=6,this._viewports=[new Pe(2,1,1,1),new Pe(0,1,1,1),new Pe(3,1,1,1),new Pe(1,1,1,1),new Pe(3,0,1,1),new Pe(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Qr),Cl.copy(n.position),Cl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Cl),n.updateMatrixWorld(),i.makeTranslation(-Qr.x,-Qr.y,-Qr.z),Ud.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ud)}},Ln=class extends _r{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new gu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},xu=class extends Eo{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vr=class extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new xu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ns=class{static decodeText(t){if(typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var oc=class extends Ni{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=qi.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return qi.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),qi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});qi.add(t,c),r.manager.itemStart(t)}};var yu=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,o;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=e*this._origIndex;this._mixBufferRegion(n,i,c,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,o=i;r!==o;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){Fe.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let o=this._workIndex*r;Fe.multiplyQuaternionsFlat(t,o,t,e,t,n),Fe.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=e+a;t[c]=t[c]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let o=0;o!==r;++o){let a=e+o;t[a]=t[a]+t[n+o]*i}}},Du="\\[\\]\\.:\\/",I1=new RegExp("["+Du+"]","g"),Nu="[^"+Du+"]",L1="[^"+Du.replace("\\.","")+"]",D1=/((?:WC+[\/:])*)/.source.replace("WC",Nu),N1=/(WCOD+)?/.source.replace("WCOD",L1),U1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nu),O1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nu),F1=new RegExp("^"+D1+N1+U1+O1+"$"),B1=["material","materials","bones","map"],_u=class{constructor(t,e,n){let i=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(I1,"")}static parseTrackName(t){let e=F1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);B1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=_u;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vu=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,o=r.length,a=new Array(o),c={endingStart:tr,endingEnd:tr};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=I0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){let i=this._clip.duration,r=t._clip.duration,o=r/i,a=i/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=t/o,l[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let c=(t-r)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case D0:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Ru:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,o=n===L0;if(t===0)return r===-1?i:o&&(r&1)===1?e-i:i;if(n===Au){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){let a=Math.floor(i/e);i-=e*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){let l=t<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=er,i.endingEnd=er):(t?i.endingStart=this.zeroSlopeAtStart?er:tr:i.endingStart=Aa,e?i.endingEnd=this.zeroSlopeAtEnd?er:tr:i.endingEnd=Aa)}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=e,a[1]=r+t,c[1]=n,this}},z1=new Float32Array(1),ac=class extends Ri{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,o=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let f=i[u],d=f.name,g=h[d];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,d));continue}let y=e&&e._propertyBindings[u].binding.parsedPath;g=new yu(Ce.create(n,d,y),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,d),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=t._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),t._byClipCacheIndex=null;let u=a.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new ec(new Float32Array(2),new Float32Array(2),1,z1),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,o=typeof t=="string"?yr.findByName(i,t):t,a=o!==null?o.uuid:t,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Ru),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new vu(this,o,e,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?yr.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(i,t,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var cc=class{constructor(t,e,n=0,i=1/0){this.ray=new Pi(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Mu(t,this,n,e),n.sort(Od),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Mu(t[i],this,n,e);return n.sort(Od),n}};function Od(s,t){return s.distance-t.distance}function Mu(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){let i=s.children;for(let r=0,o=i.length;r<o;r++)Mu(i[r],t,e,!0)}}var Fd=new C,Ea=new C,vn=class{constructor(t=new C,e=new C){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Fd.subVectors(t,this.start),Ea.subVectors(this.end,this.start);let n=Ea.dot(Ea),r=Ea.dot(Fd)/n;return e&&(r=nn(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bu);var wo=new C;function jn(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;wo.copy(t),wo[n]=0,wo.normalize();let l=.5*o/(o+a),h=1-wo.angleTo(s)/c;return Math.sign(wo[e])===1?h*l:a/(o+a)+l+l*(1-h)}var pc=class extends Pn{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new C,c=new C,l=new C(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new C,y=.5/i;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=jn(g,c,"z","y",r,n),f[p+1]=1-jn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),f[p+0]=1-jn(g,c,"z","y",r,n),f[p+1]=1-jn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),f[p+0]=1-jn(g,c,"x","z",r,t),f[p+1]=jn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[p+0]=1-jn(g,c,"x","z",r,t),f[p+1]=1-jn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[p+0]=1-jn(g,c,"x","y",r,t),f[p+1]=1-jn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),f[p+0]=jn(g,c,"x","y",r,t),f[p+1]=1-jn(g,c,"y","x",r,e);break}}};function Ui(s=1){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function H1(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}function Ps(s,t=[1,1]){let e=new di(s);return e.colorSpace=be,e.wrapS=e.wrapT=Ai,e.repeat.set(...t),e.anisotropy=8,e}function fp({count:s=8,colors:t=["#b98a55","#7a5230"],seed:e=1,knots:n=.5,size:i=1024,joints:r=!0,tint:o=.6}={}){let[a,c]=H1(i,i),l=Ui(e),h=i/s,[u,f]=[new Vt(t[0]),new Vt(t[1])];for(let d=0;d<s;d++){let g=d*h,y=-l()*i;for(;y<i;){let m=r?i*(.45+l()*.6):i*2;r||(y=0);let p=u.clone().lerp(f,l()*o);c.fillStyle=`#${p.getHexString()}`,c.fillRect(y,g,m,h);for(let v=0;v<14;v++){let x=g+l()*h,M=1+l()*3,A=.004+l()*.01,T=l()*6;c.strokeStyle=`rgba(60,35,15,${.06+l()*.12})`,c.lineWidth=.6+l()*1.6,c.beginPath();for(let w=y;w<=y+m;w+=8)c.lineTo(w,x+Math.sin(w*A+T)*M);c.stroke()}if(l()<n){let v=y+l()*m,x=g+h*(.3+l()*.4),M=3+l()*6,A=c.createRadialGradient(v,x,0,v,x,M*2.2);A.addColorStop(0,"rgba(50,25,10,0.85)"),A.addColorStop(.4,"rgba(70,40,15,0.5)"),A.addColorStop(1,"rgba(70,40,15,0)"),c.fillStyle=A,c.beginPath(),c.ellipse(v,x,M*2.6,M*1.3,0,0,7),c.fill()}r&&(c.fillStyle="rgba(30,15,5,0.7)",c.fillRect(y,g,2,h)),y+=m}c.fillStyle="rgba(25,12,4,0.75)",c.fillRect(0,g,i,2.5),c.fillStyle="rgba(255,230,190,0.08)",c.fillRect(0,g+2.5,i,2)}return a}function Ao(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}var k1=s=>(s.wrapS=s.wrapT=_n,s);function Uu(){let[s,t]=Ao(512,512),e=Ui(11);t.fillStyle="#c9bca4",t.fillRect(0,0,512,512);for(let n=0;n<9e3;n++){let i=e();t.fillStyle=i<.5?`rgba(255,248,230,${.05+e()*.12})`:`rgba(110,95,70,${.04+e()*.1})`,t.fillRect(e()*512,e()*512,1.5+e()*2.5,1.5+e()*2.5)}return Ps(s)}var Ou=()=>Ps(fp({count:10,colors:["#9a6a3c","#5e3d22"],seed:7,knots:.25,size:512,tint:.8}));function dp(){let[s,t]=Ao(512,512);t.fillStyle="#f1ead9",t.beginPath(),t.arc(256,256,256,0,7),t.fill(),t.strokeStyle="#2a2018",t.lineWidth=5,t.beginPath(),t.arc(256,256,236,0,7),t.stroke(),t.fillStyle="#1c1612",t.font="bold 62px Georgia, serif",t.textAlign="center",t.textBaseline="middle";for(let e=1;e<=12;e++){let n=e/12*Math.PI*2;t.fillText(String(e),256+Math.sin(n)*186,256-Math.cos(n)*186)}for(let e=0;e<60;e++){let n=e/60*Math.PI*2,i=e%5?226:218;t.lineWidth=e%5?2:5,t.beginPath(),t.moveTo(256+Math.sin(n)*i,256-Math.cos(n)*i),t.lineTo(256+Math.sin(n)*234,256-Math.cos(n)*234),t.stroke()}return k1(Ps(s))}function pp(){let[s,t]=Ao(128,128);t.fillStyle="#d9b77c",t.fillRect(0,0,128,128),t.strokeStyle="rgba(120,84,40,0.55)",t.lineWidth=2;for(let e=-128;e<256;e+=10)t.beginPath(),t.moveTo(e,0),t.lineTo(e+128,128),t.stroke(),t.beginPath(),t.moveTo(e+128,0),t.lineTo(e,128),t.stroke();t.strokeStyle="rgba(255,240,200,0.35)";for(let e=0;e<128;e+=10)t.beginPath(),t.moveTo(0,e),t.lineTo(128,e),t.stroke();return Ps(s)}function mp(){let[s,t]=Ao(64,256);t.fillStyle="#c9c6b8",t.fillRect(0,0,64,256);for(let e=0;e<256;e+=8)t.fillStyle="rgba(70,66,56,0.28)",t.fillRect(0,e+6,64,2),t.fillStyle="rgba(255,255,250,0.2)",t.fillRect(0,e,64,2);return Ps(s)}function gp(){let[s,t]=Ao(64,64);for(let e=0;e<4;e++)for(let n=0;n<4;n++)t.fillStyle=(e+n)%2?"#f4f1e6":"#5c8a5a",t.fillRect(e*16,n*16,16,16);return Ps(s)}var V1="mp_livingroom",G1="The Living Room",jt=-4.1,De=4.1,Ee=-2.8,oe=3.3,ke=.1,xe={x0:.7,x1:De,z0:Ee-ke,z1:.1},le={x0:-1.2,x1:.3,h:2.05},ft={x0:-1.3,x1:1.4,z0:-5.9,z1:Ee-ke,floor:-.18,ceil:2.2},Bt={x:.3,z0:-3.85,z1:Ee-ke,rise:.19,run:.26,n:9,ceil:3.7},Zt={z0:-1.15,z1:oe-.45,sill:.55,head:2.1,deep:.4},ai={x0:jt+.22,x1:jt+.62,sill:.55,head:2.1},Nn=Bt.z0,Fi={x0:.7+ke,x1:De+2.6,z0:Ee,z1:.1-ke,floor:0,ceil:2.4,head:2.1,open:[De-1.45,De-.2]},is={x0:ft.x1+ke,x1:7.4,z0:-8.9,z1:Bt.z0-ke,floor:ft.floor,ceil:ft.floor+2.45,head:ft.floor+2.05,open:[-5.6,-4.15]},Sr=2.4,Oi=3.45,Dn=-1.5,Is=3.1,Ro=3.3,xp=.14,W1={x0:jt,x1:De,z0:ft.z0,z1:oe},gc=[-.5,.7,0],X1=[{name:"tree",label:"\u{1F384} Christmas tree",x:-1.6,y:1.5,z:-1.9,yaw:-Math.PI*.75},{name:"door",label:"\u{1F6AA} Sliding door",x:De-.6,y:1.3,z:1.7,yaw:Math.PI/2}],mc=s=>s<=Dn?Oi:Sr+(Oi-Sr)*(oe-s)/(oe-Dn),q1=(s,t)=>t>=ft.z1?mc(Math.min(t,oe)):s>=Bt.x&&t>=Bt.z0?Bt.ceil:ft.ceil,Co=(s,t)=>t<Nn?ft.floor:0,yp=[{x0:jt,x1:ft.x0,z0:ft.z0,z1:Ee},{x0:ft.x0,x1:le.x0,z0:ft.z1,z1:Ee},{x0:le.x1,x1:xe.x0,z0:ft.z1,z1:Ee},{...xe},{x0:ft.x1,x1:De,z0:ft.z0,z1:Bt.z0},{x0:Bt.x+Bt.n*Bt.run,x1:De,z0:Bt.z0,z1:Bt.z1}],Y1={rooms:[{name:"Living room",color:"#d9cdb6",pts:[[jt,Ee],[xe.x0,Ee],[xe.x0,xe.z1],[De,xe.z1],[De,oe],[jt,oe]]},{name:"Mudroom (one step down)",color:"#b08a5e",pts:[[ft.x0,ft.z0],[ft.x1,ft.z0],[ft.x1,Nn],[ft.x0,Nn]]},{name:"Landing",color:"#d9cdb6",pts:[[ft.x0,Nn],[Bt.x,Nn],[Bt.x,ft.z1],[ft.x0,ft.z1]]},{name:"Kitchen (look in only)",color:"#8f8676",pts:[[Fi.x0,Fi.z0],[De,Fi.z0],[De,Fi.z1],[Fi.x0,Fi.z1]]},{name:"Dining room (look in only)",color:"#8f8676",pts:[[is.x0,ft.z0],[De,ft.z0],[De,is.z1],[is.x0,is.z1]]},{name:"Stairs",color:"#cfc6b3",pts:[[Bt.x,Bt.z0],[Bt.x+Bt.n*Bt.run,Bt.z0],[Bt.x+Bt.n*Bt.run,Bt.z1],[Bt.x,Bt.z1]]},{name:"Doorway",color:"#d9cdb6",pts:[[le.x0,ft.z1],[le.x1,ft.z1],[le.x1,Ee],[le.x0,Ee]]}],labels:[["Toy Alley",jt+.37,1.2,!0],["TV wall",xe.x0+.5,-1.3,!0],["Mudroom",-.5,-5],["Landing",-.5,-3.4],["Stairs \u2197",1.5,-3.4],["Kitchen (Y)",2.3,-1.4],["Dining room (X) \u2192",2.6,-4.9],["Sliding door",De+.25,1.4,!0],["Bay window",jt-.25,0,!0],["Gallery wall",-.3,oe+.25],["Front doors",ft.x0-.25,-5,!0]],origin:[jt,Ee]};function _p(s){let t=[],e=(R,O={})=>new In({color:R,roughness:.85,metalness:0,...O}),n=(R,O=2)=>new In({color:R,emissive:R,emissiveIntensity:O});function i(R,O,G=0,V=0,st=0,q=s,{cast:lt=!0,receive:j=!0}={}){let I=new $e(R,O);return I.position.set(G,V,st),I.castShadow=lt,I.receiveShadow=j,q.add(I),I}let r=(R,O,G,V,st,q,lt,j=s,I)=>i(new Pn(R,O,G),V,st,q,lt,j,I),o=(R,O,G,V,st,q,lt,j=s,I)=>r(R,O,G,V,st,q+O/2,lt,j,I),a=(R,O,G,V,st,q,lt,j,I=.05)=>i(new pc(R,O,G,3,Math.min(I,R/2-.001,O/2-.001,G/2-.001)),V,st,q+O/2,lt,j),c=(R,O,G,V,st,q,lt,j,I=16,Q)=>i(new $n(R,O,G,I),V,st,q+G/2,lt,j,Q),l=(R,O,G=0,V=0)=>{let st=new fe;return st.position.set(R,V,O),st.rotation.y=G,s.add(st),st},h=Ui(27),u={cast:!1},f=[],d=[],g=[],y=!1,m=new zt,p=new C;function v(R,O){return m.copy(R.at.matrixWorld).invert(),R.boxes.push({b:O,corners:[[O.x0,O.z0],[O.x1,O.z0],[O.x0,O.z1],[O.x1,O.z1]].map(([G,V])=>p.set(G,0,V).applyMatrix4(m).clone())}),O}function x(R,O,{fly:G=!0,drive:V=!0,under:st,flat:q=!1}={}){let lt={id:g.length+1,name:R,at:O,boxes:[],gone:!1};g.push(lt),O.updateMatrixWorld(!0),lt.lift=O.position.y-Co(O.position.x,O.position.z);let j=new me().setFromObject(O);return q||j.isEmpty()?(y&&ht(lt),O):(G&&v(lt,f[f.push({x0:j.min.x,x1:j.max.x,z0:j.min.z,z1:j.max.z,y1:j.max.y,...st?{under:st}:{}})-1]),V&&v(lt,d[d.push({x0:j.min.x,x1:j.max.x,z0:j.min.z,z1:j.max.z,...st?{under:st}:{}})-1]),V&&st&&O.traverse(I=>{if(!I.isMesh||I.isInstancedMesh)return;let Q=new me().setFromObject(I);Q.min.y<Co(O.position.x,O.position.z)+.02&&Q.max.y>Co(O.position.x,O.position.z)+.04&&v(lt,d[d.push({x0:Q.min.x,x1:Q.max.x,z0:Q.min.z,z1:Q.max.z})-1])}),y&&ht(lt),O)}function M(R,O,G=e(16777215,{roughness:.7})){let V=new fi(new Pn(1,1,1),G,R.length),st=new Se,q=new Vt;return R.forEach(([lt,j,I,Q,gt,ct,_t],Wt)=>{st.position.set(Q,gt,ct),st.scale.set(lt,j,I),st.updateMatrix(),V.setMatrixAt(Wt,st.matrix),V.setColorAt(Wt,q.set(_t))}),V.castShadow=!1,V.receiveShadow=!0,O.add(V),V}let A=()=>e(4925976,{roughness:.55}),T=Uu(),w=De-jt;T.repeat.set(w,oe-ft.z1),i(new Te(w,oe-ft.z1).rotateX(-Math.PI/2),e(14274752,{map:T,roughness:1}),0,0,(oe+ft.z1)/2,s,u);let D=Uu();D.repeat.set(Bt.x-ft.x0,ft.z1-Nn),i(new Te(Bt.x-ft.x0,ft.z1-Nn).rotateX(-Math.PI/2),e(14274752,{map:D,roughness:1}),(ft.x0+Bt.x)/2,0,(Nn+ft.z1)/2,s,u);let S=e(11774098,{roughness:1}),E=Ou();E.repeat.set((ft.x1-ft.x0)/1.6,(Nn-ft.z0)/1.6),i(new Te(ft.x1-ft.x0,Nn-ft.z0).rotateX(-Math.PI/2),e(16777215,{map:E,roughness:.55}),(ft.x0+ft.x1)/2,ft.floor,(ft.z0+Nn)/2,s,u),r(Bt.x-ft.x0,-ft.floor,.02,S,(ft.x0+Bt.x)/2,ft.floor/2,Nn-.01,s,u),r(Bt.x-ft.x0,.035,.06,A(),(ft.x0+Bt.x)/2,0,Nn+.025,s,u),r(Bt.x-ft.x0,.035,.03,A(),(ft.x0+Bt.x)/2,ft.floor+.0175,Nn-.035,s,u);let U=e(15327695,{roughness:.95,side:ve}),N=e(9345712,{roughness:.95,side:ve}),k=e(4925976,{roughness:.55}),L=e(15986922,{roughness:.9,side:ve,emissive:15986662,emissiveIntensity:.3});function z(R,O,G,V,{m:st=U,y0:q=0,top:lt=null,base:j=!0}={}){let I=[0,1];lt===null&&(O-Dn)*(V-Dn)<0&&I.splice(1,0,(Dn-O)/(V-O));let Q=[],gt=[];for(let _t=0;_t<I.length-1;_t++){let Wt=R+(G-R)*I[_t],te=O+(V-O)*I[_t],$t=R+(G-R)*I[_t+1],se=O+(V-O)*I[_t+1],yt=Q.length/3;Q.push(Wt,q,te,$t,q,se,$t,lt??mc(se),se,Wt,lt??mc(te),te),gt.push(yt,yt+1,yt+2,yt,yt+2,yt+3)}let ct=new Le;if(ct.setAttribute("position",new de(Q,3)),ct.setIndex(gt),ct.computeVertexNormals(),i(ct,st,0,0,0,s,u),j){let _t=Math.hypot(G-R,V-O),Wt=r(_t,.09,.024,k,(R+G)/2,q+.045,(O+V)/2,s,u);Wt.rotation.y=Math.atan2(-(V-O),G-R)}}z(jt,oe,jt,Zt.z1),z(jt,Zt.z0,jt,Ee),z(jt,Zt.z1,jt,Zt.z0,{top:Zt.sill}),z(jt,Zt.z1,jt,Zt.z0,{y0:Zt.head,base:!1}),z(jt,Ee,le.x0,Ee),z(le.x1,Ee,xe.x0,Ee),z(le.x0,Ee,le.x1,Ee,{y0:le.h,base:!1}),z(xe.x0,Ee,xe.x0,xe.z1);{let[R,O]=Fi.open;z(xe.x0,xe.z1,R,xe.z1),z(O,xe.z1,De,xe.z1),z(R,xe.z1,O,xe.z1,{y0:Fi.head,base:!1})}z(De,xe.z1,De,oe),z(De,oe,ai.x1,oe),z(ai.x0,oe,jt,oe),z(ai.x1,oe,ai.x0,oe,{top:ai.sill}),z(ai.x1,oe,ai.x0,oe,{y0:ai.head,base:!1});{let R=new Le;R.setAttribute("position",new de([jt,Sr,oe,De,Sr,oe,De,Oi,Dn,jt,Oi,Dn,De,Oi,Ee-ke,jt,Oi,Ee-ke],3)),R.setIndex([0,1,2,0,2,3,3,2,4,3,4,5]),R.computeVertexNormals(),i(R,L,0,0,0,s,u)}for(let R of[le.x0,le.x1])r(.03,le.h-ft.floor,ke+.02,k,R+(R===le.x0?.015:-.015),(le.h+ft.floor)/2,Ee-ke/2,s,u);r(le.x1-le.x0,.03,ke+.02,k,(le.x0+le.x1)/2,le.h-.015,Ee-ke/2,s,u);for(let[R,O]of[[Ee+.012,0],[ft.z1-.012,ft.floor]]){for(let G of[le.x0-.035,le.x1+.035])r(.07,le.h+.07-O,.02,k,G,(le.h+.07+O)/2,R,s,u);r(le.x1-le.x0+.14,.07,.02,k,(le.x0+le.x1)/2,le.h+.035,R,s,u)}let $={m:N,y0:ft.floor,top:ft.ceil},et=Bt.x+Bt.n*Bt.run,at=[];z(ft.x0,ft.z1,ft.x0,ft.z0,$),z(ft.x0,ft.z0,ft.x1,ft.z0,$);{let[R,O]=is.open,G=is.head,V=ft.x1;z(V,ft.z0,V,R,$),z(V,O,V,Bt.z0,$),z(V,R,V,O,{...$,y0:G,base:!1});for(let st of[R,O])r(ke+.02,G-ft.floor,.03,k,V+ke/2,(G+ft.floor)/2,st+(st===R?.015:-.015),s,u);r(ke+.02,.03,O-R,k,V+ke/2,G-.015,(R+O)/2,s,u);for(let st of[R-.035,O+.035])r(.02,G+.07-ft.floor,.07,k,V-.012,(G+.07+ft.floor)/2,st,s,u);r(.02,.07,O-R+.14,k,V-.012,G+.035,(R+O)/2,s,u)}z(ft.x0,ft.z1,le.x0,ft.z1,$),z(le.x0,ft.z1,le.x1,ft.z1,{...$,y0:le.h,base:!1}),z(le.x1,ft.z1,et,ft.z1,{m:N,y0:0,top:Bt.ceil,base:!1});{let R=Bt,O=R.rise/R.run,G=I=>.9+(I-R.x)*O,V=is.ceil,st=Math.min(et,R.x+(V-.9)/O),q=new ri([[ft.x1,ft.floor],[et,ft.floor],[et,V],[st,V],[ft.x1,G(ft.x1)]].map(([I,Q])=>new Et(I,Q)));i(new xr(q),N,0,0,R.z0,s,u),z(ft.x1,R.z0,et,R.z0,{m:N,y0:V,top:R.ceil,base:!1});let lt=Math.hypot(st-ft.x1,(st-ft.x1)*O),j=r(lt,.04,.14,k,(ft.x1+st)/2,(G(ft.x1)+G(st))/2+.02,R.z0,s,u);j.rotation.z=Math.atan(O),at.push(ft.x1,G(ft.x1),st,V)}z(Bt.x,Bt.z0,ft.x1,Bt.z0,{m:N,y0:ft.ceil,top:Bt.ceil,base:!1}),z(Bt.x,Bt.z0,Bt.x,Bt.z1,{m:N,y0:ft.ceil,top:Bt.ceil,base:!1}),z(et,Bt.z0,et,Bt.z1,{m:e(4014930,{roughness:1,side:ve}),y0:0,top:Bt.ceil,base:!1});{let R=new ri([[ft.x0,ft.z0],[ft.x1,ft.z0],[ft.x1,Bt.z0],[Bt.x,Bt.z0],[Bt.x,ft.z1],[ft.x0,ft.z1]].map(([O,G])=>new Et(O,-G)));i(new xr(R).rotateX(-Math.PI/2),L,0,ft.ceil,0,s,u),i(new Te(et-Bt.x,Bt.z1-Bt.z0).rotateX(Math.PI/2),L,(Bt.x+et)/2,Bt.ceil,(Bt.z0+Bt.z1)/2,s,u)}for(let R of yp)d.push({...R,wall:!0});{let R=Bt,O=(R.z0+R.z1)/2,G=R.z1-R.z0;for(let q=0;q<R.n;q++){let lt=R.x+q*R.run,j=q*R.rise;r(R.run,j-ft.floor,G-.02,S,lt+R.run/2,(j+ft.floor)/2,O),f.push({x0:lt,x1:lt+R.run,z0:R.z0,z1:R.z1,y1:j,name:"stairs"})}d.push({x0:R.x,x1:et,z0:R.z0,z1:R.z1});let V=Math.hypot(ft.x1-R.x,(ft.x1-R.x)/R.run*R.rise),st=r(V,.05,.05,k,(R.x+ft.x1)/2,.85+(ft.x1-R.x)/R.run*R.rise/2,R.z0+.03,s,u);st.rotation.z=Math.atan(R.rise/R.run),o(.08,.95-ft.floor,.08,k,R.x+.04,ft.floor,R.z0+.04),d.push({x0:R.x,x1:R.x+.08,z0:R.z0,z1:R.z0+.08})}let nt={x0:jt,x1:xe.x0,z:Dn,w:xp,low:Is,top:Ro};{let R=e(2890772,{roughness:.7}),O=e(1381653,{roughness:.45});r(nt.x1-nt.x0-.01,Ro-Is,xp,R,(nt.x0+nt.x1)/2,(Is+Ro)/2,Dn,s,u);for(let G of[jt+.5,-1.45,xe.x0-.5])r(.06,Oi-Ro,.06,R,G,(Oi+Ro)/2,Dn,s,u);r(3.4,.025,.04,O,-1.3,Is-.0125,Dn,s,u);for(let[G,V,st]of[[-2.7,1,.5],[-2,0,-.4],[-1.3,1,.3],[-.6,0,-.5],[.1,1,.4]]){let q=new fe;q.position.set(G,Is-.1,Dn),q.rotation.x=st,s.add(q),c(.05,.035,.11,O,0,-.09,0,q,14,u),V&&i(new kn(.045,14).rotateX(Math.PI/2),n(16769709,2.5),0,-.091,0,q,{cast:!1,receive:!1})}}let xt=new sc(16773596,9076076,1.2);s.add(xt);let mt=new vr(16773340,1.3);mt.position.set(1.2,9,1.8),mt.target.position.set(0,0,-.6),s.add(mt,mt.target),Object.assign(mt.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:14}),mt.castShadow=!0,mt.shadow.mapSize.set(1024,1024),mt.shadow.bias=-5e-4,mt.shadow.normalBias=.02;for(let R of[-2.3,-.3]){let O=new Ln(16767392,5,7,1.5);O.position.set(R,Is-.3,Dn+.2),s.add(O)}{let R=new Ln(16773341,3,5,1.5);R.position.set(-.3,ft.ceil-.25,-4.7),s.add(R),t.push(R),i(new we(.16,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2),n(16773590,1.2),-.3,ft.ceil,-4.7,s,{cast:!1,receive:!1})}let wt,ot,dt;{let R=l(jt+.65,-2.15),O=e(1526316,{roughness:.95});i(new kn(.62,32).rotateX(-Math.PI/2),e(7214112,{roughness:1}),0,.006,0,R,u),c(.05,.06,.5,e(4862494),0,0,0,R,10);let G=[[.62,.6,.3],[.52,.55,.68],[.42,.5,1.04],[.31,.45,1.36],[.2,.42,1.64]];for(let[I,Q,gt]of G)i(new si(I,Q,16),O,0,gt+Q/2,0,R);let V=[16765803,16730698,5431418,5217279,16748504].map(I=>new Vt(I)),st=[],q=[];for(let[I,[Q,gt,ct]]of G.entries())for(let _t=0;_t<44-I*7;_t++){let Wt=h()*Math.PI*2,te=.08+h()*.8,$t=Q*(1-te)+.015;st.push([Math.sin(Wt)*$t,ct+gt*te,Math.cos(Wt)*$t]),_t%4===0&&q.push([.05,.05,.05,Math.sin(Wt+.4)*($t+.01),ct+gt*te-.03,Math.cos(Wt+.4)*($t+.01),[14278115,12597547,15253578,15921386][_t%3+I%2]])}wt=new fi(new we(.021,6,4),new Xe({toneMapped:!1}),st.length);let lt=new Se;st.forEach((I,Q)=>{lt.position.set(...I),lt.updateMatrix(),wt.setMatrixAt(Q,lt.matrix),wt.setColorAt(Q,V[Q%V.length])}),wt.castShadow=wt.receiveShadow=!1,wt.raycast=()=>{},R.add(wt),ot=wt.instanceColor.array.slice(),M(q,R,e(16777215,{roughness:.3,metalness:.4})).raycast=()=>{},i(new tc(.09),e(14673390,{roughness:.2,metalness:.8,emissive:10135224,emissiveIntensity:.6}),0,2.13,0,R,u).scale.set(1,1.25,.35),dt=new Ln(16756936,1.8,3.2,1.6),dt.position.set(.35,1.1,.45),R.add(dt),x("Christmas tree",R,{under:.3})}let Ct=8223864,Lt=e(Ct,{roughness:1}),Dt=e(8947586,{roughness:1}),Pt=e(2366488,{roughness:.6}),Ut=1;function vt(R,{arm:O=0,corner:G=0}={}){let V=new fe;for(let I of[-R/2+.1,0,R/2-.1])for(let Q of[-Ut/2+.1,Ut/2-.1])o(.1,.15,.1,Pt,I,0,Q,V);a(R,.2,Ut,Lt,0,.15,0,V,.04),a(R,.5,.26,Lt,0,.35,-Ut/2+.13,V,.08),O&&a(.22,.31,Ut,Lt,O*(R/2-.11),.35,0,V,.07),G&&a(.26,.5,Ut-.26,Lt,G*(R/2-.13),.35,.13,V,.08);let st=-R/2+(G<0?.26:O<0?.22:0),q=R/2-(G>0?.26:O>0?.22:0),lt=Math.max(1,Math.round((q-st)/.85)),j=(q-st)/lt;for(let I=0;I<lt;I++){let Q=st+j*(I+.5);a(j-.015,.15,Ut-.27,Dt,Q,.35,.13,V,.05);let gt=a(j-.08,.4,.2,Dt,Q+(h()-.5)*.06,.5,-Ut/2+.37,V,.08);gt.rotation.x=-.18-h()*.16,gt.rotation.z=(h()-.5)*.14}return V}let kt=(R,O,G,V=0,st=0)=>(R.position.set(O,st,G),R.rotation.y=V,s.add(R),R);{let R=kt(vt(3.4,{arm:1,corner:-1}),jt+.75+Ut/2,oe-1.7,Math.PI/2);for(let[G,V,st]of[[1.25,.02,.2],[.85,.12,-.3]]){let q=a(.42,.42,.13,e(15328214,{roughness:1}),G,.5,V,R,.05);q.rotation.x=-.35,q.rotation.z=st}x("Couch (long run)",R,{under:.15}),x("Couch (short run)",kt(vt(1.65,{arm:-1}),jt+.75+Ut+.825,oe-Ut/2,Math.PI),{under:.15});let O=l(jt+.75+Ut+.45,oe-3.4+.475);for(let G of[-.35,.35])for(let V of[-.37,.37])o(.1,.15,.1,Pt,G,0,V,O);a(.9,.2,.95,Lt,0,.15,0,O,.04),a(.88,.15,.93,Dt,0,.35,0,O,.05),x("Couch (chaise)",O,{under:.15})}function H(R,O,G,V,st=!0,q=!1){let lt=q?l((O+G)/2,oe-.07,Math.PI):l(jt+.07,(O+G)/2,Math.PI/2),j=G-O,I=2.2;c(.012,.012,j+.1,e(1842204,{roughness:.4,metalness:.5}),0,0,0,lt,8,u).rotation.z=Math.PI/2,lt.children[0].position.set(0,I+.03,0);for(let[Q,gt,ct,_t]of V){let Wt=(gt-Q)*j,te=new Te(Wt,I-.04,Math.max(8,Math.round(Wt*26)),1),$t=te.attributes.position;for(let se=0;se<$t.count;se++)$t.setZ(se,Math.sin($t.getX(se)*30)*.03);te.computeVertexNormals(),i(te,e(ct,{roughness:1,side:ve,..._t?{transparent:!0,opacity:.86}:{}}),-((Q+gt)/2-.5)*j,.04+(I-.04)/2,0,lt,u)}return st&&i(new Te(j-.1,1.5),e(1053724,{roughness:.3}),0,1.25,-.055,lt,u),x(R,lt,{drive:!1})}H("Bay window curtains",-1.4,oe-.25,[[0,.15,3816773],[.85,1,3816773]],!1);let bt,ut,X=0,Z,St;{let R=jt,O=jt-Zt.deep,G=e(15987180,{roughness:.5}),V=yt=>new Xe({color:yt}),st=V(10135748);for(let yt of[Zt.z0,Zt.z1])z(O,yt,R,yt,{y0:Zt.sill,top:Zt.head,base:!1});i(new Te(Zt.deep,Zt.z1-Zt.z0).rotateX(Math.PI/2),L,(O+R)/2,Zt.head,(Zt.z0+Zt.z1)/2,s,u),o(Zt.deep+.06,.04,Zt.z1-Zt.z0,G,(O+R)/2+.03,Zt.sill-.04,(Zt.z0+Zt.z1)/2,s,u);let q=i(new Te(Zt.z1-Zt.z0,Zt.head-Zt.sill).rotateY(Math.PI/2),new In({color:14674160,transparent:!0,opacity:.12,roughness:.05,metalness:.1,side:ve,depthWrite:!1}),O,(Zt.sill+Zt.head)/2,(Zt.z0+Zt.z1)/2,s,u);q.name="bay window glass";let lt=4,j=(Zt.z1-Zt.z0)/lt;for(let yt=0;yt<=lt;yt++)r(.05,Zt.head-Zt.sill,.06,G,O+.02,(Zt.sill+Zt.head)/2,Zt.z0+yt*j,s,u);for(let yt of[Zt.sill+.02,Zt.head-.02,Zt.sill+(Zt.head-Zt.sill)*.62])r(.05,.05,Zt.z1-Zt.z0,G,O+.02,yt,(Zt.z0+Zt.z1)/2,s,u);let I=-.45,Q=(Zt.z0+Zt.z1)/2;i(new Te(64,84).rotateX(-Math.PI/2),st,jt-22,I,6,s,u),r(14,4,.3,V(3159615),jt+7,I-2,oe+.15,s,u);{let yt=ai,Yt=(yt.x0+yt.x1)/2;i(new Te(yt.x1-yt.x0,yt.head-yt.sill),new In({color:14674160,transparent:!0,opacity:.12,roughness:.05,side:ve,depthWrite:!1}),Yt,(yt.sill+yt.head)/2,oe+.05,s,u).name="skinny window glass";for(let ne of[yt.x0,yt.x1])r(.05,yt.head-yt.sill,ke+.02,G,ne,(yt.sill+yt.head)/2,oe+.05,s,u);for(let ne of[yt.sill,yt.head,yt.sill+(yt.head-yt.sill)*.62])r(yt.x1-yt.x0,.05,ke+.02,G,Yt,ne,oe+.05,s,u)}i(new Te(5,70).rotateX(-Math.PI/2),V(7306132),jt-15,I+.01,Q,s,u),r(.3,4,70,V(3159615),jt-.15,I-2,Q,s,u);{let yt=[jt-4,I,6],Yt=26,ne=new we(Yt,40,20,0,Math.PI*2,0,Math.PI/2),_e=[],Ye=new Vt,Ve=new Vt(1911368),Rn=new Vt(197900),Rt=ne.attributes.position;for(let tt=0;tt<Rt.count;tt++)Ye.copy(Ve).lerp(Rn,Math.min(1,Math.max(0,Rt.getY(tt)/Yt)*1.6)),_e.push(Ye.r,Ye.g,Ye.b);ne.setAttribute("color",new de(_e,3));let Ht=i(ne,new Xe({vertexColors:!0,side:un,fog:!1,depthWrite:!1}),...yt,s,u);Ht.renderOrder=-1,Ht.raycast=()=>{};let Jt=Ui(9),Xt=[];for(let tt=0;tt<220;tt++){let it=Jt()*Math.PI*2,rt=.15+Jt()*1.3,Ot=Yt-.5;Xt.push(yt[0]+Math.cos(it)*Math.cos(rt)*Ot,yt[1]+Math.sin(rt)*Ot,yt[2]+Math.sin(it)*Math.cos(rt)*Ot)}let ee=new Le;ee.setAttribute("position",new de(Xt,3));let He=new As(ee,new ji({color:13621503,size:.09,transparent:!0,opacity:.6,depthWrite:!1}));He.raycast=()=>{},s.add(He);let P=new fe;P.position.set(jt-21,3.7,Q-1.2),P.rotation.y=Math.PI/2,s.add(P);let K=(tt,it,rt={})=>new Xe({color:it,transparent:!0,depthWrite:!1,fog:!1,...rt});for(let[tt,it]of[[4.2,.07],[3,.12],[2.1,.22]])i(new kn(tt,40),K(tt,11453695,{opacity:it,blending:ao}),0,0,-.02,P,u);i(new kn(1.5,48),new Xe({color:16184031,fog:!1}),0,0,0,P,u);for(let[tt,it,rt]of[[-.45,.35,.32],[.35,-.2,.42],[.55,.6,.2],[-.2,-.65,.25],[-.75,-.1,.18]])i(new kn(rt,24),K(rt,13222829,{opacity:.55}),tt,it,.01,P,u);P.traverse(tt=>{tt.raycast=()=>{}})}let gt=Ui(77),ct=(yt,Yt,ne)=>{let _e=l(yt,Yt,gt()*6,I);c(.08,.1,ne*.2,V(2168591),0,0,0,_e,6,u);for(let Ye=0;Ye<3;Ye++){let Ve=ne*(.32-Ye*.08),Rn=ne*(.15+Ye*.25);i(new si(Ve,ne*.4,9),V(860182),0,Rn+ne*.2,0,_e,u),i(new si(Ve*.75,ne*.18,9),st,0,Rn+ne*.36,0,_e,u)}};for(let[yt,Yt,ne]of[[-9,-5.5,4.5],[-11,7.5,5.5],[-7.5,10,3.8],[-21,-13,6],[-21,13,6.5],[-13,-12,5],[-1.5,9.5,4.5],[-4.5,12,5.5]])ct(jt+yt+3.6,Yt,ne);let _t=[],Wt=[16726843,3932010,5213183,16765503,16743136];for(let[yt,Yt,ne]of[[-11,8,2759962],[9.5,9,2304563],[22,7,2959910]]){let _e=l(jt-20,yt,0,I);o(5,3.2,Yt,V(ne),0,0,0,_e,u),i(new $n(.01,3.4,1.8,4,1).rotateY(Math.PI/4),st,0,3.2+.9,0,_e,u).scale.set(1,1,Yt/4.8);for(let Ve of[-Yt/3.2,Yt/3.2])r(.05,.85,1.1,V(16761962),2.52,1.7,Ve,_e,u);r(.05,1.9,.9,V(3810326),2.52,.95,0,_e,u),r(.12,.18,.12,V(16773312),2.6,2.2,.7,_e,u),i(new kn(.9,20).rotateY(Math.PI/2),new Xe({color:16767392,transparent:!0,opacity:.18,blending:ao,depthWrite:!1}),2.64,2.2,.7,_e,u);for(let Ve=0;Ve<=Math.round(Yt/.35);Ve++){let Rn=-Yt/2+Ve*Yt/Math.round(Yt/.35);_t.push([_e.position.x+2.6,I+3.15+Ve%2*-.06,yt+Rn])}for(let Ve=0;Ve<6;Ve++)_t.push([_e.position.x+2.6,I+3.15-Ve*.5,yt-Yt/2+.05],[_e.position.x+2.6,I+3.15-Ve*.5,yt+Yt/2-.05])}Z=new fi(new we(.11,6,4),new Xe({toneMapped:!1}),_t.length);{let yt=new Se;_t.forEach((Yt,ne)=>{yt.position.set(...Yt),yt.updateMatrix(),Z.setMatrixAt(ne,yt.matrix),Z.setColorAt(ne,new Vt(Wt[ne%Wt.length]))})}Z.raycast=()=>{},s.add(Z),St=Z.instanceColor.array.slice();{let yt=l(jt-4.2,.3,-Math.PI/2,I),Yt=V(657930);i(new we(.42,18,12),st,0,.36,0,yt,u),i(new we(.31,18,12),st,0,.98,0,yt,u),i(new we(.22,18,12),st,0,1.43,0,yt,u);for(let _e of[-.08,.08])i(new we(.025,8,6),Yt,_e,1.48,.2,yt,u);for(let[_e,Ye]of[[.92,.3],[1.04,.29],[.6,.4]])i(new we(.03,8,6),Yt,0,_e,Ye,yt,u);let ne=i(new si(.035,.22,10),V(10111506),0,1.42,.3,yt,u);ne.rotation.x=Math.PI/2;for(let _e of[-1,1]){let Ye=c(.014,.02,.6,V(2759954),_e*.28,1,0,yt,5,u);Ye.rotation.z=-_e*1}c(.17,.17,.03,Yt,0,1.6,0,yt,16,u),c(.12,.12,.22,Yt,0,1.62,0,yt,16,u),i(new wn(.2,.045,8,18).rotateX(Math.PI/2),V(8000025),0,1.24,0,yt,u),o(.08,.32,.03,V(8000025),.12,.92,.22,yt,u)}let te=3e3,$t=new Float32Array(te*3);ut=new Float32Array(te);for(let yt=0;yt<te;yt++){let Yt=yt%4===3;$t[yt*3]=Yt?jt-5+gt()*9:jt-.5-gt()*14,$t[yt*3+1]=I+gt()*6,$t[yt*3+2]=Yt?oe+.5+gt()*9:Q+(gt()-.5)*18,ut[yt]=.6+gt()*.7}let se=new Le;se.setAttribute("position",new Ie($t,3)),bt=new As(se,new ji({color:16777215,size:.07,transparent:!0,opacity:.9,depthWrite:!1})),bt.raycast=()=>{},bt.frustumCulled=!1,s.add(bt)}H("Curtain (by the gallery)",ai.x0-.1,ai.x1+.1,[[0,.3,3816773]],!1,!0);{let R=l(jt+.22,Dn),O=e(9080726,{roughness:.4,metalness:.6}),G=Is,V=2.28,st=V+.5,q=(I,Q,gt=.004)=>{let ct=new C().subVectors(Q,I),_t=i(new $n(gt,gt,ct.length(),5),O,(I.x+Q.x)/2,(I.y+Q.y)/2,(I.z+Q.z)/2,R,u);return _t.quaternion.setFromUnitVectors(new C(0,1,0),ct.normalize()),_t.name="cord",_t};for(let I of[0,2.1,4.2])q(new C(Math.sin(I)*.12,V+.2,Math.cos(I)*.12),new C(0,st,0));q(new C(0,st,0),new C(0,G-.04,0),.005),i(new wn(.022,.006,6,14),O,0,G-.03,0,R,u).name="cord",c(.008,.008,.03,O,0,G-.03,0,R,6,u).name="cord",i(new wn(.018,.005,6,12).rotateX(Math.PI/2),O,0,st,0,R,u).name="cord",i(new we(.13,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2),e(9212569,{roughness:.8}),0,V+.13,0,R).name="pot",o(.25,.012,.25,e(3877404,{roughness:1}),0,V+.12,0,R,u).name="pot";let lt=[e(5081674,{roughness:.8}),e(12571552,{roughness:.8})],j=Ui(5);for(let I=0;I<16;I++){let Q=j()*6.28,gt=.08+j()*.16,ct=i(new Cs(.05,0),lt[I%3?0:1],Math.sin(Q)*gt,V+.13-j()*(gt*2.2),Math.cos(Q)*gt,R,u);ct.scale.set(1,.35,.8),ct.rotation.set(j()*3,j()*3,0)}x("Hanging plant",R,{drive:!1,under:1.85})}let B=-1.3,_=-Math.PI/2;{let R=l(xe.x0-.004,B,_);r(1.9,1.08,.05,e(855311,{roughness:.35}),0,1.56,.03,R),i(new Te(1.86,1.04),e(526604,{roughness:.12,metalness:.5}),0,1.56,.056,R,u),x("TV",R,{flat:!0})}let b;{let R=l(xe.x0-.24,B,_),O=e(1512986,{roughness:.5}),G=e(16777215,{map:pp(),roughness:.8});o(1.25,.04,.44,O,0,.83,0,R),o(1.15,.46,.4,O,0,.37,0,R),o(1.15,.03,.36,O,0,.15,0,R);for(let q of[-.55,.55])for(let lt of[-.17,.17])o(.05,.37,.05,O,q,0,lt,R);for(let q of[-1,1])for(let[lt,j]of[[-.085,.69],[.085,.69],[-.085,.51],[.085,.51]])i(new Te(.15,.16),G,q*.37+lt,j,.202,R,u);for(let q of[.7,.5])r(.3,.17,.01,e(1973538,{roughness:.5}),0,q,.204,R,u),i(new we(.014,8,6),e(657930,{metalness:.6,roughness:.3}),0,q,.215,R,u);let V=.87;c(.1,.1,.03,O,-.42,V,0,R),c(.1,.1,.03,O,-.42,V+.22,0,R),c(.095,.095,.19,new In({color:4156415,emissive:2772479,emissiveIntensity:1.4,transparent:!0,opacity:.75,roughness:.1}),-.42,V+.03,0,R,20,u);for(let[q,lt]of[[-.45,16740272],[-.4,8052991],[-.43,11832575]])c(.012,.02,.08,n(lt,1),q,V+.035,(q+.42)*2,R,6,u);b=new Ln(5995519,1.4,2.2,1.7),b.position.set(-.42,V+.15,.2),R.add(b),t.push(b),o(.12,.13,.12,e(16777215,{map:gp(),roughness:.6}),-.04,V,.02,R),i(new si(.04,.07,6),e(16777215),-.04,V+.165,.02,R,u);let st=o(.19,.16,.02,e(15987178,{roughness:.6}),.16,V,-.02,R);st.rotation.x=-.18,i(new Te(.11,.09),e(3493998,{roughness:.6}),0,0,.011,st,u),c(.05,.065,.13,e(14866114,{roughness:.8}),.4,V,-.03,R,14);for(let q=0;q<6;q++)i(new Cs(.035,0),e(5929574,{roughness:.9}),.4+(h()-.5)*.14,V+.17+h()*.12,-.03+(h()-.5)*.1,R,u);c(.03,.03,.08,e(14203048,{roughness:.2,transparent:!0,opacity:.8}),.3,V,.1,R,10,u),i(new si(.03,.08,8),e(3107658),.22,V+.04,.12,R,u),x("TV console",R,{under:.15})}{let R=l(xe.x0-.006,B+.1,_);r(.6,.14,.012,e(14275782,{roughness:.5}),0,.17,.006,R,u);for(let O=0;O<9;O++)r(.56,.006,.004,e(5591626),0,.115+O*.014,.014,R,u);x("Wall register",R,{flat:!0})}{let R=l(xe.x0-.3,Ee+.32);c(.27,.24,.3,e(13616045,{roughness:1}),0,0,0,R,18),i(new we(.24,14,10),e(10133158,{roughness:1}),0,.36,0,R).scale.set(1,.75,1),x("Blanket basket",R)}{let R=l(xe.x0-.24,-.4,_),O=e(14674158,{transparent:!0,opacity:.45,roughness:.2});for(let[G,V]of[[0,15764090],[.2,9425860]])o(.4,.17,.3,O,0,G,0,R),o(.42,.025,.32,e(V,{roughness:.5}),0,G+.17,0,R),M(Array.from({length:10},(st,q)=>[.05+h()*.04,.04,.05,(h()-.5)*.3,G+.03+q%3*.04,(h()-.5)*.2,[15023678,3711337,3244750,16179294,16777215][q%5]]),R);x("Lego bins",R)}{let R=l(xe.x0-.14,-.06);c(.08,.08,.3,e(15921904,{roughness:.4}),0,.05,0,R,14),i(new si(.08,.14,14),e(14034984,{roughness:.4}),0,.42,0,R),c(.085,.085,.04,e(2842544,{roughness:.4}),0,.16,0,R,14);for(let V of[0,2.1,4.2])o(.02,.12,.09,e(14034984,{roughness:.4}),Math.sin(V)*.09,0,Math.cos(V)*.09,R).rotation.y=V+Math.PI/2;x("Toy rocket",R);let O=l(xe.x0-.2,.3,.25),G=e(1513242,{roughness:.6});o(.3,.02,.2,G,0,0,0,O);for(let[V,st,q,lt]of[[.3,.015,0,-.1],[.3,.015,0,.1],[.015,.2,-.15,0],[.015,.2,.15,0]])o(V,.26,st,G,q,0,lt,O);M([[.08,.06,.08,-.05,.06,0,9323693],[.07,.05,.07,.06,.05,.02,3711337]],O),x("Black bin",O)}let F=l((le.x0+le.x1)/2,Ee+.012);i(new $n(.34,.34,.05,40).rotateX(Math.PI/2),[e(3022872,{roughness:.5,metalness:.3}),e(3022872),e(3022872)],0,2.55,.025,F,u),i(new wn(.31,.035,10,40),e(3811870,{roughness:.4,metalness:.4}),0,2.55,.05,F,u),i(new kn(.285,40),e(16777215,{map:dp(),roughness:.7}),0,2.55,.052,F,u);let W=(R,O)=>{let G=new fe;return G.position.set(0,2.55,.058),F.add(G),r(O,R,.006,e(1380621),0,R/2-.03,0,G,u),G},Y=W(.15,.022),J=W(.23,.014);x("Clock",F,{flat:!0});let At=(R,O,G,V,st,q=.075,lt=.115)=>{let j=l(O,G,V);r(q,lt,.008,e(16052970,{roughness:.5}),0,st,.004,j,u),r(.012,.03,.01,e(15131350),0,st,.01,j,u),x(R,j,{flat:!0})};At("Light switch",(le.x1+xe.x0)/2,Ee+.004,0,1.15),At("Thermostat",xe.x0+.18,xe.z1+.004,0,1.5,.12,.09);{let R=l(-.35,oe-.006,Math.PI),O=Ui(41),G=[],V=[],st=[1776413,15921386,9080726,7031344,4156018,12170406,2763310,10129276],q=[7307154,9400164,6980978,10259046,8022662,8884890,9793658,6714730,10721930];for(let lt=-2.75;lt<2.7;){let j=.2+O()*.1,I=1.36+O()*.12;for(let Q=0;Q<(O()<.75?2:3)&&I<1.95;Q++){let gt=Math.min(j,.14+O()*.12),ct=Math.min(2.04-I,gt*(O()<.6?1.3:.78));if(ct<.12)break;let _t=lt+j/2+(O()-.5)*.04,Wt=st[Math.floor(O()*st.length)];G.push([gt,ct,.03,_t,I+ct/2,.015,Wt]),V.push([gt-.07,ct-.07,.004,_t,I+ct/2,.032,q[Math.floor(O()*q.length)]]),V.push([gt-.04,ct-.04,.002,_t,I+ct/2,.0305,15723229]),I+=ct+.05+O()*.05}lt+=j+.05+O()*.06}M(G,R,e(16777215,{roughness:.5})),M(V,R,e(16777215,{roughness:.7})),x("Gallery wall",R,{flat:!0}),R.userData.frames=G.length}{let R=l(.18,oe-.3,Math.PI),O=e(1578778,{roughness:.5});o(.5,.03,.5,O,0,.55,0,R),o(.46,.02,.46,O,0,.2,0,R);for(let st of[-.22,.22])for(let q of[-.22,.22])o(.04,.55,.04,O,st,0,q,R);let G=e(9409688,{roughness:.5});c(.1,.12,.04,G,0,.58,0,R),c(.05,.1,.16,G,0,.62,0,R),c(.09,.05,.12,G,0,.78,0,R),c(.015,.015,.2,G,0,.9,0,R,8),i(new $n(.2,.25,.3,24,1,!0),e(15129798,{roughness:1,side:ve,emissive:16769446,emissiveIntensity:.35}),0,1.2,0,R);let V=new Ln(16768166,1.6,3,1.6);V.position.set(0,1.15,0),R.add(V),t.push(V),x("Lamp table",R,{under:.2})}{let R=l(1,oe-.2,Math.PI),O=e(14929832,{roughness:.7}),G=e(16052712,{roughness:.6}),V=e(10475716,{roughness:.6}),st=e(15758186,{roughness:.5});o(.8,.5,.34,G,0,.04,0,R);for(let q of[-.37,.37])o(.04,.04,.3,O,q,0,0,R);o(.84,.03,.36,O,0,.54,0,R),o(.3,.28,.02,V,-.2,.14,.175,R),r(.18,.12,.01,e(2763310,{roughness:.2}),-.2,.3,.19,R,u);for(let q of[-.3,-.2,-.1])c(.018,.018,.02,st,q,.47,.17,R,10,u).rotation.x=Math.PI/2;o(.28,.36,.02,G,.2,.1,.175,R),c(.06,.05,.05,e(13159632,{metalness:.5,roughness:.3}),.2,.57,.02,R,14),o(.8,.5,.02,O,0,.57,-.16,R),o(.84,.03,.2,O,0,.82,-.07,R),o(.84,.03,.22,O,0,1.07,-.06,R),o(.34,.2,.18,V,.22,.85,-.07,R),r(.16,.11,.01,e(2763310,{roughness:.2}),.18,.95,.025,R,u),M([[.06,.07,.06,-.28,.885,-.07,15758186],[.06,.07,.06,-.19,.885,-.07,5224649],[.06,.07,.06,-.1,.885,-.07,15909198],[.09,.05,.09,-.3,.595,.06,15228298],[.1,.06,.1,.33,.6,.06,5214176]],R),x("Play kitchen",R)}{let R=l(1.92,oe-.32,Math.PI),O=e(14034984,{roughness:.45});a(.52,.26,.34,O,0,.06,0,R,.08),o(.5,.03,.32,e(16053488,{roughness:.4}),0,.32,0,R);for(let G of[-.2,.2])c(.05,.05,.03,e(2236962),G,.02,.15,R,12).rotation.x=Math.PI/2,c(.015,.015,.46,e(12106946,{roughness:.4}),G,.35,-.12,R,8);o(.48,.1,.03,e(2845872,{roughness:.5}),0,.78,-.12,R),o(.5,.03,.05,O,0,.88,-.12,R),M([[.07,.07,.07,-.14,.385,.02,15902659],[.07,.07,.07,0,.385,.02,16049072],[.07,.07,.07,.14,.385,.02,8079914]],R),x("Ice-cream cart",R)}{let R=l(2.6,oe-.45,2.9);a(.3,.38,.14,e(5667402,{roughness:.9}),0,0,0,R,.05),a(.2,.16,.05,e(9080726,{roughness:.9}),0,.06,.09,R,.02),x("Backpack",R);let O=l(3.2,oe-.3),G=e(2763310,{roughness:.4,metalness:.5});for(let[st,q,lt,j]of[[.44,.01,0,-.15],[.44,.01,0,.15],[.01,.3,-.22,0],[.01,.3,.22,0]])o(st,.2,q,G,lt,0,j,O);M([[.14,.1,.12,-.1,.07,0,2845872],[.12,.14,.1,.08,.09,.04,15253578],[.1,.08,.1,.02,.2,-.05,14034984],[.16,.06,.1,-.05,.17,.06,16052712]],O),x("Wire basket of toys",O);let V=l(3.7,oe-.22);o(.46,.24,.3,e(15921386,{roughness:.5}),0,0,0,V),o(.48,.03,.32,e(5214176,{roughness:.5}),0,.24,0,V),x("Toy box",V)}{let R=l(De-.006,1.5,_),O=mp();O.repeat.set(1,6);let G=e(16777215,{map:O,roughness:.25,emissive:2763302,emissiveIntensity:.5});for(let V of[-.46,.46])i(new Te(.86,1.9),G,V,1,.012,R,u);for(let[V,st,q,lt]of[[1.96,.08,0,2.03],[1.96,.06,0,.03],[.08,2.05,-.94,1.025],[.08,2.05,.94,1.025],[.07,2,0,1]])r(V,st,.05,k,q,lt,.025,R,u);r(.02,.16,.03,e(1710618),-.08,1,.06,R,u),x("Sliding glass door",R,{flat:!0})}{let R=l(De-1.05,1.6);i(new wn(.27,.1,10,24).rotateX(Math.PI/2),e(7215152,{roughness:1}),0,.1,0,R).scale.set(1,1,.9),c(.26,.26,.06,e(7215152,{roughness:1}),0,0,0,R,20),a(.3,.07,.24,e(15313344,{roughness:1}),.02,.06,0,R,.03),x("Pet bed",R);let G=l(De-.3,1.8,Math.PI/2);o(.32,.008,.14,e(13616820,{roughness:.5}),0,0,0,G,u);for(let V=0;V<9;V++)o(.012,.01,.1,e(4867646),-.12+V*.03,0,0,G,u);x("Floor vent",G,{flat:!0})}{let R=jt+.36,O=l(R-.05,.75);c(.16,.18,.05,e(2845872,{roughness:.4}),0,0,0,O,16),c(.025,.025,.62,e(15909198,{roughness:.4}),0,.05,0,O,8);for(let[lt,j]of[14034984,15764480,3711337,3244750,13975436].entries()){let I=o(.3-lt*.03,.03,.09,e(j,{roughness:.4}),lt%2?.03:-.03,.14+lt*.11,0,O);I.rotation.y=lt*.9}x("Toy tower",O);let G=l(R+.05,1.45,.5),V=e(4165461,{roughness:1});i(new we(.16,12,8),V,0,.14,0,G).scale.set(1.3,.8,.9),i(new we(.08,10,8),V,.2,.26,0,G),i(new si(.06,.24,8).rotateZ(Math.PI/2),V,-.28,.1,0,G),x("Dinosaur",G);let st=l(R,2.2);o(.42,.26,.32,e(14674158,{transparent:!0,opacity:.5,roughness:.2}),0,0,0,st),M(Array.from({length:8},(lt,j)=>[.07+h()*.05,.07,.07,(h()-.5)*.28,.05+j%3*.06,(h()-.5)*.2,[15023678,3711337,3244750,16179294,13975436][j%5]]),st),x("Alley toy bin",st);let q=l(R+.1,-.1);i(new we(.09,14,10),e(15226426,{roughness:.5}),0,.09,0,q),x("Ball",q)}let Mt=ft.floor;{let R=l(-.45,-4.75,0,Mt);o(.85,.008,1.5,e(15657696,{roughness:1}),0,0,0,R,u),o(.7,.009,1.3,e(14867920,{roughness:1}),0,0,0,R,u),x("Entry rug",R,{flat:!0});let O=l(-.35,ft.z0+.22,0,Mt);o(.9,.025,.36,e(1842206,{roughness:.6}),0,0,0,O),M([[.1,.09,.27,-.32,.07,0,15921386],[.1,.09,.27,-.2,.07,0,15921386],[.1,.08,.26,0,.065,0,9080726],[.1,.08,.26,.12,.065,0,9080726],[.09,.07,.2,.3,.06,.02,15228298],[.09,.07,.2,.4,.06,.02,15228298]],O),x("Shoe tray",O);let G=l(-.35,ft.z0+.006,0,Mt);r(1.3,.12,.025,e(9067051,{roughness:.6}),0,1.72,.0125,G,u),a(.42,.62,.16,e(15845842,{roughness:1}),-.35,1.06,.09,G,.07),a(.3,.46,.14,e(1973794,{roughness:.9}),.1,1.2,.08,G,.06),a(.2,.24,.08,e(2763312,{roughness:.9}),.42,1.3,.05,G,.03),x("Coat hooks",G,{flat:!0});let V=l(.75,-5.4,0,Mt);o(.3,.008,.12,e(3811868,{roughness:.5}),0,0,0,V,u),x("Mudroom vent",V,{flat:!0});let st=e(15921386,{roughness:.55}),q=ft.x0+.012,lt=2.05;for(let j of[-5.35,-4.6]){r(.03,lt,.73,st,q,Mt+lt/2,j,s,u),r(.012,.36,.36,e(1711138,{roughness:.2}),q+.012,Mt+1.55,j,s,u);let I=i(new wn(.11,.045,8,18).rotateY(Math.PI/2),e(3107642,{roughness:.9}),q+.03,Mt+1.55,j,s,u);i(new wn(.11,.02,6,18).rotateY(Math.PI/2),e(13114922,{roughness:.6}),.03,0,0,I,u),i(new we(.02,8,6),e(1118481,{metalness:.6,roughness:.3}),q+.035,Mt+1,j+(j<-5?.3:-.3),s,u)}r(.036,lt+.08,.06,k,q,Mt+lt/2,-5.75,s,u),r(.036,lt+.08,.06,k,q,Mt+lt/2,-4.2,s,u),r(.036,.08,1.6,k,q,Mt+lt+.04,-4.975,s,u);for(let j of[-3.52,-3.14]){r(.012,1.25,.2,e(1711658,{roughness:.15}),q,1.25,j,s,u);for(let[I,Q,gt,ct]of[[1.37,.05,1.25,-.125],[1.37,.05,1.25,.125],[.05,.3,1.9,0],[.05,.3,.6,0]])r(.03,I,Q,k,q,gt,j+ct,s,u)}r(.78,lt,.03,e(10119732,{roughness:.5}),.9,Mt+lt/2,ft.z0+.015,s,u),i(new we(.025,8,6),e(12098138,{metalness:.7,roughness:.3}),.6,Mt+1,ft.z0+.05,s,u)}{let R=e(2759184,{roughness:.6}),O=Rt=>{let Ht=Ou();return Ht.repeat.set((Rt.x1-Rt.x0)/1.6,(Rt.z1-Rt.z0)/1.6),e(12099720,{map:Ht,roughness:.55})},G=Rt=>{i(new Te(Rt.x1-Rt.x0,Rt.z1-Rt.z0+ke).rotateX(-Math.PI/2),O(Rt),(Rt.x0+Rt.x1)/2,Rt.floor+.001,(Rt.z0+Rt.z1+ke)/2,s,u),i(new Te(Rt.x1-Rt.x0,Rt.z1-Rt.z0).rotateX(Math.PI/2),L,(Rt.x0+Rt.x1)/2,Rt.ceil,(Rt.z0+Rt.z1)/2,s,u)},V=new Xe({colorWrite:!1,depthWrite:!1,side:ve}),st=(Rt,Ht,Jt,Xt)=>{i(Rt,V,Ht,Jt,Xt,s,{cast:!1,receive:!1}).name="pane"},q=Fi,lt=e(13225166,{roughness:.95,side:ve}),j=(q.z0+q.z1)/2;G(q),z(q.x0,q.z0,q.x1,q.z0,{m:lt,top:q.ceil}),z(q.x1,q.z0,q.x1,q.z1,{m:lt,top:q.ceil}),z(q.x0,q.z1,q.x0,q.z0,{m:lt,top:q.ceil}),z(q.x1,q.z1,q.open[1],q.z1,{m:lt,top:q.ceil}),z(q.open[0],q.z1,q.x0,q.z1,{m:lt,top:q.ceil}),z(q.open[1],q.z1,q.open[0],q.z1,{m:lt,y0:q.head,top:q.ceil,base:!1});let I=(q.open[0]+q.open[1])/2+.3,Q=j+.05;i(new Te(2.4,2.1).rotateX(-Math.PI/2),e(9072462,{roughness:1}),I,.004,Q,s,u),o(1.15,.05,1.15,R,I,.88,Q),o(.3,.88,.3,R,I,0,Q),o(.8,.06,.8,R,I,0,Q);for(let Rt of[-.48,.48])for(let Ht of[-.48,.48])o(.06,.88,.06,R,I+Rt,0,Q+Ht);let gt=(Rt,Ht,Jt)=>{let Xt=l(Rt,Ht,Jt);for(let ee of[-.19,.19])for(let He of[-.19,.19])o(.04,.66,.04,R,ee,0,He,Xt);o(.42,.03,.42,R,0,.25,0,Xt),a(.42,.06,.42,e(14208438,{roughness:1}),0,.66,0,Xt,.02);for(let ee of[-.19,.19])o(.04,.5,.04,R,ee,.72,-.19,Xt);o(.42,.06,.03,R,0,1.16,-.19,Xt);for(let ee=0;ee<4;ee++)o(.035,.42,.02,R,-.12+ee*.08,.74,-.19,Xt)};gt(I-.3,Q-.72,0),gt(I+.3,Q-.72,0),gt(I-.3,Q+.72,Math.PI),gt(I+.3,Q+.72,Math.PI),gt(I-.72,Q,Math.PI/2),gt(I+.72,Q,-Math.PI/2),c(.04,.04,.1,e(15261900,{roughness:.3,transparent:!0,opacity:.8}),I,.93,Q,s,12,u);{let Rt=I,Ht=Q,Jt=q.ceil,Xt=e(1842206,{roughness:.5});c(.02,.02,.18,Xt,Rt,Jt-.18,Ht,s,8,u),c(.13,.11,.12,Xt,Rt,Jt-.3,Ht,s,16,u);for(let He=0;He<5;He++){let P=new fe;P.position.set(Rt,Jt-.26,Ht),P.rotation.y=He/5*Math.PI*2+.3,s.add(P),r(.55,.012,.13,e(3023385,{roughness:.6}),.42,0,0,P,u)}i(new we(.1,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2),n(16773852,1.6),Rt,Jt-.32,Ht,s,{cast:!1,receive:!1});let ee=new Ln(16773341,3.5,5,1.5);ee.position.set(Rt,Jt-.5,Ht),s.add(ee),t.push(ee)}{let Rt=e(15921386,{roughness:.5}),Ht=e(2500138,{roughness:.25}),Jt=q.x0+.31,Xt=q.z0+.95,ee=q.z1-.25;o(.62,.88,ee-Xt,Rt,Jt,0,(Xt+ee)/2),o(.64,.04,ee-Xt+.02,Ht,Jt,.88,(Xt+ee)/2),o(.35,.75,ee-Xt,Rt,q.x0+.18,1.45,(Xt+ee)/2);for(let it=Xt+.3;it<ee;it+=.6)r(.01,.6,.01,e(8947848),Jt+.315,.55,it,s,u),r(.01,.4,.01,e(8947848),q.x0+.36,1.65,it,s,u);o(.72,1.85,.85,e(12106946,{roughness:.3,metalness:.7}),q.x0+.37,0,q.z0+.45);let He=q.x1-.31,P=q.z0+.3,K=q.z1-.3;o(.62,.88,K-P,Rt,He,0,(P+K)/2),o(.64,.04,K-P+.02,Ht,He,.88,(P+K)/2);for(let it of[P+.4,K-.4])o(.35,.75,.8,Rt,q.x1-.18,1.45,it);for(let it=P+.3;it<K;it+=.6)r(.01,.6,.01,e(8947848),He-.315,.55,it,s,u);o(.5,.02,.6,e(855311,{roughness:.2}),He,.92,P+.55,s,u);let tt=new Ln(16773341,2.2,5,1.5);tt.position.set(q.x1-1.6,q.ceil-.3,j),s.add(tt),t.push(tt),i(new kn(.18,20).rotateX(Math.PI/2),n(16773852,1.4),q.x1-1.6,q.ceil-.01,j,s,{cast:!1,receive:!1})}{let Rt=q.x1-1.9,Ht=e(1908774,{roughness:1});r(.85,2.05,.01,Ht,Rt,1.025,q.z0+.004,s,u);for(let[Jt,Xt,ee,He]of[[.06,2.1,-.45,1.05],[.06,2.1,.45,1.05],[.96,.06,0,2.08]])r(Jt,Xt,.03,k,Rt+ee,He,q.z0+.015,s,u)}{let Rt=l(q.x1-.006,j,_);i(new Te(1,1.1),e(10466244,{roughness:.2,emissive:5398638,emissiveIntensity:.4}),0,1.5,.004,Rt,u);for(let[Ht,Jt,Xt,ee]of[[1.1,.06,0,2.08],[1.1,.06,0,.92],[.06,1.2,-.52,1.5],[.06,1.2,.52,1.5]])r(Ht,Jt,.04,k,Xt,ee,.02,Rt,u)}st(new Pn(q.open[1]-q.open[0],q.head,.02),(q.open[0]+q.open[1])/2,q.head/2,xe.z1-ke/2);let ct=is,_t=ct.floor,Wt=e(2896704,{roughness:.95,side:ve}),te=e(15789800,{roughness:.7}),$t=(ct.z0+ct.z1)/2+.3,se=(ct.x0+ct.x1)/2-.2;G({...ct,z1:ct.z1-ke});let yt={m:Wt,y0:_t,top:ct.ceil,base:!1},[Yt,ne]=ct.open;z(ct.x0,ct.z0,ct.x1,ct.z0,yt),z(ct.x1,ct.z0,ct.x1,ct.z1,yt),z(et,ct.z1,ct.x1,ct.z1,yt),z(ct.x0,ct.z1,ct.x0,ne,yt),z(ct.x0,Yt,ct.x0,ct.z0,yt),z(ct.x0,ne,ct.x0,Yt,{...yt,y0:ct.head});let _e=(Rt,Ht,Jt,Xt)=>{let ee=Math.hypot(Jt-Rt,Xt-Ht),He=Math.atan2(-(Xt-Ht),Jt-Rt),P=(Xt-Ht)/ee*.012,K=-(Jt-Rt)/ee*.012,tt=r(ee,.9,.02,te,(Rt+Jt)/2-P,_t+.45,(Ht+Xt)/2-K,s,u);tt.rotation.y=He;let it=r(ee,.05,.04,k,(Rt+Jt)/2-P,_t+.92,(Ht+Xt)/2-K,s,u);it.rotation.y=He};_e(ct.x0,ct.z0,ct.x1,ct.z0),_e(ct.x1,ct.z0,ct.x1,ct.z1),_e(ct.x1,ct.z1,et,ct.z1),_e(ct.x0,ct.z1,ct.x0,ne),_e(ct.x0,Yt,ct.x0,ct.z0);for(let[Rt,Ht,Jt,Xt]of[[3.8,2.6,1842206,.004],[3.5,2.3,14078666,.005],[2.6,1.5,2829102,.006],[1.9,.8,12433582,.007]])i(new Te(Rt,Ht).rotateX(-Math.PI/2),e(Jt,{roughness:1}),se,_t+Xt,$t,s,u);let Ye=e(15855593,{roughness:.6}),Ve=e(15196630,{roughness:1});o(2.6,.06,1.1,e(3810840,{roughness:.5}),se,_t+.72,$t);for(let Rt of[-1.15,1.15])for(let Ht of[-.45,.45])o(.09,.72,.09,Ye,se+Rt,_t,$t+Ht);o(2.2,.08,.06,Ye,se,_t+.62,$t);let Rn=(Rt,Ht,Jt)=>{let Xt=l(Rt,Ht,Jt,_t);for(let ee of[-.2,.2])for(let He of[-.2,.2])o(.04,.46,.04,Ye,ee,0,He,Xt);a(.46,.07,.44,Ve,0,.44,0,Xt,.02);for(let ee of[-.2,.2])o(.045,.6,.045,Ye,ee,.46,-.2,Xt);for(let ee of[.62,.78,.94])o(.4,.05,.02,Ye,0,ee,-.2,Xt)};for(let Rt of[-.8,0,.8])Rn(se+Rt,$t-.75,0),Rn(se+Rt,$t+.75,Math.PI);Rn(se-1.55,$t,-Math.PI/2),Rn(se+1.55,$t,Math.PI/2);{let Rt=se,Ht=ct.z0;o(1.6,1.15,.3,e(9275e3,{roughness:1}),Rt,_t,Ht+.15),o(1.8,.08,.38,R,Rt,_t+1.15,Ht+.19),o(1.9,.05,.6,e(7301728,{roughness:1}),Rt,_t,Ht+.3),r(.8,.65,.02,e(789517,{roughness:1}),Rt,_t+.42,Ht+.31,s,u);for(let[Jt,Xt]of[[-.12,.2],[.12,-.25]])c(.05,.05,.5,e(4862494),Rt+Jt,_t+.17,Ht+.25,s,8,u).rotation.set(0,Xt,Math.PI/2);r(.5,.05,.06,n(16738842,.9),Rt,_t+.12,Ht+.26,s,u);for(let Jt of[-.55,.55])c(.06,.08,.22,e(14208960,{roughness:.6}),Rt+Jt,_t+1.19,Ht+.17,s,12)}{let Rt=ct.x0+1.5,Ht=ct.z1-.25,Jt=e(4018499,{roughness:.55});o(1.7,.85,.45,Jt,Rt,_t,Ht),o(1.74,.03,.48,R,Rt,_t+.85,Ht);for(let Xt of[-.6,.6])c(.06,.08,.35,e(15394524,{roughness:.4}),Rt+Xt,_t+.88,Ht,s,12),i(new $n(.15,.18,.24,20,1,!0),e(16184298,{roughness:1,side:ve,emissive:16771520,emissiveIntensity:.4}),Rt+Xt,_t+1.35,Ht,s,u)}for(let Rt of[ct.z0+.45,ct.z1-.45]){let Ht=l(ct.x1-.25,Rt,_,_t),Jt=e(2038295,{roughness:.5});o(.9,1.95,.42,Jt,0,0,0,Ht);for(let Xt of[-.21,.21])i(new Te(.34,1),e(2765112,{roughness:.1,metalness:.4}),Xt,1.35,.212,Ht,u)}{let Rt=l(ct.x1-.01,$t,_,_t);r(1,.7,.03,e(7031344,{roughness:.5}),0,1.75,.015,Rt,u),M([[.94,.3,.005,0,1.92,.032,9418712],[.94,.22,.005,0,1.68,.032,5208634],[.94,.16,.005,0,1.49,.032,4157322]],Rt)}{let Rt=e(1381653,{roughness:.4,metalness:.5}),Ht=_t+1.75;c(.006,.006,ct.ceil-Ht,Rt,se,Ht,$t,s,6,u),r(1,.03,.03,Rt,se,Ht,$t,s,u);for(let ee of[-.45,-.15,.15,.45])i(new we(.045,8,6),n(16767392,2.2),se+ee,Ht-.06,$t,s,{cast:!1,receive:!1});let Jt=new Ln(16767392,3.5,6,1.5);Jt.position.set(se,Ht-.2,$t),s.add(Jt),t.push(Jt);let Xt=new Ln(16770240,1.6,5,1.5);Xt.position.set(ct.x1-1,ct.ceil-.4,$t),s.add(Xt),t.push(Xt)}st(new Pn(.02,ct.head-_t,ne-Yt),ft.x1+ke/2,(ct.head+_t)/2,(Yt+ne)/2);{let[Rt,Ht,Jt,Xt]=at,ee=new ri([[Rt,Ht],[Jt,Xt],[Rt,Xt]].map(([He,P])=>new Et(He,P)));st(new xr(ee),0,0,Bt.z0)}z(ft.x1,ft.z0,ft.x1,Bt.z0,{m:N,y0:ft.ceil,top:ct.ceil,base:!1})}function It(R){if(R.at.updateMatrixWorld(!0),R.gone){for(let{b:O}of R.boxes)O.x0=O.x1=O.z0=O.z1=-1e4;return}for(let{b:O,corners:G}of R.boxes){let V=G.map(st=>p.copy(st).applyMatrix4(R.at.matrixWorld).clone());O.x0=Math.min(...V.map(st=>st.x)),O.x1=Math.max(...V.map(st=>st.x)),O.z0=Math.min(...V.map(st=>st.z)),O.z1=Math.max(...V.map(st=>st.z)),O.pts=[0,1,3,2].map(st=>[V[st].x,V[st].z])}}let pt=R=>({x:+R.at.position.x.toFixed(3),z:+R.at.position.z.toFixed(3),ry:+R.at.rotation.y.toFixed(4),...R.gone?{gone:!0}:{}});function Tt(R,O){R.at.position.x=O.x,R.at.position.z=O.z,R.at.rotation.y=O.ry,R.at.position.y=Co(O.x,O.z)+(R.lift||0),R.gone=!!O.gone,R.at.visible=!R.gone,It(R)}function ht(R){R.start=pt(R),Gr[R.name]&&Tt(R,Gr[R.name])}let Ft={mat:e,glow:n,mesh:i,box:r,boxAt:o,rbAt:a,cyl:c,group:l,thing:x,boxes:M,flyBoxes:f,bumpers:d,own:v};for(let R of g)ht(R);y=!0;function Gt(){{let q=performance.now()/1e3,lt=Math.min(.1,X?q-X:0);X=q;let j=bt.geometry.attributes.position.array;for(let Q=0;Q<ut.length;Q++)j[Q*3+1]-=ut[Q]*lt,j[Q*3+2]+=Math.sin(q*.7+Q)*.15*lt,j[Q*3+1]<-.45&&(j[Q*3+1]+=6);bt.geometry.attributes.position.needsUpdate=!0;let I=Z.instanceColor.array;for(let Q=0;Q<St.length;Q+=3){let gt=.45+.55*Math.max(0,Math.sin(q*1.6+Q*.37));I[Q]=St[Q]*gt,I[Q+1]=St[Q+1]*gt,I[Q+2]=St[Q+2]*gt}Z.instanceColor.needsUpdate=!0}let R=new Date,O=R.getMinutes()+R.getSeconds()/60,G=R.getHours()%12+O/60,V=performance.now()/1e3;J.rotation.z=-O/60*Math.PI*2,Y.rotation.z=-G/12*Math.PI*2;let st=wt.instanceColor.array;for(let q=0;q<ot.length;q+=3){let lt=.35+.65*Math.max(0,Math.sin(V*2.2+q*.57));st[q]=ot[q]*lt,st[q+1]=ot[q+1]*lt,st[q+2]=ot[q+2]*lt}wt.instanceColor.needsUpdate=!0,dt.intensity=1.7+Math.sin(V*1.3)*.25,b.intensity=1.3+Math.sin(V*2.1)*.15}return{id:V1,name:G1,hemi:xt,extras:t,things:g,setPose:Tt,poseOf:pt,flyBoxes:f,bumpers:d,update:Gt,kit:Ft,room:{x0:jt,x1:De,z0:Ee,z1:oe,ceil:Sr,tvBlock:xe,door:{...le,z:Ee},mud:ft},whole:{...W1},ceil:Oi,ceilLow:Sr,ceilingAt:q1,floorAt:Co,vaultAt:mc,solid:yp,stairs:Bt,beam:nt,plan:Y1,seekStart:gc,spawns:X1,tvAt:new C(xe.x0-.1,1.56,B),labels:new fe}}var vp={id:"livingroom",sky:725024,exposure:1,async make(s){let t=_p(s);return{B:t,edit:{...t,layout:Gr},whole:t.whole,start:{x:gc[0],z:gc[1],yaw:Math.PI}}}};var Z1=/\/play\/[\w-]+-lab\//.test(location.pathname);if(Z1)for(let s of["getItem","setItem","removeItem"]){let t=Storage.prototype[s];Storage.prototype[s]=function(e,...n){return t.call(this,`lab:${e}`,...n)}}var Mp=Math.pow(2,-24),xc=Symbol("SKIP_GENERATION");function $1(s){return s.index?s.index.count:s.attributes.position.count}function mi(s){return $1(s)/3}function K1(s,t=ArrayBuffer){return s>65535?new Uint32Array(new t(4*s)):new Uint16Array(new t(2*s))}function bp(s,t){if(!s.index){let e=s.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=K1(e,n);s.setIndex(new Ie(i,1));for(let r=0;r<e;r++)i[r]=r}}function Fu(s){let t=mi(s),e=s.drawRange,n=e.start/3,i=(e.start+e.count)/3,r=Math.max(0,n),o=Math.min(t,i)-r;return[{offset:Math.floor(r),count:Math.floor(o)}]}function Bu(s){if(!s.groups||!s.groups.length)return Fu(s);let t=[],e=new Set,n=s.drawRange,i=n.start/3,r=(n.start+n.count)/3;for(let a of s.groups){let c=a.start/3,l=(a.start+a.count)/3;e.add(Math.max(i,c)),e.add(Math.min(r,l))}let o=Array.from(e.values()).sort((a,c)=>a-c);for(let a=0;a<o.length-1;a++){let c=o[a],l=o[a+1];t.push({offset:Math.floor(c),count:Math.floor(l-c)})}return t}function Sp(s){if(s.groups.length===0)return!1;let t=mi(s),e=Bu(s).sort((r,o)=>r.offset-o.offset),n=e[e.length-1];n.count=Math.min(t-n.offset,n.count);let i=0;return e.forEach(({count:r})=>i+=r),t!==i}function yc(s,t,e,n,i){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,h=-1/0,u=1/0,f=1/0,d=1/0,g=-1/0,y=-1/0,m=-1/0;for(let p=t*6,v=(t+e)*6;p<v;p+=6){let x=s[p+0],M=s[p+1],A=x-M,T=x+M;A<r&&(r=A),T>c&&(c=T),x<u&&(u=x),x>g&&(g=x);let w=s[p+2],D=s[p+3],S=w-D,E=w+D;S<o&&(o=S),E>l&&(l=E),w<f&&(f=w),w>y&&(y=w);let U=s[p+4],N=s[p+5],k=U-N,L=U+N;k<a&&(a=k),L>h&&(h=L),U<d&&(d=U),U>m&&(m=U)}n[0]=r,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=h,i[0]=u,i[1]=f,i[2]=d,i[3]=g,i[4]=y,i[5]=m}function Ep(s,t=null,e=null,n=null){let i=s.attributes.position,r=s.index?s.index.array:null,o=mi(s),a=i.normalized,c;t===null?(c=new Float32Array(o*6*4),e=0,n=o):(c=t,e=e||0,n=n||o);let l=i.array,h=i.offset||0,u=3;i.isInterleavedBufferAttribute&&(u=i.data.stride);let f=["getX","getY","getZ"];for(let d=e;d<e+n;d++){let g=d*3,y=d*6,m=g+0,p=g+1,v=g+2;r&&(m=r[m],p=r[p],v=r[v]),a||(m=m*u+h,p=p*u+h,v=v*u+h);for(let x=0;x<3;x++){let M,A,T;a?(M=i[f[x]](m),A=i[f[x]](p),T=i[f[x]](v)):(M=l[m+x],A=l[p+x],T=l[v+x]);let w=M;A<w&&(w=A),T<w&&(w=T);let D=M;A>D&&(D=A),T>D&&(D=T);let S=(D-w)/2,E=x*2;c[y+E+0]=w+S,c[y+E+1]=S+(Math.abs(w)+S)*Mp}}return c}function Ae(s,t,e){return e.min.x=t[s],e.min.y=t[s+1],e.min.z=t[s+2],e.max.x=t[s+3],e.max.y=t[s+4],e.max.z=t[s+5],e}function zu(s){let t=-1,e=-1/0;for(let n=0;n<3;n++){let i=s[n+3]-s[n];i>e&&(e=i,t=n)}return t}function Hu(s,t){t.set(s)}function ku(s,t,e){let n,i;for(let r=0;r<3;r++){let o=r+3;n=s[r],i=t[r],e[r]=n<i?n:i,n=s[o],i=t[o],e[o]=n>i?n:i}}function Po(s,t,e){for(let n=0;n<3;n++){let i=t[s+2*n],r=t[s+2*n+1],o=i-r,a=i+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function Er(s){let t=s[3]-s[0],e=s[4]-s[1],n=s[5]-s[2];return 2*(t*e+e*n+n*t)}var Bi=32,j1=(s,t)=>s.candidate-t.candidate,ss=new Array(Bi).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),_c=new Float32Array(6);function Ap(s,t,e,n,i,r){let o=-1,a=0;if(r===0)o=zu(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===1)o=zu(s),o!==-1&&(a=Q1(e,n,i,o));else if(r===2){let c=Er(s),l=1.25*i,h=n*6,u=(n+i)*6;for(let f=0;f<3;f++){let d=t[f],m=(t[f+3]-d)/Bi;if(i<Bi/4){let p=[...ss];p.length=i;let v=0;for(let M=h;M<u;M+=6,v++){let A=p[v];A.candidate=e[M+2*f],A.count=0;let{bounds:T,leftCacheBounds:w,rightCacheBounds:D}=A;for(let S=0;S<3;S++)D[S]=1/0,D[S+3]=-1/0,w[S]=1/0,w[S+3]=-1/0,T[S]=1/0,T[S+3]=-1/0;Po(M,e,T)}p.sort(j1);let x=i;for(let M=0;M<x;M++){let A=p[M];for(;M+1<x&&p[M+1].candidate===A.candidate;)p.splice(M+1,1),x--}for(let M=h;M<u;M+=6){let A=e[M+2*f];for(let T=0;T<x;T++){let w=p[T];A>=w.candidate?Po(M,e,w.rightCacheBounds):(Po(M,e,w.leftCacheBounds),w.count++)}}for(let M=0;M<x;M++){let A=p[M],T=A.count,w=i-A.count,D=A.leftCacheBounds,S=A.rightCacheBounds,E=0;T!==0&&(E=Er(D)/c);let U=0;w!==0&&(U=Er(S)/c);let N=1+1.25*(E*T+U*w);N<l&&(o=f,l=N,a=A.candidate)}}else{for(let x=0;x<Bi;x++){let M=ss[x];M.count=0,M.candidate=d+m+x*m;let A=M.bounds;for(let T=0;T<3;T++)A[T]=1/0,A[T+3]=-1/0}for(let x=h;x<u;x+=6){let T=~~((e[x+2*f]-d)/m);T>=Bi&&(T=Bi-1);let w=ss[T];w.count++,Po(x,e,w.bounds)}let p=ss[Bi-1];Hu(p.bounds,p.rightCacheBounds);for(let x=Bi-2;x>=0;x--){let M=ss[x],A=ss[x+1];ku(M.bounds,A.rightCacheBounds,M.rightCacheBounds)}let v=0;for(let x=0;x<Bi-1;x++){let M=ss[x],A=M.count,T=M.bounds,D=ss[x+1].rightCacheBounds;A!==0&&(v===0?Hu(T,_c):ku(T,_c,_c)),v+=A;let S=0,E=0;v!==0&&(S=Er(_c)/c);let U=i-v;U!==0&&(E=Er(D)/c);let N=1+1.25*(S*v+E*U);N<l&&(o=f,l=N,a=M.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function Q1(s,t,e,n){let i=0;for(let r=t,o=t+e;r<o;r++)i+=s[r*6+n*2];return i/e}var Tr=class{constructor(){this.boundingData=new Float32Array(6)}};function Rp(s,t,e,n,i,r){let o=n,a=n+i-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){for(let h=0;h<3;h++){let u=t[o*3+h];t[o*3+h]=t[a*3+h],t[a*3+h]=u}for(let h=0;h<6;h++){let u=e[o*6+h];e[o*6+h]=e[a*6+h],e[a*6+h]=u}o++,a--}else return o}}function Cp(s,t,e,n,i,r){let o=n,a=n+i-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){let h=s[o];s[o]=s[a],s[a]=h;for(let u=0;u<6;u++){let f=e[o*6+u];e[o*6+u]=e[a*6+u],e[a*6+u]=f}o++,a--}else return o}}function qe(s,t){return t[s+15]===65535}function je(s,t){return t[s+6]}function tn(s,t){return t[s+14]}function hn(s){return s+8}function fn(s,t){return t[s+6]}function vc(s,t){return t[s+7]}var Pp,Io,Mc,Ip,tM=Math.pow(2,32);function bc(s){return"count"in s?1:1+bc(s.left)+bc(s.right)}function Lp(s,t,e){return Pp=new Float32Array(e),Io=new Uint32Array(e),Mc=new Uint16Array(e),Ip=new Uint8Array(e),Vu(s,t)}function Vu(s,t){let e=s/4,n=s/2,i="count"in t,r=t.boundingData;for(let o=0;o<6;o++)Pp[e+o]=r[o];if(i)if(t.buffer){let o=t.buffer;Ip.set(new Uint8Array(o),s);for(let a=s,c=s+o.byteLength;a<c;a+=32){let l=a/2;qe(l,Mc)||(Io[a/4+6]+=e)}return s+o.byteLength}else{let o=t.offset,a=t.count;return Io[e+6]=o,Mc[n+14]=a,Mc[n+15]=65535,s+32}else{let o=t.left,a=t.right,c=t.splitAxis,l;if(l=Vu(s+32,o),l/4>tM)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return Io[e+6]=l/4,l=Vu(l,a),Io[e+7]=c,l}}function eM(s,t){let e=(s.index?s.index.count:s.attributes.position.count)/3,n=e>2**16,i=n?4:2,r=t?new SharedArrayBuffer(e*i):new ArrayBuffer(e*i),o=n?new Uint32Array(r):new Uint16Array(r);for(let a=0,c=o.length;a<c;a++)o[a]=a;return o}function nM(s,t,e,n,i){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:c,onProgress:l,indirect:h}=i,u=s._indirectBuffer,f=s.geometry,d=f.index?f.index.array:null,g=h?Cp:Rp,y=mi(f),m=new Float32Array(6),p=!1,v=new Tr;return yc(t,e,n,v.boundingData,m),M(v,e,n,m),v;function x(A){l&&l(A/y)}function M(A,T,w,D=null,S=0){if(!p&&S>=r&&(p=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(f))),w<=a||S>=r)return x(T+w),A.offset=T,A.count=w,A;let E=Ap(A.boundingData,D,t,T,w,c);if(E.axis===-1)return x(T+w),A.offset=T,A.count=w,A;let U=g(u,d,t,T,w,E);if(U===T||U===T+w)x(T+w),A.offset=T,A.count=w;else{A.splitAxis=E.axis;let N=new Tr,k=T,L=U-T;A.left=N,yc(t,k,L,N.boundingData,m),M(N,k,L,m,S+1);let z=new Tr,$=U,et=w-L;A.right=z,yc(t,$,et,z.boundingData,m),M(z,$,et,m,S+1)}return A}}function Dp(s,t){let e=s.geometry;t.indirect&&(s._indirectBuffer=eM(e,t.useSharedArrayBuffer),Sp(e)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),s._indirectBuffer||bp(e,t);let n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=Ep(e),r=t.indirect?Fu(e):Bu(e);s._roots=r.map(o=>{let a=nM(s,i,o.offset,o.count,t),c=bc(a),l=new n(32*c);return Lp(0,a,l),l})}var Un=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,i=-1/0;for(let r=0,o=t.length;r<o;r++){let c=t[r][e];n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}setFromPoints(t,e){let n=1/0,i=-1/0;for(let r=0,o=e.length;r<o;r++){let a=e[r],c=t.dot(a);n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}isSeparated(t){return this.min>t.max||t.min>this.max}};Un.prototype.setFromBox=function(){let s=new C;return function(e,n){let i=n.min,r=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let h=0;h<=1;h++){s.x=i.x*c+r.x*(1-c),s.y=i.y*l+r.y*(1-l),s.z=i.z*h+r.z*(1-h);let u=e.dot(s);o=Math.min(u,o),a=Math.max(u,a)}this.min=o,this.max=a}}();var zb=function(){let s=new Un;return function(e,n){let i=e.points,r=e.satAxes,o=e.satBounds,a=n.points,c=n.satAxes,l=n.satBounds;for(let h=0;h<3;h++){let u=o[h],f=r[h];if(s.setFromPoints(f,a),u.isSeparated(s))return!1}for(let h=0;h<3;h++){let u=l[h],f=c[h];if(s.setFromPoints(f,i),u.isSeparated(s))return!1}}}();var iM=function(){let s=new C,t=new C,e=new C;return function(i,r,o){let a=i.start,c=s,l=r.start,h=t;e.subVectors(a,l),s.subVectors(i.end,i.start),t.subVectors(r.end,r.start);let u=e.dot(h),f=h.dot(c),d=h.dot(h),g=e.dot(c),m=c.dot(c)*d-f*f,p,v;m!==0?p=(u*f-g*d)/m:p=0,v=(u+p*f)/d,o.x=p,o.y=v}}(),Do=function(){let s=new Et,t=new C,e=new C;return function(i,r,o,a){iM(i,r,s);let c=s.x,l=s.y;if(c>=0&&c<=1&&l>=0&&l<=1){i.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let h;c<0?h=i.start:h=i.end;let u;l<0?u=r.start:u=r.end;let f=t,d=e;if(i.closestPointToPoint(u,!0,t),r.closestPointToPoint(h,!0,e),f.distanceToSquared(u)<=d.distanceToSquared(h)){o.copy(f),a.copy(u);return}else{o.copy(h),a.copy(d);return}}}}(),Np=function(){let s=new C,t=new C,e=new zn,n=new vn;return function(r,o){let{radius:a,center:c}=r,{a:l,b:h,c:u}=o;if(n.start=l,n.end=h,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a||(n.start=l,n.end=u,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a)||(n.start=h,n.end=u,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a))return!0;let y=o.getPlane(e);if(Math.abs(y.distanceToPoint(c))<=a){let p=y.projectPoint(c,t);if(o.containsPoint(p))return!0}return!1}}();var sM=1e-15;function Gu(s){return Math.abs(s)<sM}var pn=class extends En{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new C),this.satBounds=new Array(4).fill().map(()=>new Un),this.points=[this.a,this.b,this.c],this.sphere=new Tn,this.plane=new zn,this.needsUpdate=!0}intersectsSphere(t){return Np(t,this)}update(){let t=this.a,e=this.b,n=this.c,i=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,i);let l=r[1],h=o[1];l.subVectors(t,e),h.setFromPoints(l,i);let u=r[2],f=o[2];u.subVectors(e,n),f.setFromPoints(u,i);let d=r[3],g=o[3];d.subVectors(n,t),g.setFromPoints(d,i),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};pn.prototype.closestPointToSegment=function(){let s=new C,t=new C,e=new vn;return function(i,r=null,o=null){let{start:a,end:c}=i,l=this.points,h,u=1/0;for(let f=0;f<3;f++){let d=(f+1)%3;e.start.copy(l[f]),e.end.copy(l[d]),Do(e,i,s,t),h=s.distanceToSquared(t),h<u&&(u=h,r&&r.copy(s),o&&o.copy(t))}return this.closestPointToPoint(a,s),h=a.distanceToSquared(s),h<u&&(u=h,r&&r.copy(s),o&&o.copy(a)),this.closestPointToPoint(c,s),h=c.distanceToSquared(s),h<u&&(u=h,r&&r.copy(s),o&&o.copy(c)),Math.sqrt(u)}}();pn.prototype.intersectsTriangle=function(){let s=new pn,t=new Array(3),e=new Array(3),n=new Un,i=new Un,r=new C,o=new C,a=new C,c=new C,l=new C,h=new vn,u=new vn,f=new vn,d=new C;function g(y,m,p){let v=y.points,x=0,M=-1;for(let A=0;A<3;A++){let{start:T,end:w}=h;T.copy(v[A]),w.copy(v[(A+1)%3]),h.delta(o);let D=Gu(m.distanceToPoint(T));if(Gu(m.normal.dot(o))&&D){p.copy(h),x=2;break}let S=m.intersectLine(h,d);if(!S&&D&&d.copy(T),(S||D)&&!Gu(d.distanceTo(w))){if(x<=1)(x===1?p.start:p.end).copy(d),D&&(M=x);else if(x>=2){(M===1?p.start:p.end).copy(d),x=2;break}if(x++,x===2&&M===-1)break}}return x}return function(m,p=null,v=!1){this.needsUpdate&&this.update(),m.isExtendedTriangle?m.needsUpdate&&m.update():(s.copy(m),s.update(),m=s);let x=this.plane,M=m.plane;if(Math.abs(x.normal.dot(M.normal))>1-1e-10){let A=this.satBounds,T=this.satAxes;e[0]=m.a,e[1]=m.b,e[2]=m.c;for(let S=0;S<4;S++){let E=A[S],U=T[S];if(n.setFromPoints(U,e),E.isSeparated(n))return!1}let w=m.satBounds,D=m.satAxes;t[0]=this.a,t[1]=this.b,t[2]=this.c;for(let S=0;S<4;S++){let E=w[S],U=D[S];if(n.setFromPoints(U,t),E.isSeparated(n))return!1}for(let S=0;S<4;S++){let E=T[S];for(let U=0;U<4;U++){let N=D[U];if(r.crossVectors(E,N),n.setFromPoints(r,t),i.setFromPoints(r,e),n.isSeparated(i))return!1}}return p&&(v||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),p.start.set(0,0,0),p.end.set(0,0,0)),!0}else{let A=g(this,M,u);if(A===1&&m.containsPoint(u.end))return p&&(p.start.copy(u.end),p.end.copy(u.end)),!0;if(A!==2)return!1;let T=g(m,x,f);if(T===1&&this.containsPoint(f.end))return p&&(p.start.copy(f.end),p.end.copy(f.end)),!0;if(T!==2)return!1;if(u.delta(a),f.delta(c),a.dot(c)<0){let k=f.start;f.start=f.end,f.end=k}let w=u.start.dot(a),D=u.end.dot(a),S=f.start.dot(a),E=f.end.dot(a),U=D<S,N=w<E;return w!==E&&S!==D&&U===N?!1:(p&&(l.subVectors(u.start,f.start),l.dot(a)>0?p.start.copy(u.start):p.start.copy(f.start),l.subVectors(u.end,f.end),l.dot(a)<0?p.end.copy(u.end):p.end.copy(f.end)),!0)}}}();pn.prototype.distanceToPoint=function(){let s=new C;return function(e){return this.closestPointToPoint(e,s),e.distanceTo(s)}}();pn.prototype.distanceToTriangle=function(){let s=new C,t=new C,e=["a","b","c"],n=new vn,i=new vn;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let h=1/0;for(let u=0;u<3;u++){let f,d=e[u],g=o[d];this.closestPointToPoint(g,s),f=g.distanceToSquared(s),f<h&&(h=f,a&&a.copy(s),c&&c.copy(g));let y=this[d];o.closestPointToPoint(y,s),f=y.distanceToSquared(s),f<h&&(h=f,a&&a.copy(y),c&&c.copy(s))}for(let u=0;u<3;u++){let f=e[u],d=e[(u+1)%3];n.set(this[f],this[d]);for(let g=0;g<3;g++){let y=e[g],m=e[(g+1)%3];i.set(o[y],o[m]),Do(n,i,s,t);let p=s.distanceToSquared(t);p<h&&(h=p,a&&a.copy(s),c&&c.copy(t))}}return Math.sqrt(h)}}();var Ke=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new C,this.max=new C,this.matrix=new zt,this.invMatrix=new zt,this.points=new Array(8).fill().map(()=>new C),this.satAxes=new Array(3).fill().map(()=>new C),this.satBounds=new Array(3).fill().map(()=>new Un),this.alignedSatBounds=new Array(3).fill().map(()=>new Un),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};Ke.prototype.update=function(){return function(){let t=this.matrix,e=this.min,n=this.max,i=this.points;for(let l=0;l<=1;l++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){let f=1*l|2*h|4*u,d=i[f];d.x=l?n.x:e.x,d.y=h?n.y:e.y,d.z=u?n.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,o=this.satAxes,a=i[0];for(let l=0;l<3;l++){let h=o[l],u=r[l],f=1<<l,d=i[f];h.subVectors(a,d),u.setFromPoints(h,i)}let c=this.alignedSatBounds;c[0].setFromPointsField(i,"x"),c[1].setFromPointsField(i,"y"),c[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}}();Ke.prototype.intersectsBox=function(){let s=new Un;return function(e){this.needsUpdate&&this.update();let n=e.min,i=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(s.min=n.x,s.max=i.x,a[0].isSeparated(s)||(s.min=n.y,s.max=i.y,a[1].isSeparated(s))||(s.min=n.z,s.max=i.z,a[2].isSeparated(s)))return!1;for(let c=0;c<3;c++){let l=o[c],h=r[c];if(s.setFromBox(l,e),h.isSeparated(s))return!1}return!0}}();Ke.prototype.intersectsTriangle=function(){let s=new pn,t=new Array(3),e=new Un,n=new Un,i=new C;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(s.copy(o),s.update(),o=s);let a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let f=0;f<3;f++){let d=a[f],g=c[f];if(e.setFromPoints(g,t),d.isSeparated(e))return!1}let l=o.satBounds,h=o.satAxes,u=this.points;for(let f=0;f<3;f++){let d=l[f],g=h[f];if(e.setFromPoints(g,u),d.isSeparated(e))return!1}for(let f=0;f<3;f++){let d=c[f];for(let g=0;g<4;g++){let y=h[g];if(i.crossVectors(d,y),e.setFromPoints(i,t),n.setFromPoints(i,u),e.isSeparated(n))return!1}}return!0}}();Ke.prototype.closestPointToPoint=function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}}();Ke.prototype.distanceToPoint=function(){let s=new C;return function(e){return this.closestPointToPoint(e,s),e.distanceTo(s)}}();Ke.prototype.distanceToBox=function(){let s=["x","y","z"],t=new Array(12).fill().map(()=>new vn),e=new Array(12).fill().map(()=>new vn),n=new C,i=new C;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(i),this.closestPointToPoint(i,n),o.closestPointToPoint(n,i),c&&c.copy(n),l&&l.copy(i)),0;let h=a*a,u=o.min,f=o.max,d=this.points,g=1/0;for(let m=0;m<8;m++){let p=d[m];i.copy(p).clamp(u,f);let v=p.distanceToSquared(i);if(v<g&&(g=v,c&&c.copy(p),l&&l.copy(i),v<h))return Math.sqrt(v)}let y=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){let x=(m+1)%3,M=(m+2)%3,A=p<<x|v<<M,T=1<<m|p<<x|v<<M,w=d[A],D=d[T];t[y].set(w,D);let E=s[m],U=s[x],N=s[M],k=e[y],L=k.start,z=k.end;L[E]=u[E],L[U]=p?u[U]:f[U],L[N]=v?u[N]:f[U],z[E]=f[E],z[U]=p?u[U]:f[U],z[N]=v?u[N]:f[U],y++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){i.x=m?f.x:u.x,i.y=p?f.y:u.y,i.z=v?f.z:u.z,this.closestPointToPoint(i,n);let x=i.distanceToSquared(n);if(x<g&&(g=x,c&&c.copy(n),l&&l.copy(i),x<h))return Math.sqrt(x)}for(let m=0;m<12;m++){let p=t[m];for(let v=0;v<12;v++){let x=e[v];Do(p,x,n,i);let M=n.distanceToSquared(i);if(M<g&&(g=M,c&&c.copy(n),l&&l.copy(i),M<h))return Math.sqrt(M)}}return Math.sqrt(g)}}();var rs=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var Wu=class extends rs{constructor(){super(()=>new pn)}},An=new Wu;var Xu=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},ye=new Xu;var os,Ar,wr=[],Ec=new rs(()=>new me);function Up(s,t,e,n,i,r){os=Ec.getPrimitive(),Ar=Ec.getPrimitive(),wr.push(os,Ar),ye.setBuffer(s._roots[t]);let o=qu(0,s.geometry,e,n,i,r);ye.clearBuffer(),Ec.releasePrimitive(os),Ec.releasePrimitive(Ar),wr.pop(),wr.pop();let a=wr.length;return a>0&&(Ar=wr[a-1],os=wr[a-2]),o}function qu(s,t,e,n,i=null,r=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=ye,h=s*2;if(qe(h,c)){let f=je(s,l),d=tn(h,c);return Ae(s,a,os),n(f,d,!1,o,r+s,os)}else{let E=function(N){let{uint16Array:k,uint32Array:L}=ye,z=N*2;for(;!qe(z,k);)N=hn(N),z=N*2;return je(N,L)},U=function(N){let{uint16Array:k,uint32Array:L}=ye,z=N*2;for(;!qe(z,k);)N=fn(N,L),z=N*2;return je(N,L)+tn(z,k)},f=hn(s),d=fn(s,l),g=f,y=d,m,p,v,x;if(i&&(v=os,x=Ar,Ae(g,a,v),Ae(y,a,x),m=i(v),p=i(x),p<m)){g=d,y=f;let N=m;m=p,p=N,v=x}v||(v=os,Ae(g,a,v));let M=qe(g*2,c),A=e(v,M,m,o+1,r+g),T;if(A===2){let N=E(g),L=U(g)-N;T=n(N,L,!0,o+1,r+g,v)}else T=A&&qu(g,t,e,n,i,r,o+1);if(T)return!0;x=Ar,Ae(y,a,x);let w=qe(y*2,c),D=e(x,w,p,o+1,r+y),S;if(D===2){let N=E(y),L=U(y)-N;S=n(N,L,!0,o+1,r+y,x)}else S=D&&qu(y,t,e,n,i,r,o+1);return!!S}}var No=new C,Zu=new C;function Op(s,t,e={},n=0,i=1/0){let r=n*n,o=i*i,a=1/0,c=null;if(s.shapecast({boundsTraverseOrder:h=>(No.copy(t).clamp(h.min,h.max),No.distanceToSquared(t)),intersectsBounds:(h,u,f)=>f<a&&f<o,intersectsTriangle:(h,u)=>{h.closestPointToPoint(t,No);let f=t.distanceToSquared(No);return f<a&&(Zu.copy(No),a=f,c=u),f<r}}),a===1/0)return null;let l=Math.sqrt(a);return e.point?e.point.copy(Zu):e.point=Zu.clone(),e.distance=l,e.faceIndex=c,e}var Rr=new C,Cr=new C,Pr=new C,Tc=new Et,wc=new Et,Ac=new Et,Fp=new C,Bp=new C,zp=new C,Rc=new C;function oM(s,t,e,n,i,r){let o;return r===un?o=s.intersectTriangle(n,e,t,!0,i):o=s.intersectTriangle(t,e,n,r!==ve,i),o===null?null:{distance:s.origin.distanceTo(i),point:i.clone()}}function aM(s,t,e,n,i,r,o,a,c){Rr.fromBufferAttribute(t,r),Cr.fromBufferAttribute(t,o),Pr.fromBufferAttribute(t,a);let l=oM(s,Rr,Cr,Pr,Rc,c);if(l){n&&(Tc.fromBufferAttribute(n,r),wc.fromBufferAttribute(n,o),Ac.fromBufferAttribute(n,a),l.uv=En.getInterpolation(Rc,Rr,Cr,Pr,Tc,wc,Ac,new Et)),i&&(Tc.fromBufferAttribute(i,r),wc.fromBufferAttribute(i,o),Ac.fromBufferAttribute(i,a),l.uv1=En.getInterpolation(Rc,Rr,Cr,Pr,Tc,wc,Ac,new Et)),e&&(Fp.fromBufferAttribute(e,r),Bp.fromBufferAttribute(e,o),zp.fromBufferAttribute(e,a),l.normal=En.getInterpolation(Rc,Rr,Cr,Pr,Fp,Bp,zp,new C),l.normal.dot(s.direction)>0&&l.normal.multiplyScalar(-1));let h={a:r,b:o,c:a,normal:new C,materialIndex:0};En.getNormal(Rr,Cr,Pr,h.normal),l.face=h,l.faceIndex=r}return l}function Ir(s,t,e,n,i){let r=n*3,o=r+0,a=r+1,c=r+2,l=s.index;s.index&&(o=l.getX(o),a=l.getX(a),c=l.getX(c));let{position:h,normal:u,uv:f,uv1:d}=s.attributes,g=aM(e,h,u,f,d,o,a,c,t);return g?(g.faceIndex=n,i&&i.push(g),g):null}function Ne(s,t,e,n){let i=s.a,r=s.b,o=s.c,a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),i.x=n.getX(a),i.y=n.getY(a),i.z=n.getZ(a),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function Hp(s,t,e,n,i,r){let{geometry:o,_indirectBuffer:a}=s;for(let c=n,l=n+i;c<l;c++)Ir(o,t,e,c,r)}function kp(s,t,e,n,i){let{geometry:r,_indirectBuffer:o}=s,a=1/0,c=null;for(let l=n,h=n+i;l<h;l++){let u;u=Ir(r,t,e,l),u&&u.distance<a&&(c=u,a=u.distance)}return c}function Vp(s,t,e,n,i,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let h=s,u=t+s;h<u;h++){let f;if(f=h,Ne(o,f*3,c,l),o.needsUpdate=!0,n(o,f,i,r))return!0}return!1}function Gp(s,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=s.geometry,n=e.index?e.index.array:null,i=e.attributes.position,r,o,a,c,l=0,h=s._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),u(0,l),l+=r.byteLength;function u(f,d,g=!1){let y=f*2;if(a[y+15]===65535){let p=o[f+6],v=a[y+14],x=1/0,M=1/0,A=1/0,T=-1/0,w=-1/0,D=-1/0;for(let S=3*p,E=3*(p+v);S<E;S++){let U=n[S],N=i.getX(U),k=i.getY(U),L=i.getZ(U);N<x&&(x=N),N>T&&(T=N),k<M&&(M=k),k>w&&(w=k),L<A&&(A=L),L>D&&(D=L)}return c[f+0]!==x||c[f+1]!==M||c[f+2]!==A||c[f+3]!==T||c[f+4]!==w||c[f+5]!==D?(c[f+0]=x,c[f+1]=M,c[f+2]=A,c[f+3]=T,c[f+4]=w,c[f+5]=D,!0):!1}else{let p=f+8,v=o[f+6],x=p+d,M=v+d,A=g,T=!1,w=!1;t?A||(T=t.has(x),w=t.has(M),A=!T&&!w):(T=!0,w=!0);let D=A||T,S=A||w,E=!1;D&&(E=u(p,d,A));let U=!1;S&&(U=u(v,d,A));let N=E||U;if(N)for(let k=0;k<3;k++){let L=p+k,z=v+k,$=c[L],et=c[L+3],at=c[z],nt=c[z+3];c[f+k]=$<at?$:at,c[f+k+3]=et>nt?et:nt}return N}}}var Wp=new me;function Qn(s,t,e,n){return Ae(s,t,Wp),e.intersectBox(Wp,n)}function Xp(s,t,e,n,i,r){let{geometry:o,_indirectBuffer:a}=s;for(let c=n,l=n+i;c<l;c++){let h=a?a[c]:c;Ir(o,t,e,h,r)}}function qp(s,t,e,n,i){let{geometry:r,_indirectBuffer:o}=s,a=1/0,c=null;for(let l=n,h=n+i;l<h;l++){let u;u=Ir(r,t,e,o?o[l]:l),u&&u.distance<a&&(c=u,a=u.distance)}return c}function Yp(s,t,e,n,i,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let h=s,u=t+s;h<u;h++){let f;if(f=e.resolveTriangleIndex(h),Ne(o,f*3,c,l),o.needsUpdate=!0,n(o,f,i,r))return!0}return!1}var Zp=new C;function $p(s,t,e,n,i){ye.setBuffer(s._roots[t]),$u(0,s,e,n,i),ye.clearBuffer()}function $u(s,t,e,n,i){let{float32Array:r,uint16Array:o,uint32Array:a}=ye,c=s*2;if(qe(c,o)){let h=je(s,a),u=tn(c,o);Hp(t,e,n,h,u,i)}else{let h=hn(s);Qn(h,r,n,Zp)&&$u(h,t,e,n,i);let u=fn(s,a);Qn(u,r,n,Zp)&&$u(u,t,e,n,i)}}var Kp=new C,cM=["x","y","z"];function Jp(s,t,e,n){ye.setBuffer(s._roots[t]);let i=Ku(0,s,e,n);return ye.clearBuffer(),i}function Ku(s,t,e,n){let{float32Array:i,uint16Array:r,uint32Array:o}=ye,a=s*2;if(qe(a,r)){let l=je(s,o),h=tn(a,r);return kp(t,e,n,l,h)}else{let l=vc(s,o),h=cM[l],f=n.direction[h]>=0,d,g;f?(d=hn(s),g=fn(s,o)):(d=fn(s,o),g=hn(s));let m=Qn(d,i,n,Kp)?Ku(d,t,e,n):null;if(m){let x=m.point[h];if(f?x<=i[g+l]:x>=i[g+l+3])return m}let v=Qn(g,i,n,Kp)?Ku(g,t,e,n):null;return m&&v?m.distance<=v.distance?m:v:m||v||null}}var Cc=new me,Lr=new pn,Dr=new pn,Uo=new zt,jp=new Ke,Pc=new Ke;function Qp(s,t,e,n){ye.setBuffer(s._roots[t]);let i=Ju(0,s,e,n);return ye.clearBuffer(),i}function Ju(s,t,e,n,i=null){let{float32Array:r,uint16Array:o,uint32Array:a}=ye,c=s*2;if(i===null&&(e.boundingBox||e.computeBoundingBox(),jp.set(e.boundingBox.min,e.boundingBox.max,n),i=jp),qe(c,o)){let h=t.geometry,u=h.index,f=h.attributes.position,d=e.index,g=e.attributes.position,y=je(s,a),m=tn(c,o);if(Uo.copy(n).invert(),e.boundsTree)return Ae(s,r,Pc),Pc.matrix.copy(Uo),Pc.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>Pc.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let x=y*3,M=(m+y)*3;x<M;x+=3)if(Ne(Dr,x,u,f),Dr.needsUpdate=!0,v.intersectsTriangle(Dr))return!0;return!1}});for(let p=y*3,v=(m+y)*3;p<v;p+=3){Ne(Lr,p,u,f),Lr.a.applyMatrix4(Uo),Lr.b.applyMatrix4(Uo),Lr.c.applyMatrix4(Uo),Lr.needsUpdate=!0;for(let x=0,M=d.count;x<M;x+=3)if(Ne(Dr,x,d,g),Dr.needsUpdate=!0,Lr.intersectsTriangle(Dr))return!0}}else{let h=s+8,u=a[s+6];return Ae(h,r,Cc),!!(i.intersectsBox(Cc)&&Ju(h,t,e,n,i)||(Ae(u,r,Cc),i.intersectsBox(Cc)&&Ju(u,t,e,n,i)))}}var Ic=new zt,ju=new Ke,Oo=new Ke,lM=new C,uM=new C,hM=new C,fM=new C;function tm(s,t,e,n={},i={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),ju.set(t.boundingBox.min,t.boundingBox.max,e),ju.needsUpdate=!0;let a=s.geometry,c=a.attributes.position,l=a.index,h=t.attributes.position,u=t.index,f=An.getPrimitive(),d=An.getPrimitive(),g=lM,y=uM,m=null,p=null;i&&(m=hM,p=fM);let v=1/0,x=null,M=null;return Ic.copy(e).invert(),Oo.matrix.copy(Ic),s.shapecast({boundsTraverseOrder:A=>ju.distanceToBox(A),intersectsBounds:(A,T,w)=>w<v&&w<o?(T&&(Oo.min.copy(A.min),Oo.max.copy(A.max),Oo.needsUpdate=!0),!0):!1,intersectsRange:(A,T)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:D=>Oo.distanceToBox(D),intersectsBounds:(D,S,E)=>E<v&&E<o,intersectsRange:(D,S)=>{for(let E=D,U=D+S;E<U;E++){Ne(d,3*E,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let N=A,k=A+T;N<k;N++){Ne(f,3*N,l,c),f.needsUpdate=!0;let L=f.distanceToTriangle(d,g,m);if(L<v&&(y.copy(g),p&&p.copy(m),v=L,x=N,M=E),L<r)return!0}}}});{let w=mi(t);for(let D=0,S=w;D<S;D++){Ne(d,3*D,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let E=A,U=A+T;E<U;E++){Ne(f,3*E,l,c),f.needsUpdate=!0;let N=f.distanceToTriangle(d,g,m);if(N<v&&(y.copy(g),p&&p.copy(m),v=N,x=E,M=D),N<r)return!0}}}}}),An.releasePrimitive(f),An.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=v,n.faceIndex=x,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Ic),y.applyMatrix4(Ic),i.distance=y.sub(i.point).length(),i.faceIndex=M),n)}function em(s,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=s.geometry,n=e.index?e.index.array:null,i=e.attributes.position,r,o,a,c,l=0,h=s._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),u(0,l),l+=r.byteLength;function u(f,d,g=!1){let y=f*2;if(a[y+15]===65535){let p=o[f+6],v=a[y+14],x=1/0,M=1/0,A=1/0,T=-1/0,w=-1/0,D=-1/0;for(let S=p,E=p+v;S<E;S++){let U=3*s.resolveTriangleIndex(S);for(let N=0;N<3;N++){let k=U+N;k=n?n[k]:k;let L=i.getX(k),z=i.getY(k),$=i.getZ(k);L<x&&(x=L),L>T&&(T=L),z<M&&(M=z),z>w&&(w=z),$<A&&(A=$),$>D&&(D=$)}}return c[f+0]!==x||c[f+1]!==M||c[f+2]!==A||c[f+3]!==T||c[f+4]!==w||c[f+5]!==D?(c[f+0]=x,c[f+1]=M,c[f+2]=A,c[f+3]=T,c[f+4]=w,c[f+5]=D,!0):!1}else{let p=f+8,v=o[f+6],x=p+d,M=v+d,A=g,T=!1,w=!1;t?A||(T=t.has(x),w=t.has(M),A=!T&&!w):(T=!0,w=!0);let D=A||T,S=A||w,E=!1;D&&(E=u(p,d,A));let U=!1;S&&(U=u(v,d,A));let N=E||U;if(N)for(let k=0;k<3;k++){let L=p+k,z=v+k,$=c[L],et=c[L+3],at=c[z],nt=c[z+3];c[f+k]=$<at?$:at,c[f+k+3]=et>nt?et:nt}return N}}}var nm=new C;function im(s,t,e,n,i){ye.setBuffer(s._roots[t]),Qu(0,s,e,n,i),ye.clearBuffer()}function Qu(s,t,e,n,i){let{float32Array:r,uint16Array:o,uint32Array:a}=ye,c=s*2;if(qe(c,o)){let h=je(s,a),u=tn(c,o);Xp(t,e,n,h,u,i)}else{let h=hn(s);Qn(h,r,n,nm)&&Qu(h,t,e,n,i);let u=fn(s,a);Qn(u,r,n,nm)&&Qu(u,t,e,n,i)}}var sm=new C,dM=["x","y","z"];function rm(s,t,e,n){ye.setBuffer(s._roots[t]);let i=th(0,s,e,n);return ye.clearBuffer(),i}function th(s,t,e,n){let{float32Array:i,uint16Array:r,uint32Array:o}=ye,a=s*2;if(qe(a,r)){let l=je(s,o),h=tn(a,r);return qp(t,e,n,l,h)}else{let l=vc(s,o),h=dM[l],f=n.direction[h]>=0,d,g;f?(d=hn(s),g=fn(s,o)):(d=fn(s,o),g=hn(s));let m=Qn(d,i,n,sm)?th(d,t,e,n):null;if(m){let x=m.point[h];if(f?x<=i[g+l]:x>=i[g+l+3])return m}let v=Qn(g,i,n,sm)?th(g,t,e,n):null;return m&&v?m.distance<=v.distance?m:v:m||v||null}}var Lc=new me,Nr=new pn,Ur=new pn,Fo=new zt,om=new Ke,Dc=new Ke;function am(s,t,e,n){ye.setBuffer(s._roots[t]);let i=eh(0,s,e,n);return ye.clearBuffer(),i}function eh(s,t,e,n,i=null){let{float32Array:r,uint16Array:o,uint32Array:a}=ye,c=s*2;if(i===null&&(e.boundingBox||e.computeBoundingBox(),om.set(e.boundingBox.min,e.boundingBox.max,n),i=om),qe(c,o)){let h=t.geometry,u=h.index,f=h.attributes.position,d=e.index,g=e.attributes.position,y=je(s,a),m=tn(c,o);if(Fo.copy(n).invert(),e.boundsTree)return Ae(s,r,Dc),Dc.matrix.copy(Fo),Dc.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>Dc.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let x=y,M=m+y;x<M;x++)if(Ne(Ur,3*t.resolveTriangleIndex(x),u,f),Ur.needsUpdate=!0,v.intersectsTriangle(Ur))return!0;return!1}});for(let p=y,v=m+y;p<v;p++){let x=t.resolveTriangleIndex(p);Ne(Nr,3*x,u,f),Nr.a.applyMatrix4(Fo),Nr.b.applyMatrix4(Fo),Nr.c.applyMatrix4(Fo),Nr.needsUpdate=!0;for(let M=0,A=d.count;M<A;M+=3)if(Ne(Ur,M,d,g),Ur.needsUpdate=!0,Nr.intersectsTriangle(Ur))return!0}}else{let h=s+8,u=a[s+6];return Ae(h,r,Lc),!!(i.intersectsBox(Lc)&&eh(h,t,e,n,i)||(Ae(u,r,Lc),i.intersectsBox(Lc)&&eh(u,t,e,n,i)))}}var Nc=new zt,nh=new Ke,Bo=new Ke,pM=new C,mM=new C,gM=new C,xM=new C;function cm(s,t,e,n={},i={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),nh.set(t.boundingBox.min,t.boundingBox.max,e),nh.needsUpdate=!0;let a=s.geometry,c=a.attributes.position,l=a.index,h=t.attributes.position,u=t.index,f=An.getPrimitive(),d=An.getPrimitive(),g=pM,y=mM,m=null,p=null;i&&(m=gM,p=xM);let v=1/0,x=null,M=null;return Nc.copy(e).invert(),Bo.matrix.copy(Nc),s.shapecast({boundsTraverseOrder:A=>nh.distanceToBox(A),intersectsBounds:(A,T,w)=>w<v&&w<o?(T&&(Bo.min.copy(A.min),Bo.max.copy(A.max),Bo.needsUpdate=!0),!0):!1,intersectsRange:(A,T)=>{if(t.boundsTree){let w=t.boundsTree;return w.shapecast({boundsTraverseOrder:D=>Bo.distanceToBox(D),intersectsBounds:(D,S,E)=>E<v&&E<o,intersectsRange:(D,S)=>{for(let E=D,U=D+S;E<U;E++){let N=w.resolveTriangleIndex(E);Ne(d,3*N,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let k=A,L=A+T;k<L;k++){let z=s.resolveTriangleIndex(k);Ne(f,3*z,l,c),f.needsUpdate=!0;let $=f.distanceToTriangle(d,g,m);if($<v&&(y.copy(g),p&&p.copy(m),v=$,x=k,M=E),$<r)return!0}}}})}else{let w=mi(t);for(let D=0,S=w;D<S;D++){Ne(d,3*D,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let E=A,U=A+T;E<U;E++){let N=s.resolveTriangleIndex(E);Ne(f,3*N,l,c),f.needsUpdate=!0;let k=f.distanceToTriangle(d,g,m);if(k<v&&(y.copy(g),p&&p.copy(m),v=k,x=E,M=D),k<r)return!0}}}}}),An.releasePrimitive(f),An.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=v,n.faceIndex=x,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Nc),y.applyMatrix4(Nc),i.distance=y.sub(i.point).length(),i.faceIndex=M),n)}function lm(){return typeof SharedArrayBuffer<"u"}var zo=new ye.constructor,Uc=new ye.constructor,as=new rs(()=>new me),Or=new me,Fr=new me,ih=new me,sh=new me,rh=!1;function um(s,t,e,n){if(rh)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");rh=!0;let i=s._roots,r=t._roots,o,a=0,c=0,l=new zt().copy(e).invert();for(let h=0,u=i.length;h<u;h++){zo.setBuffer(i[h]),c=0;let f=as.getPrimitive();Ae(0,zo.float32Array,f),f.applyMatrix4(l);for(let d=0,g=r.length;d<g&&(Uc.setBuffer(r[h]),o=ci(0,0,e,l,n,a,c,0,0,f),Uc.clearBuffer(),c+=r[d].length,!o);d++);if(as.releasePrimitive(f),zo.clearBuffer(),a+=i[h].length,o)break}return rh=!1,o}function ci(s,t,e,n,i,r=0,o=0,a=0,c=0,l=null,h=!1){let u,f;h?(u=Uc,f=zo):(u=zo,f=Uc);let d=u.float32Array,g=u.uint32Array,y=u.uint16Array,m=f.float32Array,p=f.uint32Array,v=f.uint16Array,x=s*2,M=t*2,A=qe(x,y),T=qe(M,v),w=!1;if(T&&A)h?w=i(je(t,p),tn(t*2,v),je(s,g),tn(s*2,y),c,o+t,a,r+s):w=i(je(s,g),tn(s*2,y),je(t,p),tn(t*2,v),a,r+s,c,o+t);else if(T){let D=as.getPrimitive();Ae(t,m,D),D.applyMatrix4(e);let S=hn(s),E=fn(s,g);Ae(S,d,Or),Ae(E,d,Fr);let U=D.intersectsBox(Or),N=D.intersectsBox(Fr);w=U&&ci(t,S,n,e,i,o,r,c,a+1,D,!h)||N&&ci(t,E,n,e,i,o,r,c,a+1,D,!h),as.releasePrimitive(D)}else{let D=hn(t),S=fn(t,p);Ae(D,m,ih),Ae(S,m,sh);let E=l.intersectsBox(ih),U=l.intersectsBox(sh);if(E&&U)w=ci(s,D,e,n,i,r,o,a,c+1,l,h)||ci(s,S,e,n,i,r,o,a,c+1,l,h);else if(E)if(A)w=ci(s,D,e,n,i,r,o,a,c+1,l,h);else{let N=as.getPrimitive();N.copy(ih).applyMatrix4(e);let k=hn(s),L=fn(s,g);Ae(k,d,Or),Ae(L,d,Fr);let z=N.intersectsBox(Or),$=N.intersectsBox(Fr);w=z&&ci(D,k,n,e,i,o,r,c,a+1,N,!h)||$&&ci(D,L,n,e,i,o,r,c,a+1,N,!h),as.releasePrimitive(N)}else if(U)if(A)w=ci(s,S,e,n,i,r,o,a,c+1,l,h);else{let N=as.getPrimitive();N.copy(sh).applyMatrix4(e);let k=hn(s),L=fn(s,g);Ae(k,d,Or),Ae(L,d,Fr);let z=N.intersectsBox(Or),$=N.intersectsBox(Fr);w=z&&ci(S,k,n,e,i,o,r,c,a+1,N,!h)||$&&ci(S,L,n,e,i,o,r,c,a+1,N,!h),as.releasePrimitive(N)}}return w}var Oc=new Ke,hm=new me,yM={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0},Ho=class s{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,i=t._roots,r=t._indirectBuffer,o=n.getIndex(),a;return e.cloneBuffers?a={roots:i.map(c=>c.slice()),index:o.array.slice(),indirectBuffer:r?r.slice():null}:a={roots:i,index:o.array,indirectBuffer:r},a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:i,roots:r,indirectBuffer:o}=t,a=new s(e,{...n,[xc]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=e.getIndex();if(c===null){let l=new Ie(t.index,1,!1);e.setIndex(l)}else c.array!==i&&(c.array.set(i),c.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...yM,[xc]:!1},e),e.useSharedArrayBuffer&&!lm())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[xc]||(Dp(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new me)));let{_indirectBuffer:n}=this;this.resolveTriangleIndex=e.indirect?i=>n[i]:i=>i}refit(t=null){return(this.indirect?em:Gp)(this,t)}traverse(t,e=0){let n=this._roots[e],i=new Uint32Array(n),r=new Uint16Array(n);o(0);function o(a,c=0){let l=a*2,h=r[l+15]===65535;if(h){let u=i[a+6],f=r[l+14];t(c,h,new Float32Array(n,a*4,6),u,f)}else{let u=a+32/4,f=i[a+6],d=i[a+7];t(c,h,new Float32Array(n,a*4,6),d)||(o(u,c+1),o(f,c+1))}}}raycast(t,e=Hn){let n=this._roots,i=this.geometry,r=[],o=e.isMaterial,a=Array.isArray(e),c=i.groups,l=o?e.side:e,h=this.indirect?im:$p;for(let u=0,f=n.length;u<f;u++){let d=a?e[c[u].materialIndex].side:l,g=r.length;if(h(this,u,d,t,r),a){let y=c[u].materialIndex;for(let m=g,p=r.length;m<p;m++)r[m].face.materialIndex=y}}return r}raycastFirst(t,e=Hn){let n=this._roots,i=this.geometry,r=e.isMaterial,o=Array.isArray(e),a=null,c=i.groups,l=r?e.side:e,h=this.indirect?rm:Jp;for(let u=0,f=n.length;u<f;u++){let d=o?e[c[u].materialIndex].side:l,g=h(this,u,d,t);g!=null&&(a==null||g.distance<a.distance)&&(a=g,o&&(g.face.materialIndex=c[u].materialIndex))}return a}intersectsGeometry(t,e){let n=!1,i=this._roots,r=this.indirect?am:Qp;for(let o=0,a=i.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){let e=An.getPrimitive(),n=this.indirect?Yp:Vp,{boundsTraverseOrder:i,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=t;if(o&&a){let u=o;o=(f,d,g,y,m)=>u(f,d,g,y,m)?!0:n(f,d,this,a,g,y,e)}else o||(a?o=(u,f,d,g)=>n(u,f,this,a,d,g,e):o=(u,f,d)=>d);let c=!1,l=0,h=this._roots;for(let u=0,f=h.length;u<f;u++){let d=h[u];if(c=Up(this,u,r,o,i,l),c)break;l+=d.byteLength}return An.releasePrimitive(e),c}bvhcast(t,e,n){let{intersectsRanges:i,intersectsTriangles:r}=n,o=An.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?g=>{let y=this.resolveTriangleIndex(g);Ne(o,y*3,a,c)}:g=>{Ne(o,g*3,a,c)},h=An.getPrimitive(),u=t.geometry.index,f=t.geometry.attributes.position,d=t.indirect?g=>{let y=t.resolveTriangleIndex(g);Ne(h,y*3,u,f)}:g=>{Ne(h,g*3,u,f)};if(r){let g=(y,m,p,v,x,M,A,T)=>{for(let w=p,D=p+v;w<D;w++){d(w),h.a.applyMatrix4(e),h.b.applyMatrix4(e),h.c.applyMatrix4(e),h.needsUpdate=!0;for(let S=y,E=y+m;S<E;S++)if(l(S),o.needsUpdate=!0,r(o,h,S,w,x,M,A,T))return!0}return!1};if(i){let y=i;i=function(m,p,v,x,M,A,T,w){return y(m,p,v,x,M,A,T,w)?!0:g(m,p,v,x,M,A,T,w)}}else i=g}return um(this,t,e,i)}intersectsBox(t,e){return Oc.set(t.min,t.max,e),Oc.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Oc.intersectsBox(n),intersectsTriangle:n=>Oc.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},i={},r=0,o=1/0){return(this.indirect?cm:tm)(this,t,e,n,i,r,o)}closestPointToPoint(t,e={},n=0,i=1/0){return Op(this,t,e,n,i)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{Ae(0,new Float32Array(n),hm),t.union(hm)}),t}};var fm=`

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
`;var dm=`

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
`;var rT=`
	${fm}
	${dm}
`;var Bc={real:{h:1.8,r:.21,step:.27,walk:1.5,run:3.6,jump:.5,g:9.8,cam:2.4},micro:{h:.175,r:.035,step:.03,walk:.32,run:.9,jump:.3,g:4,cam:.45}},pm=(s,t,e)=>Object.fromEntries(Object.keys(s).map(n=>[n,s[n]*(t[n]/s[n])**e])),vM=s=>{for(let t=s;t;t=t.parent)if(!t.visible)return!1;return!0};function oh(s,t,{skip:e=/^(sky|outside|dust|screen|string lights|sunbeam)$/,pad:n=1.5,top:i=12}={}){s.updateMatrixWorld(!0);let r=[],o=new C,a=new C,c=new C,l=new zt,h=t.x0-n,u=t.x1+n,f=t.z0-n,d=t.z1+n,g=w=>[o,a,c].every(w);s.traverse(w=>{if(!w.isMesh||w.isSkinnedMesh||e.test(w.name)||w.userData.ghost||!vM(w))return;let D=w.geometry,S=D.attributes.position,E=D.index,U=E?E.count:S.count;for(let N=0;N<(w.isInstancedMesh?w.count:1);N++){w.isInstancedMesh?(w.getMatrixAt(N,l),l.premultiply(w.matrixWorld)):l.copy(w.matrixWorld);for(let k=0;k+2<U;k+=3)[o,a,c].forEach((L,z)=>L.fromBufferAttribute(S,E?E.getX(k+z):k+z).applyMatrix4(l)),!(g(L=>L.x<h)||g(L=>L.x>u)||g(L=>L.z<f)||g(L=>L.z>d)||g(L=>L.y>i)||g(L=>L.y<-3))&&r.push(o.x,o.y,o.z,a.x,a.y,a.z,c.x,c.y,c.z)}});let y=new Le;y.setAttribute("position",new Ie(new Float32Array(r),3));let m=new Ho(y),p=new Pi,v=new vn,x=new me,M=new C,A=new C,T=new C;return{count:r.length/9,bvh:m,ray(w,D){return p.origin.copy(w),p.direction.copy(D),m.raycastFirst(p,ve)?.distance??1/0},push(w,D,S,E,U=5){let N=0;for(let k=0;k<U;k++){v.start.set(w.x,w.y+S+D,w.z),v.end.set(w.x,Math.max(w.y+S+D+1e-4,w.y+E-D),w.z),x.makeEmpty(),x.expandByPoint(v.start),x.expandByPoint(v.end),x.expandByScalar(D);let L=0,z=0,$=0;if(m.shapecast({intersectsBounds:et=>et.intersectsBox(x),intersectsTriangle:et=>{let at=et.closestPointToSegment(v,M,A);if(at>=D-1e-6||D-at<=L)return!1;let nt=A.x-M.x,xt=A.z-M.z,mt=Math.hypot(nt,xt);return(mt<1e-5||at<1e-5)&&(et.getNormal(T),nt=T.x,xt=T.z,mt=Math.hypot(nt,xt),mt<.001&&(nt=1,xt=0,mt=1)),L=D-at,z=nt/mt,$=xt/mt,!1}}),N=L,L<1e-5)break;w.x+=z*(L+1e-5),w.z+=$*(L+1e-5)}return N}}}var MM=new C(0,-1,0),Fc=new C(0,1,0);function mm(s,t,e=null){let n=new C,i=new C,r={at:new C(t.x,t.y??0,t.z),vy:0,ground:!0,heading:t.yaw??0,speed:0,deep:0},o=r.at.clone(),a=(f,d,g)=>{let y=s.ray(n.set(f,d,g),MM);return y===1/0?null:d-y};function c(f,d,g,y){let m=a(f,d+y.step,g);return m===null||Math.abs(m-d)>y.step||(i.set(f,m,g),s.ray(n.set(f,m+y.step,g),Fc)<y.h-y.step)||s.push(i,y.r,y.step,y.h,1)>1e-5?null:m}function l(f,d=null,g=3){let{x:y,y:m,z:p}=r.at,v=[m,m-.2,m-.45,m-.8,0],x=null;for(let M=0;M<=g;M+=.08)for(let A=0,T=M?20:1;A<T;A++){let w=A/T*Math.PI*2,D=y+Math.cos(w)*M,S=p+Math.sin(w)*M;for(let E of v){let U=c(D,E,S,f);if(U===null)continue;let N=new C(D-y,0,S-p),k=N.length();if(d&&k>.01&&s.ray(n.set(y,m+d.h*.6,p),N.normalize())<k){x??=[D,U,S];continue}return r.at.set(D,U,S),r.vy=0,r.deep=0,o.copy(r.at),!0}}return x?(r.at.set(...x),r.vy=0,r.deep=0,o.copy(r.at),!0):!1}let h=f=>r.ground?(r.vy=Math.sqrt(2*f.g*f.jump),r.ground=!1,!0):!1;function u(f,d,g,y,m){let p=Math.min(1,Math.hypot(d,g)),v=p>.08?(y?m.run:m.walk)*p:0;if(r.speed+=(v-r.speed)*(1-Math.exp(-f*10)),p>.08){let S=Math.atan2(d,g)-r.heading;r.heading+=Math.atan2(Math.sin(S),Math.cos(S))*(1-Math.exp(-f*12))}let x=p>.08?d/Math.hypot(d,g):Math.sin(r.heading),M=p>.08?g/Math.hypot(d,g):Math.cos(r.heading),A=r.speed*f,T=Math.max(1,Math.ceil(A/(m.r*.5)));for(let S=0;S<T;S++){let{x:E,z:U}=r.at;r.at.x+=x*A/T,r.at.z+=M*A/T,e&&(r.at.x=Math.min(e.x1-m.r,Math.max(e.x0+m.r,r.at.x)),r.at.z=Math.min(e.z1-m.r,Math.max(e.z0+m.r,r.at.z)));let N=s.ray(n.set(r.at.x,r.at.y+m.step,r.at.z),Fc)+m.step,k=s.push(r.at,m.r,m.step,Math.max(m.step+m.r*2,Math.min(m.h,N-.01))),L=a(r.at.x,r.at.y+m.step,r.at.z),z=L!==null&&L>r.at.y+.001&&s.ray(n.set(r.at.x,L+m.step,r.at.z),Fc)<m.h-m.step;if(k>m.r*.25&&k>=r.deep-1e-4||L===null||z){r.at.x=E,r.at.z=U;break}r.deep=k}let w=r.at.y;if(!r.ground){let S=r.vy*f;if(S>0){let E=s.ray(n.set(r.at.x,r.at.y+m.h*.5,r.at.z),Fc)-m.h*.5;S>=E&&(S=Math.max(0,E-.001),r.vy=0)}r.at.y+=S,r.vy-=m.g*f}let D=a(r.at.x,Math.max(w,r.at.y)+m.step,r.at.z);D!==null&&(r.ground?D>=r.at.y-m.step*1.2?r.at.y+=(D-r.at.y)*(1-Math.exp(-f*22)):(r.ground=!1,r.vy=0):r.vy<=0&&r.at.y<=D&&(r.at.y=D,r.vy=0,r.ground=!0)),r.ground&&D!==null?o.copy(r.at):(r.at.y<o.y-12||D===null&&!r.ground&&r.vy<-3)&&(r.at.copy(o),r.vy=0,r.ground=!0)}return Object.assign(r,{step:u,jump:h,settle:l,fits:c,floorUnder:a})}function ah(s,t,e,n){let i=new C().subVectors(e,t),r=i.length(),o=s.ray(t,i.normalize());return Math.max(0,Math.min(1,(o-n)/r))}function ch(s,t){if(t===Zd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===To||t===uc){let e=s.getIndex();if(e===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===To)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}var zr=class extends Ni{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new mh(e)}),this.register(function(e){return new Eh(e)}),this.register(function(e){return new Th(e)}),this.register(function(e){return new wh(e)}),this.register(function(e){return new xh(e)}),this.register(function(e){return new yh(e)}),this.register(function(e){return new _h(e)}),this.register(function(e){return new vh(e)}),this.register(function(e){return new ph(e)}),this.register(function(e){return new Mh(e)}),this.register(function(e){return new gh(e)}),this.register(function(e){return new Sh(e)}),this.register(function(e){return new bh(e)}),this.register(function(e){return new fh(e)}),this.register(function(e){return new Ah(e)}),this.register(function(e){return new Rh(e)})}load(t,e,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ns.extractUrlBase(t);o=ns.resolveURL(l,this.path)}else o=ns.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){i?i(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new So(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===vm){try{o[ge.KHR_BINARY_GLTF]=new Ch(t)}catch(u){i&&i(u);return}r=JSON.parse(o[ge.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Oh(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ge.KHR_MATERIALS_UNLIT:o[u]=new dh;break;case ge.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ph(r,this.dracoLoader);break;case ge.KHR_TEXTURE_TRANSFORM:o[u]=new Ih;break;case ge.KHR_MESH_QUANTIZATION:o[u]=new Lh;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function bM(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}var ge={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},fh=class{constructor(t){this.parser=t,this.name=ge.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,h=new Vt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],rn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new vr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ln(h),l.distance=u;break;case"spot":l=new rc(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,ls(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},dh=class{constructor(){this.name=ge.KHR_MATERIALS_UNLIT}getMaterialType(){return Xe}extendParams(t,e,n){let i=[];t.color=new Vt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],rn),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,be))}return Promise.all(i)}},ph=class{constructor(t){this.parser=t,this.name=ge.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},mh=class{constructor(t){this.parser=t,this.name=ge.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Et(a,a)}return Promise.all(r)}},gh=class{constructor(t){this.parser=t,this.name=ge.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},xh=class{constructor(t){this.parser=t,this.name=ge.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new Vt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],rn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,be)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},yh=class{constructor(t){this.parser=t,this.name=ge.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},_h=class{constructor(t){this.parser=t,this.name=ge.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Vt().setRGB(a[0],a[1],a[2],rn),Promise.all(r)}},vh=class{constructor(t){this.parser=t,this.name=ge.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Mh=class{constructor(t){this.parser=t,this.name=ge.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new Vt().setRGB(a[0],a[1],a[2],rn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,be)),Promise.all(r)}},bh=class{constructor(t){this.parser=t,this.name=ge.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},Sh=class{constructor(t){this.parser=t,this.name=ge.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Eh=class{constructor(t){this.parser=t,this.name=ge.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},Th=class{constructor(t){this.parser=t,this.name=ge.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},wh=class{constructor(t){this.parser=t,this.name=ge.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Ah=class{constructor(t){this.name=ge.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Rh=class{constructor(t){this.name=ge.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==ti.TRIANGLES&&l.mode!==ti.TRIANGLE_STRIP&&l.mode!==ti.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let y=new zt,m=new C,p=new Fe,v=new C(1,1,1),x=new fi(g.geometry,g.material,f);for(let M=0;M<f;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,M),c.SCALE&&v.fromBufferAttribute(c.SCALE,M),x.setMatrixAt(M,y.compose(m,p,v));for(let M in c)if(M==="_COLOR_0"){let A=c[M];x.instanceColor=new ws(A.array,A.itemSize,A.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,c[M]);Se.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},vm="glTF",ko=12,gm={JSON:1313821514,BIN:5130562},Ch=class{constructor(t){this.name=ge.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,ko),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==vm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ko,r=new DataView(t,ko),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===gm.JSON){let l=new Uint8Array(t,ko+o,a);this.content=n.decode(l)}else if(c===gm.BIN){let l=ko+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ph=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ge.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Nh[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=Nh[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],d=Br[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let y=d.attributes[g],m=c[g];m!==void 0&&(y.normalized=m)}u(d)},a,l,rn,f)})})}},Ih=class{constructor(){this.name=ge.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Lh=class{constructor(){this.name=ge.KHR_MESH_QUANTIZATION}},zc=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,g=t*l,y=g-l,m=-2*d+3*f,p=d-f,v=1-m,x=p-f+u;for(let M=0;M!==a;M++){let A=o[y+M+a],T=o[y+M+c]*h,w=o[g+M+a],D=o[g+M]*h;r[M]=v*A+x*T+m*w+p*D}return r}},SM=new Fe,Dh=class extends zc{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return SM.fromArray(r).normalize().toArray(r),r}},ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Br={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xm={9728:en,9729:Sn,9984:wa,9985:Tu,9986:to,9987:Ji},ym={33071:_n,33648:co,10497:Ai},lh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},EM={CUBICSPLINE:void 0,LINEAR:Ss,STEP:hr},uh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function TM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new In({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hn})),s.DefaultMaterial}function Ls(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function ls(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function wM(s,t,e){let n=!1,i=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function AM(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function RM(s){let t,e=s.extensions&&s.extensions[ge.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+hh(e.attributes):t=s.indices+":"+hh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+hh(s.targets[n]);return t}function hh(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Uh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function CM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var PM=new zt,Oh=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new bM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new ic(this.options.manager):this.textureLoader=new oc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new So(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ls(r,a,i),ls(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ge.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ns.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=lh[i.type],a=Br[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Ie(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=lh[i.type],l=Br[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,y,m;if(d&&d!==u){let p=Math.floor(f/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,x=e.cache.get(v);x||(y=new l(a,p*d,i.count*d/h),x=new mr(y,d/h),e.cache.add(v,x)),m=new Ts(x,c,f%d/h,g)}else a===null?y=new l(i.count*c):y=new l(a,f,i.count*c),m=new Ie(y,c,g);if(i.sparse!==void 0){let p=lh.SCALAR,v=Br[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,A=new v(o[1],x,i.sparse.count*p),T=new l(o[2],M,i.sparse.count*c);a!==null&&(m=new Ie(m.array.slice(),m.itemSize,m.normalized));for(let w=0,D=A.length;w<D;w++){let S=A[w];if(m.setX(S,T[w*c]),c>=2&&m.setY(S,T[w*c+1]),c>=3&&m.setZ(S,T[w*c+2]),c>=4&&m.setW(S,T[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let i=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=xm[f.magFilter]||Sn,h.minFilter=xm[f.minFilter]||Ji,h.wrapS=ym[f.wrapS]||Ai,h.wrapT=ym[f.wrapT]||Ai,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;e.isImageBitmapLoader===!0&&(g=function(y){let m=new dn(y);m.needsUpdate=!0,f(m)}),e.load(ns.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),u.userData.mimeType=o.mimeType||CM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ge.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ge.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ge.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ji,Cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new xo,Cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return In}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],o,a={},c=r.extensions||{},l=[];if(c[ge.KHR_MATERIALS_UNLIT]){let u=i[ge.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Vt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],rn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,be)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=ve);let h=r.alphaMode||uh.OPAQUE;if(h===uh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===uh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Xe&&(l.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Et(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Xe&&(l.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Xe){let u=r.emissiveFactor;a.emissive=new Vt().setRGB(u[0],u[1],u[2],rn)}return r.emissiveTexture!==void 0&&o!==Xe&&l.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,be)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ls(u,r),e.associations.set(u,{materials:t}),r.extensions&&Ls(i,u,r),u})}createUniqueName(t){let e=Ce.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return _m(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],h=RM(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[ge.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=_m(new Le,l,e),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?TM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let y=h[d],m=o[d],p,v=l[d];if(m.mode===ti.TRIANGLES||m.mode===ti.TRIANGLE_STRIP||m.mode===ti.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Wa(y,v):new $e(y,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ti.TRIANGLE_STRIP?p.geometry=ch(p.geometry,uc):m.mode===ti.TRIANGLE_FAN&&(p.geometry=ch(p.geometry,To));else if(m.mode===ti.LINES)p=new qa(y,v);else if(m.mode===ti.LINE_STRIP)p=new gr(y,v);else if(m.mode===ti.LINE_LOOP)p=new Ya(y,v);else if(m.mode===ti.POINTS)p=new As(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&AM(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),ls(p,r),m.extensions&&Ls(i,p,m),e.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&Ls(i,u[0],r),u[0];let f=new fe;r.extensions&&Ls(i,f,r),e.associations.set(f,{meshes:t});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new sn(Mr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new pr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),ls(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new zt;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Xa(a,c)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],y=d.target,m=y.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],y=u[3],m=u[4],p=[];for(let v=0,x=f.length;v<x;v++){let M=f[v],A=d[v],T=g[v],w=y[v],D=m[v];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let S=n._createAnimationTracks(M,A,T,w,D);if(S)for(let E=0;E<S.length;E++)p.push(S[E])}return new yr(r,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,PM)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new go:l.length>1?h=new fe:l.length===1?h=l[0]:h=new Se,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ls(h,r),r.extensions&&Ls(n,h,r),r.matrix!==void 0){let u=new zt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new fe;n.name&&(r.name=i.createUniqueName(n.name)),ls(r,n),n.extensions&&Ls(e,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof Cn||f instanceof dn)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(t,e,n,i,r){let o=[],a=t.name?t.name:t.uuid,c=[];cs[r.path]===cs.weights?t.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(cs[r.path]){case cs.weights:l=Li;break;case cs.rotation:l=pi;break;case cs.position:case cs.scale:l=Di;break;default:switch(n.itemSize){case 1:l=Li;break;case 2:case 3:default:l=Di;break}break}let h=i.interpolation!==void 0?EM[i.interpolation]:Ss,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+cs[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Uh(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof pi?Dh:zc;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function IM(s,t,e){let n=t.attributes,i=new me;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),a.normalized){let h=Uh(Br[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new C,c=new C;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let y=Uh(Br[f.componentType]);c.multiplyScalar(y)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Tn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function _m(s,t,e){let n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Nh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){let o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return Me.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Me.workingColorSpace}" not supported.`),ls(s,t),IM(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?wM(s,t.targets,e):s})}function Mm(s){s.traverse(t=>{if(!t.isMesh)return;t.castShadow=!0,t.frustumCulled=!1,t.isSkinnedMesh&&t.normalizeSkinWeights();let e=t.material;e.transparent=!1,e.depthWrite=!0,e.alphaTest=/short02|eye|brow|high-poly/.test(e.name)?.5:0,/high-poly/.test(e.name)&&(e.roughness=.12,e.metalness=0),/brow/.test(e.name)&&(e.alphaTest=.25,e.side=ve,e.roughness=.75,e.metalness=0,e.emissive.set(1839884)),/body|ears|lips/.test(e.name)&&(e.roughness=.62)})}var Hr=new C(1,0,0),LM=new C(0,1,0),bm=-1,us=(s,t)=>new Fe().setFromAxisAngle(s,t);async function Sm(s){let t=await new Promise((p,v)=>new zr().parse(s,"",p,v)),e=t.scene;Mm(e),e.updateMatrixWorld(!0);let n=new me().setFromObject(e),i=n.max.y-n.min.y,r={},o={},a={},c={};e.traverse(p=>{p.isBone&&(r[p.name]=p),p.castShadow=!1});for(let[p,v]of Object.entries(r))o[p]=v.getWorldQuaternion(new Fe),a[p]=v.quaternion.clone(),c[p]=v.getWorldPosition(new C);let l={};for(let p of["l","r"]){let v=c[`lowerarm_${p}`].clone().sub(c[`upperarm_${p}`]).normalize();l[p]=new Fe().setFromUnitVectors(v,new C(Math.sign(v.x)*.16,-1,.02).normalize())}let h={};for(let p of["l","r"]){let v=c[`hand_${p}`].clone().sub(c[`lowerarm_${p}`]).normalize();h[p]=new Fe().setFromUnitVectors(v,new C(Math.sign(v.x)*.06,-1,.06).normalize())}for(let p of["l","r"]){let v=c[`index_01_${p}`].clone().sub(c[`pinky_01_${p}`]).normalize().multiplyScalar(p==="l"?bm:-bm);for(let x of["index","middle","ring","pinky"])for(let M of["01","02","03"]){let A=`${x}_${M}_${p}`;r[A]&&r[A].quaternion.copy(a[A]).multiply(us(v.clone().applyQuaternion(o[A].clone().invert()).normalize(),.55))}}let u=new fe,f=new fe;u.add(e),e.position.y=-n.min.y,u.scale.setScalar(1/i),f.add(u);let d=0,g=0,y=0,m=new Fe;return{root:f,update(p,v,x=!1){y+=p,g+=(v-g)*(1-Math.exp(-p*12)),d+=p*(4.2+3.4*g)*(g>.02?1:0)*Math.min(1,.45+g);let M=x?.7:Math.sin(d),A=x?.4:Math.cos(d),T=x?.8:g,w={},D=(E,U,N)=>{let k=r[E];k&&(w[E]=N,k.quaternion.copy(m.copy(w[U]||o[U]).invert().multiply(N)))};for(let[E,U]of[["l",1],["r",-1]]){let N=-.5*T*M*U,k=.95*T*Math.max(0,A*U)+.08*T+(x?.35:0);D(`thigh_${E}`,"pelvis",us(Hr,N).multiply(o[`thigh_${E}`])),D(`calf_${E}`,`thigh_${E}`,us(Hr,N+k).multiply(o[`calf_${E}`])),D(`foot_${E}`,`calf_${E}`,us(Hr,Math.max(-.2,Math.min(.35,N*.4+k*.25))).multiply(o[`foot_${E}`]))}let S=us(LM,.1*T*M).multiply(us(Hr,.012*Math.sin(y*1.7)));r.spine_02&&r.spine_02.quaternion.copy(m.copy(o[r.spine_02.parent.name]).invert().multiply(S).multiply(o.spine_02));for(let[E,U]of[["l",1],["r",-1]]){let N=.45*T*M*U,k=.1+.28*T+.18*T*Math.max(0,-M*U),L=r[`clavicle_${E}`];f.updateMatrixWorld(!0);let z=f.getWorldQuaternion(new Fe).invert(),$=z.multiply(L.getWorldQuaternion(new Fe)),et=us(Hr,N).multiply(l[E]).multiply(o[`upperarm_${E}`]),at=us(Hr,N-k).multiply(h[E]),nt=at.clone().multiply(o[`lowerarm_${E}`]);r[`upperarm_${E}`].quaternion.copy($.invert().multiply(et)),r[`lowerarm_${E}`].quaternion.copy(et.clone().invert().multiply(nt)),r[`hand_${E}`].quaternion.copy(nt.clone().invert().multiply(at.clone().multiply(o[`hand_${E}`])))}u.position.y=-.01*T*Math.abs(M),u.rotation.x=.05*Math.min(1,g*.6)}}}var ze=(s,t={})=>new In({color:s,roughness:.6,...t}),pe=(s,t,e=0,n=0,i=0)=>{let r=new $e(s,t);return r.position.set(e,n,i),r.castShadow=!0,r.receiveShadow=!0,r},li=(s,t,e,n=28,i=!1)=>new $n(s,t,e,n,1,i),Vn=(s,t,e)=>new Pn(s,t,e),DM=(s,t,e,n)=>{let i=new ri,r=s/2,o=t/2;return i.moveTo(-r+e,-o),i.lineTo(r-e,-o),i.quadraticCurveTo(r,-o,r,-o+e),i.lineTo(r,o-e),i.quadraticCurveTo(r,o,r-e,o),i.lineTo(-r+e,o),i.quadraticCurveTo(-r,o,-r,o-e),i.lineTo(-r,-o+e),i.quadraticCurveTo(-r,-o,-r+e,-o),new bo(i,{depth:n-.003,bevelSize:.0015,bevelThickness:.0015,bevelSegments:2}).translate(0,0,-n/2+.0015)};function NM({spots:s,marks:t}){let[e,n,i]=t.glass,r=new fe,o=new fe,a=-.062,c=n-a;o.position.set(i,0,0),r.add(o);let l=ze(16777215,{transparent:!0,opacity:.16,roughness:.05,side:ve,depthWrite:!1}),h=pe(li(e*.9,e*.87,c*.74),ze(14254610,{roughness:.25,emissive:10112e3,emissiveIntensity:.35}),0,a+.008+c*.37);o.add(pe(li(e,e*.95,c,28,!0),l,0,a+c/2),pe(li(e*.95,e*.92,.009),l,0,a+.004),h);let u=ze(16774882,{roughness:1,emissive:16773328,emissiveIntensity:.32});o.add(pe(li(e*.91,e*.9,c*.2),u,0,a+.008+c*.84));for(let d=0;d<9;d++){let g=d*2.4,y=e*.6*Math.sqrt(d/9),m=pe(new we(.015,10,8),u,Math.cos(g)*y,n-.012,Math.sin(g)*y);m.scale.y=.7,o.add(m)}let f=pe(new wn(.034,.0075,8,20,Math.PI),ze(15265520,{transparent:!0,opacity:.55,roughness:.1}),-e*.96,.004);return f.rotation.z=Math.PI/2,f.scale.set(1.15,.95,1),o.add(f),s.Right.add(r),{objects:[r]}}var Fh,UM=()=>{if(Fh)return Fh;let s=document.createElement("canvas");s.width=s.height=64;let t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"#fff"),e.addColorStop(.4,"#ffffff88"),e.addColorStop(1,"#fff0"),t.fillStyle=e,t.fillRect(0,0,64,64),Fh=new di(s)};function OM({root:s,bones:t,spots:e,marks:n}){let i=new fe,r=new C,o=new Fe,a=.098,c=.04,l=document.createElement("canvas");l.width=64,l.height=128;let h=l.getContext("2d");h.fillStyle="#e9e2d0",h.fillRect(0,0,64,128),h.strokeStyle="#b9ae95";for(let T=-3;T<9;T++)h.beginPath(),h.moveTo(0,T*18),h.lineTo(64,T*18+34),h.stroke();let u=h.createLinearGradient(0,0,0,30);u.addColorStop(0,"#1c1410"),u.addColorStop(.5,"#6b5a45"),u.addColorStop(1,"#6b5a4500"),h.fillStyle=u,h.fillRect(0,0,64,30);let f=new di(l);f.colorSpace=be;let d=ze(2757128,{emissive:16734738,emissiveIntensity:1}),g=pe(new Cs(.0112,1),d,0,a);g.scale.y=.75,i.add(pe(li(.0122,.0046,a+c,18),ze(16777215,{map:f,roughness:.95}),0,(a-c)/2),g,pe(new wn(.0112,.0022,6,16),ze(1840144,{roughness:1}),0,a-.002)),i.children[2].rotation.x=Math.PI/2,e.RightTips.add(i);let y=Array.from({length:34},()=>{let T=new Ga(new mo({map:UM(),color:15330286,transparent:!0,opacity:0,depthWrite:!1}));return T.visible=!1,T.userData={t:9,life:1,v:new C,size:.1,a:.3},T}),m=0,p=0,v=0;(s.parent??s).add(...y);let M=(T,w,D,S,E)=>{let U=y[m++%y.length],N=U.userData;U.position.copy(T),N.v.copy(w),N.t=0,N.life=S,N.size=D,N.a=E,U.visible=!0},A=T=>(Math.random()-.5)*T;return{objects:[i,...y],textures:[f],update(T,w){let D=s.scale.x,S=w>n.draw[0]&&w<n.draw[1],E=w>n.breath[0]&&w<n.breath[1];if(d.emissiveIntensity+=((S?4.5:1)-d.emissiveIntensity)*Math.min(1,T*6),(p-=T)<0&&(p=.19,M(i.localToWorld(r.set(0,a+.006,0)),new C(A(.03),.16,A(.03)).multiplyScalar(D),.022*D,1.5,.26)),E&&(v-=T)<0){v=.075,t.Mouth.getWorldPosition(r);let U=new C(0,0,1).applyQuaternion(t.Head.getWorldQuaternion(o));M(r,U.multiplyScalar(.42).add(new C(A(.1),-.02+A(.08),A(.1))).multiplyScalar(D),.045*D,1.5,.42)}for(let U of y){let N=U.userData;if(!U.visible)continue;N.t+=T;let k=N.t/N.life;if(k>=1){U.visible=!1;continue}N.v.multiplyScalar(Math.exp(-1.6*T)),N.v.y+=.07*D*T,U.position.addScaledVector(N.v,T),U.scale.setScalar(N.size*(1+4.2*k)),U.material.opacity=N.a*(1-k)*Math.min(1,k*8)}}}}function FM({root:s,spots:t,marks:e,hands:n,driver:i}){let r=new fe,o=e.club,a=ze(13225942,{metalness:.85,roughness:.25}),c=ze(1382171,{roughness:.3,metalness:.3}),l=o-.008;r.add(pe(li(.0068,.0052,l-.16,12),a,0,.16+(l-.16)/2),pe(li(.0098,.0118,.27,14),ze(1776414,{roughness:.95}),0,.045));let h=new fe;if(h.position.y=o,h.quaternion.fromArray(e.head),r.add(h),i){let v=pe(new we(.05,24,16),c,-.03,.008,.022);v.scale.set(.92,.54,1.12);let x=pe(Vn(.006,.046,.088),a,.012,.005,.022);x.rotation.z=.16,h.add(v,x)}else{let v=new ri;v.moveTo(.01,-.021),v.lineTo(-.07,-.021),v.quadraticCurveTo(-.092,-.019,-.09,.01),v.quadraticCurveTo(-.088,.046,-.068,.044),v.lineTo(.004,.008),v.quadraticCurveTo(.012,.002,.01,-.021);let x=new fe,M=new bo(v,{depth:.009,bevelSize:.003,bevelThickness:.003,bevelSegments:2});x.rotation.set(0,Math.PI/2,.42,"ZYX"),x.add(pe(M,ze(11844290,{metalness:.8,roughness:.32}),0,0,-.006));for(let A=0;A<6;A++)x.add(pe(Vn(.052,.0014,.001),ze(4869975),-.044,-.012+A*.0066,.0062));h.add(x,pe(li(.0085,.0085,.03,12),c,0,.02)),h.children[1].quaternion.copy(h.quaternion).invert(),h.children[1].position.set(0,-.045,0).applyQuaternion(h.children[1].quaternion)}t.Left.add(r);let u=i?.036:.0214,f=pe(new we(.0214,20,14),ze(16777215,{roughness:.35}),e.ball[0]+.036,u,e.ball[2]+(i?.018:.04)),d=pe(li(.006,.002,.02,8),ze(15325616),f.position.x,.008,f.position.z),g=f.position.clone(),y=new C,m=-1;d.visible=!!i,s.add(f,d);let p;return n?.traverse(v=>{let x=v.geometry?.attributes.position,M=v.geometry?.attributes.color;if(!M||p)return;let A=s.scale.x&&t.gloveFrom,T=M.clone();for(let w=0;w<x.count;w++)x.getX(w)>A&&T.setXYZ(w,1,.98,.94);p={g:v.geometry,c:M},v.geometry.setAttribute("color",T)}),{objects:[r,f,d],ball:f,undo(){p?.g.setAttribute("color",p.c)},strike(){m=0,i?y.set(26,8.5,0):y.set(21,12.5,0)},tee(){m=-1,f.position.copy(g),f.visible=!0},update(v,x,M){m>=0&&(m+=v,f.position.addScaledVector(y,v),y.y-=9.8*v,f.position.y<.021&&(f.position.y=.021,y.y=Math.abs(y.y)*.4,y.x*=.7),m>5&&(f.visible=!1)),(M==="GolfReady"&&m>0||M==="Golf"&&m>0&&x<.3)&&this.tee()}}}function BM({root:s,marks:t}){let e=new fe,n=ze(9067060,{roughness:.55}),i=ze(2303532,{roughness:.5,metalness:.3}),r=ze(13883098,{metalness:.15,roughness:.42}),o=ze(3810328,{roughness:.7}),a=t.desk,c=t.keys[2],l=t.seat,h=c-.165;e.add(pe(Vn(1.12,.028,.52),n,0,a-.014,h+.26));for(let S of[-.5,.5])for(let E of[h+.05,h+.47])e.add(pe(Vn(.036,a-.028,.036),i,S,(a-.028)/2,E));e.add(pe(Vn(.98,a*.45,.014),n,0,a*.72,h+.47));let u=document.createElement("canvas");u.width=256,u.height=160;let f=u.getContext("2d"),d=new di(u);d.colorSpace=be;let g=[],y=0;e.add(pe(Vn(.36,.012,.235),r,0,a+.006,c+.006),pe(Vn(.285,.003,.1),i,0,a+.0125,c+.035),pe(Vn(.1,.002,.06),ze(10133672,{metalness:.5,roughness:.4}),0,a+.0125,c-.062));let m=new fi(Vn(.0195,.004,.0165),ze(3817288,{roughness:.7}),48),p=new zt;for(let S=0;S<48;S++)m.setMatrixAt(S,p.makeTranslation((S%12-5.5)*.0232,a+.015,c+.035+(Math.floor(S/12)-1.5)*.0225));e.add(m);let v=new fe;v.position.set(0,a+.01,c+.12),v.rotation.x=.3;let x=new $e(new Te(.338,.218),new Xe({map:d}));x.position.set(0,.124,-.0062),x.rotation.y=Math.PI,v.add(pe(DM(.36,.245,.014,.007),r,0,.1225,-5e-4),x),e.add(v);let M=pe(li(.03,.027,.075,20),ze(2046515),-.36,a+.0375,c+.02),A=pe(new wn(.02,.005,8,16),M.material,-.392,a+.038,c+.02);e.add(M,A),e.add(pe(Vn(.4,.05,.38),o,0,l-.025,-.02),pe(li(.022,.022,l-.09,14),r,0,(l-.05)/2+.02,-.03));let T=pe(Vn(.38,.42,.045),o,0,l+.27,-.225);T.rotation.x=-.1,e.add(T,pe(Vn(.06,.16,.02),i,0,l+.03,-.215));for(let S=0;S<5;S++){let E=S/5*Math.PI*2,U=pe(Vn(.028,.022,.22),i,Math.sin(E)*.11,.035,-.03+Math.cos(E)*.11);U.rotation.y=E,e.add(U,pe(new we(.018,10,8),i,Math.sin(E)*.215,.018,-.03+Math.cos(E)*.215))}s.add(e);let w=()=>{f.fillStyle="#10161f",f.fillRect(0,0,256,160),f.fillStyle="#26313f",f.fillRect(0,0,256,14),["#ff5f57","#febc2e","#28c840"].forEach((S,E)=>{f.fillStyle=S,f.beginPath(),f.arc(10+E*11,7,3,0,7),f.fill()}),g.slice(-14).forEach((S,E)=>S.forEach(([U,N,k])=>{f.fillStyle=k,f.fillRect(U,22+E*9.6,N,4)})),d.needsUpdate=!0};for(let S=0;S<9;S++)g.push(D());w();function D(){let S=10+12*Math.floor(Math.random()*4);return Array.from({length:1+Math.floor(Math.random()*4)},()=>{let E=14+Math.random()*40,U=[S,E,["#8bd5ca","#eed49f","#c6a0f6","#a6da95","#cad3f5"][Math.floor(Math.random()*5)]];return S+=E+6,U}).filter(E=>E[0]+E[1]<250)}return{objects:[e],textures:[d],update(S,E){let U=E%6/6;(U<.6||U>.8)&&(y-=S)<0&&(y=.55,g.push(D()),g.length>20&&g.shift(),w())}}}function zM({spots:s,marks:t,root:e}){let i=pe(new we(.1085,32,20),ze(1456320,{roughness:.15})),r=ze(329228),o=new C;i.castShadow=!0;for(let[c,l]of[[-.13,.2],[.13,.2],[0,-.2]]){let h=pe(new kn(.013,16),r);o.set(Math.sin(c),Math.cos(c)*Math.cos(l),Math.cos(c)*Math.sin(l)).normalize(),h.position.copy(o).multiplyScalar(.1085+6e-4),h.quaternion.setFromUnitVectors(new C(0,0,1),o),i.add(h)}s.RightBall.add(i);let a=!1;return{objects:[i],ball:i,update(c,l){!a&&l>=t.hit&&(a=!0,e.attach(i)),a&&(i.position.z+=c*6,i.position.y+=(.1085-i.position.y)*Math.min(1,c*14),i.rotation.x+=c*20,i.visible=i.position.z<14)}}}function HM({spots:s,marks:t,root:e}){let n=pe(new we(t.r,32,20),ze(13789470,{roughness:.75})),i=ze(1708556);for(let[a,c]of[[0,0],[Math.PI/2,0],[0,Math.PI/2]]){let l=pe(new wn(t.r,.0022,6,48),i);l.rotation.set(a,c,0),n.add(l)}s.RightShot.add(n);let r=!1,o=new C(0,5,3.9);return{objects:[n],ball:n,update(a,c){!r&&c>=t.hit&&(r=!0,e.attach(n)),r&&(o.y-=9.8*a,n.position.addScaledVector(o,a),n.rotation.x-=a*9,n.position.y<t.r&&(n.position.y=t.r,o.y=Math.abs(o.y)*.7))}}}var kM={pint:NM,joint:OM,club:FM,desk:BM,ball:zM,basketball:HM};function Em(s,t){let e=kM[s](t);return Object.assign(e,{kind:s,update:e.update??(()=>{}),dispose(){e.undo?.();for(let n of e.objects)n.removeFromParent(),n.traverse(i=>{i.isSprite?i.material.dispose():i.isMesh&&(i.geometry.dispose(),i.material.dispose())});for(let n of e.textures??[])n.dispose()}})}var Tm=1.27,wm=3.4,Vo="mixamorig",Ue=()=>new C,mn=()=>new Fe,Am=["Jump","Wave","Golf","ThumbsUp","FlipOff","Bowl","Shoot"],Hc=["Drink","Smoke"],Rm=["Left","Right"];async function Cm(s,{height:t=1.65,hat:e}={}){let n=new zr,i=typeof s=="string"?await n.loadAsync(s):await n.parseAsync(s,""),r=i.scene,o=r.getObjectByName("Head"),a=0;o.traverse(_=>{_.isMesh&&(_.geometry.computeBoundingBox(),a=Math.max(a,_.geometry.boundingBox.max.y))});let c=t/1.65*1.629/a;r.traverse(_=>{_.isMesh&&(_.castShadow=!0,_.frustumCulled=!1)});let l=r.getObjectByName("Cap");l.visible=e??!r.getObjectByName("Jacket");let h=Object.fromEntries((i.parser.json.animations??[]).map(_=>[_.name,_.extras??{}])),u=r.getObjectByName(Vo+"Hips"),f={};u.traverse(_=>{_.isBone&&(f[_.name.slice(Vo.length)]=_)});let d=Object.keys(f),g=Object.fromEntries(d.map(_=>[_,f[_].quaternion.clone()])),y=u.position.clone();r.updateMatrixWorld(!0);let m=Object.fromEntries(d.map(_=>[_,f[_].getWorldQuaternion(mn())])),p=()=>{let _=new Se;_.add(u.clone(!0));let b={};return _.traverse(F=>{F.name.startsWith(Vo)&&(b[F.name.slice(Vo.length)]=F)}),{o:_,b,mix:new ac(_)}},v=p(),x=p(),M=Object.fromEntries(i.animations.filter(_=>_.name!=="Grip").map(_=>[_.name,v.mix.clipAction(_)])),A=Object.fromEntries(i.animations.filter(_=>Hc.includes(_.name)).map(_=>[_.name,x.mix.clipAction(_)]));for(let _ of Am)M[_].setLoop(Au),M[_].clampWhenFinished=!0;let T=_=>_.startsWith("Right")&&!/Leg|Foot|Toe/.test(_),w=d.filter(_=>T(_)||_==="Neck"||_==="Head"),D=/^(Left|Right)Hand(Thumb|Index|Middle|Ring|Pinky)\d$/,S={};for(let _ of i.animations.find(b=>b.name==="Grip")?.tracks??[]){let b=/^mixamorig(.+)\.quaternion$/.exec(_.name);b&&D.test(b[1])&&(S[b[1]]=mn().fromArray(_.values))}let E={};for(let _ of Rm){let b=Ue().set(_==="Left"?1:-1,0,0),F=Ue().set(0,0,1),W=E[_]=new fe;W.quaternion.copy(m[_+"HandProp"]).invert().multiply(mn().setFromRotationMatrix(new zt().makeBasis(b,F,Ue().crossVectors(b,F)))),f[_+"HandProp"].add(W)}if(E.gloveFrom=f.LeftHand.getWorldPosition(Ue()).x-.035,h.Smoke?.tips){let _=E.RightTips=new fe,b=f.RightHand;_.position.copy(b.worldToLocal(Ue().fromArray(h.Smoke.tips))),_.quaternion.copy(m.RightHand).invert().multiply(mn().setFromUnitVectors(Ue().set(0,1,0),Ue().fromArray(h.Smoke.lit).normalize())),b.add(_)}for(let[_,b]of[["RightBall",h.Bowl],["RightShot",h.Shoot]])if(b?.hold){let F=E[_]=new fe,W=f.RightHand;F.position.copy(W.worldToLocal(Ue().fromArray(b.hold))),F.quaternion.copy(m.RightHand).invert(),W.add(F)}r.scale.setScalar(c);let U=M.Idle,N=null,k=null,L=0,z=null,$=!1,et=null,at=0;U.play();let nt=(_,b=.18)=>{_!==U&&(_.reset().setEffectiveWeight(1).play(),U.crossFadeTo(_,b,!1),U=_)},xt=()=>{z&&(z.dispose(),z=null)},mt=(_,b)=>{let F={Drink:"pint",Smoke:"joint",Work:"desk",Golf:"club",GolfReady:"club",Bowl:"ball",Shoot:"basketball"}[_];z?.kind!==F&&(xt(),F&&(z=Em(F,{root:r,bones:f,spots:E,marks:h[_],hands:r.getObjectByName("Hands"),driver:b})))};v.mix.addEventListener("finished",_=>{_.action===U&&(N=null)});let wt={},ot={},dt={at:null,w:0,q:mn()},Ct={},Lt=Ue(),Dt={Left:!1,Right:!1},Pt={a:Ue(),b:Ue(),c:Ue(),d:Ue(),e:Ue(),n:Ue(),m:Ue(),q:mn(),r:mn(),s:mn(),p:mn()},Ut=(_,b)=>_.isObject3D?_.getWorldPosition(b):b.copy(_),vt=(_,b)=>{_.parent.getWorldQuaternion(Pt.p),_.getWorldQuaternion(Pt.r).premultiply(b),_.quaternion.copy(Pt.p.invert().multiply(Pt.r)),_.updateWorldMatrix(!1,!0)},kt=(_,b)=>{_.parent.getWorldQuaternion(Pt.p),_.quaternion.copy(Pt.p.invert().multiply(b)),_.updateWorldMatrix(!1,!0)},H={Left:["LeftArm","LeftForeArm","LeftHand"],Right:["RightArm","RightForeArm","RightHand"],LeftFoot:["LeftUpLeg","LeftLeg","LeftFoot"],RightFoot:["RightUpLeg","RightLeg","RightFoot"]};function bt(_,b){let[F,W,Y]=H[_].map(I=>f[I]),J=_.endsWith("Foot"),At=b.w*b.w*(3-2*b.w),Mt=Y.getWorldQuaternion(mn());b.turn&&!J&&b.to.isObject3D?Mt.slerp(b.to.getWorldQuaternion(Pt.s).multiply(Pt.q.copy(E[_].quaternion).invert()).multiply(Pt.r.copy(f[_+"HandProp"].quaternion).invert()),At):b.turn?.isQuaternion&&Mt.slerp(r.getWorldQuaternion(Pt.s).multiply(b.turn).multiply(m[Y.name.slice(Vo.length)]),At),kt(Y,Mt);let It=J||b.wrist?Y:E[_],pt=Ut(b.to,Ue()).sub(It.getWorldPosition(Pt.a)).add(Y.getWorldPosition(Pt.b));pt.copy(Pt.b.clone().lerp(pt,At));let Tt=F.getWorldPosition(Ue()),ht=W.getWorldPosition(Ue()),Ft=Y.getWorldPosition(Ue()),Gt=Tt.distanceTo(ht),R=ht.distanceTo(Ft),O=pt.clone().sub(Tt),G=Math.min((Gt+R)*.998,Math.max(Math.abs(Gt-R)*1.02+1e-4,O.length()));O.normalize();let V=b.elbow?Ue().copy(b.elbow).applyQuaternion(r.getWorldQuaternion(Pt.s)):ht.clone().sub(Tt.clone().add(Ft).multiplyScalar(.5));b.elbow||V.addScaledVector(Ue().set(0,J?0:-.8,J?1:-.6).applyQuaternion(r.getWorldQuaternion(Pt.s)),(Gt+R)*(J?.3:.12)),V.addScaledVector(O,-V.dot(O)).normalize();let st=(Gt*Gt-R*R+G*G)/(2*G),q=Tt.clone().addScaledVector(O,st).addScaledVector(V,Math.sqrt(Math.max(0,Gt*Gt-st*st))),lt=Tt.clone().addScaledVector(O,G),j=(I,Q,gt,ct)=>{let _t=Q.clone().sub(I).normalize(),Wt=Ue().crossVectors(_t,gt.clone().sub(Q));return Wt.lengthSq()<1e-9&&Wt.crossVectors(_t,V).negate(),Wt.normalize(),ct.setFromRotationMatrix(new zt().makeBasis(_t,Ue().crossVectors(Wt,_t),Wt))};vt(F,j(Tt,q,lt,mn()).multiply(j(Tt,ht,Ft,mn()).invert())),W.getWorldPosition(ht),Y.getWorldPosition(Ft),vt(W,Pt.q.setFromUnitVectors(Ft.sub(ht).normalize(),lt.sub(ht).normalize())),kt(Y,Mt)}let ut=(_,b,F,W=7)=>Math.abs(b-_)<.002?b:_+(b-_)*(1-Math.exp(-W*F)),X=_=>H[_]?[_]:(()=>{throw new Error(`reach: no limb called ${_}: Left, Right, LeftFoot or RightFoot`)})();function Z(_){let b=v.b,F=x.b;at=ut(at,et?.on?1:0,_),et&&!et.on&&!at&&(et=null);for(let W of d){let Y=f[W].quaternion.copy(b[W].quaternion);et?.q[W]&&Y.slerp(Pt.q.fromArray(et.q[W]),at)}if(u.position.copy(b.Hips.position),et&&u.position.lerp(Pt.a.fromArray(et.hips),at),L>0){let W=L*L*(3-2*L);for(let Y of w)f[Y].quaternion.slerp(F[Y].quaternion,W);St||f.Spine1.quaternion.slerp(F.Spine1.quaternion,W)}for(let W in Ct)r.getWorldQuaternion(Pt.s),vt(f[W],Pt.q.copy(Pt.s).multiply(Ct[W]).multiply(Pt.s.invert()));if(Lt.lengthSq()&&(r.updateMatrixWorld(!0),u.position.copy(u.parent.worldToLocal(r.localToWorld(r.worldToLocal(u.getWorldPosition(Ue())).add(Lt))))),r.updateMatrixWorld(!0),dt.w=ut(dt.w,dt.at?1:0,_,6),dt.w&&(dt.at||dt.last)){let W=f.Head.getWorldPosition(Pt.a);W.y+=.19*r.scale.y,dt.at&&(dt.last||=Ue()).copy(Ut(dt.at,Pt.b));let Y=Pt.b.copy(dt.last).sub(W).applyQuaternion(r.getWorldQuaternion(Pt.s).invert()),J=Mr.clamp(Math.atan2(Y.x,Y.z),-1.2,1.2),At=Mr.clamp(-Math.atan2(Y.y,Math.hypot(Y.x,Y.z)),-.7,.7),Mt=r.getWorldQuaternion(mn()).multiply(Pt.q.setFromEuler(new Es(At,J,0,"YXZ"))).multiply(m.Head),It=f.Head.getWorldQuaternion(mn()).slerp(Mt,dt.w);dt.q.slerp(It,dt.on?1-Math.exp(-10*_):1),dt.on=!0;let pt=dt.q.clone().multiply(f.Head.getWorldQuaternion(mn()).invert());vt(f.Neck,mn().slerp(pt,.33)),kt(f.Head,dt.q)}else dt.on=!1;for(let W in wt){let Y=wt[W];Y.w=ut(Y.w,Y.off?0:Y.weight,_,Y.speed),Y.off&&!Y.w?delete wt[W]:bt(W,Y)}for(let W of Rm){let Y=ot[W]??={v:0,w:0},J=Y.to??(Dt[W]?1:null);if(Y.w=ut(Y.w,J===null?0:1,_,14),J!==null&&(Y.v=ut(Y.v,J,_,14)),Y.w)for(let At in S)At.startsWith(W)&&f[At].quaternion.slerp(Pt.q.copy(g[At]).slerp(S[At],Y.v),Y.w)}}let St=!1,B={root:r,mixer:v.mix,actions:M,cap:l,marks:h,spots:E,onHit:null,get doing(){return k??N},get prop(){return z},bone:_=>f[_]??null,hold(_,b="Right"){E[b].add(_),Dt[b]=!0},drop(_="Right"){E[_].clear(),Dt[_]=!1},play(_,{prop:b=!0,club:F}={}){if(!M[_])throw new Error(`play: no move called ${_}: ${Object.keys(M).join(", ")}`);if(Hc.includes(_)){if(k===_)return B.stop();N=null;for(let W of Hc)W!==_&&A[W].stop();A[_].reset().setEffectiveWeight(1).play(),k=_,L=Math.min(L,.3),b&&mt(_);return}if(N===_&&!Am.includes(_))return B.stop();if(_==="Jump"&&k){N=_,nt(M[_],.12);return}k=null,N=_,$=!1,b?mt(_,F==="driver"):xt(),U===M[_]&&M[_].reset(),nt(M[_],_==="Golf"&&U===M.GolfReady?.05:.16)},frame(_,b,{go:F=!1,...W}={}){N!==_&&B.play(_,W);let Y=M[_];Y.paused=!F,Y.time=Math.min(b,Y.getClip().duration-1e-4)},stop(){N=k=null},reach(_,b,F={}){for(let W of X(_))b?wt[W]={w:wt[W]?.w??0,weight:1,speed:8,...F,to:b}:wt[W]&&(wt[W].off=!0)},look(_){dt.at=_??null},fingers(_,b){(ot[_]??={v:0,w:0}).to=b??void 0},turn(_,b=0,F=0,W=0){if(!f[_])throw new Error(`turn: no bone called ${_}`);b===null||!(b||F||W)?delete Ct[_]:Ct[_]=mn().setFromEuler(new Es(...[b,F,W].map(Mr.degToRad),"YXZ"))},shift(_=0,b=0,F=0){Lt.set(_??0,b,F)},pose(_){if(_===void 0)return{hips:u.position.toArray().map(b=>+b.toFixed(4)),q:Object.fromEntries(d.filter(b=>!/Prop|Pinch|Mouth/.test(b)).map(b=>[b,f[b].quaternion.toArray().map(F=>+F.toFixed(4))]))};_?et={..._,on:!0}:et&&(et.on=!1)},move(_,b,F){St=_>0,St&&N&&N!=="Jump"&&(N=null);let W=_>.7,Y=St?W?wm*_:Tm*Math.max(.5,_/.5):0;if(N||(nt(St?W?M.Run:M.Walk:M.Idle,U===M.Golf?.5:.18),U.timeScale=St?Y/(W?wm:Tm):1),St){let J=Math.atan2(Math.sin(b-r.rotation.y),Math.cos(b-r.rotation.y));r.rotation.y+=J*(1-Math.exp(-12*F)),r.position.x+=Math.sin(r.rotation.y)*Y*c*F,r.position.z+=Math.cos(r.rotation.y)*Y*c*F}if(L=Math.min(1,Math.max(0,L+(k?F:-F)*4)),!k&&!L)for(let J of Hc)A[J].stop();if(v.mix.update(F),x.mix.update(F),Z(F),z&&!k&&!(N&&["Work","Golf","GolfReady","Bowl","Shoot"].includes(N))&&xt(),N==="Golf"&&!$&&M.Golf.time>=h.Golf.hit){$=!0;let J=r.localToWorld(Ue().fromArray(h.Golf.ball));z?.strike?.(),B.onHit?.(J)}z?.update(F,k?A[k].time:U.time,k??N)}};return Z(0),B}var Pm={outfits:["tux"],full:!1,public:!1};var Go={drink:"Drink",smoke:"Smoke",work:"Work",golf:"Golf",golfready:"GolfReady",bowl:"Bowl",shoot:"Shoot",thumbsup:"ThumbsUp",flipoff:"FlipOff",wave:"Wave",cheer:"Cheer",sit:"Sit",jump:"Jump"},Im=["Drink","Smoke","FlipOff"],Bh=Pm.outfits,Lm={},GM=s=>String(s).toLowerCase().replace(/[^a-z]/g,""),kc=()=>new C,zh=s=>Array.isArray(s)?kc().fromArray(s):s.isObject3D?s.getWorldPosition(kc()):kc().copy(s),WM=s=>Lm[s]??=new Promise((t,e)=>{let n=document.createElement("script");n.src=`sean/${s}.js`,n.onload=()=>{let i=atob(window.SEAN_3D[s]),r=new Uint8Array(i.length);for(let o=0;o<i.length;o++)r[o]=i.charCodeAt(o);delete window.SEAN_3D[s],n.remove(),t(r.buffer)},n.onerror=()=>{n.remove(),delete Lm[s],e(new Error(`Sean isn't here: no sean/${s}.js beside the page (npm run build puts it there; on a web page he has to be let out first: add-sean.sh <game> --public)`))},document.head.append(n)});async function Dm(s,{outfit:t=Bh[0],height:e=1.65,at:n=[0,0,0],facing:i=0,hat:r,kids:o=!1}={}){if(!Bh.includes(t))throw new Error(`addSean: this game has ${Bh.join(", ")}, not ${t} (add-sean.sh <game> ${t})`);let a=await Cm((await WM(t)).slice(0),{height:e,hat:r}),{root:c}=a,l=Object.keys(Go).filter(y=>!o||!Im.includes(Go[y]));c.position.copy(zh(n)),c.rotation.y=i,s.add(c);let h=null,u=null,f=()=>{let y=h;h=null,y?.done()},d=y=>{let m=u;u=null,m?.done(y)},g=a.play;return o&&(a.play=(y,m)=>{Im.includes(y)||g(y,m)}),Object.assign(a,{outfit:t,moves:l,do(y,{seconds:m,...p}={}){if(f(),!y)return a.stop(),Promise.resolve();let v=GM(y);if(!Go[v])throw new Error(`sean.do: no ${y}. He can: ${l.join(", ")}`);return l.includes(v)?(a.doing&&a.stop(),a.play(Go[v],p),new Promise(x=>{h={clip:Go[v],left:m??1/0,done:x}})):Promise.resolve()},walkTo(y,{run:m=!1,near:p=.08}={}){return d(!1),new Promise(v=>{u={to:zh(y),v:m?1:.5,near:p*e/1.65,done:v}})},face(y){let m=zh(y).sub(c.getWorldPosition(kc()));c.rotation.y=Math.atan2(m.x,m.z)},update(y,m){y=Math.min(y,.1);let p=m?Math.min(1,Math.hypot(m.x,m.z)):0,v=p?Math.atan2(m.x,m.z):0;if(p<.05&&(p=0),p&&u&&d(!1),u){let x=u.to.x-c.position.x,M=u.to.z-c.position.z,A=Math.hypot(x,M),T=(u.v>.7?3.4:1.27)*e/1.65*y;if(A<=Math.max(u.near,T))d(!0);else{p=u.v,v=Math.atan2(x,M);let w=Math.abs(Math.atan2(Math.sin(v-c.rotation.y),Math.cos(v-c.rotation.y)));w>.5&&(c.rotation.y+=Math.sign(Math.sin(v-c.rotation.y))*Math.min(w,7*y),p=0)}}a.move(p,v,y),h&&(h.left-=y,h.left<=0&&a.stop(),(a.doing!==h.clip||h.left<=0)&&f())},remove(){f(),d(!1),a.stop(),a.move(0,0,0),c.removeFromParent(),c.traverse(y=>{if(y.isMesh){y.geometry.dispose();for(let m of[y.material].flat())m.dispose()}})}})}var Hh=[{id:"attic",map:"mp_attic",name:"The Attic",icon:"\u{1FAB5}"},{id:"basement",map:"mp_basement",name:"The Basement",icon:"\u{1F9F1}"},{id:"livingroom",map:"mp_livingroom",name:"The Living Room",icon:"\u{1F6CB}\uFE0F"},{id:"college",map:"mp_college",name:"College Days",icon:"\u{1F393}"},{id:"pool",map:"mp_pool",name:"The Pool",icon:"\u{1F3CA}"}];var Gh=s=>`${s.id}-layout`,gi=[.05,.25,0],Vc=Math.PI/12,kh=s=>Math.round(s*1e3)/1e3;function XM(s){try{return JSON.parse(localStorage.getItem(Gh(s))||"{}")||{}}catch{return{}}}function Om(s){let t=XM(s),e=0;for(let n of s.things)t[n.name]&&(s.setPose(n,t[n.name]),e++);return e}function Fm(s){let t={};for(let e of s.things){let n=s.poseOf(e),i=e.start;(n.gone||Math.abs(n.x-i.x)>.001||Math.abs(n.z-i.z)>.001||Math.abs(n.ry-i.ry)>5e-4||Math.abs((n.y??0)-(i.y??0))>.001)&&(t[e.name]=n)}return t}var Vh=s=>{try{let t=Fm(s);for(let e of s.things)s.layout[e.name]&&!t[e.name]&&(t[e.name]=s.poseOf(e));localStorage.setItem(Gh(s),JSON.stringify(t))}catch{}},qM=(s,t)=>s.layout[t.name]||t.start;function Bm(s,t,e=new Set([t])){let n=o=>s.poseOf(o).y??o.at.position.y,i=zi(t),r=n(t)+(i.list.at(-1)?.y??0);for(let o of s.things){let a=n(o);if(e.has(o)||o.wall||t.wall||!!o.gone!=!!t.gone||a<.02||a>r+.05||a<=n(t))continue;let[c,l]=zm(t,o.at.position.x,o.at.position.z);c>i.x0&&c<i.x1&&l>i.z0&&l<i.z1&&(e.add(o),Bm(s,o,e))}return[...e].filter(o=>o!==t)}var Nm=new cc,YM=new C(0,-1,0);function Um(s,t,e,n,i){let r=s.things.filter(l=>!l.gone&&!l.wall&&!i.has(l)).map(l=>l.at),o=new C(t,Math.max(1,n+.1),e),a=r[0]?.parent;if(!a)return 0;a.updateWorldMatrix(!0,!1),Nm.set(a.localToWorld(o.clone()),YM);let c=Nm.intersectObjects(r,!0)[0];return c?Math.max(0,a.worldToLocal(c.point.clone()).y):0}var kr=(s,t,e)=>{let n=Math.cos(s.at.rotation.y),i=Math.sin(s.at.rotation.y);return[s.at.position.x+t*n+e*i,s.at.position.z-t*i+e*n]},zm=(s,t,e)=>{let n=Math.cos(s.at.rotation.y),i=Math.sin(s.at.rotation.y),r=t-s.at.position.x,o=e-s.at.position.z;return[r*n-o*i,r*i+o*n]},ZM=/Cylinder|Cone|Sphere|Circle|Torus|Icosahedron|Octahedron/;function $M(s){let t=[...s].sort((r,o)=>r[0]-o[0]||r[1]-o[1]),e=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]),n=[],i=[];for(let r of t){for(;n.length>1&&e(n[n.length-2],n[n.length-1],r)<=0;)n.pop();n.push(r)}for(let r of t.reverse()){for(;i.length>1&&e(i[i.length-2],i[i.length-1],r)<=0;)i.pop();i.push(r)}return n.slice(0,-1).concat(i.slice(0,-1))}function zi(s){if(s._shapes)return s._shapes;let t=[],e=new zt,n=new zt,i=new zt,r=new C,o=new Vt;s.at.updateMatrixWorld(!0),e.copy(s.at.matrixWorld).invert(),s.at.traverse(u=>{if(!u.isMesh||!u.geometry)return;let f=u.geometry;u.isSkinnedMesh?u.computeBoundingBox():f.boundingBox||f.computeBoundingBox();let d=u.isSkinnedMesh?u.boundingBox:f.boundingBox,g=Array.isArray(u.material)?u.material[1]||u.material[0]:u.material,y=d.max.x-d.min.x,m=d.max.z-d.min.z,p=ZM.test(f.type)&&Math.abs(y-m)<.15*Math.max(y,m),v=p?Array.from({length:14},(M,A)=>[(d.min.x+d.max.x)/2+Math.cos(A/14*6.2832)*y/2,(d.min.y+d.max.y)/2,(d.min.z+d.max.z)/2+Math.sin(A/14*6.2832)*m/2]):[d.min.x,d.max.x].flatMap(M=>[d.min.y,d.max.y].flatMap(A=>[d.min.z,d.max.z].map(T=>[M,A,T])));n.multiplyMatrices(e,u.matrixWorld);let x=u.isInstancedMesh?Math.min(u.count,200):1;for(let M=0;M<x;M++){u.isInstancedMesh?(u.getMatrixAt(M,i),i.premultiply(n),u.instanceColor?u.getColorAt(M,o):o.copy(g.color||o.set(8947848))):(i.copy(n),o.copy(g.emissive&&g.emissiveIntensity>.9&&g.emissive.getHex()?g.emissive:g.color||o.set(8947848)));let A=-1/0,T=v.map(w=>(r.set(...w).applyMatrix4(i),A=Math.max(A,r.y),[r.x,r.z]));t.push({pts:p?T:$M(T),y:A,color:`#${o.getHexString(be)}`,a:g.transparent?Math.max(.35,g.opacity):1})}}),t.sort((u,f)=>u.y-f.y);let a=1/0,c=-1/0,l=1/0,h=-1/0;for(let u of t)for(let[f,d]of u.pts)a=Math.min(a,f),c=Math.max(c,f),l=Math.min(l,d),h=Math.max(h,d);return t.length||(a=l=-.1,c=h=.1),s._shapes={list:t,x0:a,x1:c,z0:l,z1:h}}var KM=`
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
#map-ed .toast.on { opacity: 1; }`;function Hm(s,{onChange:t=()=>{},onClose:e=()=>{}}={}){if(document.getElementById("map-ed")?.remove(),!document.getElementById("map-ed-css")){let B=document.createElement("style");B.id="map-ed-css",B.textContent=KM,document.head.appendChild(B)}let n=document.createElement("div");n.id="map-ed",n.innerHTML=`<canvas></canvas>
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
    <div class="toast"></div>`,document.body.appendChild(n);let i=n.querySelector("canvas"),r=i.getContext("2d"),o=n.querySelector(".what"),a=B=>n.querySelector(`[data-a="${B}"]`),c=s.plan,l=s.whole,h=s.bounds||l,u={x:(l.x0+l.x1)/2,z:(l.z0+l.z1)/2,ppm:60},f=null,d=0,g=0,y=0,m={t:48,b:60},p=0,v=!0,x=[],M=B=>g/2+(B-u.x)*u.ppm,A=B=>m.t+(y-m.t-m.b)/2+(B-u.z)*u.ppm,T=B=>u.x+(B-g/2)/u.ppm,w=B=>u.z+(B-(m.t+(y-m.t-m.b)/2))/u.ppm;function D(){u.ppm=Math.min(g/(l.x1-l.x0+2*.4),(y-m.t-m.b)/(l.z1-l.z0+2*.4)),u.x=(l.x0+l.x1)/2,u.z=(l.z0+l.z1)/2}function S(){let B=n.getBoundingClientRect(),_=Math.min(globalThis.devicePixelRatio||1,2),b=!g;g=B.width,y=B.height,i.width=Math.round(g*_),i.height=Math.round(y*_),r.setTransform(_,0,0,_,0,0),m={t:n.querySelector(".top").offsetHeight||48,b:n.querySelector(".bar").offsetHeight||60},b&&D(),U()}function E(){let B=zi(f),_=(B.x0+B.x1)/2,b=(W,Y)=>{let[J,At]=kr(f,_,W),[Mt,It]=kr(f,_,W+Y/u.ppm);return{fx:M(J),fy:A(At),x:M(Mt),y:A(It)}},F=b(B.z1,30);return F.x<36||F.x>g-14||F.y<m.t+28||F.y>y-m.b-14?b(B.z0,-30):F}function U(){if(!v)return;r.clearRect(0,0,g,y),r.fillStyle="#1a2130",r.fillRect(0,0,g,y);let B=pt=>{r.beginPath(),pt.forEach(([Tt,ht],Ft)=>Ft?r.lineTo(M(Tt),A(ht)):r.moveTo(M(Tt),A(ht))),r.closePath()};for(let pt of c.rooms)B(pt.pts),r.fillStyle=pt.color,r.fill();let[_,b]=c.origin,F=u.ppm>=36?.25:1,W=T(0),Y=T(g),J=w(0),At=w(y);for(let pt=Math.ceil((W-_)/F);_+pt*F<=Y;pt++){let Tt=M(_+pt*F),ht=Math.abs(pt*F%1)<1e-6;r.strokeStyle=ht?"rgba(20,30,50,0.42)":"rgba(20,30,50,0.14)",r.lineWidth=ht?1.2:1,r.beginPath(),r.moveTo(Tt,0),r.lineTo(Tt,y),r.stroke()}for(let pt=Math.ceil((J-b)/F);b+pt*F<=At;pt++){let Tt=A(b+pt*F),ht=Math.abs(pt*F%1)<1e-6;r.strokeStyle=ht?"rgba(20,30,50,0.42)":"rgba(20,30,50,0.14)",r.lineWidth=ht?1.2:1,r.beginPath(),r.moveTo(0,Tt),r.lineTo(g,Tt),r.stroke()}r.save(),r.beginPath(),r.rect(0,0,g,y);for(let pt of c.rooms)pt.pts.slice().reverse().forEach(([Tt,ht],Ft)=>Ft?r.lineTo(M(Tt),A(ht)):r.moveTo(M(Tt),A(ht))),r.closePath();r.fillStyle="rgba(26,33,48,0.9)",r.fill("evenodd"),r.restore();for(let pt of c.rooms)B(pt.pts),r.strokeStyle="#0c111b",r.lineWidth=Math.max(2,u.ppm*.07),r.lineJoin="round",r.stroke();{let pt=c.rooms.find(Tt=>Tt.name==="Doorway");pt&&(B(pt.pts),r.fillStyle=pt.color,r.fill())}r.font=`italic 600 ${Math.max(10,Math.min(15,u.ppm*.2))}px system-ui`,r.textAlign="center",r.textBaseline="middle";for(let[pt,Tt,ht,Ft]of c.labels)r.save(),r.translate(M(Tt),A(ht)),Ft&&r.rotate(-Math.PI/2),r.fillStyle="rgba(160,180,215,0.8)",r.fillText(pt,0,0),r.restore();let Mt=[...s.things].sort((pt,Tt)=>(zi(pt).list.at(-1)?.y??0)-(zi(Tt).list.at(-1)?.y??0));for(let pt of Mt){let Tt=zi(pt);r.globalAlpha=pt.gone?.18:1;for(let ht of Tt.list)r.beginPath(),ht.pts.forEach(([Ft,Gt],R)=>{let[O,G]=kr(pt,Ft,Gt);R?r.lineTo(M(O),A(G)):r.moveTo(M(O),A(G))}),r.closePath(),r.globalAlpha=(pt.gone?.18:1)*ht.a,r.fillStyle=ht.color,r.fill(),r.globalAlpha=(pt.gone?.18:1)*.35,r.strokeStyle="#0c111b",r.lineWidth=.6,r.stroke();r.globalAlpha=1}for(let pt of Mt){let Tt=zi(pt),ht=[[Tt.x0,Tt.z0],[Tt.x1,Tt.z0],[Tt.x1,Tt.z1],[Tt.x0,Tt.z1]].map(([V,st])=>kr(pt,V,st)),Ft=pt===f;if((Ft||pt.gone)&&(B(ht),r.setLineDash(Ft?[]:[4,4]),r.strokeStyle=Ft?"#ffd23f":"rgba(255,255,255,0.5)",r.lineWidth=Ft?3:1,r.stroke(),r.setLineDash([])),Ft&&!pt.wall){let V=E();r.beginPath(),r.moveTo(V.fx,V.fy),r.lineTo(V.x,V.y),r.stroke(),r.beginPath(),r.arc(V.x,V.y,12,0,7),r.fillStyle="#ffd23f",r.fill(),r.font="800 17px system-ui",r.fillStyle="#1d3557",r.fillText("\u27F3",V.x,V.y+1)}let[Gt,R]=kr(pt,(Tt.x0+Tt.x1)/2,(Tt.z0+Tt.z1)/2),O=u.ppm*Math.max(Tt.x1-Tt.x0,Tt.z1-Tt.z0),G=Ft||u.ppm>=64&&O>34?`${pt.id} ${pt.name}${pt.gone?" \u{1F648}":""}`:u.ppm>=24||Ft?String(pt.id):"";G&&(r.font=`${Ft?800:700} ${Ft?13:11}px system-ui`,r.lineWidth=3,r.strokeStyle="rgba(12,17,27,0.85)",r.strokeText(G,M(Gt),A(R)),r.fillStyle=Ft?"#ffd23f":pt.gone?"rgba(255,255,255,0.6)":"#fff",r.fillText(G,M(Gt),A(R)))}r.font="700 10px system-ui",r.fillStyle="rgba(12,18,30,0.8)",r.fillRect(0,m.t,g,14),r.fillRect(0,m.t,22,y-m.t-m.b),r.fillStyle="#b9c7e6";let It=u.ppm>=28?1:2;for(let pt=Math.ceil((W-_)/It);_+pt*It<=Y;pt++)r.fillText(`${pt*It}`,M(_+pt*It),m.t+7);for(let pt=Math.ceil((J-b)/It);b+pt*It<=At;pt++){let Tt=A(b+pt*It);Tt>m.t+20&&Tt<y-m.b-6&&r.fillText(`${pt*It}`,11,Tt)}if(r.fillText("m",11,m.t+7),f){let pt=s.poseOf(f);o.innerHTML=`<b>#${f.id} ${f.name}</b>${f.gone?" \u{1F648} hidden":""} <small>\xB7 ${(pt.x-_).toFixed(2)} m right, ${(pt.z-b).toFixed(2)} m down, ${Math.round((pt.ry*180/Math.PI%360+360)%360)}\xB0${pt.y>.005?`, ${pt.y.toFixed(2)} m up`:""}</small>`}else o.innerHTML=`<b>\u{1F5FA}\uFE0F ${s.name}</b> <small>\xB7 drag a thing to move it, its \u27F3 to turn it</small>`;for(let pt of["ccw","cw","quarter","higher","lower","hide"])a(pt).disabled=!f||!!f.wall&&/cw|quarter/.test(pt)||/er$/.test(pt)&&pt!=="quarter"&&s.poseOf(f).y===void 0;a("hide").textContent=f?.gone?"\u{1F441} Show":"\u{1F648} Hide",a("undo").disabled=!x.length,a("snap").textContent=gi[d]?`\u{1F9F2} Snap ${gi[d]*100} cm`:"\u{1F9F2} Snap off",a("snap").classList.toggle("on",!!gi[d])}let N=()=>{p||(p=requestAnimationFrame(()=>{p=0,U()}))},k=B=>({...B,x:Math.min(h.x1,Math.max(h.x0,B.x)),z:Math.min(h.z1,Math.max(h.z0,B.z))}),L=B=>{let _=s.poseOf(B),b=Bm(s,B).map(W=>({t:W,p:s.poseOf(W)})),F={t:B,p:_,on:b,own:new Set([B,...b.map(W=>W.t)])};return!B.wall&&s.lands!==!1&&(B.start.y??0)>.02&&(F.off=_.y-Um(s,_.x,_.z,_.y,F.own)),F},z=B=>{x.push(B),x.length>200&&x.shift()};function $(B,_){_=k(_),B.t.wall&&s.wallPose&&(_={..._,...s.wallPose(B.t,_)});let b=(J,At)=>{s.setPose(J,{x:kh(At.x),z:kh(At.z),ry:At.ry,y:kh(At.y??0),...At.gone?{gone:!0}:{}}),t(J)};b(B.t,_);let F=_.ry-B.p.ry,W=Math.cos(F),Y=Math.sin(F);for(let J of B.on){let At=J.p.x-B.p.x,Mt=J.p.z-B.p.z;b(J.t,{x:_.x+At*W+Mt*Y,z:_.z-At*Y+Mt*W,ry:J.p.ry+F,y:(J.p.y??0)+(_.y??0)-(B.p.y??0),gone:_.gone})}Vh(s),N()}let et=B=>[{t:B.t,p:B.p},...B.on];function at(B){if(!f)return;let _=L(f);z(et(_)),$(_,B({..._.p}))}let nt=B=>gi[d]?Math.round(B/gi[d])*gi[d]:B,xt=B=>{f&&!f.wall&&at(_=>({..._,ry:Math.round((_.ry+B)/(Math.PI/180))*(Math.PI/180)}))},mt=B=>at(_=>({..._,y:Math.max(Math.min(0,_.y??0),Math.min(3,(_.y??0)+B))}));function wt(){if(!f)return;let B=!f.gone;at(_=>({..._,gone:B})),Lt(B?`\u{1F648} ${f.name} hidden (\u2630 Things brings it back)`:`\u{1F441} ${f.name} is back`)}function ot(){let B=x.pop();if(B){for(let{t:_,p:b}of B)s.setPose(_,b),t(_);f=B[0].t,Vh(s),N()}}function dt(B){let _=B?s.things:f?[f]:[];_.length&&z(_.map(b=>({t:b,p:s.poseOf(b)})));for(let b of _)s.setPose(b,{...qM(s,b)}),t(b);Vh(s),N(),Lt(B?"\u267B\uFE0E Everything is back as built":_.length?`\u267B\uFE0E ${_[0].name} is back as built`:"Pick a thing first")}let Ct=0;function Lt(B){let _=n.querySelector(".toast");_.textContent=B,_.classList.add("on"),clearTimeout(Ct),Ct=setTimeout(()=>_.classList.remove("on"),1800)}function Dt(B,_,b,F){let W=zi(B),[Y,J]=zm(B,_,b);return!B.gone&&Y>=W.x0-F&&Y<=W.x1+F&&J>=W.z0-F&&J<=W.z1+F}function Pt(B,_){let b=T(B),F=w(_),W=Y=>{let J=zi(Y);return(J.x1-J.x0+.02)*(J.z1-J.z0+.02)};for(let Y of[2/u.ppm,12/u.ppm]){let J=s.things.filter(At=>Dt(At,b,F,Y)).sort((At,Mt)=>W(At)-W(Mt))[0];if(J)return J}return null}let Ut=new Map,vt=null,kt=null;i.addEventListener("pointerdown",B=>{B.preventDefault();try{i.setPointerCapture(B.pointerId)}catch{}if(Ut.set(B.pointerId,{x:B.clientX,y:B.clientY}),Ut.size===2){let[J,At]=[...Ut.values()];kt={d:Math.hypot(J.x-At.x,J.y-At.y),ppm:u.ppm,mx:T((J.x+At.x)/2),mz:w((J.y+At.y)/2)},vt=null;return}let _=f&&!f.wall?E():null,b=_&&B.button!==2&&Math.hypot(B.clientX-_.x,B.clientY-_.y)<20,F=J=>Math.atan2(T(B.clientX)-J.at.position.x,w(B.clientY)-J.at.position.z);if(b||B.button===2){let J=b||f&&Dt(f,T(B.clientX),w(B.clientY),2/u.ppm)?f:Pt(B.clientX,B.clientY);J&&(f=J,N()),vt=J&&!J.wall?{id:B.pointerId,x:B.clientX,y:B.clientY,t:J,tap:J,moved:!1,spin:!0,last:F(J),by:0,G:L(J),remembered:!1}:null;return}let W=Pt(B.clientX,B.clientY),Y=f&&Dt(f,T(B.clientX),w(B.clientY),12/u.ppm)?f:W;vt={id:B.pointerId,x:B.clientX,y:B.clientY,t:Y,tap:W,moved:!1,G:Y?L(Y):null,vx:u.x,vz:u.z,remembered:!1}}),i.addEventListener("pointermove",B=>{let _=Ut.get(B.pointerId);if(!_)return;if(_.x=B.clientX,_.y=B.clientY,kt&&Ut.size>=2){let[W,Y]=[...Ut.values()],J=Math.hypot(W.x-Y.x,W.y-Y.y);u.ppm=Math.max(14,Math.min(400,kt.ppm*J/kt.d)),u.x+=kt.mx-T((W.x+Y.x)/2),u.z+=kt.mz-w((W.y+Y.y)/2),N();return}if(!vt||vt.id!==B.pointerId)return;let b=B.clientX-vt.x,F=B.clientY-vt.y;if(!(!vt.moved&&Math.hypot(b,F)<(vt.spin?3:7))){if(vt.spin){if(vt.moved=!0,Math.hypot(B.clientX-M(vt.t.at.position.x),B.clientY-A(vt.t.at.position.z))<6)return;let W=Math.atan2(T(B.clientX)-vt.t.at.position.x,w(B.clientY)-vt.t.at.position.z),Y=W-vt.last;vt.last=W,vt.by+=Math.atan2(Math.sin(Y),Math.cos(Y)),vt.remembered||(z(et(vt.G)),vt.remembered=!0);let J=(B.shiftKey||!gi[d]?1:5)*Math.PI/180;$(vt.G,{...vt.G.p,ry:Math.round((vt.G.p.ry+vt.by)/J)*J});return}if(vt.moved||(vt.moved=!0,vt.t&&(f=vt.t)),vt.t){vt.remembered||(z(et(vt.G)),vt.remembered=!0);let W=vt.G,Y=k({...W.p,x:W.p.x+nt(b/u.ppm),z:W.p.z+nt(F/u.ppm)});W.off!==void 0&&(Y.y=Um(s,Y.x,Y.z,W.p.y,W.own)+W.off),$(W,Y)}else u.x=vt.vx-b/u.ppm,u.z=vt.vz-F/u.ppm,N()}});let H=B=>{Ut.delete(B.pointerId),Ut.size<2&&(kt=null),vt&&vt.id===B.pointerId&&(vt.moved||(f=vt.tap,N()),vt=null)};i.addEventListener("contextmenu",B=>B.preventDefault()),i.addEventListener("pointerup",H),i.addEventListener("pointercancel",H),i.addEventListener("wheel",B=>{B.preventDefault();let _=T(B.clientX),b=w(B.clientY);u.ppm=Math.max(14,Math.min(400,u.ppm*Math.exp(-B.deltaY*.0015))),u.x+=_-T(B.clientX),u.z+=b-w(B.clientY),N()},{passive:!1});let bt=B=>{for(let _ of n.querySelectorAll(".sheet"))_.classList.toggle("on",_.dataset.s===B)},ut=()=>JSON.stringify((s.exportEdits||(B=>B))(Fm(s)),null,1);function X(){let B=n.querySelector(".rows");B.innerHTML=s.things.map(_=>`<button data-t="${_.id}" class="${_.gone?"gone":""}${_===f?" on":""}">#${_.id} ${_.name}${_.gone?" \u{1F648} hidden":""}</button>`).join(""),bt("list")}n.addEventListener("click",B=>{let _=B.target.closest("[data-t]");if(_){f=s.things.find(W=>W.id===+_.dataset.t),bt(null);let F=s.poseOf(f);u.x=F.x,u.z=F.z,N();return}if(B.target.classList.contains("sheet")){bt(null);return}let b=B.target.closest("[data-a]")?.dataset.a;if(b)if(b==="ccw")xt(Vc);else if(b==="cw")xt(-Vc);else if(b==="quarter")xt(-Math.PI/2);else if(b==="higher")mt(.05);else if(b==="lower")mt(-.05);else if(b==="hide")wt();else if(b==="undo")ot();else if(b==="snap")d=(d+1)%gi.length,N();else if(b==="fit")D(),N();else if(b==="list")X();else if(b==="reset")bt("reset");else if(b==="close")bt(null);else if(b==="reset-one")dt(!1),bt(null);else if(b==="reset-all")dt(!0),bt(null);else if(b==="share")n.querySelector("textarea").value=ut(),bt("share");else if(b==="copy"){let F=ut();(navigator.clipboard?navigator.clipboard.writeText(F).then(()=>!0,()=>!1):Promise.resolve(!1)).then(W=>{if(!W){let Y=n.querySelector("textarea");Y.focus(),Y.select();try{W=document.execCommand("copy")}catch{}}Lt(W?"\u{1F4CB} Copied: paste it to Claude":"Select the text and copy it")})}else if(b==="send")navigator.share?navigator.share({title:`${s.id} layout`,text:ut()}).catch(()=>{}):Lt("No share sheet here: use Copy or Download");else if(b==="download"){let F=document.createElement("a");F.href=URL.createObjectURL(new Blob([ut()],{type:"application/json"})),F.download=`${Gh(s)}.json`,F.click(),setTimeout(()=>URL.revokeObjectURL(F.href),1e3)}else b==="done"&&St()});let Z=B=>{if(!v||B.target.tagName==="TEXTAREA")return;let _=B.code,b={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[_],F=!0;if(b&&f){let W=B.shiftKey?.01:gi[d]||.01;at(Y=>({...Y,x:Y.x+b[0]*W,z:Y.z+b[1]*W}))}else _==="KeyQ"?xt(Vc):_==="KeyE"?xt(-Vc):_==="KeyR"?xt(-Math.PI/2):_==="PageUp"?mt(.05):_==="PageDown"?mt(-.05):_==="KeyH"||_==="Delete"||_==="Backspace"?wt():_==="KeyZ"&&(B.ctrlKey||B.metaKey)?ot():_==="Escape"?n.querySelector(".sheet.on")?bt(null):f?(f=null,N()):St():F=/^(Arrow|Key|Space|Digit)/.test(_)&&!B.metaKey&&!B.ctrlKey;F&&(B.preventDefault(),B.stopImmediatePropagation())};addEventListener("keydown",Z,!0),addEventListener("resize",S);function St(){v&&(v=!1,removeEventListener("keydown",Z,!0),removeEventListener("resize",S),cancelAnimationFrame(p),n.remove(),e())}return S(),{el:n,close:St,pick:B=>(f=s.things.find(_=>_.name===B)||null,N(),f),state:()=>({sel:f?.name||null,snap:gi[d],view:{...u},at:B=>{let _=s.things.find(Y=>Y.name===B);if(!_)return null;let b=zi(_),[F,W]=kr(_,(b.x0+b.x1)/2,(b.z0+b.z1)/2);return[M(F),A(W)]},knob:()=>f&&!f.wall?E():null})}}var Wh=new URLSearchParams(location.search),Oe=s=>document.querySelector(s),km=(s,t)=>{try{if(t===void 0)return localStorage.getItem(`walk:${s}`);localStorage.setItem(`walk:${s}`,t)}catch{return null}},JM=s=>new Promise((t,e)=>{let n=document.createElement("script");n.src=s,n.onload=t,n.onerror=()=>e(new Error(`couldn't load ${s}`)),document.head.append(n)});async function Vm(s){let t=Hh.find(X=>X.id===s.id),e=matchMedia("(hover: hover) and (pointer: fine)").matches,n=(Wh.get("shot")||"").split(",").map(Number),i=n.length>=6&&n.every(Number.isFinite),r=new po({canvas:Oe("#view"),antialias:!0}),o=Math.min(devicePixelRatio||1,e?2:1.5);r.setPixelRatio(o),r.toneMapping=Eu,r.toneMappingExposure=s.exposure??1,r.shadowMap.enabled=!0,r.shadowMap.type=Su;let a=new Va;a.background=new Vt(s.sky);let c=new sn(62,1,.05,s.far??120);c.layers.enable(1);let{B:l,whole:h,start:u,edit:f,own:d}=await s.make(a);f&&Om(f),l.update?.(0);let g=oh(a,h),y=mm(g,u,h);r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;let m=new fe;a.add(m);let p={},v=null,x=(()=>{let X=document.createElement("canvas");X.width=X.height=64;let Z=X.getContext("2d"),St=Z.createRadialGradient(32,32,4,32,32,31);St.addColorStop(0,"rgba(0,0,0,.55)"),St.addColorStop(1,"rgba(0,0,0,0)"),Z.fillStyle=St,Z.fillRect(0,0,64,64);let B=new $e(new Te(.42,.42).rotateX(-Math.PI/2),new Xe({map:new di(X),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return B.renderOrder=1,a.add(B),B})();function M(X){if(p[X]){v=X;for(let Z in p)p[Z].root.visible=Z===X;km("who",X),S()}}await JM("golfman.js").then(()=>Sm(Uint8Array.from(atob(window.GOLFMAN),X=>X.charCodeAt(0)).buffer)).then(X=>{delete window.GOLFMAN,p.golfman={name:"\u{1F3CC}\uFE0F Golfman",root:X.root,update:X.update},m.add(X.root)});{let X=new fe;X.visible=!1,m.add(X),Dm(X,{outfit:"tux",height:1}).then(Z=>{Z.root.traverse(St=>{St.castShadow=!1}),p.sean={name:"\u{1F3A9} Sean",root:X,jump:()=>Z.do("jump"),update:(St,B)=>{Z.update(St,B>.05?{x:0,z:B>1.02?1:Math.min(.69,B*.5)}:null),Z.root.position.set(0,0,0),Z.root.rotation.y=0}},(Wh.get("who")||km("who"))==="sean"?M("sean"):S()},Z=>{console.info(String(Z.message).split(":")[0]),window.WALK&&(WALK.noSean=!0)})}let A=Wh.get("size")==="micro"?"micro":"real",T={...Bc[A]},w=null;function D(X){if(w||X===A)return;let Z={...T};X==="real"&&y.settle(Bc.real,T),A=X,w={a:Z,b:Bc[X],t:0},S()}y.settle(T);let S=()=>{Oe("#size").textContent=A==="real"?"\u{1F50E} Go micro":"\u{1F9CD} Real size",Oe("#size").classList.toggle("on",A==="micro"),Oe("#who").hidden=Object.keys(p).length<2,v&&(Oe("#who").textContent=p[v].name)};M("golfman"),Oe("#level").innerHTML=`${t.icon} ${t.name} \u25BE<small>${t.map}</small>`,document.title=`${t.name} \xB7 Walkthrough`,Oe("#list").innerHTML=Hh.map(X=>`<button data-to="${X.id}" class="${X.id===s.id?"on":""}"><b>${X.icon}</b><span>${X.name}<small>${X.map}</small></span></button>`).join(""),Oe("#level").onclick=()=>{Oe("#menu").hidden=!1},Oe("#menu").onclick=X=>{let Z=X.target.closest("[data-to]")?.dataset.to;if(Z&&Z!==s.id){let St=new URL(location.href);St.search=`?level=${Z}&size=${A}`,location.href=St.href}else Oe("#menu").hidden=!0},Oe("#size").onclick=()=>D(A==="real"?"micro":"real"),Oe("#who").onclick=()=>{let X=Object.keys(p);M(X[(X.indexOf(v)+1)%X.length])};let E=()=>{y.at.set(u.x,u.y??0,u.z),y.heading=u.yaw,y.vy=0,y.ground=!0,y.settle(T),$=u.yaw+Math.PI,et=.3};Oe("#home").onclick=E;let U=!1;Oe("#run").onclick=()=>{U=!U,Oe("#run").classList.toggle("on",U)};let N=()=>{y.jump(T)&&p[v]?.jump?.()};Oe("#jump").addEventListener("pointerdown",X=>{X.preventDefault(),N()}),e&&(Oe("#hint").textContent="WASD or arrows: walk \xB7 Shift: run \xB7 Space: jump \xB7 drag: look \xB7 wheel: closer");let k=()=>setTimeout(()=>Oe("#hint").classList.add("off"),2500),L=null;Oe("#edit").hidden=!f&&!d;let z=()=>{if(L)return;wt.clear(),nt.x=nt.y=0,mt.style.transform="";let X=()=>{L=null,l.whole&&Object.assign(h,l.whole),m.visible=x.visible=!1,Object.assign(g,oh(a,h)),m.visible=x.visible=!0,r.shadowMap.needsUpdate=!0,y.settle(T)};L=d?d(X):Hm(f,{onClose:X})};Oe("#edit").onclick=z;let $=u.yaw+Math.PI,et=.3,at=1,nt={x:0,y:0,id:null},xt=Oe("#stick"),mt=Oe("#stick i"),wt=new Set,ot=new Map,dt=X=>{let Z=xt.getBoundingClientRect(),St=Z.width/2,B=(X.clientX-Z.left-St)/St,_=(X.clientY-Z.top-St)/St,b=Math.hypot(B,_);b>1&&(B/=b,_/=b),nt.x=B,nt.y=_,mt.style.transform=`translate(${B*St*.6}px, ${_*St*.6}px)`};xt.addEventListener("pointerdown",X=>{X.preventDefault(),nt.id=X.pointerId;try{xt.setPointerCapture(X.pointerId)}catch{}dt(X),k()}),xt.addEventListener("pointermove",X=>{X.pointerId===nt.id&&dt(X)});for(let X of["pointerup","pointercancel"])xt.addEventListener(X,Z=>{Z.pointerId===nt.id&&(nt.id=null,nt.x=nt.y=0,mt.style.transform="")});let Ct=Oe("#view");Ct.addEventListener("pointerdown",X=>{X.preventDefault(),ot.set(X.pointerId,[X.clientX,X.clientY]);try{Ct.setPointerCapture(X.pointerId)}catch{}k()}),Ct.addEventListener("pointermove",X=>{let Z=ot.get(X.pointerId);if(!Z)return;let St=e?.006:.008;$-=(X.clientX-Z[0])*St,et=Math.max(-.5,Math.min(1.3,et+(X.clientY-Z[1])*St)),Z[0]=X.clientX,Z[1]=X.clientY});for(let X of["pointerup","pointercancel"])Ct.addEventListener(X,Z=>ot.delete(Z.pointerId));Ct.addEventListener("wheel",X=>{X.preventDefault(),at=Math.max(.5,Math.min(2,at*Math.exp(X.deltaY*.001)))},{passive:!1}),addEventListener("keydown",X=>{X.metaKey||X.ctrlKey||(/^(Key[WASD]|Arrow|Shift|Space)/.test(X.code)?(X.code==="Space"&&!X.repeat&&N(),wt.add(X.code),X.preventDefault(),k()):X.code==="KeyM"&&!X.repeat?Oe("#size").click():X.code==="KeyC"&&!X.repeat?Oe("#who").click():X.code==="KeyR"&&E())}),addEventListener("keyup",X=>wt.delete(X.code)),addEventListener("blur",()=>{wt.clear()});let Lt=new C,Dt=new C,Pt=new C,Ut=1;function vt(X,Z=null){if(w){w.t=Math.min(1,w.t+X/.9);let Ft=w.t*w.t*(3-2*w.t);T=pm(w.a,w.b,Ft),w.t>=1&&(T={...w.b},w=null)}let St=(...Ft)=>Ft.some(Gt=>wt.has(Gt))?1:0,B=Z?Z.x:nt.x+St("KeyD","ArrowRight")-St("KeyA","ArrowLeft"),_=Z?Z.y:nt.y+St("KeyS","ArrowDown")-St("KeyW","ArrowUp"),b=Math.hypot(B,_);b>1&&(B/=b,_/=b);let F=-Math.sin($),W=-Math.cos($),Y=F*-_-W*B,J=W*-_+F*B;y.step(X,Y,J,Z?Z.run:U||St("ShiftLeft","ShiftRight"),T),m.position.copy(y.at),m.rotation.y=y.heading,m.scale.setScalar(T.h),v&&p[v].update(X,Math.min(1.35,y.speed/T.walk),!y.ground);let At=y.ground?y.at.y:y.floorUnder(y.at.x,y.at.y+T.step,y.at.z);x.visible=At!==null,At!==null&&(x.position.set(y.at.x,At+T.h*.006,y.at.z),x.scale.setScalar(T.h));let Mt=T.cam*at,It=Math.max(.018,T.r*.5),pt=(Ft,Gt)=>Ft.set(Lt.x+Math.sin($)*Math.cos(Gt)*Mt,Lt.y+Math.sin(Gt)*Mt,Lt.z+Math.cos($)*Math.cos(Gt)*Mt);Lt.set(y.at.x,y.at.y+T.h*.86,y.at.z),pt(Dt,et);let Tt=ah(g,Lt,Dt,It);if(Tt<.5){let Ft=ah(g,Lt,pt(Pt,Math.max(et,1.05)),It);Ft>Tt+.1&&(Tt=Ft,Dt.copy(Pt))}Ut=Tt<Ut?Tt:Ut+(Tt-Ut)*(1-Math.exp(-X*5));let ht=Math.max(.06,Ut);c.position.lerpVectors(Lt,Dt,ht),c.near=Math.max(.01,T.h*.035),c.updateProjectionMatrix(),c.lookAt(Lt.x,Lt.y-T.h*.06,Lt.z),m.visible=ht>.17,l.update?.(X,y.at),i&&(m.visible=x.visible=!1,c.fov=n[6]||60,c.near=.03,c.updateProjectionMatrix(),c.position.fromArray(n),c.lookAt(n[3],n[4],n[5])),r.render(a,c)}let kt=()=>{let X=innerWidth,Z=innerHeight;r.setSize(X,Z,!1),c.aspect=X/Z,c.fov=X<Z?72:62,c.updateProjectionMatrix()};addEventListener("resize",kt),kt(),i&&document.body.classList.add("still"),S(),Oe("#load").remove();let H=performance.now(),bt=0,ut=!1;(function X(Z=performance.now()){requestAnimationFrame(X);let St=(Z-H)/1e3;if(H=Z,!(ut||L||document.hidden)&&(vt(Math.max(0,Math.min(.05,St))),bt=St>.034&&St<.5?bt+St:Math.max(0,bt-St),bt>3)){bt=0;let B=l.extras.filter(_=>_.visible);if(o>1)o=1,r.setPixelRatio(1),kt();else if(B.length)for(let _ of B.slice(-Math.ceil(B.length/2)))_.visible=!1}})(),window.WALK={level:s.id,me:y,S:g,B:l,E:f,scene:a,cam:c,renderer:r,who:p,frame:vt,resize:D,pick:M,home:E,edit:z,editor:()=>L,hold:X=>{ut=X},look:(X,Z=et)=>{$=X,et=Z},size:()=>A,now:()=>v,sz:()=>T}}Vm(vp);})();
