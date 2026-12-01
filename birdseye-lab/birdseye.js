(()=>{var Gp=/\/[^/]+-lab\//.test(location.pathname);if(Gp)for(let i of["getItem","setItem","removeItem"]){let t=Storage.prototype[i];Storage.prototype[i]=function(e,...n){return t.call(this,`lab:${e}`,...n)}}var bh="160";var Vp=0,fu=1,Wp=2;var fc=1,Xp=2,_i=3,Xi=0,gn=1,Vn=2;var Hi=0,fr=1,Ra=2,du=3,pu=4,Yp=5,ms=100,qp=101,Zp=102,mu=103,gu=104,Jp=200,$p=201,Kp=202,jp=203,Il=204,Ll=205,Qp=206,t0=207,e0=208,n0=209,i0=210,s0=211,r0=212,o0=213,a0=214,c0=0,l0=1,h0=2,Ca=3,u0=4,f0=5,d0=6,p0=7,Eh=0,m0=1,g0=2,Gi=0,x0=1,_0=2,y0=3,v0=4,M0=5,b0=6;var Xf=300,mr=301,gr=302,Ul=303,Dl=304,dc=306,Ms=1e3,Wn=1001,Nl=1002,un=1003,xu=1004;var Kc=1005;var Pn=1006,E0=1007;var io=1008;var Vi=1009,S0=1010,w0=1011,Sh=1012,Yf=1013,Bi=1014,ki=1015,so=1016,qf=1017,Zf=1018,_s=1020,T0=1021,Xn=1023,A0=1024,R0=1025,ys=1026,xr=1027,C0=1028,Jf=1029,P0=1030,$f=1031,Kf=1033,jc=33776,Qc=33777,tl=33778,el=33779,_u=35840,yu=35841,vu=35842,Mu=35843,jf=36196,bu=37492,Eu=37496,Su=37808,wu=37809,Tu=37810,Au=37811,Ru=37812,Cu=37813,Pu=37814,Iu=37815,Lu=37816,Uu=37817,Du=37818,Nu=37819,zu=37820,Ou=37821,nl=36492,Fu=36494,Bu=36495,I0=36283,ku=36284,Hu=36285,Gu=36286;var Pa=2300,Ia=2301,il=2302,Vu=2400,Wu=2401,Xu=2402;var Qf=3e3,vs=3001,L0=3200,U0=3201,wh=0,D0=1,In="",Ae="srgb",vi="srgb-linear",Th="display-p3",pc="display-p3-linear",La="linear",Se="srgb",Ua="rec709",Da="p3";var Gs=7680;var Yu=519,N0=512,z0=513,O0=514,td=515,F0=516,B0=517,k0=518,H0=519,zl=35044;var qu="300 es",Ol=1035,yi=2e3,Na=2001,Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zu=1234567,Kr=Math.PI/180,ro=180/Math.PI;function oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Qe(i,t,e){return Math.max(t,Math.min(e,i))}function Ah(i,t){return(i%t+t)%t}function G0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function V0(i,t,e){return i!==t?(e-i)/(t-i):0}function jr(i,t,e){return(1-e)*i+e*t}function W0(i,t,e,n){return jr(i,t,1-Math.exp(-e*n))}function X0(i,t=1){return t-Math.abs(Ah(i,t*2)-t)}function Y0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function q0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Z0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function J0(i,t){return i+Math.random()*(t-i)}function $0(i){return i*(.5-Math.random())}function K0(i){i!==void 0&&(Zu=i);let t=Zu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function j0(i){return i*Kr}function Q0(i){return i*ro}function Fl(i){return(i&i-1)===0&&i!==0}function tm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function za(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function em(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ri(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $n={DEG2RAD:Kr,RAD2DEG:ro,generateUUID:oi,clamp:Qe,euclideanModulo:Ah,mapLinear:G0,inverseLerp:V0,lerp:jr,damp:W0,pingpong:X0,smoothstep:Y0,smootherstep:q0,randInt:Z0,randFloat:J0,randFloatSpread:$0,seededRandom:K0,degToRad:j0,radToDeg:Q0,isPowerOfTwo:Fl,ceilPowerOfTwo:tm,floorPowerOfTwo:za,setQuaternionFromProperEuler:em,normalize:de,denormalize:ri},mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oe=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],_=s[4],S=s[7],I=s[2],R=s[5],P=s[8];return r[0]=o*x+a*v+c*I,r[3]=o*m+a*_+c*R,r[6]=o*p+a*S+c*P,r[1]=l*x+h*v+u*I,r[4]=l*m+h*_+u*R,r[7]=l*p+h*S+u*P,r[2]=f*x+d*v+g*I,r[5]=f*m+d*_+g*R,r[8]=f*p+d*S+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(sl.makeScale(t,e)),this}rotate(t){return this.premultiply(sl.makeRotation(-t)),this}translate(t,e){return this.premultiply(sl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sl=new oe;function ed(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nm(){let i=Oa("canvas");return i.style.display="block",i}var Ju={};function Qr(i){i in Ju||(Ju[i]=!0,console.warn(i))}var $u=new oe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ku=new oe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),jo={[vi]:{transfer:La,primaries:Ua,toReference:i=>i,fromReference:i=>i},[Ae]:{transfer:Se,primaries:Ua,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[pc]:{transfer:La,primaries:Da,toReference:i=>i.applyMatrix3(Ku),fromReference:i=>i.applyMatrix3($u)},[Th]:{transfer:Se,primaries:Da,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Ku),fromReference:i=>i.applyMatrix3($u).convertLinearToSRGB()}},im=new Set([vi,pc]),pe={enabled:!0,_workingColorSpace:vi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!im.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=jo[t].toReference,s=jo[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return jo[i].primaries},getTransfer:function(i){return i===In?La:jo[i].transfer}};function dr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vs,Fa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vs===void 0&&(Vs=Oa("canvas")),Vs.width=t.width,Vs.height=t.height;let n=Vs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Vs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Oa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=dr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(dr(e[n]/255)*255):e[n]=dr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sm=0,Ba=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=oi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ol(s[o].image)):r.push(ol(s[o]))}else r=ol(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rm=0,Ln=class i extends Yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=Pn,o=io,a=Xn,c=Vi,l=i.DEFAULT_ANISOTROPY,h=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=oi(),this.name="",this.source=new Ba(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Qr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===vs?Ae:In),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case Nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case Nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Qr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ae?vs:Qf}set encoding(t){Qr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===vs?Ae:In}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Xf;Ln.DEFAULT_ANISOTROPY=1;var Ze=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,S=(d+1)/2,I=(p+1)/2,R=(h+f)/4,P=(u+x)/4,q=(g+m)/4;return _>S&&_>I?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=R/n,r=P/n):S>I?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=R/s,r=q/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=P/r,s=q/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bl=class extends Yi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Qr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===vs?Ae:In),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ln(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ba(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends Bl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ka=class extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kl=class extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let I=Math.sqrt(_),R=Math.atan2(I,p*v);m=Math.sin(m*R)/I,a=Math.sin(a*R)/I}let S=a*v;if(c=c*m+f*S,l=l*m+d*S,h=h*m+g*S,u=u*m+x*S,m===1-a){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ju.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ju.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return al.copy(this).projectOnVector(t),this.sub(al)}reflect(t){return this.sub(al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},al=new N,ju=new qi,bi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qo.copy(n.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gr),ta.subVectors(this.max,Gr),Ws.subVectors(t.a,Gr),Xs.subVectors(t.b,Gr),Ys.subVectors(t.c,Gr),Di.subVectors(Xs,Ws),Ni.subVectors(Ys,Xs),hs.subVectors(Ws,Ys);let e=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-hs.z,hs.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,hs.z,0,-hs.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-hs.y,hs.x,0];return!cl(e,Ws,Xs,Ys,ta)||(e=[1,0,0,0,1,0,0,0,1],!cl(e,Ws,Xs,Ys,ta))?!1:(ea.crossVectors(Di,Ni),e=[ea.x,ea.y,ea.z],cl(e,Ws,Xs,Ys,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},di=[new N,new N,new N,new N,new N,new N,new N,new N],kn=new N,Qo=new bi,Ws=new N,Xs=new N,Ys=new N,Di=new N,Ni=new N,hs=new N,Gr=new N,ta=new N,ea=new N,us=new N;function cl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){us.fromArray(i,r);let a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),c=t.dot(us),l=e.dot(us),h=n.dot(us);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var om=new bi,Vr=new N,ll=new N,bs=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):om.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);let e=Vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(ll)),this.expandByPoint(Vr.copy(t.center).sub(ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},pi=new N,hl=new N,na=new N,zi=new N,ul=new N,ia=new N,fl=new N,Ha=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hl.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(hl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(na),a=zi.dot(this.direction),c=-zi.dot(na),l=zi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hl).addScaledVector(na,f),d}intersectSphere(t,e){pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){ul.subVectors(e,t),ia.subVectors(n,t),fl.crossVectors(ul,ia);let o=this.direction.dot(fl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,t);let c=a*this.direction.dot(ia.crossVectors(zi,ia));if(c<0)return null;let l=a*this.direction.dot(ul.cross(zi));if(l<0||c+l>o)return null;let h=-a*zi.dot(fl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),o=1/qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(am,t,cm)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Oi.crossVectors(n,vn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Oi.crossVectors(n,vn)),Oi.normalize(),sa.crossVectors(vn,Oi),s[0]=Oi.x,s[4]=sa.x,s[8]=vn.x,s[1]=Oi.y,s[5]=sa.y,s[9]=vn.y,s[2]=Oi.z,s[6]=sa.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],_=n[7],S=n[11],I=n[15],R=s[0],P=s[4],q=s[8],b=s[12],w=s[1],V=s[5],Q=s[9],nt=s[13],U=s[2],Y=s[6],J=s[10],at=s[14],it=s[3],tt=s[7],ct=s[11],et=s[15];return r[0]=o*R+a*w+c*U+l*it,r[4]=o*P+a*V+c*Y+l*tt,r[8]=o*q+a*Q+c*J+l*ct,r[12]=o*b+a*nt+c*at+l*et,r[1]=h*R+u*w+f*U+d*it,r[5]=h*P+u*V+f*Y+d*tt,r[9]=h*q+u*Q+f*J+d*ct,r[13]=h*b+u*nt+f*at+d*et,r[2]=g*R+x*w+m*U+p*it,r[6]=g*P+x*V+m*Y+p*tt,r[10]=g*q+x*Q+m*J+p*ct,r[14]=g*b+x*nt+m*at+p*et,r[3]=v*R+_*w+S*U+I*it,r[7]=v*P+_*V+S*Y+I*tt,r[11]=v*q+_*Q+S*J+I*ct,r[15]=v*b+_*nt+S*at+I*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,_=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,S=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,I=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,R=e*v+n*_+s*S+r*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return t[0]=v*P,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*P,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*P,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*P,t[4]=_*P,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*P,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*P,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*P,t[8]=S*P,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*P,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*P,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*P,t[12]=I*P,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*P,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*P,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,v=c*l,_=c*h,S=c*u,I=n.x,R=n.y,P=n.z;return s[0]=(1-(x+p))*I,s[1]=(d+S)*I,s[2]=(g-_)*I,s[3]=0,s[4]=(d-S)*R,s[5]=(1-(f+p))*R,s[6]=(m+v)*R,s[7]=0,s[8]=(g+_)*P,s[9]=(m-v)*P,s[10]=(1-(f+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=qs.set(s[0],s[1],s[2]).length(),o=qs.set(s[4],s[5],s[6]).length(),a=qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);let l=1/r,h=1/o,u=1/a;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=yi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(a===yi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Na)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=yi){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,d=(n+s)*h,g,x;if(a===yi)g=(o+r)*u,x=-2*u;else if(a===Na)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},qs=new N,Hn=new Ce,am=new N(0,0,0),cm=new N(1,1,1),Oi=new N,sa=new N,vn=new N,Qu=new Ce,tf=new qi,Ga=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tf.setFromEuler(this),this.setFromQuaternion(tf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ga.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lm=0,ef=new N,Zs=new qi,mi=new Ce,ra=new N,Wr=new N,hm=new N,um=new qi,nf=new N(1,0,0),sf=new N(0,1,0),rf=new N(0,0,1),fm={type:"added"},dm={type:"removed"},ye=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Ga,n=new qi,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new oe}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(nf,t)}rotateY(t){return this.rotateOnAxis(sf,t)}rotateZ(t){return this.rotateOnAxis(rf,t)}translateOnAxis(t,e){return ef.copy(t).applyQuaternion(this.quaternion),this.position.add(ef.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nf,t)}translateY(t){return this.translateOnAxis(sf,t)}translateZ(t){return this.translateOnAxis(rf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ra.copy(t):ra.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Wr,ra,this.up):mi.lookAt(ra,Wr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(mi),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(fm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dm)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,hm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,um,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ye.DEFAULT_UP=new N(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new N,gi=new N,dl=new N,xi=new N,Js=new N,$s=new N,of=new N,pl=new N,ml=new N,gl=new N,oa=!1,xs=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Gn.subVectors(s,e),gi.subVectors(n,e),dl.subVectors(t,e);let o=Gn.dot(Gn),a=Gn.dot(gi),c=Gn.dot(dl),l=gi.dot(gi),h=gi.dot(dl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getUV(t,e,n,s,r,o,a,c){return oa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),oa=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(o,xi.y),c.addScaledVector(a,xi.z),c)}static isFrontFacing(t,e,n,s){return Gn.subVectors(n,e),gi.subVectors(t,e),Gn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Gn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return oa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),oa=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Js.subVectors(s,n),$s.subVectors(r,n),pl.subVectors(t,n);let c=Js.dot(pl),l=$s.dot(pl);if(c<=0&&l<=0)return e.copy(n);ml.subVectors(t,s);let h=Js.dot(ml),u=$s.dot(ml);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Js,o);gl.subVectors(t,r);let d=Js.dot(gl),g=$s.dot(gl);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector($s,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return of.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(of,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(Js,o).addScaledVector($s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},aa={h:0,s:0,l:0};function xl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Ah(t,1),e=Qe(e,0,1),n=Qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xl(o,r,t+1/3),this.g=xl(o,r,t),this.b=xl(o,r,t-1/3)}return pe.toWorkingColorSpace(this,s),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){let n=nd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}copyLinearToSRGB(t){return this.r=rl(t.r),this.g=rl(t.g),this.b=rl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return pe.fromWorkingColorSpace(sn.copy(this),t),Math.round(Qe(sn.r*255,0,255))*65536+Math.round(Qe(sn.g*255,0,255))*256+Math.round(Qe(sn.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Ae){pe.fromWorkingColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(aa);let n=jr(Fi.h,aa.h,e),s=jr(Fi.s,aa.s,e),r=jr(Fi.l,aa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Vt;Vt.NAMES=nd;var pm=0,Ei=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=fr,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Ll,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(n.blending=this.blending),this.side!==Xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Il&&(n.blendSrc=this.blendSrc),this.blendDst!==Ll&&(n.blendDst=this.blendDst),this.blendEquation!==ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ca&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Yn=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new N,ca=new mt,Ue=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ca.fromBufferAttribute(this,e),ca.applyMatrix3(t),this.setXY(e,ca.x,ca.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zl&&(t.usage=this.usage),t}};var Va=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wa=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}};var mm=0,Cn=new Ce,_l=new ye,Ks=new N,Mn=new bi,Xr=new bi,qe=new N,xe=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ed(t)?Wa:Va)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return _l.lookAt(t),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(Mn.min,Xr.min),Mn.expandByPoint(qe),qe.addVectors(Mn.max,Xr.max),Mn.expandByPoint(qe)):(Mn.expandByPoint(Xr.min),Mn.expandByPoint(Xr.max))}Mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qe.fromBufferAttribute(a,l),c&&(Ks.fromBufferAttribute(t,l),qe.add(Ks)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let w=0;w<a;w++)l[w]=new N,h[w]=new N;let u=new N,f=new N,d=new N,g=new mt,x=new mt,m=new mt,p=new N,v=new N;function _(w,V,Q){u.fromArray(s,w*3),f.fromArray(s,V*3),d.fromArray(s,Q*3),g.fromArray(o,w*2),x.fromArray(o,V*2),m.fromArray(o,Q*2),f.sub(u),d.sub(u),x.sub(g),m.sub(g);let nt=1/(x.x*m.y-m.x*x.y);isFinite(nt)&&(p.copy(f).multiplyScalar(m.y).addScaledVector(d,-x.y).multiplyScalar(nt),v.copy(d).multiplyScalar(x.x).addScaledVector(f,-m.x).multiplyScalar(nt),l[w].add(p),l[V].add(p),l[Q].add(p),h[w].add(v),h[V].add(v),h[Q].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:n.length}]);for(let w=0,V=S.length;w<V;++w){let Q=S[w],nt=Q.start,U=Q.count;for(let Y=nt,J=nt+U;Y<J;Y+=3)_(n[Y+0],n[Y+1],n[Y+2])}let I=new N,R=new N,P=new N,q=new N;function b(w){P.fromArray(r,w*3),q.copy(P);let V=l[w];I.copy(V),I.sub(P.multiplyScalar(P.dot(V))).normalize(),R.crossVectors(q,V);let nt=R.dot(h[w])<0?-1:1;c[w*4]=I.x,c[w*4+1]=I.y,c[w*4+2]=I.z,c[w*4+3]=nt}for(let w=0,V=S.length;w<V;++w){let Q=S[w],nt=Q.start,U=Q.count;for(let Y=nt,J=nt+U;Y<J;Y+=3)b(n[Y+0]),b(n[Y+1]),b(n[Y+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Ue(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},af=new Ce,fs=new Ha,la=new bs,cf=new N,js=new N,Qs=new N,tr=new N,yl=new N,ha=new N,ua=new mt,fa=new mt,da=new mt,lf=new N,hf=new N,uf=new N,pa=new N,ma=new N,Nt=class extends ye{constructor(t=new xe,e=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ha.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(yl.fromBufferAttribute(u,t),o?ha.addScaledVector(yl,h):ha.addScaledVector(yl.sub(e),h))}e.add(ha)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(la.containsPoint(fs.origin)===!1&&(fs.intersectSphere(la,cf)===null||fs.origin.distanceToSquared(cf)>(t.far-t.near)**2))&&(af.copy(r).invert(),fs.copy(t.ray).applyMatrix4(af),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,I=_;S<I;S+=3){let R=a.getX(S),P=a.getX(S+1),q=a.getX(S+2);s=ga(this,p,t,n,l,h,u,R,P,q),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),_=a.getX(m+1),S=a.getX(m+2);s=ga(this,o,t,n,l,h,u,v,_,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,I=_;S<I;S+=3){let R=S,P=S+1,q=S+2;s=ga(this,p,t,n,l,h,u,R,P,q),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,_=m+1,S=m+2;s=ga(this,o,t,n,l,h,u,v,_,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function gm(i,t,e,n,s,r,o,a){let c;if(t.side===gn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Xi,a),c===null)return null;ma.copy(a),ma.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ma);return l<e.near||l>e.far?null:{distance:l,point:ma.clone(),object:i}}function ga(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,js),i.getVertexPosition(c,Qs),i.getVertexPosition(l,tr);let h=gm(i,t,e,n,js,Qs,tr,pa);if(h){s&&(ua.fromBufferAttribute(s,a),fa.fromBufferAttribute(s,c),da.fromBufferAttribute(s,l),h.uv=xs.getInterpolation(pa,js,Qs,tr,ua,fa,da,new mt)),r&&(ua.fromBufferAttribute(r,a),fa.fromBufferAttribute(r,c),da.fromBufferAttribute(r,l),h.uv1=xs.getInterpolation(pa,js,Qs,tr,ua,fa,da,new mt),h.uv2=h.uv1),o&&(lf.fromBufferAttribute(o,a),hf.fromBufferAttribute(o,c),uf.fromBufferAttribute(o,l),h.normal=xs.getInterpolation(pa,js,Qs,tr,lf,hf,uf,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new N,materialIndex:0};xs.getNormal(js,Qs,tr,u.normal),h.face=u}return h}var dn=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function g(x,m,p,v,_,S,I,R,P,q,b){let w=S/P,V=I/q,Q=S/2,nt=I/2,U=R/2,Y=P+1,J=q+1,at=0,it=0,tt=new N;for(let ct=0;ct<J;ct++){let et=ct*V-nt;for(let Et=0;Et<Y;Et++){let Z=Et*w-Q;tt[x]=Z*v,tt[m]=et*_,tt[p]=U,l.push(tt.x,tt.y,tt.z),tt[x]=0,tt[m]=0,tt[p]=R>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(Et/P),u.push(1-ct/q),at+=1}}for(let ct=0;ct<q;ct++)for(let et=0;et<P;et++){let Et=f+et+Y*ct,Z=f+et+Y*(ct+1),ht=f+(et+1)+Y*(ct+1),bt=f+(et+1)+Y*ct;c.push(Et,Z,bt),c.push(Z,ht,bt),it+=6}a.addGroup(d,it,b),d+=it,f+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _r(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=_r(i[e]);for(let s in n)t[s]=n[s]}return t}function xm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function id(i){return i.getRenderTarget()===null?i.outputColorSpace:pe.workingColorSpace}var _m={clone:_r,merge:hn},ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Si=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_r(t.uniforms),this.uniformsGroups=xm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Xa=class extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=yi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fn=class extends Xa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},er=-90,nr=1,Hl=class extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(er,nr,t,e);s.layers=this.layers,this.add(s);let r=new fn(er,nr,t,e);r.layers=this.layers,this.add(r);let o=new fn(er,nr,t,e);o.layers=this.layers,this.add(o);let a=new fn(er,nr,t,e);a.layers=this.layers,this.add(a);let c=new fn(er,nr,t,e);c.layers=this.layers,this.add(c);let l=new fn(er,nr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ya=class extends Ln{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:mr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gl=class extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Qr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===vs?Ae:In),this.texture=new Ya(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dn(5,5,5),r=new Si({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Hi});r.uniforms.tEquirect.value=e;let o=new Nt(s,r),a=e.minFilter;return e.minFilter===io&&(e.minFilter=Pn),new Hl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},vl=new N,Mm=new N,bm=new oe,mn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vl.subVectors(n,e).cross(Mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(vl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bm.getNormalMatrix(t),s=this.coplanarPoint(vl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ds=new bs,xa=new N,ao=class{constructor(t=new mn,e=new mn,n=new mn,s=new mn,r=new mn,o=new mn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],_=s[14],S=s[15];if(n[0].setComponents(c-r,f-l,m-d,S-p).normalize(),n[1].setComponents(c+r,f+l,m+d,S+p).normalize(),n[2].setComponents(c+o,f+h,m+g,S+v).normalize(),n[3].setComponents(c-o,f-h,m-g,S-v).normalize(),n[4].setComponents(c-a,f-u,m-x,S-_).normalize(),e===yi)n[5].setComponents(c+a,f+u,m+x,S+_).normalize();else if(e===Na)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xa.x=s.normal.x>0?t.max.x:t.min.x,xa.y=s.normal.y>0?t.max.y:t.min.y,xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function sd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Em(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,f=l.usage,d=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),l.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,h,u){let f=h.array,d=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,l),d.count===-1&&g.length===0&&i.bufferSubData(u,0,f),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];e?i.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):i.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(e?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var qn=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let _=0;_<l;_++){let S=_*u-r;g.push(S,-v,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let _=v+l*p,S=v+l*(p+1),I=v+1+l*(p+1),R=v+1+l*p;d.push(_,S,R),d.push(S,I,R)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wm=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Om=`#ifdef USE_IRIDESCENCE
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
#endif`,Fm=`#ifdef USE_BUMPMAP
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,qm=`#define PI 3.141592653589793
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
} // validated`,Zm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jm=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",eg=`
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
}`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ug=`#ifdef USE_GRADIENTMAP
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
}`,fg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gg=`uniform bool receiveShadow;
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
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,_g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bg=`PhysicalMaterial material;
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
#endif`,Eg=`struct PhysicalMaterial {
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
}`,Sg=`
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ag=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Pg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dg=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fg=`#ifdef USE_MORPHNORMALS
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
#endif`,Bg=`#ifdef USE_MORPHTARGETS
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
#endif`,kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yg=`#ifdef USE_NORMALMAP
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
#endif`,qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cx=`float getShadowMask() {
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
}`,lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,ux=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sx=`uniform sampler2D t2D;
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`#include <common>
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
}`,Px=`#if DEPTH_PACKING == 3200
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
}`,Ix=`#define DISTANCE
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
}`,Lx=`#define DISTANCE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`uniform float scale;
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
}`,zx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Bx=`#define LAMBERT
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
}`,kx=`#define LAMBERT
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
}`,Hx=`#define MATCAP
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
}`,Gx=`#define MATCAP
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
}`,Vx=`#define NORMAL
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
}`,Wx=`#define NORMAL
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
}`,Xx=`#define PHONG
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
}`,Yx=`#define PHONG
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
}`,qx=`#define STANDARD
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
}`,Zx=`#define STANDARD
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
}`,Jx=`#define TOON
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
}`,$x=`#define TOON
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
}`,Kx=`uniform float size;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,t_=`uniform vec3 color;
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
}`,e_=`uniform float rotation;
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
}`,n_=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Sm,alphahash_pars_fragment:wm,alphamap_fragment:Tm,alphamap_pars_fragment:Am,alphatest_fragment:Rm,alphatest_pars_fragment:Cm,aomap_fragment:Pm,aomap_pars_fragment:Im,batching_pars_vertex:Lm,batching_vertex:Um,begin_vertex:Dm,beginnormal_vertex:Nm,bsdfs:zm,iridescence_fragment:Om,bumpmap_pars_fragment:Fm,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:km,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Gm,color_fragment:Vm,color_pars_fragment:Wm,color_pars_vertex:Xm,color_vertex:Ym,common:qm,cube_uv_reflection_fragment:Zm,defaultnormal_vertex:Jm,displacementmap_pars_vertex:$m,displacementmap_vertex:Km,emissivemap_fragment:jm,emissivemap_pars_fragment:Qm,colorspace_fragment:tg,colorspace_pars_fragment:eg,envmap_fragment:ng,envmap_common_pars_fragment:ig,envmap_pars_fragment:sg,envmap_pars_vertex:rg,envmap_physical_pars_fragment:xg,envmap_vertex:og,fog_vertex:ag,fog_pars_vertex:cg,fog_fragment:lg,fog_pars_fragment:hg,gradientmap_pars_fragment:ug,lightmap_fragment:fg,lightmap_pars_fragment:dg,lights_lambert_fragment:pg,lights_lambert_pars_fragment:mg,lights_pars_begin:gg,lights_toon_fragment:_g,lights_toon_pars_fragment:yg,lights_phong_fragment:vg,lights_phong_pars_fragment:Mg,lights_physical_fragment:bg,lights_physical_pars_fragment:Eg,lights_fragment_begin:Sg,lights_fragment_maps:wg,lights_fragment_end:Tg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Pg,map_fragment:Ig,map_pars_fragment:Lg,map_particle_fragment:Ug,map_particle_pars_fragment:Dg,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:zg,morphcolor_vertex:Og,morphnormal_vertex:Fg,morphtarget_pars_vertex:Bg,morphtarget_vertex:kg,normal_fragment_begin:Hg,normal_fragment_maps:Gg,normal_pars_fragment:Vg,normal_pars_vertex:Wg,normal_vertex:Xg,normalmap_pars_fragment:Yg,clearcoat_normal_fragment_begin:qg,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:$g,opaque_fragment:Kg,packing:jg,premultiplied_alpha_fragment:Qg,project_vertex:tx,dithering_fragment:ex,dithering_pars_fragment:nx,roughnessmap_fragment:ix,roughnessmap_pars_fragment:sx,shadowmap_pars_fragment:rx,shadowmap_pars_vertex:ox,shadowmap_vertex:ax,shadowmask_pars_fragment:cx,skinbase_vertex:lx,skinning_pars_vertex:hx,skinning_vertex:ux,skinnormal_vertex:fx,specularmap_fragment:dx,specularmap_pars_fragment:px,tonemapping_fragment:mx,tonemapping_pars_fragment:gx,transmission_fragment:xx,transmission_pars_fragment:_x,uv_pars_fragment:yx,uv_pars_vertex:vx,uv_vertex:Mx,worldpos_vertex:bx,background_vert:Ex,background_frag:Sx,backgroundCube_vert:wx,backgroundCube_frag:Tx,cube_vert:Ax,cube_frag:Rx,depth_vert:Cx,depth_frag:Px,distanceRGBA_vert:Ix,distanceRGBA_frag:Lx,equirect_vert:Ux,equirect_frag:Dx,linedashed_vert:Nx,linedashed_frag:zx,meshbasic_vert:Ox,meshbasic_frag:Fx,meshlambert_vert:Bx,meshlambert_frag:kx,meshmatcap_vert:Hx,meshmatcap_frag:Gx,meshnormal_vert:Vx,meshnormal_frag:Wx,meshphong_vert:Xx,meshphong_frag:Yx,meshphysical_vert:qx,meshphysical_frag:Zx,meshtoon_vert:Jx,meshtoon_frag:$x,points_vert:Kx,points_frag:jx,shadow_vert:Qx,shadow_frag:t_,sprite_vert:e_,sprite_frag:n_},wt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},si={basic:{uniforms:hn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:hn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:hn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:hn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:hn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:hn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:hn([wt.points,wt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:hn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:hn([wt.common,wt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:hn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:hn([wt.sprite,wt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:hn([wt.common,wt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:hn([wt.lights,wt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};si.physical={uniforms:hn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var _a={r:0,b:0,g:0};function i_(i,t,e,n,s,r,o){let a=new Vt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(m,p){let v=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?e:t).get(_)),_===null?x(a,c):_&&_.isColor&&(x(_,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===dc)?(h===void 0&&(h=new Nt(new dn(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:_r(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=pe.getTransfer(_.colorSpace)!==Se,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Nt(new qn(2,2),new Si({name:"BackgroundMaterial",uniforms:_r(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=pe.getTransfer(_.colorSpace)!==Se,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function x(m,p){m.getRGB(_a,id(i)),n.buffers.color.setClear(_a.r,_a.g,_a.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),c=p,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,x(a,c)},render:g}}function s_(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function u(U,Y,J,at,it){let tt=!1;if(o){let ct=x(at,J,Y);l!==ct&&(l=ct,d(l.object)),tt=p(U,at,J,it),tt&&v(U,at,J,it)}else{let ct=Y.wireframe===!0;(l.geometry!==at.id||l.program!==J.id||l.wireframe!==ct)&&(l.geometry=at.id,l.program=J.id,l.wireframe=ct,tt=!0)}it!==null&&e.update(it,i.ELEMENT_ARRAY_BUFFER),(tt||h)&&(h=!1,q(U,Y,J,at),it!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(it).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function x(U,Y,J){let at=J.wireframe===!0,it=a[U.id];it===void 0&&(it={},a[U.id]=it);let tt=it[Y.id];tt===void 0&&(tt={},it[Y.id]=tt);let ct=tt[at];return ct===void 0&&(ct=m(f()),tt[at]=ct),ct}function m(U){let Y=[],J=[],at=[];for(let it=0;it<s;it++)Y[it]=0,J[it]=0,at[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:J,attributeDivisors:at,object:U,attributes:{},index:null}}function p(U,Y,J,at){let it=l.attributes,tt=Y.attributes,ct=0,et=J.getAttributes();for(let Et in et)if(et[Et].location>=0){let ht=it[Et],bt=tt[Et];if(bt===void 0&&(Et==="instanceMatrix"&&U.instanceMatrix&&(bt=U.instanceMatrix),Et==="instanceColor"&&U.instanceColor&&(bt=U.instanceColor)),ht===void 0||ht.attribute!==bt||bt&&ht.data!==bt.data)return!0;ct++}return l.attributesNum!==ct||l.index!==at}function v(U,Y,J,at){let it={},tt=Y.attributes,ct=0,et=J.getAttributes();for(let Et in et)if(et[Et].location>=0){let ht=tt[Et];ht===void 0&&(Et==="instanceMatrix"&&U.instanceMatrix&&(ht=U.instanceMatrix),Et==="instanceColor"&&U.instanceColor&&(ht=U.instanceColor));let bt={};bt.attribute=ht,ht&&ht.data&&(bt.data=ht.data),it[Et]=bt,ct++}l.attributes=it,l.attributesNum=ct,l.index=at}function _(){let U=l.newAttributes;for(let Y=0,J=U.length;Y<J;Y++)U[Y]=0}function S(U){I(U,0)}function I(U,Y){let J=l.newAttributes,at=l.enabledAttributes,it=l.attributeDivisors;J[U]=1,at[U]===0&&(i.enableVertexAttribArray(U),at[U]=1),it[U]!==Y&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,Y),it[U]=Y)}function R(){let U=l.newAttributes,Y=l.enabledAttributes;for(let J=0,at=Y.length;J<at;J++)Y[J]!==U[J]&&(i.disableVertexAttribArray(J),Y[J]=0)}function P(U,Y,J,at,it,tt,ct){ct===!0?i.vertexAttribIPointer(U,Y,J,it,tt):i.vertexAttribPointer(U,Y,J,at,it,tt)}function q(U,Y,J,at){if(n.isWebGL2===!1&&(U.isInstancedMesh||at.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let it=at.attributes,tt=J.getAttributes(),ct=Y.defaultAttributeValues;for(let et in tt){let Et=tt[et];if(Et.location>=0){let Z=it[et];if(Z===void 0&&(et==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),et==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor)),Z!==void 0){let ht=Z.normalized,bt=Z.itemSize,It=e.get(Z);if(It===void 0)continue;let F=It.buffer,ut=It.type,lt=It.bytesPerElement,pt=n.isWebGL2===!0&&(ut===i.INT||ut===i.UNSIGNED_INT||Z.gpuType===Yf);if(Z.isInterleavedBufferAttribute){let yt=Z.data,A=yt.stride,ot=Z.offset;if(yt.isInstancedInterleavedBuffer){for(let X=0;X<Et.locationSize;X++)I(Et.location+X,yt.meshPerAttribute);U.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let X=0;X<Et.locationSize;X++)S(Et.location+X);i.bindBuffer(i.ARRAY_BUFFER,F);for(let X=0;X<Et.locationSize;X++)P(Et.location+X,bt/Et.locationSize,ut,ht,A*lt,(ot+bt/Et.locationSize*X)*lt,pt)}else{if(Z.isInstancedBufferAttribute){for(let yt=0;yt<Et.locationSize;yt++)I(Et.location+yt,Z.meshPerAttribute);U.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let yt=0;yt<Et.locationSize;yt++)S(Et.location+yt);i.bindBuffer(i.ARRAY_BUFFER,F);for(let yt=0;yt<Et.locationSize;yt++)P(Et.location+yt,bt/Et.locationSize,ut,ht,bt*lt,bt/Et.locationSize*yt*lt,pt)}}else if(ct!==void 0){let ht=ct[et];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(Et.location,ht);break;case 3:i.vertexAttrib3fv(Et.location,ht);break;case 4:i.vertexAttrib4fv(Et.location,ht);break;default:i.vertexAttrib1fv(Et.location,ht)}}}}R()}function b(){Q();for(let U in a){let Y=a[U];for(let J in Y){let at=Y[J];for(let it in at)g(at[it].object),delete at[it];delete Y[J]}delete a[U]}}function w(U){if(a[U.id]===void 0)return;let Y=a[U.id];for(let J in Y){let at=Y[J];for(let it in at)g(at[it].object),delete at[it];delete Y[J]}delete a[U.id]}function V(U){for(let Y in a){let J=a[Y];if(J[U.id]===void 0)continue;let at=J[U.id];for(let it in at)g(at[it].object),delete at[it];delete J[U.id]}}function Q(){nt(),h=!0,l!==c&&(l=c,d(l.object))}function nt(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:Q,resetDefaultState:nt,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:V,initAttributes:_,enableAttribute:S,disableUnusedAttributes:R}}function r_(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,f){if(f===0)return;let d,g;if(s)d=i,g="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,u,f),e.update(u,r,f)}function l(h,u,f){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function o_(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,S=o||t.has("OES_texture_float"),I=_&&S,R=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:S,floatVertexTextures:I,maxSamples:R}}function a_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new mn,a=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,_=v*4,S=p.clippingState||null;c.value=S,S=h(g,f,_,d);for(let I=0;I!==_;++I)S[I]=e[I];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,S=d;_!==x;++_,S+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function c_(i){let t=new WeakMap;function e(o,a){return a===Ul?o.mapping=mr:a===Dl&&(o.mapping=gr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ul||a===Dl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Gl(c.height/2);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var qa=class extends Xa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lr=4,ff=[.125,.215,.35,.446,.526,.582],gs=20,Ml=new qa,df=new Vt,bl=null,El=0,Sl=0,ps=(1+Math.sqrt(5))/2,ir=1/ps,pf=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,ps,ir),new N(0,ps,-ir),new N(ir,0,ps),new N(-ir,0,ps),new N(ps,ir,0),new N(-ps,ir,0)],Za=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){bl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bl,El,Sl),t.scissorTest=!1,ya(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===mr||t.mapping===gr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:so,format:Xn,colorSpace:vi,depthBuffer:!1},s=mf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l_(r)),this._blurMaterial=h_(r,t,e)}return s}_compileMaterial(t){let e=new Nt(this._lodPlanes[0],t);this._renderer.compile(e,Ml)}_sceneToCubeUV(t,e,n,s){let a=new fn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(df),h.toneMapping=Gi,h.autoClear=!1;let d=new Yn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),g=new Nt(new dn,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(df),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;ya(s,v*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===mr||t.mapping===gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ya(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ml)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=pf[(s-1)%pf.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Nt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*gs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):gs;m>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gs}`);let p=[],v=0;for(let P=0;P<gs;++P){let q=P/x,b=Math.exp(-q*q/2);p.push(b),P===0?v+=b:P<m&&(v+=2*b)}for(let P=0;P<p.length;P++)p[P]=p[P]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let S=this._sizeLods[s],I=3*S*(s>_-lr?s-_+lr:0),R=4*(this._cubeSize-S);ya(e,I,R,3*S,2*S),c.setRenderTarget(e),c.render(u,Ml)}};function l_(i){let t=[],e=[],n=[],s=i,r=i-lr+1+ff.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-lr?c=ff[o-i+lr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),_=new Float32Array(m*g*d),S=new Float32Array(p*g*d);for(let R=0;R<d;R++){let P=R%3*2/3-1,q=R>2?0:-1,b=[P,q,0,P+2/3,q,0,P+2/3,q+1,0,P,q,0,P+2/3,q+1,0,P,q+1,0];v.set(b,x*g*R),_.set(f,m*g*R);let w=[R,R,R,R,R,R];S.set(w,p*g*R)}let I=new xe;I.setAttribute("position",new Ue(v,x)),I.setAttribute("uv",new Ue(_,m)),I.setAttribute("faceIndex",new Ue(S,p)),t.push(I),s>lr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mf(i,t,e){let n=new Mi(i,t,e);return n.texture.mapping=dc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ya(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function h_(i,t,e){let n=new Float32Array(gs),s=new N(0,1,0);return new Si({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function gf(){return new Si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function xf(){return new Si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Rh(){return`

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
	`}function u_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ul||c===Dl,h=c===mr||c===gr;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Za(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Za(i));let f=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function f_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function d_(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let _=0,S=v.length;_<S;_+=3){let I=v[_+0],R=v[_+1],P=v[_+2];f.push(I,R,R,P,P,I)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,S=v.length/3-1;_<S;_+=3){let I=_+0,R=_+1,P=_+2;f.push(I,R,R,P,P,I)}}else return;let m=new(ed(f)?Wa:Va)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function p_(i,t,e,n){let s=n.isWebGL2,r;function o(d){r=d}let a,c;function l(d){a=d.type,c=d.bytesPerElement}function h(d,g){i.drawElements(r,g,a,d*c),e.update(g,r,1)}function u(d,g,x){if(x===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,d*c,x),e.update(g,r,x)}function f(d,g,x){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(d[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,d,0,x);let p=0;for(let v=0;v<x;v++)p+=g[v];e.update(p,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function m_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g_(i,t){return i[0]-t[0]}function x_(i,t){return Math.abs(t[1])-Math.abs(i[1])}function __(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Ze,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,x=r.get(h);if(x===void 0||x.count!==g){let U=function(){Q.dispose(),r.delete(h),h.removeEventListener("dispose",U)};x!==void 0&&x.texture.dispose();let v=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,I=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],q=0;v===!0&&(q=1),_===!0&&(q=2),S===!0&&(q=3);let b=h.attributes.position.count*q,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let V=new Float32Array(b*w*4*g),Q=new ka(V,b,w,g);Q.type=ki,Q.needsUpdate=!0;let nt=q*4;for(let Y=0;Y<g;Y++){let J=I[Y],at=R[Y],it=P[Y],tt=b*w*4*Y;for(let ct=0;ct<J.count;ct++){let et=ct*nt;v===!0&&(o.fromBufferAttribute(J,ct),V[tt+et+0]=o.x,V[tt+et+1]=o.y,V[tt+et+2]=o.z,V[tt+et+3]=0),_===!0&&(o.fromBufferAttribute(at,ct),V[tt+et+4]=o.x,V[tt+et+5]=o.y,V[tt+et+6]=o.z,V[tt+et+7]=0),S===!0&&(o.fromBufferAttribute(it,ct),V[tt+et+8]=o.x,V[tt+et+9]=o.y,V[tt+et+10]=o.z,V[tt+et+11]=it.itemSize===4?o.w:1)}}x={count:g,texture:Q,size:new mt(b,w)},r.set(h,x),h.addEventListener("dispose",U)}let m=0;for(let v=0;v<f.length;v++)m+=f[v];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",p),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let d=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let _=0;_<d;_++)g[_]=[_,0];n[h.id]=g}for(let _=0;_<d;_++){let S=g[_];S[0]=_,S[1]=f[_]}g.sort(x_);for(let _=0;_<8;_++)_<d&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(g_);let x=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let S=a[_],I=S[0],R=S[1];I!==Number.MAX_SAFE_INTEGER&&R?(x&&h.getAttribute("morphTarget"+_)!==x[I]&&h.setAttribute("morphTarget"+_,x[I]),m&&h.getAttribute("morphNormal"+_)!==m[I]&&h.setAttribute("morphNormal"+_,m[I]),s[_]=R,p+=R):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),m&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let v=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function y_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ja=class extends Ln{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:ys,h!==ys&&h!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ys&&(n=Bi),n===void 0&&h===xr&&(n=_s),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:un,this.minFilter=c!==void 0?c:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},rd=new Ln,od=new Ja(1,1);od.compareFunction=td;var ad=new ka,cd=new kl,ld=new Ya,_f=[],yf=[],vf=new Float32Array(16),Mf=new Float32Array(9),bf=new Float32Array(4);function br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_f[s];if(r===void 0&&(r=new Float32Array(s),_f[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function mc(i,t){let e=yf[t];e===void 0&&(e=new Int32Array(t),yf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function S_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;bf.set(n),i.uniformMatrix2fv(this.addr,!1,bf),We(e,n)}}function w_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Mf.set(n),i.uniformMatrix3fv(this.addr,!1,Mf),We(e,n)}}function T_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;vf.set(n),i.uniformMatrix4fv(this.addr,!1,vf),We(e,n)}}function A_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function I_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function N_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?od:rd;e.setTexture2D(t||r,s)}function z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cd,s)}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ld,s)}function F_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ad,s)}function B_(i){switch(i){case 5126:return v_;case 35664:return M_;case 35665:return b_;case 35666:return E_;case 35674:return S_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return A_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return P_;case 5125:return I_;case 36294:return L_;case 36295:return U_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return F_}}function k_(i,t){i.uniform1fv(this.addr,t)}function H_(i,t){let e=br(t,this.size,2);i.uniform2fv(this.addr,e)}function G_(i,t){let e=br(t,this.size,3);i.uniform3fv(this.addr,e)}function V_(i,t){let e=br(t,this.size,4);i.uniform4fv(this.addr,e)}function W_(i,t){let e=br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X_(i,t){let e=br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Y_(i,t){let e=br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q_(i,t){i.uniform1iv(this.addr,t)}function Z_(i,t){i.uniform2iv(this.addr,t)}function J_(i,t){i.uniform3iv(this.addr,t)}function $_(i,t){i.uniform4iv(this.addr,t)}function K_(i,t){i.uniform1uiv(this.addr,t)}function j_(i,t){i.uniform2uiv(this.addr,t)}function Q_(i,t){i.uniform3uiv(this.addr,t)}function ty(i,t){i.uniform4uiv(this.addr,t)}function ey(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||rd,r[o])}function ny(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cd,r[o])}function iy(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ld,r[o])}function sy(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ad,r[o])}function ry(i){switch(i){case 5126:return k_;case 35664:return H_;case 35665:return G_;case 35666:return V_;case 35674:return W_;case 35675:return X_;case 35676:return Y_;case 5124:case 35670:return q_;case 35667:case 35671:return Z_;case 35668:case 35672:return J_;case 35669:case 35673:return $_;case 5125:return K_;case 36294:return j_;case 36295:return Q_;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}var Vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B_(e.type)}},Wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ry(e.type)}},Xl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},wl=/(\w+)(\])?(\[|\.)?/g;function Ef(i,t){i.seq.push(t),i.map[t.id]=t}function oy(i,t,e){let n=i.name,s=n.length;for(wl.lastIndex=0;;){let r=wl.exec(n),o=wl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ef(e,l===void 0?new Vl(a,i,t):new Wl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Xl(a),Ef(e,u)),e=u}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);oy(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Sf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ay=37297,cy=0;function ly(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function hy(i){let t=pe.getPrimaries(pe.workingColorSpace),e=pe.getPrimaries(i),n;switch(t===e?n="":t===Da&&e===Ua?n="LinearDisplayP3ToLinearSRGB":t===Ua&&e===Da&&(n="LinearSRGBToLinearDisplayP3"),i){case vi:case pc:return[n,"LinearTransferOETF"];case Ae:case Th:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function wf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ly(i.getShaderSource(t),o)}else return s}function uy(i,t){let e=hy(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function fy(i,t){let e;switch(t){case x0:e="Linear";break;case _0:e="Reinhard";break;case y0:e="OptimizedCineon";break;case v0:e="ACESFilmic";break;case b0:e="AgX";break;case M0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function dy(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(hr).join(`
`)}function py(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(hr).join(`
`)}function my(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function hr(i){return i!==""}function Tf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Af(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(i){return i.replace(xy,yy)}var _y=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function yy(i,t){let e=ie[t];if(e===void 0){let n=_y.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yl(e)}var vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(i){return i.replace(vy,My)}function My(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cf(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function by(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_i&&(t="SHADOWMAP_TYPE_VSM"),t}function Ey(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case mr:case gr:t="ENVMAP_TYPE_CUBE";break;case dc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Sy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gr:t="ENVMAP_MODE_REFRACTION";break}return t}function wy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Eh:t="ENVMAP_BLENDING_MULTIPLY";break;case m0:t="ENVMAP_BLENDING_MIX";break;case g0:t="ENVMAP_BLENDING_ADD";break}return t}function Ty(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Ay(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=by(e),l=Ey(e),h=Sy(e),u=wy(e),f=Ty(e),d=e.isWebGL2?"":dy(e),g=py(e),x=my(r),m=s.createProgram(),p,v,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(hr).join(`
`),p.length>0&&(p+=`
`),v=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(hr).join(`
`),v.length>0&&(v+=`
`)):(p=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),v=[d,Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gi?"#define TONE_MAPPING":"",e.toneMapping!==Gi?ie.tonemapping_pars_fragment:"",e.toneMapping!==Gi?fy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,uy("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),o=Yl(o),o=Tf(o,e),o=Af(o,e),a=Yl(a),a=Tf(a,e),a=Af(a,e),o=Rf(o),a=Rf(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let S=_+p+o,I=_+v+a,R=Sf(s,s.VERTEX_SHADER,S),P=Sf(s,s.FRAGMENT_SHADER,I);s.attachShader(m,R),s.attachShader(m,P),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function q(Q){if(i.debug.checkShaderErrors){let nt=s.getProgramInfoLog(m).trim(),U=s.getShaderInfoLog(R).trim(),Y=s.getShaderInfoLog(P).trim(),J=!0,at=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,R,P);else{let it=wf(s,R,"vertex"),tt=wf(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+nt+`
`+it+`
`+tt)}else nt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",nt):(U===""||Y==="")&&(at=!1);at&&(Q.diagnostics={runnable:J,programLog:nt,vertexShader:{log:U,prefix:p},fragmentShader:{log:Y,prefix:v}})}s.deleteShader(R),s.deleteShader(P),b=new pr(s,m),w=gy(s,m)}let b;this.getUniforms=function(){return b===void 0&&q(this),b};let w;this.getAttributes=function(){return w===void 0&&q(this),w};let V=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(m,ay)),V},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=R,this.fragmentShader=P,this}var Ry=0,ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zl(t),e.set(t,n)),n}},Zl=class{constructor(t){this.id=Ry++,this.code=t,this.usedTimes=0}};function Cy(i,t,e,n,s,r,o){let a=new oo,c=new ql,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return b===0?"uv":`uv${b}`}function m(b,w,V,Q,nt){let U=Q.fog,Y=nt.geometry,J=b.isMeshStandardMaterial?Q.environment:null,at=(b.isMeshStandardMaterial?e:t).get(b.envMap||J),it=at&&at.mapping===dc?at.image.height:null,tt=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let ct=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,et=ct!==void 0?ct.length:0,Et=0;Y.morphAttributes.position!==void 0&&(Et=1),Y.morphAttributes.normal!==void 0&&(Et=2),Y.morphAttributes.color!==void 0&&(Et=3);let Z,ht,bt,It;if(tt){let je=si[tt];Z=je.vertexShader,ht=je.fragmentShader}else Z=b.vertexShader,ht=b.fragmentShader,c.update(b),bt=c.getVertexShaderID(b),It=c.getFragmentShaderID(b);let F=i.getRenderTarget(),ut=nt.isInstancedMesh===!0,lt=nt.isBatchedMesh===!0,pt=!!b.map,yt=!!b.matcap,A=!!at,ot=!!b.aoMap,X=!!b.lightMap,rt=!!b.bumpMap,B=!!b.normalMap,xt=!!b.displacementMap,gt=!!b.emissiveMap,E=!!b.metalnessMap,y=!!b.roughnessMap,O=b.anisotropy>0,K=b.clearcoat>0,j=b.iridescence>0,st=b.sheen>0,Pt=b.transmission>0,_t=O&&!!b.anisotropyMap,Rt=K&&!!b.clearcoatMap,Ft=K&&!!b.clearcoatNormalMap,Zt=K&&!!b.clearcoatRoughnessMap,ft=j&&!!b.iridescenceMap,ee=j&&!!b.iridescenceThicknessMap,Kt=st&&!!b.sheenColorMap,Yt=st&&!!b.sheenRoughnessMap,zt=!!b.specularMap,Lt=!!b.specularColorMap,jt=!!b.specularIntensityMap,ce=Pt&&!!b.transmissionMap,me=Pt&&!!b.thicknessMap,Jt=!!b.gradientMap,vt=!!b.alphaMap,z=b.alphaTest>0,At=!!b.alphaHash,St=!!b.extensions,Bt=!!Y.attributes.uv1,Ht=!!Y.attributes.uv2,le=!!Y.attributes.uv3,Gt=Gi;return b.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Gt=i.toneMapping),{isWebGL2:h,shaderID:tt,shaderType:b.type,shaderName:b.name,vertexShader:Z,fragmentShader:ht,defines:b.defines,customVertexShaderID:bt,customFragmentShaderID:It,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:lt,instancing:ut,instancingColor:ut&&nt.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:F===null?i.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:vi,map:pt,matcap:yt,envMap:A,envMapMode:A&&at.mapping,envMapCubeUVHeight:it,aoMap:ot,lightMap:X,bumpMap:rt,normalMap:B,displacementMap:f&&xt,emissiveMap:gt,normalMapObjectSpace:B&&b.normalMapType===D0,normalMapTangentSpace:B&&b.normalMapType===wh,metalnessMap:E,roughnessMap:y,anisotropy:O,anisotropyMap:_t,clearcoat:K,clearcoatMap:Rt,clearcoatNormalMap:Ft,clearcoatRoughnessMap:Zt,iridescence:j,iridescenceMap:ft,iridescenceThicknessMap:ee,sheen:st,sheenColorMap:Kt,sheenRoughnessMap:Yt,specularMap:zt,specularColorMap:Lt,specularIntensityMap:jt,transmission:Pt,transmissionMap:ce,thicknessMap:me,gradientMap:Jt,opaque:b.transparent===!1&&b.blending===fr,alphaMap:vt,alphaTest:z,alphaHash:At,combine:b.combine,mapUv:pt&&x(b.map.channel),aoMapUv:ot&&x(b.aoMap.channel),lightMapUv:X&&x(b.lightMap.channel),bumpMapUv:rt&&x(b.bumpMap.channel),normalMapUv:B&&x(b.normalMap.channel),displacementMapUv:xt&&x(b.displacementMap.channel),emissiveMapUv:gt&&x(b.emissiveMap.channel),metalnessMapUv:E&&x(b.metalnessMap.channel),roughnessMapUv:y&&x(b.roughnessMap.channel),anisotropyMapUv:_t&&x(b.anisotropyMap.channel),clearcoatMapUv:Rt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Zt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&x(b.sheenRoughnessMap.channel),specularMapUv:zt&&x(b.specularMap.channel),specularColorMapUv:Lt&&x(b.specularColorMap.channel),specularIntensityMapUv:jt&&x(b.specularIntensityMap.channel),transmissionMapUv:ce&&x(b.transmissionMap.channel),thicknessMapUv:me&&x(b.thicknessMap.channel),alphaMapUv:vt&&x(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(B||O),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,vertexUv1s:Bt,vertexUv2s:Ht,vertexUv3s:le,pointsUvs:nt.isPoints===!0&&!!Y.attributes.uv&&(pt||vt),fog:!!U,useFog:b.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:nt.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:Et,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:pt&&b.map.isVideoTexture===!0&&pe.getTransfer(b.map.colorSpace)===Se,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Vn,flipSided:b.side===gn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:St&&b.extensions.derivatives===!0,extensionFragDepth:St&&b.extensions.fragDepth===!0,extensionDrawBuffers:St&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:St&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:St&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function p(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let V in b.defines)w.push(V),w.push(b.defines[V]);return b.isRawShaderMaterial===!1&&(v(w,b),_(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function v(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function _(b,w){a.disableAll(),w.isWebGL2&&a.enable(0),w.supportsVertexTextures&&a.enable(1),w.instancing&&a.enable(2),w.instancingColor&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.skinning&&a.enable(4),w.morphTargets&&a.enable(5),w.morphNormals&&a.enable(6),w.morphColors&&a.enable(7),w.premultipliedAlpha&&a.enable(8),w.shadowMapEnabled&&a.enable(9),w.useLegacyLights&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function S(b){let w=g[b.type],V;if(w){let Q=si[w];V=_m.clone(Q.uniforms)}else V=b.uniforms;return V}function I(b,w){let V;for(let Q=0,nt=l.length;Q<nt;Q++){let U=l[Q];if(U.cacheKey===w){V=U,++V.usedTimes;break}}return V===void 0&&(V=new Ay(i,w,b,r),l.push(V)),V}function R(b){if(--b.usedTimes===0){let w=l.indexOf(b);l[w]=l[l.length-1],l.pop(),b.destroy()}}function P(b){c.remove(b)}function q(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:I,releaseProgram:R,releaseShaderCache:P,programs:l,dispose:q}}function Py(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Iy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Pf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function If(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Iy),n.length>1&&n.sort(f||Pf),s.length>1&&s.sort(f||Pf)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Ly(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new If,i.set(n,[o])):s>=r.length?(o=new If,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Uy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Vt};break;case"SpotLight":e={position:new N,direction:new N,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Dy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ny=0;function zy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Oy(i,t){let e=new Uy,n=Dy(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new N);let r=new N,o=new Ce,a=new Ce;function c(h,u){let f=0,d=0,g=0;for(let Q=0;Q<9;Q++)s.probe[Q].set(0,0,0);let x=0,m=0,p=0,v=0,_=0,S=0,I=0,R=0,P=0,q=0,b=0;h.sort(zy);let w=u===!0?Math.PI:1;for(let Q=0,nt=h.length;Q<nt;Q++){let U=h[Q],Y=U.color,J=U.intensity,at=U.distance,it=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=Y.r*J*w,d+=Y.g*J*w,g+=Y.b*J*w;else if(U.isLightProbe){for(let tt=0;tt<9;tt++)s.probe[tt].addScaledVector(U.sh.coefficients[tt],J);b++}else if(U.isDirectionalLight){let tt=e.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity*w),U.castShadow){let ct=U.shadow,et=n.get(U);et.shadowBias=ct.bias,et.shadowNormalBias=ct.normalBias,et.shadowRadius=ct.radius,et.shadowMapSize=ct.mapSize,s.directionalShadow[x]=et,s.directionalShadowMap[x]=it,s.directionalShadowMatrix[x]=U.shadow.matrix,S++}s.directional[x]=tt,x++}else if(U.isSpotLight){let tt=e.get(U);tt.position.setFromMatrixPosition(U.matrixWorld),tt.color.copy(Y).multiplyScalar(J*w),tt.distance=at,tt.coneCos=Math.cos(U.angle),tt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),tt.decay=U.decay,s.spot[p]=tt;let ct=U.shadow;if(U.map&&(s.spotLightMap[P]=U.map,P++,ct.updateMatrices(U),U.castShadow&&q++),s.spotLightMatrix[p]=ct.matrix,U.castShadow){let et=n.get(U);et.shadowBias=ct.bias,et.shadowNormalBias=ct.normalBias,et.shadowRadius=ct.radius,et.shadowMapSize=ct.mapSize,s.spotShadow[p]=et,s.spotShadowMap[p]=it,R++}p++}else if(U.isRectAreaLight){let tt=e.get(U);tt.color.copy(Y).multiplyScalar(J),tt.halfWidth.set(U.width*.5,0,0),tt.halfHeight.set(0,U.height*.5,0),s.rectArea[v]=tt,v++}else if(U.isPointLight){let tt=e.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity*w),tt.distance=U.distance,tt.decay=U.decay,U.castShadow){let ct=U.shadow,et=n.get(U);et.shadowBias=ct.bias,et.shadowNormalBias=ct.normalBias,et.shadowRadius=ct.radius,et.shadowMapSize=ct.mapSize,et.shadowCameraNear=ct.camera.near,et.shadowCameraFar=ct.camera.far,s.pointShadow[m]=et,s.pointShadowMap[m]=it,s.pointShadowMatrix[m]=U.shadow.matrix,I++}s.point[m]=tt,m++}else if(U.isHemisphereLight){let tt=e.get(U);tt.skyColor.copy(U.color).multiplyScalar(J*w),tt.groundColor.copy(U.groundColor).multiplyScalar(J*w),s.hemi[_]=tt,_++}}v>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=wt.LTC_FLOAT_1,s.rectAreaLTC2=wt.LTC_FLOAT_2):(s.rectAreaLTC1=wt.LTC_HALF_1,s.rectAreaLTC2=wt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=wt.LTC_FLOAT_1,s.rectAreaLTC2=wt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=wt.LTC_HALF_1,s.rectAreaLTC2=wt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=g;let V=s.hash;(V.directionalLength!==x||V.pointLength!==m||V.spotLength!==p||V.rectAreaLength!==v||V.hemiLength!==_||V.numDirectionalShadows!==S||V.numPointShadows!==I||V.numSpotShadows!==R||V.numSpotMaps!==P||V.numLightProbes!==b)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=v,s.point.length=m,s.hemi.length=_,s.directionalShadow.length=S,s.directionalShadowMap.length=S,s.pointShadow.length=I,s.pointShadowMap.length=I,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=S,s.pointShadowMatrix.length=I,s.spotLightMatrix.length=R+P-q,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=q,s.numLightProbes=b,V.directionalLength=x,V.pointLength=m,V.spotLength=p,V.rectAreaLength=v,V.hemiLength=_,V.numDirectionalShadows=S,V.numPointShadows=I,V.numSpotShadows=R,V.numSpotMaps=P,V.numLightProbes=b,s.version=Ny++)}function l(h,u){let f=0,d=0,g=0,x=0,m=0,p=u.matrixWorldInverse;for(let v=0,_=h.length;v<_;v++){let S=h[v];if(S.isDirectionalLight){let I=s.directional[f];I.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(p),f++}else if(S.isSpotLight){let I=s.spot[g];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let I=s.rectArea[x];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(p),a.identity(),o.copy(S.matrixWorld),o.premultiply(p),a.extractRotation(o),I.halfWidth.set(S.width*.5,0,0),I.halfHeight.set(0,S.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let I=s.point[d];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let I=s.hemi[m];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:s}}function Lf(i,t){let e=new Oy(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Fy(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Lf(i,t),e.set(r,[c])):o>=a.length?(c=new Lf(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Jl=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=L0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$l=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},By=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ky=`uniform sampler2D shadow_pass;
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
}`;function Hy(i,t,e){let n=new ao,s=new mt,r=new mt,o=new Ze,a=new Jl({depthPacking:U0}),c=new $l,l={},h=e.maxTextureSize,u={[Xi]:gn,[gn]:Xi,[Vn]:Vn},f=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:By,fragmentShader:ky}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Nt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fc;let p=this.type;this.render=function(R,P,q){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let b=i.getRenderTarget(),w=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),Q=i.state;Q.setBlending(Hi),Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let nt=p!==_i&&this.type===_i,U=p===_i&&this.type!==_i;for(let Y=0,J=R.length;Y<J;Y++){let at=R[Y],it=at.shadow;if(it===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;s.copy(it.mapSize);let tt=it.getFrameExtents();if(s.multiply(tt),r.copy(it.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,it.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,it.mapSize.y=r.y)),it.map===null||nt===!0||U===!0){let et=this.type!==_i?{minFilter:un,magFilter:un}:{};it.map!==null&&it.map.dispose(),it.map=new Mi(s.x,s.y,et),it.map.texture.name=at.name+".shadowMap",it.camera.updateProjectionMatrix()}i.setRenderTarget(it.map),i.clear();let ct=it.getViewportCount();for(let et=0;et<ct;et++){let Et=it.getViewport(et);o.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),Q.viewport(o),it.updateMatrices(at,et),n=it.getFrustum(),S(P,q,it.camera,at,this.type)}it.isPointLightShadow!==!0&&this.type===_i&&v(it,q),it.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,w,V)};function v(R,P){let q=t.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Mi(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(P,null,q,f,x,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(P,null,q,d,x,null)}function _(R,P,q,b){let w=null,V=q.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(V!==void 0)w=V;else if(w=q.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let Q=w.uuid,nt=P.uuid,U=l[Q];U===void 0&&(U={},l[Q]=U);let Y=U[nt];Y===void 0&&(Y=w.clone(),U[nt]=Y,P.addEventListener("dispose",I)),w=Y}if(w.visible=P.visible,w.wireframe=P.wireframe,b===_i?w.side=P.shadowSide!==null?P.shadowSide:P.side:w.side=P.shadowSide!==null?P.shadowSide:u[P.side],w.alphaMap=P.alphaMap,w.alphaTest=P.alphaTest,w.map=P.map,w.clipShadows=P.clipShadows,w.clippingPlanes=P.clippingPlanes,w.clipIntersection=P.clipIntersection,w.displacementMap=P.displacementMap,w.displacementScale=P.displacementScale,w.displacementBias=P.displacementBias,w.wireframeLinewidth=P.wireframeLinewidth,w.linewidth=P.linewidth,q.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let Q=i.properties.get(w);Q.light=q}return w}function S(R,P,q,b,w){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&w===_i)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld);let nt=t.update(R),U=R.material;if(Array.isArray(U)){let Y=nt.groups;for(let J=0,at=Y.length;J<at;J++){let it=Y[J],tt=U[it.materialIndex];if(tt&&tt.visible){let ct=_(R,tt,b,w);R.onBeforeShadow(i,R,P,q,nt,ct,it),i.renderBufferDirect(q,null,nt,ct,R,it),R.onAfterShadow(i,R,P,q,nt,ct,it)}}}else if(U.visible){let Y=_(R,U,b,w);R.onBeforeShadow(i,R,P,q,nt,Y,null),i.renderBufferDirect(q,null,nt,Y,R,null),R.onAfterShadow(i,R,P,q,nt,Y,null)}}let Q=R.children;for(let nt=0,U=Q.length;nt<U;nt++)S(Q[nt],P,q,b,w)}function I(R){R.target.removeEventListener("dispose",I);for(let q in l){let b=l[q],w=R.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}function Gy(i,t,e){let n=e.isWebGL2;function s(){let z=!1,At=new Ze,St=null,Bt=new Ze(0,0,0,0);return{setMask:function(Ht){St!==Ht&&!z&&(i.colorMask(Ht,Ht,Ht,Ht),St=Ht)},setLocked:function(Ht){z=Ht},setClear:function(Ht,le,Gt,ze,je){je===!0&&(Ht*=ze,le*=ze,Gt*=ze),At.set(Ht,le,Gt,ze),Bt.equals(At)===!1&&(i.clearColor(Ht,le,Gt,ze),Bt.copy(At))},reset:function(){z=!1,St=null,Bt.set(-1,0,0,0)}}}function r(){let z=!1,At=null,St=null,Bt=null;return{setTest:function(Ht){Ht?lt(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(Ht){At!==Ht&&!z&&(i.depthMask(Ht),At=Ht)},setFunc:function(Ht){if(St!==Ht){switch(Ht){case c0:i.depthFunc(i.NEVER);break;case l0:i.depthFunc(i.ALWAYS);break;case h0:i.depthFunc(i.LESS);break;case Ca:i.depthFunc(i.LEQUAL);break;case u0:i.depthFunc(i.EQUAL);break;case f0:i.depthFunc(i.GEQUAL);break;case d0:i.depthFunc(i.GREATER);break;case p0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Ht}},setLocked:function(Ht){z=Ht},setClear:function(Ht){Bt!==Ht&&(i.clearDepth(Ht),Bt=Ht)},reset:function(){z=!1,At=null,St=null,Bt=null}}}function o(){let z=!1,At=null,St=null,Bt=null,Ht=null,le=null,Gt=null,ze=null,je=null;return{setTest:function(fe){z||(fe?lt(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(fe){At!==fe&&!z&&(i.stencilMask(fe),At=fe)},setFunc:function(fe,be,Tn){(St!==fe||Bt!==be||Ht!==Tn)&&(i.stencilFunc(fe,be,Tn),St=fe,Bt=be,Ht=Tn)},setOp:function(fe,be,Tn){(le!==fe||Gt!==be||ze!==Tn)&&(i.stencilOp(fe,be,Tn),le=fe,Gt=be,ze=Tn)},setLocked:function(fe){z=fe},setClear:function(fe){je!==fe&&(i.clearStencil(fe),je=fe)},reset:function(){z=!1,At=null,St=null,Bt=null,Ht=null,le=null,Gt=null,ze=null,je=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,x=[],m=null,p=!1,v=null,_=null,S=null,I=null,R=null,P=null,q=null,b=new Vt(0,0,0),w=0,V=!1,Q=null,nt=null,U=null,Y=null,J=null,at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),it=!1,tt=0,ct=i.getParameter(i.VERSION);ct.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(ct)[1]),it=tt>=1):ct.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(ct)[1]),it=tt>=2);let et=null,Et={},Z=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),bt=new Ze().fromArray(Z),It=new Ze().fromArray(ht);function F(z,At,St,Bt){let Ht=new Uint8Array(4),le=i.createTexture();i.bindTexture(z,le),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<St;Gt++)n&&(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)?i.texImage3D(At,0,i.RGBA,1,1,Bt,0,i.RGBA,i.UNSIGNED_BYTE,Ht):i.texImage2D(At+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ht);return le}let ut={};ut[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ut[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),lt(i.DEPTH_TEST),c.setFunc(Ca),gt(!1),E(fu),lt(i.CULL_FACE),B(Hi);function lt(z){f[z]!==!0&&(i.enable(z),f[z]=!0)}function pt(z){f[z]!==!1&&(i.disable(z),f[z]=!1)}function yt(z,At){return d[z]!==At?(i.bindFramebuffer(z,At),d[z]=At,n&&(z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=At),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=At)),!0):!1}function A(z,At){let St=x,Bt=!1;if(z)if(St=g.get(At),St===void 0&&(St=[],g.set(At,St)),z.isWebGLMultipleRenderTargets){let Ht=z.texture;if(St.length!==Ht.length||St[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Gt=Ht.length;le<Gt;le++)St[le]=i.COLOR_ATTACHMENT0+le;St.length=Ht.length,Bt=!0}}else St[0]!==i.COLOR_ATTACHMENT0&&(St[0]=i.COLOR_ATTACHMENT0,Bt=!0);else St[0]!==i.BACK&&(St[0]=i.BACK,Bt=!0);Bt&&(e.isWebGL2?i.drawBuffers(St):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(St))}function ot(z){return m!==z?(i.useProgram(z),m=z,!0):!1}let X={[ms]:i.FUNC_ADD,[qp]:i.FUNC_SUBTRACT,[Zp]:i.FUNC_REVERSE_SUBTRACT};if(n)X[mu]=i.MIN,X[gu]=i.MAX;else{let z=t.get("EXT_blend_minmax");z!==null&&(X[mu]=z.MIN_EXT,X[gu]=z.MAX_EXT)}let rt={[Jp]:i.ZERO,[$p]:i.ONE,[Kp]:i.SRC_COLOR,[Il]:i.SRC_ALPHA,[i0]:i.SRC_ALPHA_SATURATE,[e0]:i.DST_COLOR,[Qp]:i.DST_ALPHA,[jp]:i.ONE_MINUS_SRC_COLOR,[Ll]:i.ONE_MINUS_SRC_ALPHA,[n0]:i.ONE_MINUS_DST_COLOR,[t0]:i.ONE_MINUS_DST_ALPHA,[s0]:i.CONSTANT_COLOR,[r0]:i.ONE_MINUS_CONSTANT_COLOR,[o0]:i.CONSTANT_ALPHA,[a0]:i.ONE_MINUS_CONSTANT_ALPHA};function B(z,At,St,Bt,Ht,le,Gt,ze,je,fe){if(z===Hi){p===!0&&(pt(i.BLEND),p=!1);return}if(p===!1&&(lt(i.BLEND),p=!0),z!==Yp){if(z!==v||fe!==V){if((_!==ms||R!==ms)&&(i.blendEquation(i.FUNC_ADD),_=ms,R=ms),fe)switch(z){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ra:i.blendFunc(i.ONE,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ra:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,I=null,P=null,q=null,b.set(0,0,0),w=0,v=z,V=fe}return}Ht=Ht||At,le=le||St,Gt=Gt||Bt,(At!==_||Ht!==R)&&(i.blendEquationSeparate(X[At],X[Ht]),_=At,R=Ht),(St!==S||Bt!==I||le!==P||Gt!==q)&&(i.blendFuncSeparate(rt[St],rt[Bt],rt[le],rt[Gt]),S=St,I=Bt,P=le,q=Gt),(ze.equals(b)===!1||je!==w)&&(i.blendColor(ze.r,ze.g,ze.b,je),b.copy(ze),w=je),v=z,V=!1}function xt(z,At){z.side===Vn?pt(i.CULL_FACE):lt(i.CULL_FACE);let St=z.side===gn;At&&(St=!St),gt(St),z.blending===fr&&z.transparent===!1?B(Hi):B(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),c.setFunc(z.depthFunc),c.setTest(z.depthTest),c.setMask(z.depthWrite),a.setMask(z.colorWrite);let Bt=z.stencilWrite;l.setTest(Bt),Bt&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),O(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(z){Q!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),Q=z)}function E(z){z!==Vp?(lt(i.CULL_FACE),z!==nt&&(z===fu?i.cullFace(i.BACK):z===Wp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),nt=z}function y(z){z!==U&&(it&&i.lineWidth(z),U=z)}function O(z,At,St){z?(lt(i.POLYGON_OFFSET_FILL),(Y!==At||J!==St)&&(i.polygonOffset(At,St),Y=At,J=St)):pt(i.POLYGON_OFFSET_FILL)}function K(z){z?lt(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function j(z){z===void 0&&(z=i.TEXTURE0+at-1),et!==z&&(i.activeTexture(z),et=z)}function st(z,At,St){St===void 0&&(et===null?St=i.TEXTURE0+at-1:St=et);let Bt=Et[St];Bt===void 0&&(Bt={type:void 0,texture:void 0},Et[St]=Bt),(Bt.type!==z||Bt.texture!==At)&&(et!==St&&(i.activeTexture(St),et=St),i.bindTexture(z,At||ut[z]),Bt.type=z,Bt.texture=At)}function Pt(){let z=Et[et];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function _t(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Zt(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Yt(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function jt(z){bt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),bt.copy(z))}function ce(z){It.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),It.copy(z))}function me(z,At){let St=u.get(At);St===void 0&&(St=new WeakMap,u.set(At,St));let Bt=St.get(z);Bt===void 0&&(Bt=i.getUniformBlockIndex(At,z.name),St.set(z,Bt))}function Jt(z,At){let Bt=u.get(At).get(z);h.get(At)!==Bt&&(i.uniformBlockBinding(At,Bt,z.__bindingPointIndex),h.set(At,Bt))}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},et=null,Et={},d={},g=new WeakMap,x=[],m=null,p=!1,v=null,_=null,S=null,I=null,R=null,P=null,q=null,b=new Vt(0,0,0),w=0,V=!1,Q=null,nt=null,U=null,Y=null,J=null,bt.set(0,0,i.canvas.width,i.canvas.height),It.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:lt,disable:pt,bindFramebuffer:yt,drawBuffers:A,useProgram:ot,setBlending:B,setMaterial:xt,setFlipSided:gt,setCullFace:E,setLineWidth:y,setPolygonOffset:O,setScissorTest:K,activeTexture:j,bindTexture:st,unbindTexture:Pt,compressedTexImage2D:_t,compressedTexImage3D:Rt,texImage2D:zt,texImage3D:Lt,updateUBOMapping:me,uniformBlockBinding:Jt,texStorage2D:Kt,texStorage3D:Yt,texSubImage2D:Ft,texSubImage3D:Zt,compressedTexSubImage2D:ft,compressedTexSubImage3D:ee,scissor:jt,viewport:ce,reset:vt}}function Vy(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return d?new OffscreenCanvas(E,y):Oa("canvas")}function x(E,y,O,K){let j=1;if((E.width>K||E.height>K)&&(j=K/Math.max(E.width,E.height)),j<1||y===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let st=y?za:Math.floor,Pt=st(j*E.width),_t=st(j*E.height);u===void 0&&(u=g(Pt,_t));let Rt=O?g(Pt,_t):u;return Rt.width=Pt,Rt.height=_t,Rt.getContext("2d").drawImage(E,0,0,Pt,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+Pt+"x"+_t+")."),Rt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function m(E){return Fl(E.width)&&Fl(E.height)}function p(E){return a?!1:E.wrapS!==Wn||E.wrapT!==Wn||E.minFilter!==un&&E.minFilter!==Pn}function v(E,y){return E.generateMipmaps&&y&&E.minFilter!==un&&E.minFilter!==Pn}function _(E){i.generateMipmap(E)}function S(E,y,O,K,j=!1){if(a===!1)return y;if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let st=y;if(y===i.RED&&(O===i.FLOAT&&(st=i.R32F),O===i.HALF_FLOAT&&(st=i.R16F),O===i.UNSIGNED_BYTE&&(st=i.R8)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(st=i.R8UI),O===i.UNSIGNED_SHORT&&(st=i.R16UI),O===i.UNSIGNED_INT&&(st=i.R32UI),O===i.BYTE&&(st=i.R8I),O===i.SHORT&&(st=i.R16I),O===i.INT&&(st=i.R32I)),y===i.RG&&(O===i.FLOAT&&(st=i.RG32F),O===i.HALF_FLOAT&&(st=i.RG16F),O===i.UNSIGNED_BYTE&&(st=i.RG8)),y===i.RGBA){let Pt=j?La:pe.getTransfer(K);O===i.FLOAT&&(st=i.RGBA32F),O===i.HALF_FLOAT&&(st=i.RGBA16F),O===i.UNSIGNED_BYTE&&(st=Pt===Se?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function I(E,y,O){return v(E,O)===!0||E.isFramebufferTexture&&E.minFilter!==un&&E.minFilter!==Pn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function R(E){return E===un||E===xu||E===Kc?i.NEAREST:i.LINEAR}function P(E){let y=E.target;y.removeEventListener("dispose",P),b(y),y.isVideoTexture&&h.delete(y)}function q(E){let y=E.target;y.removeEventListener("dispose",q),V(y)}function b(E){let y=n.get(E);if(y.__webglInit===void 0)return;let O=E.source,K=f.get(O);if(K){let j=K[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&w(E),Object.keys(K).length===0&&f.delete(O)}n.remove(E)}function w(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let O=E.source,K=f.get(O);delete K[y.__cacheKey],o.memory.textures--}function V(E){let y=E.texture,O=n.get(E),K=n.get(y);if(K.__webglTexture!==void 0&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(O.__webglFramebuffer[j]))for(let st=0;st<O.__webglFramebuffer[j].length;st++)i.deleteFramebuffer(O.__webglFramebuffer[j][st]);else i.deleteFramebuffer(O.__webglFramebuffer[j]);O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer[j])}else{if(Array.isArray(O.__webglFramebuffer))for(let j=0;j<O.__webglFramebuffer.length;j++)i.deleteFramebuffer(O.__webglFramebuffer[j]);else i.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&i.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let j=0;j<O.__webglColorRenderbuffer.length;j++)O.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(O.__webglColorRenderbuffer[j]);O.__webglDepthRenderbuffer&&i.deleteRenderbuffer(O.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let j=0,st=y.length;j<st;j++){let Pt=n.get(y[j]);Pt.__webglTexture&&(i.deleteTexture(Pt.__webglTexture),o.memory.textures--),n.remove(y[j])}n.remove(y),n.remove(E)}let Q=0;function nt(){Q=0}function U(){let E=Q;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),Q+=1,E}function Y(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function J(E,y){let O=n.get(E);if(E.isVideoTexture&&xt(E),E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){let K=E.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{bt(O,E,y);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function at(E,y){let O=n.get(E);if(E.version>0&&O.__version!==E.version){bt(O,E,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function it(E,y){let O=n.get(E);if(E.version>0&&O.__version!==E.version){bt(O,E,y);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function tt(E,y){let O=n.get(E);if(E.version>0&&O.__version!==E.version){It(O,E,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}let ct={[Ms]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Nl]:i.MIRRORED_REPEAT},et={[un]:i.NEAREST,[xu]:i.NEAREST_MIPMAP_NEAREST,[Kc]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[E0]:i.LINEAR_MIPMAP_NEAREST,[io]:i.LINEAR_MIPMAP_LINEAR},Et={[N0]:i.NEVER,[H0]:i.ALWAYS,[z0]:i.LESS,[td]:i.LEQUAL,[O0]:i.EQUAL,[k0]:i.GEQUAL,[F0]:i.GREATER,[B0]:i.NOTEQUAL};function Z(E,y,O){if(O?(i.texParameteri(E,i.TEXTURE_WRAP_S,ct[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ct[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ct[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,et[y.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,et[y.minFilter])):(i.texParameteri(E,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(E,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(y.wrapS!==Wn||y.wrapT!==Wn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(E,i.TEXTURE_MAG_FILTER,R(y.magFilter)),i.texParameteri(E,i.TEXTURE_MIN_FILTER,R(y.minFilter)),y.minFilter!==un&&y.minFilter!==Pn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Et[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let K=t.get("EXT_texture_filter_anisotropic");if(y.magFilter===un||y.minFilter!==Kc&&y.minFilter!==io||y.type===ki&&t.has("OES_texture_float_linear")===!1||a===!1&&y.type===so&&t.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||n.get(y).__currentAnisotropy)&&(i.texParameterf(E,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy)}}function ht(E,y){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",P));let K=y.source,j=f.get(K);j===void 0&&(j={},f.set(K,j));let st=Y(y);if(st!==E.__cacheKey){j[st]===void 0&&(j[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),j[st].usedTimes++;let Pt=j[E.__cacheKey];Pt!==void 0&&(j[E.__cacheKey].usedTimes--,Pt.usedTimes===0&&w(y)),E.__cacheKey=st,E.__webglTexture=j[st].texture}return O}function bt(E,y,O){let K=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=i.TEXTURE_3D);let j=ht(E,y),st=y.source;e.bindTexture(K,E.__webglTexture,i.TEXTURE0+O);let Pt=n.get(st);if(st.version!==Pt.__version||j===!0){e.activeTexture(i.TEXTURE0+O);let _t=pe.getPrimaries(pe.workingColorSpace),Rt=y.colorSpace===In?null:pe.getPrimaries(y.colorSpace),Ft=y.colorSpace===In||_t===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let Zt=p(y)&&m(y.image)===!1,ft=x(y.image,Zt,!1,s.maxTextureSize);ft=gt(y,ft);let ee=m(ft)||a,Kt=r.convert(y.format,y.colorSpace),Yt=r.convert(y.type),zt=S(y.internalFormat,Kt,Yt,y.colorSpace,y.isVideoTexture);Z(K,y,ee);let Lt,jt=y.mipmaps,ce=a&&y.isVideoTexture!==!0&&zt!==jf,me=Pt.__version===void 0||j===!0,Jt=I(y,ft,ee);if(y.isDepthTexture)zt=i.DEPTH_COMPONENT,a?y.type===ki?zt=i.DEPTH_COMPONENT32F:y.type===Bi?zt=i.DEPTH_COMPONENT24:y.type===_s?zt=i.DEPTH24_STENCIL8:zt=i.DEPTH_COMPONENT16:y.type===ki&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===ys&&zt===i.DEPTH_COMPONENT&&y.type!==Sh&&y.type!==Bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=Bi,Yt=r.convert(y.type)),y.format===xr&&zt===i.DEPTH_COMPONENT&&(zt=i.DEPTH_STENCIL,y.type!==_s&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=_s,Yt=r.convert(y.type))),me&&(ce?e.texStorage2D(i.TEXTURE_2D,1,zt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,zt,ft.width,ft.height,0,Kt,Yt,null));else if(y.isDataTexture)if(jt.length>0&&ee){ce&&me&&e.texStorage2D(i.TEXTURE_2D,Jt,zt,jt[0].width,jt[0].height);for(let vt=0,z=jt.length;vt<z;vt++)Lt=jt[vt],ce?e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Lt.width,Lt.height,Kt,Yt,Lt.data):e.texImage2D(i.TEXTURE_2D,vt,zt,Lt.width,Lt.height,0,Kt,Yt,Lt.data);y.generateMipmaps=!1}else ce?(me&&e.texStorage2D(i.TEXTURE_2D,Jt,zt,ft.width,ft.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft.width,ft.height,Kt,Yt,ft.data)):e.texImage2D(i.TEXTURE_2D,0,zt,ft.width,ft.height,0,Kt,Yt,ft.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ce&&me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,zt,jt[0].width,jt[0].height,ft.depth);for(let vt=0,z=jt.length;vt<z;vt++)Lt=jt[vt],y.format!==Xn?Kt!==null?ce?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Lt.width,Lt.height,ft.depth,Kt,Lt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,zt,Lt.width,Lt.height,ft.depth,0,Lt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Lt.width,Lt.height,ft.depth,Kt,Yt,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,zt,Lt.width,Lt.height,ft.depth,0,Kt,Yt,Lt.data)}else{ce&&me&&e.texStorage2D(i.TEXTURE_2D,Jt,zt,jt[0].width,jt[0].height);for(let vt=0,z=jt.length;vt<z;vt++)Lt=jt[vt],y.format!==Xn?Kt!==null?ce?e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,Lt.width,Lt.height,Kt,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,zt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Lt.width,Lt.height,Kt,Yt,Lt.data):e.texImage2D(i.TEXTURE_2D,vt,zt,Lt.width,Lt.height,0,Kt,Yt,Lt.data)}else if(y.isDataArrayTexture)ce?(me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,zt,ft.width,ft.height,ft.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Kt,Yt,ft.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,ft.width,ft.height,ft.depth,0,Kt,Yt,ft.data);else if(y.isData3DTexture)ce?(me&&e.texStorage3D(i.TEXTURE_3D,Jt,zt,ft.width,ft.height,ft.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Kt,Yt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,zt,ft.width,ft.height,ft.depth,0,Kt,Yt,ft.data);else if(y.isFramebufferTexture){if(me)if(ce)e.texStorage2D(i.TEXTURE_2D,Jt,zt,ft.width,ft.height);else{let vt=ft.width,z=ft.height;for(let At=0;At<Jt;At++)e.texImage2D(i.TEXTURE_2D,At,zt,vt,z,0,Kt,Yt,null),vt>>=1,z>>=1}}else if(jt.length>0&&ee){ce&&me&&e.texStorage2D(i.TEXTURE_2D,Jt,zt,jt[0].width,jt[0].height);for(let vt=0,z=jt.length;vt<z;vt++)Lt=jt[vt],ce?e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Kt,Yt,Lt):e.texImage2D(i.TEXTURE_2D,vt,zt,Kt,Yt,Lt);y.generateMipmaps=!1}else ce?(me&&e.texStorage2D(i.TEXTURE_2D,Jt,zt,ft.width,ft.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Kt,Yt,ft)):e.texImage2D(i.TEXTURE_2D,0,zt,Kt,Yt,ft);v(y,ee)&&_(K),Pt.__version=st.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function It(E,y,O){if(y.image.length!==6)return;let K=ht(E,y),j=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+O);let st=n.get(j);if(j.version!==st.__version||K===!0){e.activeTexture(i.TEXTURE0+O);let Pt=pe.getPrimaries(pe.workingColorSpace),_t=y.colorSpace===In?null:pe.getPrimaries(y.colorSpace),Rt=y.colorSpace===In||Pt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Ft=y.isCompressedTexture||y.image[0].isCompressedTexture,Zt=y.image[0]&&y.image[0].isDataTexture,ft=[];for(let vt=0;vt<6;vt++)!Ft&&!Zt?ft[vt]=x(y.image[vt],!1,!0,s.maxCubemapSize):ft[vt]=Zt?y.image[vt].image:y.image[vt],ft[vt]=gt(y,ft[vt]);let ee=ft[0],Kt=m(ee)||a,Yt=r.convert(y.format,y.colorSpace),zt=r.convert(y.type),Lt=S(y.internalFormat,Yt,zt,y.colorSpace),jt=a&&y.isVideoTexture!==!0,ce=st.__version===void 0||K===!0,me=I(y,ee,Kt);Z(i.TEXTURE_CUBE_MAP,y,Kt);let Jt;if(Ft){jt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,me,Lt,ee.width,ee.height);for(let vt=0;vt<6;vt++){Jt=ft[vt].mipmaps;for(let z=0;z<Jt.length;z++){let At=Jt[z];y.format!==Xn?Yt!==null?jt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,z,0,0,At.width,At.height,Yt,At.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,z,Lt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,z,0,0,At.width,At.height,Yt,zt,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,z,Lt,At.width,At.height,0,Yt,zt,At.data)}}}else{Jt=y.mipmaps,jt&&ce&&(Jt.length>0&&me++,e.texStorage2D(i.TEXTURE_CUBE_MAP,me,Lt,ft[0].width,ft[0].height));for(let vt=0;vt<6;vt++)if(Zt){jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ft[vt].width,ft[vt].height,Yt,zt,ft[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Lt,ft[vt].width,ft[vt].height,0,Yt,zt,ft[vt].data);for(let z=0;z<Jt.length;z++){let St=Jt[z].image[vt].image;jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,z+1,0,0,St.width,St.height,Yt,zt,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,z+1,Lt,St.width,St.height,0,Yt,zt,St.data)}}else{jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Yt,zt,ft[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Lt,Yt,zt,ft[vt]);for(let z=0;z<Jt.length;z++){let At=Jt[z];jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,z+1,0,0,Yt,zt,At.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,z+1,Lt,Yt,zt,At.image[vt])}}}v(y,Kt)&&_(i.TEXTURE_CUBE_MAP),st.__version=j.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function F(E,y,O,K,j,st){let Pt=r.convert(O.format,O.colorSpace),_t=r.convert(O.type),Rt=S(O.internalFormat,Pt,_t,O.colorSpace);if(!n.get(y).__hasExternalTextures){let Zt=Math.max(1,y.width>>st),ft=Math.max(1,y.height>>st);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,st,Rt,Zt,ft,y.depth,0,Pt,_t,null):e.texImage2D(j,st,Rt,Zt,ft,0,Pt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),B(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,j,n.get(O).__webglTexture,0,rt(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,j,n.get(O).__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(E,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer&&!y.stencilBuffer){let K=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(O||B(y)){let j=y.depthTexture;j&&j.isDepthTexture&&(j.type===ki?K=i.DEPTH_COMPONENT32F:j.type===Bi&&(K=i.DEPTH_COMPONENT24));let st=rt(y);B(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,K,y.width,y.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,st,K,y.width,y.height)}else i.renderbufferStorage(i.RENDERBUFFER,K,y.width,y.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,E)}else if(y.depthBuffer&&y.stencilBuffer){let K=rt(y);O&&B(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,K,i.DEPTH24_STENCIL8,y.width,y.height):B(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,K,i.DEPTH24_STENCIL8,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,E)}else{let K=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let j=0;j<K.length;j++){let st=K[j],Pt=r.convert(st.format,st.colorSpace),_t=r.convert(st.type),Rt=S(st.internalFormat,Pt,_t,st.colorSpace),Ft=rt(y);O&&B(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Rt,y.width,y.height):B(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,Rt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),J(y.depthTexture,0);let K=n.get(y.depthTexture).__webglTexture,j=rt(y);if(y.depthTexture.format===ys)B(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(y.depthTexture.format===xr)B(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function pt(E){let y=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");lt(y.__webglFramebuffer,E)}else if(O){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]=i.createRenderbuffer(),ut(y.__webglDepthbuffer[K],E,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=i.createRenderbuffer(),ut(y.__webglDepthbuffer,E,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(E,y,O){let K=n.get(E);y!==void 0&&F(K.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&pt(E)}function A(E){let y=E.texture,O=n.get(E),K=n.get(y);E.addEventListener("dispose",q),E.isWebGLMultipleRenderTargets!==!0&&(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=y.version,o.memory.textures++);let j=E.isWebGLCubeRenderTarget===!0,st=E.isWebGLMultipleRenderTargets===!0,Pt=m(E)||a;if(j){O.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(a&&y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[_t]=[];for(let Rt=0;Rt<y.mipmaps.length;Rt++)O.__webglFramebuffer[_t][Rt]=i.createFramebuffer()}else O.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(a&&y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let _t=0;_t<y.mipmaps.length;_t++)O.__webglFramebuffer[_t]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(st)if(s.drawBuffers){let _t=E.texture;for(let Rt=0,Ft=_t.length;Rt<Ft;Rt++){let Zt=n.get(_t[Rt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&E.samples>0&&B(E)===!1){let _t=st?y:[y];O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Rt=0;Rt<_t.length;Rt++){let Ft=_t[Rt];O.__webglColorRenderbuffer[Rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Rt]);let Zt=r.convert(Ft.format,Ft.colorSpace),ft=r.convert(Ft.type),ee=S(Ft.internalFormat,Zt,ft,Ft.colorSpace,E.isXRRenderTarget===!0),Kt=rt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,ee,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,O.__webglColorRenderbuffer[Rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(O.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Z(i.TEXTURE_CUBE_MAP,y,Pt);for(let _t=0;_t<6;_t++)if(a&&y.mipmaps&&y.mipmaps.length>0)for(let Rt=0;Rt<y.mipmaps.length;Rt++)F(O.__webglFramebuffer[_t][Rt],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Rt);else F(O.__webglFramebuffer[_t],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);v(y,Pt)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){let _t=E.texture;for(let Rt=0,Ft=_t.length;Rt<Ft;Rt++){let Zt=_t[Rt],ft=n.get(Zt);e.bindTexture(i.TEXTURE_2D,ft.__webglTexture),Z(i.TEXTURE_2D,Zt,Pt),F(O.__webglFramebuffer,E,Zt,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,0),v(Zt,Pt)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(a?_t=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(_t,K.__webglTexture),Z(_t,y,Pt),a&&y.mipmaps&&y.mipmaps.length>0)for(let Rt=0;Rt<y.mipmaps.length;Rt++)F(O.__webglFramebuffer[Rt],E,y,i.COLOR_ATTACHMENT0,_t,Rt);else F(O.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,_t,0);v(y,Pt)&&_(_t),e.unbindTexture()}E.depthBuffer&&pt(E)}function ot(E){let y=m(E)||a,O=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let K=0,j=O.length;K<j;K++){let st=O[K];if(v(st,y)){let Pt=E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,_t=n.get(st).__webglTexture;e.bindTexture(Pt,_t),_(Pt),e.unbindTexture()}}}function X(E){if(a&&E.samples>0&&B(E)===!1){let y=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],O=E.width,K=E.height,j=i.COLOR_BUFFER_BIT,st=[],Pt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(E),Rt=E.isWebGLMultipleRenderTargets===!0;if(Rt)for(let Ft=0;Ft<y.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Ft=0;Ft<y.length;Ft++){st.push(i.COLOR_ATTACHMENT0+Ft),E.depthBuffer&&st.push(Pt);let Zt=_t.__ignoreDepthValues!==void 0?_t.__ignoreDepthValues:!1;if(Zt===!1&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Rt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Ft]),Zt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Pt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Pt])),Rt){let ft=n.get(y[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,O,K,0,0,O,K,j,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Rt)for(let Ft=0;Ft<y.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Ft]);let Zt=n.get(y[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}}function rt(E){return Math.min(s.maxSamples,E.samples)}function B(E){let y=n.get(E);return a&&E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function xt(E){let y=o.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function gt(E,y){let O=E.colorSpace,K=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===Ol||O!==vi&&O!==In&&(pe.getTransfer(O)===Se?a===!1?t.has("EXT_sRGB")===!0&&K===Xn?(E.format=Ol,E.minFilter=Pn,E.generateMipmaps=!1):y=Fa.sRGBToLinear(y):(K!==Xn||j!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}this.allocateTextureUnit=U,this.resetTextureUnits=nt,this.setTexture2D=J,this.setTexture2DArray=at,this.setTexture3D=it,this.setTextureCube=tt,this.rebindTextures=yt,this.setupRenderTarget=A,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=F,this.useMultisampledRTT=B}function Wy(i,t,e){let n=e.isWebGL2;function s(r,o=In){let a,c=pe.getTransfer(o);if(r===Vi)return i.UNSIGNED_BYTE;if(r===qf)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Zf)return i.UNSIGNED_SHORT_5_5_5_1;if(r===S0)return i.BYTE;if(r===w0)return i.SHORT;if(r===Sh)return i.UNSIGNED_SHORT;if(r===Yf)return i.INT;if(r===Bi)return i.UNSIGNED_INT;if(r===ki)return i.FLOAT;if(r===so)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===T0)return i.ALPHA;if(r===Xn)return i.RGBA;if(r===A0)return i.LUMINANCE;if(r===R0)return i.LUMINANCE_ALPHA;if(r===ys)return i.DEPTH_COMPONENT;if(r===xr)return i.DEPTH_STENCIL;if(r===Ol)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===C0)return i.RED;if(r===Jf)return i.RED_INTEGER;if(r===P0)return i.RG;if(r===$f)return i.RG_INTEGER;if(r===Kf)return i.RGBA_INTEGER;if(r===jc||r===Qc||r===tl||r===el)if(c===Se)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===jc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Qc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===tl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===el)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===jc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Qc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===tl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===el)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===_u||r===yu||r===vu||r===Mu)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===_u)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===yu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===vu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Mu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===jf)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===bu||r===Eu)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===bu)return c===Se?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Eu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Su||r===wu||r===Tu||r===Au||r===Ru||r===Cu||r===Pu||r===Iu||r===Lu||r===Uu||r===Du||r===Nu||r===zu||r===Ou)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Su)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===wu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Tu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Au)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ru)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Cu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Pu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Iu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Lu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Uu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Du)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Nu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===zu)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ou)return c===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===nl||r===Fu||r===Bu)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===nl)return c===Se?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Fu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Bu)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===I0||r===ku||r===Hu||r===Gu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===nl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===ku)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Hu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Gu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===_s?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Kl=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ke=class extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xy={type:"move"},to=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jl=class extends Yi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=e.getContextAttributes(),m=null,p=null,v=[],_=[],S=new mt,I=null,R=new fn;R.layers.enable(1),R.viewport=new Ze;let P=new fn;P.layers.enable(2),P.viewport=new Ze;let q=[R,P],b=new Kl;b.layers.enable(1),b.layers.enable(2);let w=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ht=v[Z];return ht===void 0&&(ht=new to,v[Z]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Z){let ht=v[Z];return ht===void 0&&(ht=new to,v[Z]=ht),ht.getGripSpace()},this.getHand=function(Z){let ht=v[Z];return ht===void 0&&(ht=new to,v[Z]=ht),ht.getHandSpace()};function Q(Z){let ht=_.indexOf(Z.inputSource);if(ht===-1)return;let bt=v[ht];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,l||o),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function nt(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",U);for(let Z=0;Z<v.length;Z++){let ht=_[Z];ht!==null&&(_[Z]=null,v[Z].disconnect(ht))}w=null,V=null,t.setRenderTarget(m),d=null,f=null,u=null,s=null,p=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",U),x.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ht={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new Mi(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:Vi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let ht=null,bt=null,It=null;x.depth&&(It=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=x.stencil?xr:ys,bt=x.stencil?_s:Bi);let F={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(F),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),p=new Mi(f.textureWidth,f.textureHeight,{format:Xn,type:Vi,depthTexture:new Ja(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let ut=t.properties.get(p);ut.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(Z){for(let ht=0;ht<Z.removed.length;ht++){let bt=Z.removed[ht],It=_.indexOf(bt);It>=0&&(_[It]=null,v[It].disconnect(bt))}for(let ht=0;ht<Z.added.length;ht++){let bt=Z.added[ht],It=_.indexOf(bt);if(It===-1){for(let ut=0;ut<v.length;ut++)if(ut>=_.length){_.push(bt),It=ut;break}else if(_[ut]===null){_[ut]=bt,It=ut;break}if(It===-1)break}let F=v[It];F&&F.connect(bt)}}let Y=new N,J=new N;function at(Z,ht,bt){Y.setFromMatrixPosition(ht.matrixWorld),J.setFromMatrixPosition(bt.matrixWorld);let It=Y.distanceTo(J),F=ht.projectionMatrix.elements,ut=bt.projectionMatrix.elements,lt=F[14]/(F[10]-1),pt=F[14]/(F[10]+1),yt=(F[9]+1)/F[5],A=(F[9]-1)/F[5],ot=(F[8]-1)/F[0],X=(ut[8]+1)/ut[0],rt=lt*ot,B=lt*X,xt=It/(-ot+X),gt=xt*-ot;ht.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(gt),Z.translateZ(xt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();let E=lt+xt,y=pt+xt,O=rt-gt,K=B+(It-gt),j=yt*pt/y*E,st=A*pt/y*E;Z.projectionMatrix.makePerspective(O,K,j,st,E,y),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}function it(Z,ht){ht===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ht.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;b.near=P.near=R.near=Z.near,b.far=P.far=R.far=Z.far,(w!==b.near||V!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),w=b.near,V=b.far);let ht=Z.parent,bt=b.cameras;it(b,ht);for(let It=0;It<bt.length;It++)it(bt[It],ht);bt.length===2?at(b,R,P):b.projectionMatrix.copy(R.projectionMatrix),tt(Z,b,ht)};function tt(Z,ht,bt){bt===null?Z.matrix.copy(ht.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ht.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ht.projectionMatrix),Z.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ro*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)};let ct=null;function et(Z,ht){if(h=ht.getViewerPose(l||o),g=ht,h!==null){let bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(p,d.framebuffer),t.setRenderTarget(p));let It=!1;bt.length!==b.cameras.length&&(b.cameras.length=0,It=!0);for(let F=0;F<bt.length;F++){let ut=bt[F],lt=null;if(d!==null)lt=d.getViewport(ut);else{let yt=u.getViewSubImage(f,ut);lt=yt.viewport,F===0&&(t.setRenderTargetTextures(p,yt.colorTexture,f.ignoreDepthValues?void 0:yt.depthStencilTexture),t.setRenderTarget(p))}let pt=q[F];pt===void 0&&(pt=new fn,pt.layers.enable(F),pt.viewport=new Ze,q[F]=pt),pt.matrix.fromArray(ut.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(ut.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(lt.x,lt.y,lt.width,lt.height),F===0&&(b.matrix.copy(pt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),It===!0&&b.cameras.push(pt)}}for(let bt=0;bt<v.length;bt++){let It=_[bt],F=v[bt];It!==null&&F!==void 0&&F.update(It,ht,l||o)}ct&&ct(Z,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}let Et=new sd;Et.setAnimationLoop(et),this.setAnimationLoop=function(Z){ct=Z},this.dispose=function(){}}};function Yy(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,id(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,_,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===gn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===gn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*_,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qy(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,_){let S=_.program;n.uniformBlockBinding(v,S)}function l(v,_){let S=s[v.id];S===void 0&&(g(v),S=h(v),s[v.id]=S,v.addEventListener("dispose",m));let I=_.program;n.updateUBOMapping(v,I);let R=t.render.frame;r[v.id]!==R&&(f(v),r[v.id]=R)}function h(v){let _=u();v.__bindingPointIndex=_;let S=i.createBuffer(),I=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,I,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,S),S}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],S=v.uniforms,I=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let R=0,P=S.length;R<P;R++){let q=Array.isArray(S[R])?S[R]:[S[R]];for(let b=0,w=q.length;b<w;b++){let V=q[b];if(d(V,R,b,I)===!0){let Q=V.__offset,nt=Array.isArray(V.value)?V.value:[V.value],U=0;for(let Y=0;Y<nt.length;Y++){let J=nt[Y],at=x(J);typeof J=="number"||typeof J=="boolean"?(V.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,Q+U,V.__data)):J.isMatrix3?(V.__data[0]=J.elements[0],V.__data[1]=J.elements[1],V.__data[2]=J.elements[2],V.__data[3]=0,V.__data[4]=J.elements[3],V.__data[5]=J.elements[4],V.__data[6]=J.elements[5],V.__data[7]=0,V.__data[8]=J.elements[6],V.__data[9]=J.elements[7],V.__data[10]=J.elements[8],V.__data[11]=0):(J.toArray(V.__data,U),U+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Q,V.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,_,S,I){let R=v.value,P=_+"_"+S;if(I[P]===void 0)return typeof R=="number"||typeof R=="boolean"?I[P]=R:I[P]=R.clone(),!0;{let q=I[P];if(typeof R=="number"||typeof R=="boolean"){if(q!==R)return I[P]=R,!0}else if(q.equals(R)===!1)return q.copy(R),!0}return!1}function g(v){let _=v.uniforms,S=0,I=16;for(let P=0,q=_.length;P<q;P++){let b=Array.isArray(_[P])?_[P]:[_[P]];for(let w=0,V=b.length;w<V;w++){let Q=b[w],nt=Array.isArray(Q.value)?Q.value:[Q.value];for(let U=0,Y=nt.length;U<Y;U++){let J=nt[U],at=x(J),it=S%I;it!==0&&I-it<at.boundary&&(S+=I-it),Q.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=S,S+=at.storage}}}let R=S%I;return R>0&&(S+=I-R),v.__size=S,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let S=o.indexOf(_.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var co=class{constructor(t={}){let{canvas:e=nm(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ae,this._useLegacyLights=!1,this.toneMapping=Gi,this.toneMappingExposure=1;let _=this,S=!1,I=0,R=0,P=null,q=-1,b=null,w=new Ze,V=new Ze,Q=null,nt=new Vt(0),U=0,Y=e.width,J=e.height,at=1,it=null,tt=null,ct=new Ze(0,0,Y,J),et=new Ze(0,0,Y,J),Et=!1,Z=new ao,ht=!1,bt=!1,It=null,F=new Ce,ut=new mt,lt=new N,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function yt(){return P===null?at:1}let A=n;function ot(M,C){for(let k=0;k<M.length;k++){let H=M[k],G=e.getContext(H,C);if(G!==null)return G}return null}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bh}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",z,!1),e.addEventListener("webglcontextcreationerror",At,!1),A===null){let C=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&C.shift(),A=ot(C,M),A===null)throw ot(C)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&A instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),A.getShaderPrecisionFormat===void 0&&(A.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let X,rt,B,xt,gt,E,y,O,K,j,st,Pt,_t,Rt,Ft,Zt,ft,ee,Kt,Yt,zt,Lt,jt,ce;function me(){X=new f_(A),rt=new o_(A,X,t),X.init(rt),Lt=new Wy(A,X,rt),B=new Gy(A,X,rt),xt=new m_(A),gt=new Py,E=new Vy(A,X,B,gt,rt,Lt,xt),y=new c_(_),O=new u_(_),K=new Em(A,rt),jt=new s_(A,X,K,rt),j=new d_(A,K,xt,jt),st=new y_(A,j,K,xt),Kt=new __(A,rt,E),Zt=new a_(gt),Pt=new Cy(_,y,O,X,rt,jt,Zt),_t=new Yy(_,gt),Rt=new Ly,Ft=new Fy(X,rt),ee=new i_(_,y,O,B,st,f,c),ft=new Hy(_,st,rt),ce=new qy(A,xt,rt,B),Yt=new r_(A,X,xt,rt),zt=new p_(A,X,xt,rt),xt.programs=Pt.programs,_.capabilities=rt,_.extensions=X,_.properties=gt,_.renderLists=Rt,_.shadowMap=ft,_.state=B,_.info=xt}me();let Jt=new jl(_,A);this.xr=Jt,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let M=X.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=X.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(M){M!==void 0&&(at=M,this.setSize(Y,J,!1))},this.getSize=function(M){return M.set(Y,J)},this.setSize=function(M,C,k=!0){if(Jt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=M,J=C,e.width=Math.floor(M*at),e.height=Math.floor(C*at),k===!0&&(e.style.width=M+"px",e.style.height=C+"px"),this.setViewport(0,0,M,C)},this.getDrawingBufferSize=function(M){return M.set(Y*at,J*at).floor()},this.setDrawingBufferSize=function(M,C,k){Y=M,J=C,at=k,e.width=Math.floor(M*k),e.height=Math.floor(C*k),this.setViewport(0,0,M,C)},this.getCurrentViewport=function(M){return M.copy(w)},this.getViewport=function(M){return M.copy(ct)},this.setViewport=function(M,C,k,H){M.isVector4?ct.set(M.x,M.y,M.z,M.w):ct.set(M,C,k,H),B.viewport(w.copy(ct).multiplyScalar(at).floor())},this.getScissor=function(M){return M.copy(et)},this.setScissor=function(M,C,k,H){M.isVector4?et.set(M.x,M.y,M.z,M.w):et.set(M,C,k,H),B.scissor(V.copy(et).multiplyScalar(at).floor())},this.getScissorTest=function(){return Et},this.setScissorTest=function(M){B.setScissorTest(Et=M)},this.setOpaqueSort=function(M){it=M},this.setTransparentSort=function(M){tt=M},this.getClearColor=function(M){return M.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor.apply(ee,arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha.apply(ee,arguments)},this.clear=function(M=!0,C=!0,k=!0){let H=0;if(M){let G=!1;if(P!==null){let dt=P.texture.format;G=dt===Kf||dt===$f||dt===Jf}if(G){let dt=P.texture.type,Dt=dt===Vi||dt===Bi||dt===Sh||dt===_s||dt===qf||dt===Zf,Ot=ee.getClearColor(),kt=ee.getClearAlpha(),$t=Ot.r,Xt=Ot.g,qt=Ot.b;Dt?(d[0]=$t,d[1]=Xt,d[2]=qt,d[3]=kt,A.clearBufferuiv(A.COLOR,0,d)):(g[0]=$t,g[1]=Xt,g[2]=qt,g[3]=kt,A.clearBufferiv(A.COLOR,0,g))}else H|=A.COLOR_BUFFER_BIT}C&&(H|=A.DEPTH_BUFFER_BIT),k&&(H|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",z,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Rt.dispose(),Ft.dispose(),gt.dispose(),y.dispose(),O.dispose(),st.dispose(),jt.dispose(),ce.dispose(),Pt.dispose(),Jt.dispose(),Jt.removeEventListener("sessionstart",je),Jt.removeEventListener("sessionend",fe),It&&(It.dispose(),It=null),be.stop()};function vt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let M=xt.autoReset,C=ft.enabled,k=ft.autoUpdate,H=ft.needsUpdate,G=ft.type;me(),xt.autoReset=M,ft.enabled=C,ft.autoUpdate=k,ft.needsUpdate=H,ft.type=G}function At(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function St(M){let C=M.target;C.removeEventListener("dispose",St),Bt(C)}function Bt(M){Ht(M),gt.remove(M)}function Ht(M){let C=gt.get(M).programs;C!==void 0&&(C.forEach(function(k){Pt.releaseProgram(k)}),M.isShaderMaterial&&Pt.releaseShaderCache(M))}this.renderBufferDirect=function(M,C,k,H,G,dt){C===null&&(C=pt);let Dt=G.isMesh&&G.matrixWorld.determinant()<0,Ot=Ct(M,C,k,H,G);B.setMaterial(H,Dt);let kt=k.index,$t=1;if(H.wireframe===!0){if(kt=j.getWireframeAttribute(k),kt===void 0)return;$t=2}let Xt=k.drawRange,qt=k.attributes.position,ge=Xt.start*$t,cn=(Xt.start+Xt.count)*$t;dt!==null&&(ge=Math.max(ge,dt.start*$t),cn=Math.min(cn,(dt.start+dt.count)*$t)),kt!==null?(ge=Math.max(ge,0),cn=Math.min(cn,kt.count)):qt!=null&&(ge=Math.max(ge,0),cn=Math.min(cn,qt.count));let Oe=cn-ge;if(Oe<0||Oe===1/0)return;jt.setup(G,H,Ot,k,kt);let Fn,Ee=Yt;if(kt!==null&&(Fn=K.get(kt),Ee=zt,Ee.setIndex(Fn)),G.isMesh)H.wireframe===!0?(B.setLineWidth(H.wireframeLinewidth*yt()),Ee.setMode(A.LINES)):Ee.setMode(A.TRIANGLES);else if(G.isLine){let ne=H.linewidth;ne===void 0&&(ne=1),B.setLineWidth(ne*yt()),G.isLineSegments?Ee.setMode(A.LINES):G.isLineLoop?Ee.setMode(A.LINE_LOOP):Ee.setMode(A.LINE_STRIP)}else G.isPoints?Ee.setMode(A.POINTS):G.isSprite&&Ee.setMode(A.TRIANGLES);if(G.isBatchedMesh)Ee.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)Ee.renderInstances(ge,Oe,G.count);else if(k.isInstancedBufferGeometry){let ne=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Ko=Math.min(k.instanceCount,ne);Ee.renderInstances(ge,Oe,Ko)}else Ee.render(ge,Oe)};function le(M,C,k){M.transparent===!0&&M.side===Vn&&M.forceSinglePass===!1?(M.side=gn,M.needsUpdate=!0,W(M,C,k),M.side=Xi,M.needsUpdate=!0,W(M,C,k),M.side=Vn):W(M,C,k)}this.compile=function(M,C,k=null){k===null&&(k=M),m=Ft.get(k),m.init(),v.push(m),k.traverseVisible(function(G){G.isLight&&G.layers.test(C.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),M!==k&&M.traverseVisible(function(G){G.isLight&&G.layers.test(C.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights(_._useLegacyLights);let H=new Set;return M.traverse(function(G){let dt=G.material;if(dt)if(Array.isArray(dt))for(let Dt=0;Dt<dt.length;Dt++){let Ot=dt[Dt];le(Ot,k,G),H.add(Ot)}else le(dt,k,G),H.add(dt)}),v.pop(),m=null,H},this.compileAsync=function(M,C,k=null){let H=this.compile(M,C,k);return new Promise(G=>{function dt(){if(H.forEach(function(Dt){gt.get(Dt).currentProgram.isReady()&&H.delete(Dt)}),H.size===0){G(M);return}setTimeout(dt,10)}X.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Gt=null;function ze(M){Gt&&Gt(M)}function je(){be.stop()}function fe(){be.start()}let be=new sd;be.setAnimationLoop(ze),typeof self<"u"&&be.setContext(self),this.setAnimationLoop=function(M){Gt=M,Jt.setAnimationLoop(M),M===null?be.stop():be.start()},Jt.addEventListener("sessionstart",je),Jt.addEventListener("sessionend",fe),this.render=function(M,C){if(C!==void 0&&C.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Jt.enabled===!0&&Jt.isPresenting===!0&&(Jt.cameraAutoUpdate===!0&&Jt.updateCamera(C),C=Jt.getCamera()),M.isScene===!0&&M.onBeforeRender(_,M,C,P),m=Ft.get(M,v.length),m.init(),v.push(m),F.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),Z.setFromProjectionMatrix(F),bt=this.localClippingEnabled,ht=Zt.init(this.clippingPlanes,bt),x=Rt.get(M,p.length),x.init(),p.push(x),Tn(M,C,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(it,tt),this.info.render.frame++,ht===!0&&Zt.beginShadows();let k=m.state.shadowsArray;if(ft.render(k,M,C),ht===!0&&Zt.endShadows(),this.info.autoReset===!0&&this.info.reset(),ee.render(x,M),m.setupLights(_._useLegacyLights),C.isArrayCamera){let H=C.cameras;for(let G=0,dt=H.length;G<dt;G++){let Dt=H[G];$o(x,M,Dt,Dt.viewport)}}else $o(x,M,C);P!==null&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),M.isScene===!0&&M.onAfterRender(_,M,C),jt.resetDefaultState(),q=-1,b=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Tn(M,C,k,H){if(M.visible===!1)return;if(M.layers.test(C.layers)){if(M.isGroup)k=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(C);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Z.intersectsSprite(M)){H&&lt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(F);let Dt=st.update(M),Ot=M.material;Ot.visible&&x.push(M,Dt,Ot,k,lt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Z.intersectsObject(M))){let Dt=st.update(M),Ot=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),lt.copy(M.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),lt.copy(Dt.boundingSphere.center)),lt.applyMatrix4(M.matrixWorld).applyMatrix4(F)),Array.isArray(Ot)){let kt=Dt.groups;for(let $t=0,Xt=kt.length;$t<Xt;$t++){let qt=kt[$t],ge=Ot[qt.materialIndex];ge&&ge.visible&&x.push(M,Dt,ge,k,lt.z,qt)}}else Ot.visible&&x.push(M,Dt,Ot,k,lt.z,null)}}let dt=M.children;for(let Dt=0,Ot=dt.length;Dt<Ot;Dt++)Tn(dt[Dt],C,k,H)}function $o(M,C,k,H){let G=M.opaque,dt=M.transmissive,Dt=M.transparent;m.setupLightsView(k),ht===!0&&Zt.setGlobalState(_.clippingPlanes,k),dt.length>0&&Jc(G,dt,C,k),H&&B.viewport(w.copy(H)),G.length>0&&ks(G,C,k),dt.length>0&&ks(dt,C,k),Dt.length>0&&ks(Dt,C,k),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Jc(M,C,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;let dt=rt.isWebGL2;It===null&&(It=new Mi(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")?so:Vi,minFilter:io,samples:dt?4:0})),_.getDrawingBufferSize(ut),dt?It.setSize(ut.x,ut.y):It.setSize(za(ut.x),za(ut.y));let Dt=_.getRenderTarget();_.setRenderTarget(It),_.getClearColor(nt),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear();let Ot=_.toneMapping;_.toneMapping=Gi,ks(M,k,H),E.updateMultisampleRenderTarget(It),E.updateRenderTargetMipmap(It);let kt=!1;for(let $t=0,Xt=C.length;$t<Xt;$t++){let qt=C[$t],ge=qt.object,cn=qt.geometry,Oe=qt.material,Fn=qt.group;if(Oe.side===Vn&&ge.layers.test(H.layers)){let Ee=Oe.side;Oe.side=gn,Oe.needsUpdate=!0,T(ge,k,H,cn,Oe,Fn),Oe.side=Ee,Oe.needsUpdate=!0,kt=!0}}kt===!0&&(E.updateMultisampleRenderTarget(It),E.updateRenderTargetMipmap(It)),_.setRenderTarget(Dt),_.setClearColor(nt,U),_.toneMapping=Ot}function ks(M,C,k){let H=C.isScene===!0?C.overrideMaterial:null;for(let G=0,dt=M.length;G<dt;G++){let Dt=M[G],Ot=Dt.object,kt=Dt.geometry,$t=H===null?Dt.material:H,Xt=Dt.group;Ot.layers.test(k.layers)&&T(Ot,C,k,kt,$t,Xt)}}function T(M,C,k,H,G,dt){M.onBeforeRender(_,C,k,H,G,dt),M.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(_,C,k,H,M,dt),G.transparent===!0&&G.side===Vn&&G.forceSinglePass===!1?(G.side=gn,G.needsUpdate=!0,_.renderBufferDirect(k,C,H,G,M,dt),G.side=Xi,G.needsUpdate=!0,_.renderBufferDirect(k,C,H,G,M,dt),G.side=Vn):_.renderBufferDirect(k,C,H,G,M,dt),M.onAfterRender(_,C,k,H,G,dt)}function W(M,C,k){C.isScene!==!0&&(C=pt);let H=gt.get(M),G=m.state.lights,dt=m.state.shadowsArray,Dt=G.state.version,Ot=Pt.getParameters(M,G.state,dt,C,k),kt=Pt.getProgramCacheKey(Ot),$t=H.programs;H.environment=M.isMeshStandardMaterial?C.environment:null,H.fog=C.fog,H.envMap=(M.isMeshStandardMaterial?O:y).get(M.envMap||H.environment),$t===void 0&&(M.addEventListener("dispose",St),$t=new Map,H.programs=$t);let Xt=$t.get(kt);if(Xt!==void 0){if(H.currentProgram===Xt&&H.lightsStateVersion===Dt)return $(M,Ot),Xt}else Ot.uniforms=Pt.getUniforms(M),M.onBuild(k,Ot,_),M.onBeforeCompile(Ot,_),Xt=Pt.acquireProgram(Ot,kt),$t.set(kt,Xt),H.uniforms=Ot.uniforms;let qt=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(qt.clippingPlanes=Zt.uniform),$(M,Ot),H.needsLights=Ut(M),H.lightsStateVersion=Dt,H.needsLights&&(qt.ambientLightColor.value=G.state.ambient,qt.lightProbe.value=G.state.probe,qt.directionalLights.value=G.state.directional,qt.directionalLightShadows.value=G.state.directionalShadow,qt.spotLights.value=G.state.spot,qt.spotLightShadows.value=G.state.spotShadow,qt.rectAreaLights.value=G.state.rectArea,qt.ltc_1.value=G.state.rectAreaLTC1,qt.ltc_2.value=G.state.rectAreaLTC2,qt.pointLights.value=G.state.point,qt.pointLightShadows.value=G.state.pointShadow,qt.hemisphereLights.value=G.state.hemi,qt.directionalShadowMap.value=G.state.directionalShadowMap,qt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,qt.spotShadowMap.value=G.state.spotShadowMap,qt.spotLightMatrix.value=G.state.spotLightMatrix,qt.spotLightMap.value=G.state.spotLightMap,qt.pointShadowMap.value=G.state.pointShadowMap,qt.pointShadowMatrix.value=G.state.pointShadowMatrix),H.currentProgram=Xt,H.uniformsList=null,Xt}function D(M){if(M.uniformsList===null){let C=M.currentProgram.getUniforms();M.uniformsList=pr.seqWithValue(C.seq,M.uniforms)}return M.uniformsList}function $(M,C){let k=gt.get(M);k.outputColorSpace=C.outputColorSpace,k.batching=C.batching,k.instancing=C.instancing,k.instancingColor=C.instancingColor,k.skinning=C.skinning,k.morphTargets=C.morphTargets,k.morphNormals=C.morphNormals,k.morphColors=C.morphColors,k.morphTargetsCount=C.morphTargetsCount,k.numClippingPlanes=C.numClippingPlanes,k.numIntersection=C.numClipIntersection,k.vertexAlphas=C.vertexAlphas,k.vertexTangents=C.vertexTangents,k.toneMapping=C.toneMapping}function Ct(M,C,k,H,G){C.isScene!==!0&&(C=pt),E.resetTextureUnits();let dt=C.fog,Dt=H.isMeshStandardMaterial?C.environment:null,Ot=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:vi,kt=(H.isMeshStandardMaterial?O:y).get(H.envMap||Dt),$t=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Xt=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),qt=!!k.morphAttributes.position,ge=!!k.morphAttributes.normal,cn=!!k.morphAttributes.color,Oe=Gi;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Oe=_.toneMapping);let Fn=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ee=Fn!==void 0?Fn.length:0,ne=gt.get(H),Ko=m.state.lights;if(ht===!0&&(bt===!0||M!==b)){let Rn=M===b&&H.id===q;Zt.setState(H,M,Rn)}let we=!1;H.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Ko.state.version||ne.outputColorSpace!==Ot||G.isBatchedMesh&&ne.batching===!1||!G.isBatchedMesh&&ne.batching===!0||G.isInstancedMesh&&ne.instancing===!1||!G.isInstancedMesh&&ne.instancing===!0||G.isSkinnedMesh&&ne.skinning===!1||!G.isSkinnedMesh&&ne.skinning===!0||G.isInstancedMesh&&ne.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ne.instancingColor===!1&&G.instanceColor!==null||ne.envMap!==kt||H.fog===!0&&ne.fog!==dt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Zt.numPlanes||ne.numIntersection!==Zt.numIntersection)||ne.vertexAlphas!==$t||ne.vertexTangents!==Xt||ne.morphTargets!==qt||ne.morphNormals!==ge||ne.morphColors!==cn||ne.toneMapping!==Oe||rt.isWebGL2===!0&&ne.morphTargetsCount!==Ee)&&(we=!0):(we=!0,ne.__version=H.version);let ii=ne.currentProgram;we===!0&&(ii=W(H,C,G));let Bn=!1,Ie=!1,Fe=!1,Le=ii.getUniforms(),An=ne.uniforms;if(B.useProgram(ii.program)&&(Bn=!0,Ie=!0,Fe=!0),H.id!==q&&(q=H.id,Ie=!0),Bn||b!==M){Le.setValue(A,"projectionMatrix",M.projectionMatrix),Le.setValue(A,"viewMatrix",M.matrixWorldInverse);let Rn=Le.map.cameraPosition;Rn!==void 0&&Rn.setValue(A,lt.setFromMatrixPosition(M.matrixWorld)),rt.logarithmicDepthBuffer&&Le.setValue(A,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Le.setValue(A,"isOrthographic",M.isOrthographicCamera===!0),b!==M&&(b=M,Ie=!0,Fe=!0)}if(G.isSkinnedMesh){Le.setOptional(A,G,"bindMatrix"),Le.setOptional(A,G,"bindMatrixInverse");let Rn=G.skeleton;Rn&&(rt.floatVertexTextures?(Rn.boneTexture===null&&Rn.computeBoneTexture(),Le.setValue(A,"boneTexture",Rn.boneTexture,E)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}G.isBatchedMesh&&(Le.setOptional(A,G,"batchingTexture"),Le.setValue(A,"batchingTexture",G._matricesTexture,E));let Hs=k.morphAttributes;if((Hs.position!==void 0||Hs.normal!==void 0||Hs.color!==void 0&&rt.isWebGL2===!0)&&Kt.update(G,k,ii),(Ie||ne.receiveShadow!==G.receiveShadow)&&(ne.receiveShadow=G.receiveShadow,Le.setValue(A,"receiveShadow",G.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(An.envMap.value=kt,An.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),Ie&&(Le.setValue(A,"toneMappingExposure",_.toneMappingExposure),ne.needsLights&&Tt(An,Fe),dt&&H.fog===!0&&_t.refreshFogUniforms(An,dt),_t.refreshMaterialUniforms(An,H,at,J,It),pr.upload(A,D(ne),An,E)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(pr.upload(A,D(ne),An,E),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Le.setValue(A,"center",G.center),Le.setValue(A,"modelViewMatrix",G.modelViewMatrix),Le.setValue(A,"normalMatrix",G.normalMatrix),Le.setValue(A,"modelMatrix",G.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Rn=H.uniformsGroups;for(let $c=0,Hp=Rn.length;$c<Hp;$c++)if(rt.isWebGL2){let uu=Rn[$c];ce.update(uu,ii),ce.bind(uu,ii)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ii}function Tt(M,C){M.ambientLightColor.needsUpdate=C,M.lightProbe.needsUpdate=C,M.directionalLights.needsUpdate=C,M.directionalLightShadows.needsUpdate=C,M.pointLights.needsUpdate=C,M.pointLightShadows.needsUpdate=C,M.spotLights.needsUpdate=C,M.spotLightShadows.needsUpdate=C,M.rectAreaLights.needsUpdate=C,M.hemisphereLights.needsUpdate=C}function Ut(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(M,C,k){gt.get(M.texture).__webglTexture=C,gt.get(M.depthTexture).__webglTexture=k;let H=gt.get(M);H.__hasExternalTextures=!0,H.__hasExternalTextures&&(H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||X.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(M,C){let k=gt.get(M);k.__webglFramebuffer=C,k.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(M,C=0,k=0){P=M,I=C,R=k;let H=!0,G=null,dt=!1,Dt=!1;if(M){let kt=gt.get(M);kt.__useDefaultFramebuffer!==void 0?(B.bindFramebuffer(A.FRAMEBUFFER,null),H=!1):kt.__webglFramebuffer===void 0?E.setupRenderTarget(M):kt.__hasExternalTextures&&E.rebindTextures(M,gt.get(M.texture).__webglTexture,gt.get(M.depthTexture).__webglTexture);let $t=M.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Dt=!0);let Xt=gt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Xt[C])?G=Xt[C][k]:G=Xt[C],dt=!0):rt.isWebGL2&&M.samples>0&&E.useMultisampledRTT(M)===!1?G=gt.get(M).__webglMultisampledFramebuffer:Array.isArray(Xt)?G=Xt[k]:G=Xt,w.copy(M.viewport),V.copy(M.scissor),Q=M.scissorTest}else w.copy(ct).multiplyScalar(at).floor(),V.copy(et).multiplyScalar(at).floor(),Q=Et;if(B.bindFramebuffer(A.FRAMEBUFFER,G)&&rt.drawBuffers&&H&&B.drawBuffers(M,G),B.viewport(w),B.scissor(V),B.setScissorTest(Q),dt){let kt=gt.get(M.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+C,kt.__webglTexture,k)}else if(Dt){let kt=gt.get(M.texture),$t=C||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,kt.__webglTexture,k||0,$t)}q=-1},this.readRenderTargetPixels=function(M,C,k,H,G,dt,Dt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=gt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ot=Ot[Dt]),Ot){B.bindFramebuffer(A.FRAMEBUFFER,Ot);try{let kt=M.texture,$t=kt.format,Xt=kt.type;if($t!==Xn&&Lt.convert($t)!==A.getParameter(A.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let qt=Xt===so&&(X.has("EXT_color_buffer_half_float")||rt.isWebGL2&&X.has("EXT_color_buffer_float"));if(Xt!==Vi&&Lt.convert(Xt)!==A.getParameter(A.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Xt===ki&&(rt.isWebGL2||X.has("OES_texture_float")||X.has("WEBGL_color_buffer_float")))&&!qt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=M.width-H&&k>=0&&k<=M.height-G&&A.readPixels(C,k,H,G,Lt.convert($t),Lt.convert(Xt),dt)}finally{let kt=P!==null?gt.get(P).__webglFramebuffer:null;B.bindFramebuffer(A.FRAMEBUFFER,kt)}}},this.copyFramebufferToTexture=function(M,C,k=0){let H=Math.pow(2,-k),G=Math.floor(C.image.width*H),dt=Math.floor(C.image.height*H);E.setTexture2D(C,0),A.copyTexSubImage2D(A.TEXTURE_2D,k,0,0,M.x,M.y,G,dt),B.unbindTexture()},this.copyTextureToTexture=function(M,C,k,H=0){let G=C.image.width,dt=C.image.height,Dt=Lt.convert(k.format),Ot=Lt.convert(k.type);E.setTexture2D(k,0),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,k.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,k.unpackAlignment),C.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,H,M.x,M.y,G,dt,Dt,Ot,C.image.data):C.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,H,M.x,M.y,C.mipmaps[0].width,C.mipmaps[0].height,Dt,C.mipmaps[0].data):A.texSubImage2D(A.TEXTURE_2D,H,M.x,M.y,Dt,Ot,C.image),H===0&&k.generateMipmaps&&A.generateMipmap(A.TEXTURE_2D),B.unbindTexture()},this.copyTextureToTexture3D=function(M,C,k,H,G=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let dt=M.max.x-M.min.x+1,Dt=M.max.y-M.min.y+1,Ot=M.max.z-M.min.z+1,kt=Lt.convert(H.format),$t=Lt.convert(H.type),Xt;if(H.isData3DTexture)E.setTexture3D(H,0),Xt=A.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)E.setTexture2DArray(H,0),Xt=A.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,H.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,H.unpackAlignment);let qt=A.getParameter(A.UNPACK_ROW_LENGTH),ge=A.getParameter(A.UNPACK_IMAGE_HEIGHT),cn=A.getParameter(A.UNPACK_SKIP_PIXELS),Oe=A.getParameter(A.UNPACK_SKIP_ROWS),Fn=A.getParameter(A.UNPACK_SKIP_IMAGES),Ee=k.isCompressedTexture?k.mipmaps[G]:k.image;A.pixelStorei(A.UNPACK_ROW_LENGTH,Ee.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ee.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,M.min.x),A.pixelStorei(A.UNPACK_SKIP_ROWS,M.min.y),A.pixelStorei(A.UNPACK_SKIP_IMAGES,M.min.z),k.isDataTexture||k.isData3DTexture?A.texSubImage3D(Xt,G,C.x,C.y,C.z,dt,Dt,Ot,kt,$t,Ee.data):k.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),A.compressedTexSubImage3D(Xt,G,C.x,C.y,C.z,dt,Dt,Ot,kt,Ee.data)):A.texSubImage3D(Xt,G,C.x,C.y,C.z,dt,Dt,Ot,kt,$t,Ee),A.pixelStorei(A.UNPACK_ROW_LENGTH,qt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ge),A.pixelStorei(A.UNPACK_SKIP_PIXELS,cn),A.pixelStorei(A.UNPACK_SKIP_ROWS,Oe),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Fn),G===0&&H.generateMipmaps&&A.generateMipmap(Xt),B.unbindTexture()},this.initTexture=function(M){M.isCubeTexture?E.setTextureCube(M,0):M.isData3DTexture?E.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?E.setTexture2DArray(M,0):E.setTexture2D(M,0),B.unbindTexture()},this.resetState=function(){I=0,R=0,P=null,B.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Th?"display-p3":"srgb",e.unpackColorSpace=pe.workingColorSpace===pc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ae?vs:Qf}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===vs?Ae:vi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Ql=class extends co{};Ql.prototype.isWebGL1Renderer=!0;var $a=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ka=class extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},ja=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ln=new N,lo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ri(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ri(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ri(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ri(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ho=class extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sr,Yr=new N,rr=new N,or=new N,ar=new mt,qr=new mt,hd=new Ce,va=new N,Zr=new N,Ma=new N,Uf=new mt,Tl=new mt,Df=new mt,Qa=class extends ye{constructor(t=new ho){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ja(e,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new lo(n,3,0,!1)),sr.setAttribute("uv",new lo(n,2,3,!1))}this.geometry=sr,this.material=t,this.center=new mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),hd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-or.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ba(va.set(-.5,-.5,0),or,o,rr,s,r),ba(Zr.set(.5,-.5,0),or,o,rr,s,r),ba(Ma.set(.5,.5,0),or,o,rr,s,r),Uf.set(0,0),Tl.set(1,0),Df.set(1,1);let a=t.ray.intersectTriangle(va,Zr,Ma,!1,Yr);if(a===null&&(ba(Zr.set(-.5,.5,0),or,o,rr,s,r),Tl.set(0,1),a=t.ray.intersectTriangle(va,Ma,Zr,!1,Yr),a===null))return;let c=t.ray.origin.distanceTo(Yr);c<t.near||c>t.far||e.push({distance:c,point:Yr.clone(),uv:xs.getInterpolation(Yr,va,Zr,Ma,Uf,Tl,Df,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ba(i,t,e,n,s,r){ar.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(qr.x=r*ar.x-s*ar.y,qr.y=s*ar.x+r*ar.y):qr.copy(ar),i.copy(t),i.x+=qr.x,i.y+=qr.y,i.applyMatrix4(hd)}var uo=class extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cr=new Ce,Nf=new Ce,Ea=[],zf=new bi,Zy=new Ce,Jr=new Nt,$r=new bs,Xe=class extends Nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new uo(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),zf.copy(t.boundingBox).applyMatrix4(cr),this.boundingBox.union(zf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),$r.copy(t.boundingSphere).applyMatrix4(cr),this.boundingSphere.union($r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),t.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),Nf.multiplyMatrices(n,cr),Jr.matrixWorld=Nf,Jr.raycast(t,Ea);for(let o=0,a=Ea.length;o<a;o++){let c=Ea[o];c.instanceId=r,c.object=this,e.push(c)}Ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new uo(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Zi=class extends Ln{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new mt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new N,s=[],r=[],o=[],a=new N,c=new Ce;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Qe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},fo=class extends Un{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let n=e||new mt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},th=class extends fo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Sa=new N,Al=new Ch,Rl=new Ch,Cl=new Ch,eh=class extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Sa.subVectors(s[0],s[1]).add(s[0]),l=Sa);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Al.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Rl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Cl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Al.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Rl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Cl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Al.calc(c),Rl.calc(c),Cl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Of(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Jy(i,t){let e=1-i;return e*e*t}function $y(i,t){return 2*(1-i)*i*t}function Ky(i,t){return i*i*t}function eo(i,t,e,n){return Jy(i,t)+$y(i,e)+Ky(i,n)}function jy(i,t){let e=1-i;return e*e*e*t}function Qy(i,t){let e=1-i;return 3*e*e*i*t}function tv(i,t){return 3*(1-i)*i*i*t}function ev(i,t){return i*i*i*t}function no(i,t,e,n,s){return jy(i,t)+Qy(i,e)+tv(i,n)+ev(i,s)}var tc=class extends Un{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(t,s.x,r.x,o.x,a.x),no(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nh=class extends Un{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(t,s.x,r.x,o.x,a.x),no(t,s.y,r.y,o.y,a.y),no(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ec=class extends Un{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ih=class extends Un{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nc=class extends Un{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(eo(t,s.x,r.x,o.x),eo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sh=class extends Un{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(eo(t,s.x,r.x,o.x),eo(t,s.y,r.y,o.y),eo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ic=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Of(a,c.x,l.x,h.x,u.x),Of(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},rh=Object.freeze({__proto__:null,ArcCurve:th,CatmullRomCurve3:eh,CubicBezierCurve:tc,CubicBezierCurve3:nh,EllipseCurve:fo,LineCurve:ec,LineCurve3:ih,QuadraticBezierCurve:nc,QuadraticBezierCurve3:sh,SplineCurve:ic}),oh=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new rh[s.type]().fromJSON(s))}return this}},sc=class extends oh{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ec(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new nc(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new tc(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ic(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new fo(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var rc=class i extends xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new N,h=new mt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pn=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function v(){let S=new N,I=new N,R=0,P=(e-t)/n;for(let q=0;q<=r;q++){let b=[],w=q/r,V=w*(e-t)+t;for(let Q=0;Q<=s;Q++){let nt=Q/s,U=nt*c+a,Y=Math.sin(U),J=Math.cos(U);I.x=V*Y,I.y=-w*n+m,I.z=V*J,u.push(I.x,I.y,I.z),S.set(Y,P,J).normalize(),f.push(S.x,S.y,S.z),d.push(nt,1-w),b.push(g++)}x.push(b)}for(let q=0;q<s;q++)for(let b=0;b<r;b++){let w=x[b][q],V=x[b+1][q],Q=x[b+1][q+1],nt=x[b][q+1];h.push(w,V,nt),h.push(V,Q,nt),R+=6}l.addGroup(p,R,0),p+=R}function _(S){let I=g,R=new mt,P=new N,q=0,b=S===!0?t:e,w=S===!0?1:-1;for(let Q=1;Q<=s;Q++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),g++;let V=g;for(let Q=0;Q<=s;Q++){let U=Q/s*c+a,Y=Math.cos(U),J=Math.sin(U);P.x=b*J,P.y=m*w,P.z=b*Y,u.push(P.x,P.y,P.z),f.push(0,w,0),R.x=Y*.5+.5,R.y=J*.5*w+.5,d.push(R.x,R.y),g++}for(let Q=0;Q<s;Q++){let nt=I+Q,U=V+Q;S===!0?h.push(U,U+1,nt):h.push(U+1,U,nt),q+=3}l.addGroup(p,q,S===!0?1:2),p+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ji=class i extends pn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oc=class i extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new N,S=new N,I=new N;for(let R=0;R<e.length;R+=3)d(e[R+0],_),d(e[R+1],S),d(e[R+2],I),c(_,S,I,v)}function c(v,_,S,I){let R=I+1,P=[];for(let q=0;q<=R;q++){P[q]=[];let b=v.clone().lerp(S,q/R),w=_.clone().lerp(S,q/R),V=R-q;for(let Q=0;Q<=V;Q++)Q===0&&q===R?P[q][Q]=b:P[q][Q]=b.clone().lerp(w,Q/V)}for(let q=0;q<R;q++)for(let b=0;b<2*(R-q)-1;b++){let w=Math.floor(b/2);b%2===0?(f(P[q][w+1]),f(P[q+1][w]),f(P[q][w])):(f(P[q][w+1]),f(P[q+1][w+1]),f(P[q+1][w]))}}function l(v){let _=new N;for(let S=0;S<r.length;S+=3)_.x=r[S+0],_.y=r[S+1],_.z=r[S+2],_.normalize().multiplyScalar(v),r[S+0]=_.x,r[S+1]=_.y,r[S+2]=_.z}function h(){let v=new N;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let S=m(v)/2/Math.PI+.5,I=p(v)/Math.PI+.5;o.push(S,1-I)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],S=o[v+2],I=o[v+4],R=Math.max(_,S,I),P=Math.min(_,S,I);R>.9&&P<.1&&(_<.2&&(o[v+0]+=1),S<.2&&(o[v+2]+=1),I<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){let S=v*3;_.x=t[S+0],_.y=t[S+1],_.z=t[S+2]}function g(){let v=new N,_=new N,S=new N,I=new N,R=new mt,P=new mt,q=new mt;for(let b=0,w=0;b<r.length;b+=9,w+=6){v.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),S.set(r[b+6],r[b+7],r[b+8]),R.set(o[w+0],o[w+1]),P.set(o[w+2],o[w+3]),q.set(o[w+4],o[w+5]),I.copy(v).add(_).add(S).divideScalar(3);let V=m(I);x(R,w+0,v,V),x(P,w+2,_,V),x(q,w+4,S,V)}}function x(v,_,S,I){I<0&&v.x===1&&(o[_]=v.x-1),S.x===0&&S.z===0&&(o[_]=I/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},ac=class i extends oc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ai=class extends sc{constructor(t){super(t),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new sc().fromJSON(s))}return this}},nv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ud(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=av(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return po(r,o,e,a,c,d,0),o}};function ud(i,t,e,n,s){let r,o;if(s===_v(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Ff(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Ff(r,i[r],i[r+1],o);return o&&gc(o,o.next)&&(go(o),o=o.next),o}function Es(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(gc(e,e.next)||Re(e.prev,e,e.next)===0)){if(go(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function po(i,t,e,n,s,r,o){if(!i)return;!o&&r&&fv(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?sv(i,n,s,r):iv(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),go(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=rv(Es(i),t,e),po(i,t,e,n,s,r,2)):o===2&&ov(i,t,e,n,s,r):po(Es(i),t,e,n,s,r,1);break}}}function iv(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ur(s,a,r,c,o,l,g.x,g.y)&&Re(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function sv(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Re(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,p=ah(d,g,t,e,n),v=ah(x,m,t,e,n),_=i.prevZ,S=i.nextZ;for(;_&&_.z>=p&&S&&S.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ur(a,h,c,u,l,f,_.x,_.y)&&Re(_.prev,_,_.next)>=0||(_=_.prevZ,S.x>=d&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&ur(a,h,c,u,l,f,S.x,S.y)&&Re(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ur(a,h,c,u,l,f,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;S&&S.z<=v;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&ur(a,h,c,u,l,f,S.x,S.y)&&Re(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function rv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!gc(s,r)&&fd(s,n,n.next,r)&&mo(s,r)&&mo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),go(n),go(n.next),n=i=r),n=n.next}while(n!==i);return Es(n)}function ov(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mv(o,a)){let c=dd(o,a);o=Es(o,o.next),c=Es(c,c.next),po(o,t,e,n,s,r,0),po(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function av(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=ud(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(pv(l));for(s.sort(cv),r=0;r<s.length;r++)e=lv(s[r],e);return e}function cv(i,t){return i.x-t.x}function lv(i,t){let e=hv(i,t);if(!e)return t;let n=dd(e,i);return Es(n,n.next),Es(e,e.next)}function hv(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&ur(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),mo(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&uv(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function uv(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function fv(i,t,e,n){let s=i;do s.z===0&&(s.z=ah(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dv(s)}function dv(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function ah(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function pv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ur(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function mv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!gv(i,t)&&(mo(i,t)&&mo(t,i)&&xv(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||gc(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function gc(i,t){return i.x===t.x&&i.y===t.y}function fd(i,t,e,n){let s=Ta(Re(i,t,e)),r=Ta(Re(i,t,n)),o=Ta(Re(e,n,i)),a=Ta(Re(e,n,t));return!!(s!==r&&o!==a||s===0&&wa(i,e,t)||r===0&&wa(i,n,t)||o===0&&wa(e,i,n)||a===0&&wa(e,t,n))}function wa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ta(i){return i>0?1:i<0?-1:0}function gv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&fd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function mo(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function xv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function dd(i,t){let e=new ch(i.i,i.x,i.y),n=new ch(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ff(i,t,e,n){let s=new ch(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function go(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ch(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _v(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Wi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Bf(t),kf(n,t);let o=t.length;e.forEach(Bf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,kf(n,e[c]);let a=nv.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Bf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function kf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var $i=class i extends xe{constructor(t=new ai([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:yv,_,S=!1,I,R,P,q;p&&(_=p.getSpacedPoints(h),S=!0,f=!1,I=p.computeFrenetFrames(h,!1),R=new N,P=new N,q=new N),f||(m=0,d=0,g=0,x=0);let b=a.extractPoints(l),w=b.shape,V=b.holes;if(!Wi.isClockWise(w)){w=w.reverse();for(let A=0,ot=V.length;A<ot;A++){let X=V[A];Wi.isClockWise(X)&&(V[A]=X.reverse())}}let nt=Wi.triangulateShape(w,V),U=w;for(let A=0,ot=V.length;A<ot;A++){let X=V[A];w=w.concat(X)}function Y(A,ot,X){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),A.clone().addScaledVector(ot,X)}let J=w.length,at=nt.length;function it(A,ot,X){let rt,B,xt,gt=A.x-ot.x,E=A.y-ot.y,y=X.x-A.x,O=X.y-A.y,K=gt*gt+E*E,j=gt*O-E*y;if(Math.abs(j)>Number.EPSILON){let st=Math.sqrt(K),Pt=Math.sqrt(y*y+O*O),_t=ot.x-E/st,Rt=ot.y+gt/st,Ft=X.x-O/Pt,Zt=X.y+y/Pt,ft=((Ft-_t)*O-(Zt-Rt)*y)/(gt*O-E*y);rt=_t+gt*ft-A.x,B=Rt+E*ft-A.y;let ee=rt*rt+B*B;if(ee<=2)return new mt(rt,B);xt=Math.sqrt(ee/2)}else{let st=!1;gt>Number.EPSILON?y>Number.EPSILON&&(st=!0):gt<-Number.EPSILON?y<-Number.EPSILON&&(st=!0):Math.sign(E)===Math.sign(O)&&(st=!0),st?(rt=-E,B=gt,xt=Math.sqrt(K)):(rt=gt,B=E,xt=Math.sqrt(K/2))}return new mt(rt/xt,B/xt)}let tt=[];for(let A=0,ot=U.length,X=ot-1,rt=A+1;A<ot;A++,X++,rt++)X===ot&&(X=0),rt===ot&&(rt=0),tt[A]=it(U[A],U[X],U[rt]);let ct=[],et,Et=tt.concat();for(let A=0,ot=V.length;A<ot;A++){let X=V[A];et=[];for(let rt=0,B=X.length,xt=B-1,gt=rt+1;rt<B;rt++,xt++,gt++)xt===B&&(xt=0),gt===B&&(gt=0),et[rt]=it(X[rt],X[xt],X[gt]);ct.push(et),Et=Et.concat(et)}for(let A=0;A<m;A++){let ot=A/m,X=d*Math.cos(ot*Math.PI/2),rt=g*Math.sin(ot*Math.PI/2)+x;for(let B=0,xt=U.length;B<xt;B++){let gt=Y(U[B],tt[B],rt);F(gt.x,gt.y,-X)}for(let B=0,xt=V.length;B<xt;B++){let gt=V[B];et=ct[B];for(let E=0,y=gt.length;E<y;E++){let O=Y(gt[E],et[E],rt);F(O.x,O.y,-X)}}}let Z=g+x;for(let A=0;A<J;A++){let ot=f?Y(w[A],Et[A],Z):w[A];S?(P.copy(I.normals[0]).multiplyScalar(ot.x),R.copy(I.binormals[0]).multiplyScalar(ot.y),q.copy(_[0]).add(P).add(R),F(q.x,q.y,q.z)):F(ot.x,ot.y,0)}for(let A=1;A<=h;A++)for(let ot=0;ot<J;ot++){let X=f?Y(w[ot],Et[ot],Z):w[ot];S?(P.copy(I.normals[A]).multiplyScalar(X.x),R.copy(I.binormals[A]).multiplyScalar(X.y),q.copy(_[A]).add(P).add(R),F(q.x,q.y,q.z)):F(X.x,X.y,u/h*A)}for(let A=m-1;A>=0;A--){let ot=A/m,X=d*Math.cos(ot*Math.PI/2),rt=g*Math.sin(ot*Math.PI/2)+x;for(let B=0,xt=U.length;B<xt;B++){let gt=Y(U[B],tt[B],rt);F(gt.x,gt.y,u+X)}for(let B=0,xt=V.length;B<xt;B++){let gt=V[B];et=ct[B];for(let E=0,y=gt.length;E<y;E++){let O=Y(gt[E],et[E],rt);S?F(O.x,O.y+_[h-1].y,_[h-1].x+X):F(O.x,O.y,u+X)}}}ht(),bt();function ht(){let A=s.length/3;if(f){let ot=0,X=J*ot;for(let rt=0;rt<at;rt++){let B=nt[rt];ut(B[2]+X,B[1]+X,B[0]+X)}ot=h+m*2,X=J*ot;for(let rt=0;rt<at;rt++){let B=nt[rt];ut(B[0]+X,B[1]+X,B[2]+X)}}else{for(let ot=0;ot<at;ot++){let X=nt[ot];ut(X[2],X[1],X[0])}for(let ot=0;ot<at;ot++){let X=nt[ot];ut(X[0]+J*h,X[1]+J*h,X[2]+J*h)}}n.addGroup(A,s.length/3-A,0)}function bt(){let A=s.length/3,ot=0;It(U,ot),ot+=U.length;for(let X=0,rt=V.length;X<rt;X++){let B=V[X];It(B,ot),ot+=B.length}n.addGroup(A,s.length/3-A,1)}function It(A,ot){let X=A.length;for(;--X>=0;){let rt=X,B=X-1;B<0&&(B=A.length-1);for(let xt=0,gt=h+m*2;xt<gt;xt++){let E=J*xt,y=J*(xt+1),O=ot+rt+E,K=ot+B+E,j=ot+B+y,st=ot+rt+y;lt(O,K,j,st)}}}function F(A,ot,X){c.push(A),c.push(ot),c.push(X)}function ut(A,ot,X){pt(A),pt(ot),pt(X);let rt=s.length/3,B=v.generateTopUV(n,s,rt-3,rt-2,rt-1);yt(B[0]),yt(B[1]),yt(B[2])}function lt(A,ot,X,rt){pt(A),pt(ot),pt(rt),pt(ot),pt(X),pt(rt);let B=s.length/3,xt=v.generateSideWallUV(n,s,B-6,B-3,B-2,B-1);yt(xt[0]),yt(xt[1]),yt(xt[3]),yt(xt[1]),yt(xt[2]),yt(xt[3])}function pt(A){s.push(c[A*3+0]),s.push(c[A*3+1]),s.push(c[A*3+2])}function yt(A){r.push(A.x),r.push(A.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return vv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new rh[s.type]().fromJSON(s)),new i(n,t.options)}},yv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new mt(r,o),new mt(a,c),new mt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new mt(o,1-c),new mt(l,1-u),new mt(f,1-g),new mt(x,1-p)]:[new mt(a,1-c),new mt(h,1-u),new mt(d,1-g),new mt(m,1-p)]}};function vv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var wi=class i extends oc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ss=class i extends xe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new N,g=new mt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,_=v,S=v+n+1,I=v+n+2,R=v+1;a.push(_,S,R),a.push(S,I,R)}}this.setIndex(a),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},yr=class i extends xe{constructor(t=new ai([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;Wi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];Wi.isClockWise(v)===!0&&(g[m]=v.reverse())}let x=Wi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];d=d.concat(v)}for(let m=0,p=d.length;m<p;m++){let v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=x.length;m<p;m++){let v=x[m],_=v[0]+u,S=v[1]+u,I=v[2]+u;n.push(_,S,I),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Mv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Mv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Zn=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new N,f=new N,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],_=p/n,S=0;p===0&&o===0?S=.5/e:p===n&&c===Math.PI&&(S=-.5/e);for(let I=0;I<=e;I++){let R=I/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(R+S,1-_),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let _=h[p][v+1],S=h[p][v],I=h[p+1][v],R=h[p+1][v+1];(p!==0||o>0)&&d.push(_,S,R),(p!==n-1||c<Math.PI)&&d.push(S,I,R)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xn=class extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var De=class extends Ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Aa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var vr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lh=class extends vr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vu,endingEnd:Vu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wu:r=t,a=2*e-n;break;case Xu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Wu:o=t,c=2*n-e;break;case Xu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,S=d*m-d*x;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+v*o[l+I]+_*o[c+I]+S*o[u+I];return r}},hh=class extends vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},uh=class extends vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Aa(e,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Aa(t.times,Array),values:Aa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Pa:e=this.InterpolantFactoryMethodDiscrete;break;case Ia:e=this.InterpolantFactoryMethodLinear;break;case il:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&bv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===il,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Ia;var ws=class extends Jn{};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Pa;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var fh=class extends Jn{};fh.prototype.ValueTypeName="color";var dh=class extends Jn{};dh.prototype.ValueTypeName="number";var ph=class extends vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)qi.slerpFlat(r,0,o,l-a,o,l,c);return r}},xo=class extends Jn{InterpolantFactoryMethodLinear(t){return new ph(this.times,this.values,this.getValueSize(),t)}};xo.prototype.ValueTypeName="quaternion";xo.prototype.DefaultInterpolation=Ia;xo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Jn{};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Pa;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var mh=class extends Jn{};mh.prototype.ValueTypeName="vector";var gh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Ev=new gh,xh=class{constructor(t){this.manager=t!==void 0?t:Ev,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xh.DEFAULT_MATERIAL_NAME="__DEFAULT";var cc=class extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},lc=class extends cc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Pl=new Ce,Hf=new N,Gf=new N,_h=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ao,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hf),Gf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gf),e.updateMatrixWorld(),Pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var yh=class extends _h{constructor(){super(new qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hc=class extends cc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new yh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var uc=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Vf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Vf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Vf(){return(typeof performance>"u"?Date:performance).now()}var Ph="\\[\\]\\.:\\/",Sv=new RegExp("["+Ph+"]","g"),Ih="[^"+Ph+"]",wv="[^"+Ph.replace("\\.","")+"]",Tv=/((?:WC+[\/:])*)/.source.replace("WC",Ih),Av=/(WCOD+)?/.source.replace("WCOD",wv),Rv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),Cv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),Pv=new RegExp("^"+Tv+Av+Rv+Cv+"$"),Iv=["material","materials","bones","map"],vh=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sv,"")}static parseTrackName(t){let e=Pv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Iv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=vh;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cM=new Float32Array(1);var Mr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ha(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Mh(t,this,n,e),n.sort(Wf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Mh(t[s],this,n,e);return n.sort(Wf),n}};function Wf(i,t){return i.distance-t.distance}function Mh(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)Mh(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bh);var Mt={x0:-13,x1:13,z0:-3,z1:3};function Ne(i,t=.05){let e=i.map(f=>({x:f[0],z:f[1],y:f[2]??0})),n=[],s=(f,d,g,x,m,p)=>{let v=m*m,_=v*m;return .5*(2*d[p]+(-f[p]+g[p])*m+(2*f[p]-5*d[p]+4*g[p]-x[p])*v+(-f[p]+3*d[p]-3*g[p]+x[p])*_)};for(let f=0;f<e.length-1;f++){let d=e[Math.max(0,f-1)],g=e[f],x=e[f+1],m=e[Math.min(e.length-1,f+2)],p=Math.max(2,Math.ceil(Math.hypot(x.x-g.x,x.z-g.z)/t));for(let v=0;v<p;v++){let _=v/p;n.push({x:s(d,g,x,m,_,"x"),z:s(d,g,x,m,_,"z"),y:s(d,g,x,m,_,"y")})}}n.push({...e[e.length-1]});let r=[0];for(let f=1;f<n.length;f++)r.push(r[f-1]+Math.hypot(n[f].x-n[f-1].x,n[f].z-n[f-1].z));let o=r[r.length-1],a=f=>{f=Math.max(0,Math.min(o,f));let d=0,g=r.length-1;for(;g-d>1;){let I=d+g>>1;r[I]<=f?d=I:g=I}let x=n[d],m=n[g],p=(f-r[d])/(r[g]-r[d]||1),v=m.x-x.x,_=m.z-x.z,S=Math.hypot(v,_)||1;return{x:x.x+v*p,y:x.y+(m.y-x.y)*p,z:x.z+_*p,hx:v/S,hz:_/S}},c=[];for(let f=0;f<n.length-1;f+=16){let d=Math.min(n.length-1,f+16),g=1/0,x=-1/0,m=1/0,p=-1/0;for(let v=f;v<=d;v++)g=Math.min(g,n[v].x),x=Math.max(x,n[v].x),m=Math.min(m,n[v].z),p=Math.max(p,n[v].z);c.push({i:f,e:d,x0:g,x1:x,z0:m,z1:p})}return{len:o,at:a,near:(f,d)=>{let g=1/0,x=0;for(let m of c){let p=Math.max(m.x0-f,0,f-m.x1),v=Math.max(m.z0-d,0,d-m.z1);if(!(p*p+v*v>=g*g))for(let _=m.i;_<m.e;_++){let S=n[_],I=n[_+1],R=I.x-S.x,P=I.z-S.z,q=R*R+P*P||1,b=Math.max(0,Math.min(1,((f-S.x)*R+(d-S.z)*P)/q)),w=f-S.x-R*b,V=d-S.z-P*b,Q=Math.sqrt(w*w+V*V);Q<g&&(g=Q,x=r[_]+(r[_+1]-r[_])*b)}}return{d:g,s:x}},shifted:f=>{let d=[],g=Math.max(2,Math.ceil(o/.25));for(let x=0;x<=g;x++){let m=a(o*x/g);d.push([m.x-m.hz*f,m.z+m.hx*f,m.y])}return Ne(d,t)},reversed:()=>Ne(i.slice().reverse(),t),samples:n}}var Ti={x:2,z:-3.6},_o={x:5.6,z:3.6},Lh=Math.hypot(_o.x-Ti.x,_o.z-Ti.z),re={back:Ti,front:_o,len:Lh,ux:(_o.x-Ti.x)/Lh,uz:(_o.z-Ti.z)/Lh,lane:.3,median:.3,shoulder:.15,lanes:3};re.nx=-re.uz;re.nz=re.ux;re.half=re.median/2+re.lanes*re.lane+re.shoulder;var _c=(i,t)=>i*(re.median/2+re.lane*(t+.5)),ji=(i,t)=>({x:Ti.x+re.ux*i+re.nx*t,z:Ti.z+re.uz*i+re.nz*t}),Qi=(i,t)=>{let e=i-Ti.x,n=t-Ti.z;return{t:e*re.ux+n*re.uz,off:e*re.nx+n*re.nz}},yc=2.75,xc=(i,t)=>{let e=ji(i,t);return[e.x,e.z]},ts=Ne([[-.6,-3.7],[-.15,-3],[.55,-2.35],xc(1.35,1.45),xc(1.95,1.25),xc(2.4,1.05),xc(yc,_c(1,2))]),yo=.32,Ai=Ne([[-13.7,-1.95],[-11,-2.2],[-8,-2.45],[-5,-2.5],[-2.8,-2.55],[-1.75,-2.85],[-1.35,-3.7]]),vo=.56,As=.62,Je=Ne([[-15.5,1.55,.05],[-13,1.45,.05],[-10,1.3,.06],[-7,1.05,.1],[-4.5,.7,.24],[-2,.38,.48],[.2,.24,As],[3,.2,As],[6,.2,As],[9,.12,As],[11.5,.02,As],[13,-.04,As],[15.5,-.12,As]]),Mo=(()=>{let i=null,t=null;for(let e=0;e<=Je.len;e+=.02){let n=Je.at(e);Math.abs(Qi(n.x,n.z).off)<re.half+.35&&(i===null&&(i=e),t=e)}return{s0:i,s1:t}})(),Lv=[[-15,-.05],[-13,-.3],[-11.2,-.75],[-9.3,-.95],[-7.4,-.75],[-5.9,-.25],[-4.9,.25]],Rs=-.03,Ki=-3.2;function Cs(i){if(i>Ki)return 99;let t=(i-Mt.x0)/(Ki-Mt.x0);return 1.95+.25*t+Math.pow(t,4)*1.2}var Ps=Ne([[8.2,3.3],[8.9,2.4],[9.6,1.65],[10.3,1.05],[10.75,.72]]),Kn={x:-8.3,z:-.85,rx:4.9,rz:2.15,h:.78},Dn=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function Sr(i,t){let e=Math.hypot((i-Kn.x)/Kn.rx,(t-Kn.z)/Kn.rz);return Kn.h*(1-Dn(.15,1,e))+.06*Math.sin(i*2.1+t*3.3)*(1-Dn(.5,1,e))}function Dh(i,t){let e=Qi(i,t),n=1-Dn(re.half,re.half+.25,Math.abs(e.off));return i>-1.5&&i<3.5&&t<-.4&&(n=Math.max(n,1-Dn(yo/2+.02,yo/2+.25,ts.near(i,t).d))),t<-1.5&&(n=Math.max(n,1-Dn(vo/2+.02,vo/2+.25,Ai.near(i,t).d))),n}function Nn(i,t){let e=Qi(i,t),n=Sr(i,t);if(n=Math.max(n,.48*Dn(re.half+.15,re.half+1.4,-e.off)*Dn(-3.2,-1.5,t)*1),t>-1.6&&t<2.2){let r=Je.near(i,t),a=Je.at(r.s).y-.05;a>.02&&(n=Math.max(n,a*(1-Dn(.16,.16+.45+a*.6,r.d))))}if(i<-3.5&&t>-2.2&&t<1){let r=bn.near(i,t);if(r.d<.5){let o=1-Dn(.12,.45,r.d);n=n*(1-o)+(bn.at(r.s).y-.04)*o}}n*=1-Dh(i,t);let s=Cs(i);if(t>s-.35&&(n=Math.min(n,-.11*Dn(s-.35,s+.05,t))),i>7.5&&t>.4){let r=Ps.near(i,t);n=n-(n+.02)*(1-Dn(.12,.55,r.d))+.025*Math.sin(i*23)*Math.sin(t*19)*(1-Dn(.1,.5,r.d))}return n}var bn=(()=>{let i=Ne(Lv),t=Math.ceil(i.len/.3),e=[];for(let n=0;n<=t;n++){let s=i.at(i.len*n/t);e.push([s.x,s.z,Math.max(0,Sr(s.x,s.z))+.04])}return Ne(e)})(),Nh={x0:-12,x1:-5.3},pd=i=>(Cs(i)+Mt.z1)/2+.05;function He(i=7){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Uh(i,t,e=.2){return!(i<Mt.x0+e+.05||i>Mt.x1-e-.05||t<Mt.z0+e+.05||t>Mt.z1-e-.05||Math.abs(Qi(i,t).off)<re.half+e+.2||ts.near(i,t).d<yo/2+e+.2||Ai.near(i,t).d<vo/2+e+.2||Je.near(i,t).d<.3+e||bn.near(i,t).d<.22+e||t>Cs(i)-.25-e||i>7.5&&Ps.near(i,t).d<.4+e)}function md(){let i=He(1833),t=[],e=[],n=[],s=(o,a,c,l)=>o.every(h=>Math.hypot(h.x-a,h.z-c)>l+h.r),r=[[-11.5,-2.3,1.3,5],[-5,-1.8,1.2,4],[-2.4,-1.4,1,4],[-.9,1.6,1.4,6],[1.2,2.3,.9,4],[-4.2,2,1,3],[8.8,-1.8,1.4,6],[11.6,-1.8,1,5],[11.8,1.9,1,5],[8.3,1.1,.7,3],[-12.4,.9,.6,2],[-7,.55,.9,3],[.3,-2.4,.8,3]];for(let[o,a,c,l]of r)for(let h=0,u=0;h<l&&u<80;u++){let f=o+(i()*2-1)*c,d=a+(i()*2-1)*c*.7,g=.13+i()*.12;!Uh(f,d,g)||!s(t,f,d,g*.9)||(t.push({x:f,z:d,r:g,kind:f>10&&d<0&&i()<.6?"pine":"round",shade:i()}),h++)}for(let o=0;e.length<220&&o<6e3;o++){let a=Mt.x0+i()*26,c=Mt.z0+i()*6,l=.05+i()*.06,h=Math.abs(Qi(a,c).off)-re.half,u=Je.near(a,c).d,f=h<.9?.75:u<.8?.45:Sr(a,c)>.05?.06:.12;i()>f||!Uh(a,c,l)||!s(t,a,c,l)||!s(e,a,c,l*.6)||e.push({x:a,z:c,r:l,white:i()<.12})}for(let o=0;n.length<150&&o<5e3;o++){let a=Kn.x+(i()*2-1)*Kn.rx,c=Kn.z+(i()*2-1)*Kn.rz,l=.035+i()*.05;if(Sr(a,c)<.06||!Uh(a,c,l))continue;let h=Math.abs(c-Kn.z-.42*(a-Kn.x)-.85)<.18;!h&&i()>.35||n.push({x:a,z:c,r:h?l*1.3:l})}return{trees:t,bushes:e,shrubs:n}}var es=He(77),Mc=re.len,Uv=Ai.shifted(.14),Dv=Ai.reversed().shifted(.14),Nv=[{kind:"taxi",len:.3},{kind:"car",color:14168106,len:.3},{kind:"car",color:3105488,len:.3},{kind:"car",color:3050314,len:.3},{kind:"taxi",len:.3},{kind:"semi",len:.78},{kind:"car",color:15658730,len:.3},{kind:"dump",len:.46},{kind:"car",color:10134445,len:.3},{kind:"van",color:15921902,len:.38},{kind:"car",color:3105488,len:.3},{kind:"car",color:14168106,len:.3},{kind:"taxi",len:.3},{kind:"car",color:1844531,len:.3},{kind:"car",color:3050314,len:.3},{kind:"semi",len:.78,color:3105488},{kind:"car",color:14715422,len:.3},{kind:"car",color:8007584,len:.3},{kind:"van",color:14168106,len:.38},{kind:"car",color:15658730,len:.3}],zh=.16,Oh={ramp:ts,back1:Uv,back2:Dv},bo=i=>i.road==="fw"?i.side>0?i.t:Mc-i.t:i.s,vc=i=>i.road==="fw"?`fw${i.side}${i.lane}`:i.road,gd=["fw","fw","fw","fw","fw","fw","ramp","back1","back2"],bc=class{constructor(){this.cars=Nv.map((t,e)=>({id:e,...t,road:null,active:!1,stopped:!1,speed:0,want:0,boost:0,off:0,offTo:0,t:0,s:0,side:1,lane:0}));for(let t of this.cars)this.enter(t,!0);for(let t=0;t<60*40;t++)this.step(1/60)}enter(t,e=!1){let n=gd[Math.floor(es()*gd.length)];if(t.road=n,t.boost=0,t.stopped=!1,t.want=(t.kind==="semi"||t.kind==="dump"?.95:1.15)+es()*.35,(n==="ramp"||n.startsWith("back"))&&(t.want*=.7),n==="fw"){t.side=es()<.5?1:-1,t.lane=t.kind==="semi"||t.kind==="dump"?2-Math.floor(es()*2):Math.floor(es()*3),t.off=t.offTo=_c(t.side,t.lane);let s=e?es()*Mc:-.6;t.t=t.side>0?s:Mc-s}else t.s=e?es()*Oh[n].len*.8:0;t.active=this.cars.every(s=>s===t||!s.active||vc(s)!==vc(t)||Math.abs(bo(s)-bo(t))>(s.len+t.len)/2+zh*2),t.speed=t.active?t.want*.8:0}gapAhead(t){let e=1/0,n=vc(t),s=bo(t);for(let r of this.cars)if(!(r===t||!r.active)){if(vc(r)===n||t.road==="fw"&&r.road==="fw"&&r.side===t.side&&r.lane!==t.lane&&Math.abs(r.off-t.off)<re.lane*.6){let o=bo(r)-s-(r.len+t.len)/2;bo(r)>s&&o<e&&(e=o)}if(t.road==="ramp"&&r.road==="fw"&&r.side>0&&r.lane===2){let o=ts.len-t.s,a=yc-r.t-o;Math.abs(a)<(r.len+t.len)/2+.3&&o<1.2&&(e=Math.min(e,o-.05))}}return e}step(t){for(let e of this.cars){if(!e.active){es()<t*2&&this.enter(e);continue}e.boost=Math.max(0,e.boost-t);let n=e.want*(e.boost>0?1.5:1),s=this.gapAhead(e),r=Math.max(0,(s-zh)*2.2),o=e.stopped?0:Math.min(n,r);e.speed+=Math.max(-4*t,Math.min(1.2*t,o-e.speed)),s<zh*.5&&(e.speed=Math.min(e.speed,o));let a=e.speed*t;if(e.road==="fw")e.t+=e.side*a,e.off+=Math.max(-.5*t,Math.min(.5*t,e.offTo-e.off)),(e.t>Mc+.6||e.t<-.6)&&this.enter(e);else{e.s+=a;let c=Oh[e.road];e.s>=c.len&&(e.road==="ramp"?(e.road="fw",e.side=1,e.lane=2,e.t=yc,e.off=e.offTo=_c(1,2)):this.enter(e))}}}where(t){if(t.road==="fw"){let n=ji(t.t,t.off),s=Math.max(-.35,Math.min(.35,(t.offTo-t.off)*2)),r=re.ux*t.side+re.nx*s,o=re.uz*t.side+re.nz*s,a=Math.hypot(r,o);return{x:n.x,z:n.z,hx:r/a,hz:o/a}}let e=Oh[t.road].at(t.s);return{x:e.x,z:e.z,hx:e.hx,hz:e.hz}}toggle(t){return t.stopped=!t.stopped,t.stopped}},zv=.035;function _d(i){let t=0;return i.map(e=>{let n=t+e.len/2;return t+=e.len+zv,{...e,at:n}})}var Bh=(i,t)=>{let e=0,n=i.len;for(let s=0;s<40;s++){let r=(e+n)/2;i.at(r).x<t?e=r:n=r}return(e+n)/2},wr=Bh(Je,Mt.x0-.15),Eo=Bh(Je,Mt.x1+.15),xd=[{kind:"loco",color:2908080,len:.62},{kind:"loco",color:9213084,len:.62},{kind:"loco",color:2908080,len:.62},{kind:"box",color:15328988,len:.55},{kind:"box",color:12172479,len:.55},{kind:"well",color:2908080,len:.6},{kind:"well",color:2908080,len:.6},{kind:"box",color:9062959,len:.55},{kind:"flat",color:5922662,len:.55},{kind:"box",color:15328988,len:.55},{kind:"well",color:8358032,len:.6}],Ec=class{constructor(){this.base=.8,this.speed=this.base,this.boost=0,this.wait=0,this.dir=1,this.stopped=!1,this.setOrder(),this.head=wr+this.length*.45+6}setOrder(){let t=this.dir>0?xd:xd.slice().reverse();this.cars=_d(t.map(e=>({...e,facing:this.dir}))),this.length=this.cars[this.cars.length-1].at+this.cars[this.cars.length-1].len/2}get tail(){return this.head-this.length}step(t){if(this.boost=Math.max(0,this.boost-t),this.wait>0&&!this.stopped){this.wait-=t,this.wait<=0&&this.turn();return}let e=this.stopped?0:this.base*(this.boost>0?2.4:1);this.speed+=Math.max(-.8*t,Math.min(.9*t,e-this.speed)),this.head+=this.dir*this.speed*t,this.dir>0&&this.tail>Eo&&(this.wait=2.5),this.dir<0&&this.head<wr&&(this.wait=2.5)}turn(){this.dir=-this.dir,this.setOrder(),this.head=this.dir>0?wr:Eo+this.length,this.speed=this.base}toggle(){return this.stopped=!this.stopped,!this.stopped&&this.wait>0&&(this.wait=Math.min(this.wait,.4)),this.stopped}places(t=Je){return yd(t,this.cars,this.head)}},Ov=[{kind:"steam",color:2764080,len:.5},{kind:"coach",color:9344923,len:.56},{kind:"coach",color:9344923,len:.56},{kind:"coach",color:9344923,len:.56},{kind:"coach",color:9344923,len:.56}],Fh=Bh(bn,Mt.x0-.15),Sc=class{constructor(){this.cars=_d(Ov.map(t=>({...t,facing:1}))),this.length=this.cars[this.cars.length-1].at+this.cars[this.cars.length-1].len/2,this.end=bn.len-.08,this.head=this.end-1.6,this.dir=1,this.speed=.3,this.base=.32,this.boost=0,this.wait=0,this.stopped=!1}step(t){if(this.boost=Math.max(0,this.boost-t),this.wait>0&&!this.stopped)if(this.wait-=t,this.wait<=0)this.dir=-this.dir;else return;let e=this.dir>0?this.end-this.head:this.head-Fh,n=this.stopped?0:Math.min(this.base*(this.boost>0?2.2:1),Math.sqrt(2*.25*Math.max(0,e))+.03);this.speed+=Math.max(-.6*t,Math.min(.5*t,n-this.speed)),this.head+=this.dir*this.speed*t,this.dir>0&&this.head>=this.end&&(this.head=this.end,this.speed=0,this.wait=6),this.dir<0&&this.head<=Fh&&(this.head=Fh,this.speed=0,this.wait=4)}toggle(){return this.stopped=!this.stopped,!this.stopped&&this.wait>0&&(this.wait=Math.min(this.wait,.4)),this.stopped}places(){return yd(bn,this.cars,this.head)}};function yd(i,t,e){return t.map(n=>{let s=e-n.at,r=i.at(s+n.len*.38),o=i.at(s-n.len*.38),a=i.at(s),c=r.x-o.x,l=r.z-o.z,h=Math.hypot(c,l)||1;return{car:n,x:a.x,y:(r.y+o.y)/2,z:a.z,hx:c/h,hz:l/h,pitch:Math.atan2(r.y-o.y,h),s}})}var wc=class{constructor(){this.x=-9.5,this.dir=1,this.yaw=0,this.speed=.16,this.boost=0,this.turning=0,this.stopped=!1}step(t){if(this.boost=Math.max(0,this.boost-t),this.stopped){this.speed=Math.max(0,this.speed-.2*t),this.turning<=0&&(this.x+=this.dir*this.speed*t);return}if(this.turning>0){this.turning-=t;let n=1-Math.max(0,this.turning)/3,s=n*n*(3-2*n);this.yaw=(this.dir<0?0:Math.PI)+Math.PI*s,this.x+=this.dir*.03*t;return}let e=.16*(this.boost>0?2.6:1);this.speed+=Math.max(-.2*t,Math.min(.25*t,e-this.speed)),this.x+=this.dir*this.speed*t,(this.dir>0&&this.x>Nh.x1||this.dir<0&&this.x<Nh.x0)&&(this.dir=-this.dir,this.turning=3,this.speed=.05)}toggle(){return this.stopped=!this.stopped,this.stopped}get place(){return{x:this.x,y:Rs,z:pd(this.x),yaw:this.yaw}}};function Tr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new xe,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=vd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=vd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function vd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new t(r),a=0;for(let l=0;l<i.length;++l)o.set(i[l].array,a),a+=i[l].array.length;let c=new Ue(o,e,n);return s!==void 0&&(c.gpuType=s),c}var wo=new Vt;function L(i,t,e,n,s,r,o,a={}){let c=new dn(i,t,e);return a.rz&&c.rotateZ(a.rz),a.ry&&c.rotateY(a.ry),c.translate(n,s+t/2,r),ae(c,o)}function Wt(i,t,e,n,s,r,o="x",a=10,c=i){let l=new pn(i,c,t,a);return o==="x"&&l.rotateZ(Math.PI/2),o==="z"&&l.rotateX(Math.PI/2),l.translate(e,n,s),ae(l,r)}function ae(i,t){wo.set(t);let e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=wo.r,n[s*3+1]=wo.g,n[s*3+2]=wo.b;return i.setAttribute("color",new Ue(n,3)),i.index?i.toNonIndexed():i}var $e=i=>Tr(i.map(t=>t.index?t.toNonIndexed():t)),To=(i,t)=>wo.set(i).multiplyScalar(t).getHex(),Rr=2240572,Ar=1447963,Fv=13159632;function Md(i,t,e=.032,n=.07){let s=[];for(let r of[i/2-n,-i/2+n])for(let o of[t/2-.012,-t/2+.012])s.push(Wt(e,.026,r,e,o,Ar,"z",8));return s}function bd(i,t="car"){let e=t==="van"?.38:.3,n=.145,s=[L(e,.06,n,0,.022,0,i),...Md(e,n)];return t==="van"?s.push(L(.27,.075,n-.01,-.04,.08,0,i),L(.05,.05,n-.02,.1,.085,0,Rr,{rz:-.4})):(s.push(L(.15,.052,n-.02,-.015,.08,0,Rr),L(.125,.008,n-.03,-.02,.13,0,i)),t==="taxi"&&s.push(L(.04,.02,.07,-.02,.138,0,16777215))),s.push(L(.008,.016,.03,e/2,.05,.045,16774848),L(.008,.016,.03,e/2,.05,-.045,16774848)),s.push(L(.008,.014,.03,-e/2,.05,.048,11542554),L(.008,.014,.03,-e/2,.05,-.048,11542554)),$e(s)}function Ed(i=14168106){let t=[L(.17,.05,.15,.3,.02,0,2764080),L(.13,.12,.15,.31,.06,0,i),L(.012,.05,.13,.376,.12,0,Rr),L(.04,.09,.15,.225,.07,0,To(i,.8)),L(.56,.17,.155,-.1,.04,0,15263972),L(.56,.01,.15,-.1,.21,0,13948112),Wt(.032,.17,.33,.032,0,Ar,"z",8),Wt(.032,.17,.22,.032,0,Ar,"z",8),Wt(.032,.17,-.3,.032,0,Ar,"z",8),Wt(.032,.17,-.22,.032,0,Ar,"z",8),L(.004,.16,.12,-.38,.045,0,12632252),Wt(.008,.08,.25,.16,.06,Fv,"y",6)];return $e(t)}function Tc(){return{body:$e([L(.46,.04,.15,0,.025,0,2764080),L(.12,.11,.15,.16,.05,0,15906075),L(.012,.05,.13,.222,.1,0,Rr),...Md(.46,.15,.035,.06),Wt(.035,.17,-.06,.035,0,Ar,"z",8)]),bed:$e([L(.3,.012,.15,.15,0,0,14256658),L(.3,.07,.01,.15,0,.07,15243802),L(.3,.07,.01,.15,0,-.07,15243802),L(.01,.08,.15,.3,0,0,15243802),L(.01,.06,.15,0,0,0,15243802),L(.26,.03,.12,.15,.012,0,9071176)]),bedAt:{x:-.2,y:.07}}}function So(i,t=0){let e=[];for(let n of[i/2-.1,-i/2+.1]){e.push(L(.13,.035,.1,n,t,0,1908514));for(let s of[.055,-.055])e.push(Wt(.022,.012,n+.035,t+.022,s,2829099,"z",8),Wt(.022,.012,n-.035,t+.022,s,2829099,"z",8))}return e}function kh(i){let t=i.len,e=i.color;if(i.kind==="loco")return $e([...So(t),L(t,.02,.13,0,.035,0,1908514),L(t-.18,.1,.105,-.07,.055,0,e),L(.13,.125,.13,t/2-.09,.055,0,e),L(.02,.04,.12,t/2-.02,.13,0,Rr),L(.11,.008,.125,t/2-.09,.18,0,To(e,.85)),L(t-.05,.014,.134,0,.075,0,15263968),L(.04,.02,.06,-.05,.155,0,2764080),L(.07,.015,.07,-.18,.155,0,5593438),L(.012,.02,.03,t/2,.07,0,16774848)]);if(i.kind==="box")return $e([...So(t),L(t-.02,.15,.135,0,.04,0,e),L(t-.02,.01,.12,0,.19,0,To(e,1.08)),L(.1,.12,.137,0,.05,0,To(e,.82))]);if(i.kind==="well")return $e([...So(t),L(t-.02,.025,.13,0,.035,0,2764080),L(t-.06,.08,.125,0,.06,0,e),L(t-.08,.075,.12,0,.14,0,i.color===2908080?10134445:12076586),L(t-.06,.004,.13,0,.14,0,1908514)]);if(i.kind==="flat")return $e([...So(t),L(t-.02,.025,.13,0,.035,0,e),...[-.15,0,.15].map(s=>Wt(.03,.12,s,.09,0,9071176,"z",8)),...[-.15,0,.15].map(s=>Wt(.03,.12,s+.07,.09,0,8018488,"z",8))]);if(i.kind==="steam")return $e([L(t,.03,.12,0,.02,0,1908514),Wt(.055,t*.62,.07,.11,0,e,"x",12),Wt(.018,.07,t/2-.07,.19,0,e,"y",8,.026),Wt(.022,.03,.03,.17,0,9075258,"y",8),L(.14,.15,.12,-t/2+.08,.04,0,e),L(.15,.01,.13,-t/2+.08,.19,0,3816768),L(.03,.045,.125,-t/2+.08,.12,0,Rr),L(.012,.04,.11,t/2,.03,0,11022886),...[-.12,0,.12].flatMap(s=>[Wt(.04,.012,s+.04,.04,.062,9054754,"z",10),Wt(.04,.012,s+.04,.04,-.062,9054754,"z",10)])]);let n=new pn(.07,.07,t-.03,10,1,!1,0,Math.PI);return n.rotateZ(Math.PI/2),n.rotateX(Math.PI/2),n.scale(1,.4,1),n.translate(0,.17,0),$e([...So(t),L(t-.03,.13,.13,0,.04,0,e),L(t-.08,.035,.132,0,.11,0,2764854),ae(n,To(e,.75)),L(.03,.12,.09,t/2-.01,.04,0,3816768),L(.03,.12,.09,-t/2+.01,.04,0,3816768)])}function Sd(){let i=new ai;i.moveTo(-.32,-.08),i.lineTo(.2,-.08),i.quadraticCurveTo(.33,-.06,.36,0),i.quadraticCurveTo(.33,.06,.2,.08),i.lineTo(-.32,.08),i.lineTo(-.34,0),i.closePath();let t=new $i(i,{depth:.06,bevelEnabled:!1});t.rotateX(-Math.PI/2),t.translate(0,-.02,0);let e=new yr(i);e.rotateX(-Math.PI/2),e.translate(0,.041,0);let n=[ae(t,15987178),ae(e,11901560),L(.66,.012,.165,-0,.012,0,2837114,{}),L(.4,.075,.12,-.05,.04,0,16184558),L(.38,.025,.122,-.05,.075,0,2766144),L(.42,.01,.135,-.05,.115,0,15131350),L(.08,.06,.1,.18,.04,0,16184558),L(.02,.025,.09,.22,.07,0,2766144),Wt(.012,.06,-.15,.15,0,2764080,"y",6)];return $e(n)}function wd(){let i=new wi(1,1);return i.translate(0,1,0),i}function Hh(){let i=new Ji(.75,2.4,7);return i.translate(0,1.2,0),i}var tn={x0:-50,x1:50,z0:-36,z1:37},Gh=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},li=2,Ir=i=>17+1.8*Math.sin(i/11)+.8*Math.sin(i/5.3+1),Lr=-.06,Pr=Ne(Array.from({length:61},(i,t)=>{let e=-60+t*2;return[e,Ir(e)]}),.1),Rd=(i,t)=>i>0?Pr.shifted(t):Pr.reversed().shifted(t),hi=.62,wn=.56,Bv=.14,Td=.5,Ac=[-44,-32,-20,-8,8,20],Vh=[-30,-20],Ao=[],Ad=(i,t)=>{let e=Ao.find(n=>n.x===i&&n.z===t);return e||(e={id:Ao.length,x:i,z:t,edges:[]},Ao.push(e)),e},Us=[];function Wh(i,t,e,n,s=null){let r=Ad(i,t),o=Ad(e,n),a={id:Us.length,a:r.id,b:o.id,pts:s||[[i,t,0],[e,n,0]]};return Us.push(a),r.edges.push(a.id),o.edges.push(a.id),a}var is=i=>{for(let t=0;t<i.length-1;t++)Wh(...i[t],...i[t+1])};for(let i of Vh)is(Ac.map(t=>[t,i]));is([-44,-32,-20,-8,8,20,32,44].map(i=>[i,-10]));for(let i of Ac)is([[i,-30],[i,-20],[i,-10]]);for(let i of[-44,-32,-20,20,32,44])is([[i,-10],[i,0],[i,10]]);is([-44,-32,-20].map(i=>[i,0]));is([20,32,44].map(i=>[i,0]));is([-44,-32,-20,8,20,32,44].map(i=>[i,10]));var ci=26,Cc=[-32,8],kv=i=>[[i,10,0],[i,11.5,0],[i,13.6,hi],[i,17,hi],[i,21.6,hi],[i,23.6,0],[i,ci,0]];for(let i of Cc)Wh(i,10,i,ci,kv(i));is([[-44,ci],[-32,ci],[-12,ci],[8,ci]]);Wh(-44,ci,-44,33);var Cd=Ao,Pc=Us,vM=Us.map(i=>Ne(i.pts));function Hv(i,t){let e=1/0;for(let n of Us){let s=n.pts,r=s[0],o=s[s.length-1],a=o[0]-r[0],c=o[1]-r[1],l=a*a+c*c||1,h=Math.max(0,Math.min(1,((i-r[0])*a+(t-r[1])*c)/l));e=Math.min(e,Math.hypot(i-r[0]-a*h,t-r[1]-c*h))}return e}function Gv(i,t,e){let n=Math.max(2,Math.ceil((e-t)/.25)),s=[];for(let r=0;r<=n;r++){let o=i.at(t+(e-t)*r/n);s.push([o.x,o.z,o.y])}return Ne(s)}var Sn=[];for(let i of Us){let t=Ne(i.pts);for(let e of[1,-1]){let n=(e>0?t:t.reversed()).shifted(Bv),s=Gv(n,Td,n.len-Td),r=s.at(s.len);Sn.push({id:Sn.length,edge:i.id,from:e>0?i.a:i.b,to:e>0?i.b:i.a,path:s,group:Math.abs(r.hx)>Math.abs(r.hz)?"h":"v",turns:[]})}}var Ci=[];for(let i of Sn){let t=Sn.filter(n=>n.from===i.to&&n.edge!==i.edge),e=t.length?t:Sn.filter(n=>n.from===i.to);for(let n of e){let s=i.path.at(i.path.len),r=n.path.at(0),o=Math.max(.25,Math.hypot(r.x-s.x,r.z-s.z)*.55),a=[];for(let h=0;h<=8;h++){let u=h/8,f=1-u,d=[s.x,s.z],g=[s.x+s.hx*o,s.z+s.hz*o],x=[r.x-r.hx*o,r.z-r.hz*o],m=[r.x,r.z],p=v=>f*f*f*d[v]+3*f*f*u*g[v]+3*f*u*u*x[v]+u*u*u*m[v];a.push([p(0),p(1),s.y+(r.y-s.y)*u])}let c=Math.atan2(s.hx*r.hz-s.hz*r.hx,s.hx*r.hx+s.hz*r.hz),l={id:Ci.length,from:i.id,to:n.id,path:Ne(a),angle:c,node:i.to};Ci.push(l),i.turns.push(l.id)}}var Ro=Ao.filter(i=>i.edges.length>=3).map((i,t)=>({id:t,node:i.id,x:i.x,z:i.z})),Xh=new Map(Ro.map(i=>[i.node,i])),Pd={x0:Mt.x0-2.2,x1:Mt.x1+2.2,z0:Mt.z0-2.2,z1:Mt.z1+2.2},Yh={x0:-20,x1:20,z0:-30,z1:-10},Ge={x0:8.9,x1:19.1,z0:-19.1,z1:-10.9},Ic={x0:-44,x1:-20,z0:-30,z1:10},Lc={x0:20,x1:44,z0:-10,z1:10},En={x0:21,x1:56,z0:-44,z1:-11},Uc={x0:11,x1:50,z0:22.4,z1:35},ue={x0:14,x1:47,z:31.5,half:.75},Ri=28.6,zn={x0:11.5,x1:24,z0:23.2,z1:27.6};var Ye=(i,t,e,n=0)=>t>i.x0-n&&t<i.x1+n&&e>i.z0-n&&e<i.z1+n;function Id(i,t){let e=0,n=Gh(0,3,Math.min(i-En.x0,t<En.z1?En.z1-t:0));n>0&&(e+=n*(.7+.55*Math.sin(i*.31+1)*Math.sin(t*.27)+.3*Math.sin(i*.7+t*.5)));let s=Math.max(tn.x0-i,i-tn.x1,tn.z0-t,t-tn.z1,0);e=Math.max(e,Gh(0,10,s)*(2.4+.9*Math.sin(i*.21)*Math.cos(t*.19)));let r=Math.abs(t-Ir(i));if(r<li+1.6){let o=1-Gh(li-.6,li+1.6,r);e=e*(1-o)-.2*o}return e}function Ld(i,t,e=.3){return!(Ye(Pd,i,t,e)||Hv(i,t)<wn/2+e+.15||Math.abs(t-Ir(i))<li+.4+e||Ye(Ge,i,t,e+.3)||Ye(Uc,i,t,e))}function qh(){let i=He(4242),t=[],e=[15919317,15258544,13623528,16052714,14280648,15783112,13224406,16774084,12178369,15124385],n=[4869975,8010542,5989488,4013892,9067068,3099230],s=(r,o)=>Ye(Ic,r,o,.1)||Ye(Lc,r,o,.1)||o>22&&o<ci+.1&&r>-44&&r<6||o>ci-.1&&o<33&&r<-32&&r>-48;for(let r of Us){let[o,a]=[r.pts[0],r.pts[r.pts.length-1]],c=Math.hypot(a[0]-o[0],a[1]-o[1]),l=(a[0]-o[0])/c,h=(a[1]-o[1])/c;if(!(Cc.includes(o[0])&&o[0]===a[0]&&Math.max(o[1],a[1])>12))for(let u of[1,-1]){let f=-h*u,d=l*u;for(let g=1.3;g<c-1.3;g+=1.25+i()*.25){let x=1.05+i()*.12,m=o[0]+l*g+f*x,p=o[1]+h*g+d*x;if(!s(m,p))continue;let v=.72+i()*.25,_=.62+i()*.16;!Ld(m,p,.45)||t.some(S=>Math.hypot(S.x-m,S.z-p)<1.05)||t.push({x:m,z:p,yaw:Math.atan2(- -d,-f),w:v,d:_,floors:i()<.3?2:1,body:e[Math.floor(i()*e.length)],roof:n[Math.floor(i()*n.length)],garage:i()<.45,fx:-f,fz:-d})}}}return t}function Ud(){let i=He(919),t=[],e=[10466248,13157044,8359065,14209732,9085620,11838604,7174792,14867922];for(let n=0;n<3;n++)for(let s=0;s<2;s++){let r=Ac[2+n]+.9,o=Ac[3+n]-.9,a=Vh[s]+.9,c=(s?-10:Vh[1])-.9;if(Ye(Ge,(r+o)/2,(a+c)/2))continue;let l=n===1&&s===1,h=4,u=3,f=(o-r)/h,d=(c-a)/u;for(let g=0;g<h;g++)for(let x=0;x<u;x++){if(l&&x>0||i()<.12)continue;let m=r+f*(g+.5),p=a+d*(x+.5),v=1-Math.min(1,Math.hypot(m,p+20)/22),_=f*(.62+i()*.25),S=d*(.62+i()*.25);t.push({x:m,z:p,w:_,d:S,h:1.2+i()*2.2+v*v*7*(.5+i()*.6),color:e[Math.floor(i()*e.length)],top:i()<.4})}}return t}function Dd(){let i=He(5150),t=[],e=(n,s,r,o)=>{Ld(n,s,r*.6)&&t.push({x:n,z:s,r,pine:o})};for(let n=0;n<2600;n++)e(En.x0+i()*(En.x1-En.x0),En.z0+i()*(En.z1-En.z0),.4+i()*.35,i()<.55);for(let n=0;n<520;n++)e(-56+i()*23.5,21+i()*18,.38+i()*.3,i()<.35);for(let n=0;n<260;n++){let s=-12+i()*18,r=21.5+i()*5;r<ci-.6&&e(s,r,.32+i()*.2,!1)}for(let n=0;n<1500;n++){let s=Math.floor(i()*4),r=i(),o=s<2?-62+r*124:s===2?tn.x0-1-i()*12:tn.x1+1+i()*12,a=s===0?tn.z0-1-i()*10:s===1?tn.z1+.5+i()*10:-46+r*92;e(o,a,.45+i()*.4,i()<.5)}for(let n=0;n<700;n++){let s=-19+i()*38,r=-9.3+i()*18.6;Ye(Pd,s,r,.4)||e(s,r,.3+i()*.22,i()<.2)}for(let n=0;n<18;n++)e(-6.5+i()*13,-17.2+i()*6,.28+i()*.1,!1);for(let n of qh())if(i()<.55){let s=.75+i()*.35,r=(i()-.5)*.9;e(n.x-n.fx*s+n.fz*r,n.z-n.fz*s-n.fx*r,.25+i()*.15,i()<.2)}for(let n=-48;n<48;n+=1.6+i())for(let s of[-1,1]){let r=Ir(n)+s*(li+1.1+i()*.5);!Ye(Uc,n,r,.5)&&i()<.7&&e(n,r,.3+i()*.2,!1)}return t}var Is=9,jn=Ne([[16,zn.z0+1.4,0],[19,zn.z0+1.4,0],[22,zn.z0+2.2,0],[23.5,Ri,0],[21,Ri,0],[16,Ri,0],[14.6,Ri+1.2,0],[15.2,ue.z,0],[17,ue.z,0],[24,ue.z,0],[31,ue.z,.05],[37,ue.z,1.2],[45,ue.z-.5,3.4],[55,ue.z-4,6],[63,18,7.5],[64,0,Is],[58,-22,Is],[40,-38,Is],[10,-42,Is],[-20,-40,Is],[-45,-36,Is],[-62,-22,Is],[-66,0,8],[-62,18,7],[-50,ue.z-.6,5.2],[-30,ue.z,3.1],[-10,ue.z,1.4],[5,ue.z,.45],[15.5,ue.z,.02],[18,ue.z,0],[27,ue.z,0],[36,ue.z,0],[41,ue.z,0],[43,Ri+1.1,0],[41,Ri,0],[33,Ri,0],[26,Ri,0],[24.3,Ri-.4,0],[22.6,zn.z0+2.2,0],[20,zn.z0+1.4,0],[16.2,zn.z0+1.4,0]],.1),Ls=(i,t,e=0)=>{let n=1/0,s=-1;for(let r=e;r<jn.len;r+=.1){let o=jn.at(r),a=Math.hypot(o.x-i,o.z-t);if(a<1&&a<n)n=a,s=r;else if(s>=0&&a>1.5)break}if(s<0)throw new Error(`the plane loop never passes ${i},${t}`);return s},ns=(()=>{let i=Ls(15.6,ue.z),t=Ls(32,ue.z,i),e=Ls(55,ue.z-4,t),n=Ls(-30,ue.z,e),s=Ls(16,ue.z,n),r=Ls(41,ue.z,s),o=Ls(17.5,zn.z0+1.4,r);return{rollStart:i,lift:t,cruise:e,approach:n,touch:s,exit:r,gate:o}})();function Zh(i){let t=ns;return i<t.rollStart-.4?.55:i<t.lift?.6+4.2*Math.min(1,(i-t.rollStart)/(t.lift-t.rollStart)):i<t.approach?5.2:i<t.touch?5.2-1.7*(i-t.approach)/(t.touch-t.approach):i<t.exit?Math.max(.55,3.5-3.6*(i-t.touch)/(t.exit-t.touch)):.55}var Co=i=>i>ns.lift-.5&&i<ns.touch,te={x:12.6,z:-14.6,h:4.6,jib:6.2,stack:{x:10.2,z:-17.6},drop:{x:16.2,z:-16.2}},Nd=(i,t)=>Math.atan2(-(t.z-i.z),t.x-i.x);te.yawA=Nd(te,te.stack);te.rA=Math.hypot(te.stack.x-te.x,te.stack.z-te.z);te.yawB=Nd(te,te.drop);te.rB=Math.hypot(te.drop.x-te.x,te.drop.z-te.z);var Ns={x:16.2,z:-16.2,w:3,d:3,floors:4,floorH:.42},Ur={x:12,z:-12},Po={x:10.95,z:-12.95},Cr={x:13.35,z:-12.2},Rc={x:15,z:-18.55},Ds=Ne([[Cr.x,Cr.z],[16.4,-11.9],[18.25,-12.9],[18.4,-15.5],[18.3,-18.1],[17.2,-18.6],[Rc.x,Rc.z],[12.6,-18.6],[11.4,-17.6],[11.25,-15.6],[11.6,-13.4],[12.4,-12.3],[Cr.x-.4,Cr.z],[Cr.x,Cr.z]],.05),Io=(()=>{let i=1/0,t=0;for(let e=0;e<Ds.len;e+=.05){let n=Ds.at(e),s=Math.hypot(n.x-Rc.x,n.z-Rc.z);s<i&&(i=s,t=e)}return t})(),Qn={x:9.6,z0:-16.4,z1:-12.6},_e={x0:-29.5,x1:-15,z0:28,z1:33.2},Lo=(()=>{let i=[],e=(_e.z1-_e.z0)/6;for(let n=0;n<=6;n++){let s=_e.z0+e*n,r=n%2?_e.x1-.6:_e.x0+.6,o=n%2?_e.x0+.6:_e.x1-.6;i.push([r,s],[o,s])}return Ne(i,.1)})();var Uo=He(2026),zd=.16,ss={green:7,red:1.4},Do=class{constructor(){this.list=Ro.map((t,e)=>({...t,t:e*3.7%(2*(ss.green+ss.red)),changed:!0}))}step(t){let e=2*(ss.green+ss.red);for(let n of this.list){let s=this.phase(n);n.t=(n.t+t)%e,this.phase(n)!==s&&(n.changed=!0)}}phase(t){let e=ss.green,n=ss.red;return t.t<e?"h":t.t<e+n?"red":t.t<2*e+n?"v":"red"}green(t,e){let n=Xh.get(t);return n?this.phase(this.list[n.id])===e:!0}amber(t,e){let n=Xh.get(t);if(!n)return!1;let s=this.list[n.id],r=ss.green,o=ss.red;return this.phase(s)===e&&(e==="h"?s.t>r-1.5:s.t>2*r+o-1.5)}},Vv=(()=>{let i=[14168106,3105488,3050314,15658730,10134445,1844531,14715422,8007584,4175817,13193098,7031343,10208573],t=[];for(let e=0;e<34;e++)t.push({kind:e%7===3?"taxi":"car",color:e%7===3?15908888:i[e%i.length],len:.3});for(let e=0;e<5;e++)t.push({kind:"van",color:[15921902,14168106,3105488,3050314,15658730][e],len:.38});return t.push({kind:"bus",color:15906075,len:.72},{kind:"bus",color:3105488,len:.72}),t.push({kind:"garbage",color:3050314,len:.56},{kind:"police",color:1844531,len:.32},{kind:"fire",color:13116958,len:.62}),t.map((e,n)=>({id:n,...e}))})(),Jh=i=>i.turn?Ci[i.id].path:Sn[i.id].path,Dc=class{constructor(t=new Do){this.lights=t,this.cars=Vv.map(n=>({...n,seg:null,s:0,speed:0,want:0,stopped:!1,next:-1,waited:0}));let e=Sn.map(n=>n.id).sort(()=>Uo()-.5);this.cars.forEach((n,s)=>{let r=Sn[e[s%e.length]];n.seg={turn:!1,id:r.id},n.s=r.path.len*(.2+.5*Uo())-Math.floor(s/e.length)*1.2,n.s=Math.max(.4,n.s),n.want=(n.kind==="bus"||n.kind==="garbage"||n.kind==="fire"?.8:1)+Uo()*.3,this.pick(n)});for(let n=0;n<60*10;n++)this.step(1/60)}pick(t){let e=Sn[t.seg.id],n=e.turns.map(a=>Ci[a]),s=n.map(a=>Math.abs(a.angle)<.4?3:Math.abs(a.angle)<2?1.3:.15),r=Uo()*s.reduce((a,c)=>a+c,0),o=0;for(;o<n.length-1&&(r-=s[o])>0;)o++;t.next=n[o].id,t.waited=0}gapAhead(t){let e=1/0,n=Jh(t.seg),s=n.len-t.s,r=(o,a)=>{for(let c of this.cars){if(c===t||c.seg.turn!==o.turn||c.seg.id!==o.id)continue;let l=a+c.s-(o===t.seg?t.s:0)-(c.len+t.len)/2;(o!==t.seg||c.s>t.s)&&l<e&&(e=l)}};if(r(t.seg,0),t.seg.turn){let o=Ci[t.seg.id];r({turn:!1,id:o.to},s)}else{let o=Sn[t.seg.id],a=Ci[t.next],c=this.lights.green(o.to,o.group),l=this.roomOn(a.to,t),h=this.lights.amber(o.to,o.group)&&s<.15;!c&&!h||l<t.len+zd?(c&&l<t.len+zd&&t.speed<.05&&(t.waited+=1/60),e=Math.min(e,s-t.len/2-.02)):(r({turn:!0,id:a.id},s),r({turn:!1,id:a.to},s+a.path.len))}return e}roomOn(t,e){let n=1/0;for(let s of this.cars)s!==e&&(!s.seg.turn&&s.seg.id===t?n=Math.min(n,s.s-s.len/2):s.seg.turn&&Ci[s.seg.id].to===t&&(n=Math.min(n,-s.len)));return n}step(t){this.lights.step(t);for(let e of this.cars){let n=this.gapAhead(e),s=Math.max(0,(n-.02)*2.4),r=e.stopped?0:Math.min(e.want,s);e.speed+=Math.max(-4*t,Math.min(1.1*t,r-e.speed)),n<.03&&(e.speed=Math.min(e.speed,r)),e.waited>4&&this.pick(e),e.s+=e.speed*t;let o=Jh(e.seg);if(e.s>=o.len){let a=e.s-o.len;e.seg.turn?(e.seg={turn:!1,id:Ci[e.seg.id].to},this.pick(e)):e.seg={turn:!0,id:e.next},e.s=a}}}where(t){let e=Jh(t.seg),n=e.at(t.s),s=e.at(t.s+.1),r=e.at(t.s-.1);return{x:n.x,y:n.y,z:n.z,hx:n.hx,hz:n.hz,pitch:Math.atan2(s.y-r.y,Math.hypot(s.x-r.x,s.z-r.z)||.2)}}toggle(t){return t.stopped=!t.stopped,t.stopped}},Wv=[{kind:"tug",len:.7,speed:.45,off:.75},{kind:"speed",len:.55,speed:1.4,off:.55},{kind:"sail",len:.6,speed:.35,off:.9},{kind:"ferry",len:1.1,speed:.4,off:.6},{kind:"speed",len:.55,speed:1.2,off:.5},{kind:"sail",len:.6,speed:.3,off:.85},{kind:"tug",len:.7,speed:.5,off:.7},...Array.from({length:9},(i,t)=>({kind:"kayak",len:.28,speed:.22+t%3*.03,off:1.2+t%3*.1,color:[15884827,15908888,3122136,14168106,4177754,15884827,13193098,15908888,3122136][t]}))].map((i,t)=>({id:t,...i})),Nc=class{constructor(){this.lanes=new Map;let t=(e,n)=>{let s=`${e}:${n}`;return this.lanes.has(s)||this.lanes.set(s,Rd(e,n)),this.lanes.get(s)};this.boats=Wv.map((e,n)=>{let s=n%2?-1:1,r=t(s,e.off),o=t(-s,e.off),a=e.kind==="kayak"?Math.floor((n-7)/3):-1,c=e.kind==="kayak"?(n-7)%3:0,l=e.kind==="kayak"?r.len*(.25+a*.22)-c*.55:r.len*(n*.37%1);return{...e,dir:s,path:r,back:o,s:l,v:0,stopped:!1,paddle:Uo()*6}});for(let e=0;e<60*5;e++)this.step(1/60)}step(t){for(let e of this.boats){let n=1/0;for(let r of this.boats)r!==e&&r.path===e.path&&r.s>e.s&&(n=Math.min(n,r.s-e.s-(r.len+e.len)/2));let s=e.stopped?0:Math.min(e.speed,Math.max(0,(n-.15)*1.5));e.v+=Math.max(-.5*t,Math.min(.35*t,s-e.v)),e.s+=e.v*t,!e.stopped&&e.v>.02&&(e.paddle+=t*5.5*(e.v/e.speed)),e.s>e.path.len&&(e.s-=e.path.len,[e.path,e.back]=[e.back,e.path],e.dir=-e.dir)}}where(t){let e=t.path.at(t.s);return{x:e.x,y:Lr,z:e.z,hx:e.hx,hz:e.hz}}toggle(t){return t.stopped=!t.stopped,t.stopped}};var zc=class{constructor(){let t=jn.len,e=ns;this.planes=[{id:0,s:e.gate-.2,wait:3,color:3105488},{id:1,s:e.cruise+60,wait:0,color:14168106},{id:2,s:e.approach+40,wait:0,color:3050314}].map(n=>({...n,v:Zh(n.s),stopped:!1,waggle:0,len:2})),this.len=t;for(let n=0;n<60*3;n++)this.step(1/60)}ahead(t){let e=1/0;for(let n of this.planes){if(n===t||Co(n.s))continue;let s=n.s-t.s;s<0&&(s+=this.len),e=Math.min(e,s-n.len)}return e}step(t){let e=ns;for(let n of this.planes){n.waggle=Math.max(0,n.waggle-t);let s=Co(n.s);if(n.wait>0){n.stopped||(n.wait-=t),n.v=0;continue}let r=Zh(n.s);if(!s){n.stopped&&(r=0);let c=this.ahead(n);r=Math.min(r,Math.max(0,(c-.6)*.8)),n.s<e.rollStart&&n.s>e.rollStart-3&&this.planes.some(h=>h!==n&&(h.s>e.approach+30&&h.s<e.exit||h.s>e.rollStart&&h.s<e.lift))&&(r=Math.min(r,Math.max(0,(e.rollStart-.8-n.s)*1.2)))}let o=s?1.2:n.s>e.touch&&n.s<e.exit?1.6:.7;n.v+=Math.max(-o*t,Math.min((n.s>e.rollStart&&n.s<e.lift?.9:.5)*t,r-n.v)),r===0&&n.v<.02&&(n.v=0);let a=n.s;n.s+=Math.max(0,n.v)*t,a<e.gate&&n.s>=e.gate&&(n.wait=9,n.v=0),n.s>=this.len&&(n.s-=this.len)}}where(t){let e=jn.at(t.s),n=jn.at(t.s+1.2),s=jn.at(Math.max(0,t.s-1.2)),r=Math.atan2(-e.hz,e.hx),a=Math.atan2(-n.hz,n.hx)-r;a>Math.PI&&(a-=2*Math.PI),a<-Math.PI&&(a+=2*Math.PI);let c=Co(t.s);return{x:e.x,y:e.y,z:e.z,yaw:r,pitch:Math.atan2(n.y-s.y,2.4),roll:(c?Math.max(-.6,Math.min(.6,-a*2.2)):0)+Math.sin(t.waggle*12)*t.waggle*.5,flying:c}}toggle(t){return Co(t.s)?(t.waggle=1.4,t.stopped=!1,"waggle"):(t.stopped=!t.stopped,t.stopped?"hold":"go")}},Oc=class{constructor(){this.crane={t:0,stopped:!1,yaw:te.yawA,trolley:te.rA,hook:1,carrying:!1,swing:0,floors:Ns.floors-1},this.digger={t:0,stopped:!1,yaw:0,boom:.5,stick:-1.2,bucket:0,full:!1,loads:0},this.truck={s:0,v:0,stopped:!1,wait:0,tip:-1,load:0},this.dozer={z:Qn.z0,dir:1,v:0,stopped:!1,blade:0}}step(t){let e=this.crane;if(!e.stopped){e.t+=t;let a=26,c=e.t%a/a,l=te.yawA,h=te.yawB,u=.6,f=te.h-.42,d=(m,p,v)=>m+(p-m)*(v*v*(3-2*v)),g=(m,p)=>Math.max(0,Math.min(1,(c-m)/(p-m)));e.yaw=c<.12?l:c<.4?d(l,h,g(.12,.4)):c<.62?h:c<.9?d(h,l,g(.62,.9)):l,e.trolley=c<.12?te.rA:c<.4?d(te.rA,te.rB,g(.12,.4)):c<.62?te.rB:c<.9?d(te.rB,te.rA,g(.62,.9)):te.rA;let x=c<.04?d(u,f,g(0,.04)):c<.08?f:c<.13?d(f,u,g(.08,.13)):c<.44?u:c<.5?d(u,te.h-Ns.floorH*(e.floors+1)-.25,g(.44,.5)):c<.56?te.h-Ns.floorH*(e.floors+1)-.25:c<.62?d(te.h-Ns.floorH*(e.floors+1)-.25,u,g(.56,.62)):u;e.hook=x,e.carrying=c>.08&&c<.53,e.swing+=t}let n=this.digger,s=this.truck,r=s.wait>0&&s.tip<0;if(!n.stopped){let c=n.t%9/9;c>.45&&c<.5&&!r?c=.45:n.t+=t,c=n.t%9/9;let l=(d,g,x)=>d+(g-d)*(Math.max(0,Math.min(1,x))**2*(3-2*Math.max(0,Math.min(1,x)))),h=2.35,u=.25;n.yaw=c<.25?h:c<.5?l(h,u,(c-.25)/.25):c<.7?u:l(u,h,(c-.7)/.3),n.boom=c<.12?l(.55,-.15,c/.12):c<.25?l(-.15,.6,(c-.12)/.13):c<.55?.6:c<.7?.45:l(.45,.55,(c-.7)/.3),n.stick=c<.12?l(-1,-1.9,c/.12):c<.25?l(-1.9,-1.4,(c-.12)/.13):c<.55?-1.4:c<.65?l(-1.4,-.7,(c-.55)/.1):l(-.7,-1,(c-.65)/.35),n.bucket=c<.12?l(.3,-1.2,c/.12):c<.55?-1.2:c<.62?l(-1.2,1.3,(c-.55)/.07):l(1.3,.3,(c-.62)/.38);let f=n.full;n.full=c>.1&&c<.6,f&&!n.full&&r&&(s.load++,n.loads++)}if(s.stopped)s.v=0;else if(s.tip>=0)s.tip+=t,s.tip>4&&(s.tip=-1,s.load=0);else if(s.wait>0)s.load>=3&&(s.wait=0);else{s.v+=Math.max(-1*t,Math.min(.5*t,.5-s.v));let c=s.s;s.s+=s.v*t,c<Io&&s.s>=Io&&s.load>0&&(s.tip=0,s.v=0),s.s>=Ds.len&&(s.s=0,s.wait=1,s.v=0,s.load=0)}let o=this.dozer;if(o.stopped)o.v=0;else{let a=o.dir>0?.35:.45;o.v+=Math.max(-.8*t,Math.min(.6*t,a-o.v)),o.z+=o.dir*o.v*t,o.z>Qn.z1&&(o.dir=-1,o.v=0),o.z<Qn.z0&&(o.dir=1,o.v=0),o.blade=o.dir>0?0:.08}}truckPlace(){let t=Ds.at(this.truck.s);return{x:t.x,z:t.z,hx:t.hx,hz:t.hz}}toggle(t){let e=this[t];return e.stopped=!e.stopped,e.stopped}};var Fc=class{constructor(){this.s=Lo.len*.3,this.dir=1,this.v=0,this.stopped=!1}step(t){let e=this.stopped?0:.3;this.v+=Math.max(-.6*t,Math.min(.3*t,e-this.v)),this.s+=this.dir*this.v*t,this.s>Lo.len&&(this.s=Lo.len,this.dir=-1),this.s<0&&(this.s=0,this.dir=1)}where(){let t=Lo.at(this.s);return{x:t.x,z:t.z,hx:t.hx*this.dir,hz:t.hz*this.dir}}toggle(){return this.stopped=!this.stopped,this.stopped}};var se=i=>$e(i.map(t=>(t=t.index?t.toNonIndexed():t,t.attributes.uv&&t.deleteAttribute("uv"),t.attributes.normal||t.computeVertexNormals(),t))),on=2240572,os=1447963,rn=16053488,Nr=(i,t,e=.034,n=.08,s=null)=>(s||[i/2-n,-i/2+n]).flatMap(r=>[t/2-.012,-t/2+.012].map(o=>Wt(e,.026,r,e,o,os,"z",8)));function Od(){return se([L(.3,.06,.145,0,.022,0,16777215),...Nr(.3,.145),L(.15,.052,.145-.02,-.015,.08,0,on),L(.125,.008,.145-.03,-.02,.13,0,16777215),L(.008,.016,.03,.3/2,.05,.045,16774848),L(.008,.016,.03,.3/2,.05,-.045,16774848)])}function Fd(){return se([L(.38,.06,.15,0,.022,0,16777215),...Nr(.38,.15),L(.28,.085,.15-.01,-.045,.08,0,16777215),L(.06,.05,.15-.02,.115,.085,0,on,{rz:-.4})])}function Bd(i){return se([L(.72,.13,.17,0,.025,0,i),L(.72-.06,.045,.17+.004,-.01,.09,0,on),L(.012,.07,.17-.03,.72/2,.07,0,on),L(.72-.02,.012,.17-.01,0,.155,0,rn),L(.14,.02,.09,-.15,.167,0,12106944),...Nr(.72,.17,.036,.12)])}function kd(){return se([L(.56,.035,.16,0,.03,0,2764080),L(.14,.12,.16,.21,.05,0,rn),L(.012,.05,.14,.282,.1,0,on),L(.34,.16,.165,-.05,.06,0,3050314),L(.08,.13,.165,-.25,.05,0,2519100),L(.3,.01,.168,-.05,.13,0,15908888),...Nr(.56,.16,.038,.08,[.2,-.12,-.2])])}function Hd(){return se([L(.32,.06,.15,0,.022,0,rn),L(.16,.061,.15+.002,-.02,.022,0,1844531),...Nr(.32,.15),L(.15,.052,.15-.02,-.015,.08,0,on),L(.125,.008,.15-.03,-.02,.13,0,rn)])}var Gd=()=>se([L(.03,.02,.05,0,0,.03,16719904),L(.03,.02,.05,0,0,-.03,2117887)]);function Vd(){return se([L(.62,.04,.17,0,.03,0,2764080),L(.16,.13,.17,.22,.05,0,13116958),L(.012,.06,.15,.302,.11,0,on),L(.44,.12,.17,-.08,.05,0,13116958),L(.44,.01,.172,-.08,.12,0,rn),L(.5,.02,.06,-.04,.18,0,12633288),...[-.25,-.15,-.05,.05,.15].map(i=>L(.008,.02,.06,i,.2,0,12633288)),L(.03,.02,.08,.22,.185,0,16724016),...Nr(.62,.17,.038,.09)])}function Dr(i,t,e,n,s=11901560){let r=new ai,o=-i/2,a=i/2;r.moveTo(o,-t/2),r.lineTo(a-i*.25,-t/2),r.quadraticCurveTo(a-i*.05,-t*.4,a,0),r.quadraticCurveTo(a-i*.05,t*.4,a-i*.25,t/2),r.lineTo(o,t/2),r.closePath();let c=new $i(r,{depth:e,bevelEnabled:!1});c.rotateX(-Math.PI/2),c.translate(0,-.03,0);let l=new yr(r);return l.rotateX(-Math.PI/2),l.translate(0,e-.03+.001,0),[ae(c,n),ae(l,s)]}function Wd(i){if(i==="tug")return se([...Dr(.7,.24,.08,13116958,3816768),L(.68,.02,.25,-.01,.035,0,1842204),L(.26,.12,.17,-.02,.05,0,rn),L(.14,.08,.15,.02,.17,0,rn),L(.145,.03,.155,.02,.2,0,on),Wt(.03,.12,-.12,.23,0,15906075,"y",8),L(.03,.02,.031,-.12,.29,0,1842204)]);if(i==="speed")return se([...Dr(.55,.18,.06,rn,14207144),L(.5,.012,.185,-.02,.025,0,3105488),L(.04,.05,.16,.06,.03,0,on,{rz:.5}),L(.14,.03,.12,-.08,.03,0,14168106),L(.05,.06,.05,-.27,0,0,2764080)]);if(i==="ferry")return se([...Dr(1.1,.34,.09,rn,8028038),L(1.05,.02,.35,-.02,.04,0,3105488),L(.7,.12,.28,-.05,.06,0,rn),L(.68,.04,.285,-.05,.12,0,on),L(.3,.1,.22,0,.18,0,rn),L(.31,.03,.225,0,.22,0,on),Wt(.035,.12,-.2,.25,0,15906075,"y",8)]);if(i==="sail"){let t=new xe;t.setAttribute("position",new Qt([.06,.08,0,.06,.62,0,-.24,.08,0,.06,.08,0,-.24,.08,0,.06,.62,0],3)),t.computeVertexNormals();let e=new xe;return e.setAttribute("position",new Qt([.07,.56,0,.07,.08,0,.27,.06,0,.07,.56,0,.27,.06,0,.07,.08,0],3)),e.computeVertexNormals(),se([...Dr(.6,.18,.06,1849962,14207144),Wt(.008,.6,.06,.34,0,14737632,"y",5),ae(t,16448244),ae(e,16050384),L(.12,.03,.1,-.12,.03,0,rn)])}return se([...Dr(.66,.16,.06,rn)])}var Xd=()=>se([...Dr(.28,.06,.03,16777215,16777215),L(.05,.012,.045,0,0,0,2764080)]),Yd=()=>se([L(.035,.05,.04,-.002,.005,0,15908888),ae(new Zn(.018,8,6).translate(0,.075,0),15250570),ae(new Zn(.02,8,4,0,Math.PI*2,0,Math.PI/2).translate(0,.08,0),14168106)]),qd=()=>se([L(.006,.006,.17,0,-.003,0,3816768),L(.02,.004,.03,0,-.002,.085,15908888),L(.02,.004,.03,0,-.002,-.085,15908888)]);function Zd(i){let n=new pn(.12,.12,1.44,12);n.rotateZ(Math.PI/2);let s=new Zn(.12,12,8,0,Math.PI*2,0,Math.PI/2);s.rotateZ(-Math.PI/2),s.scale(2.2,1,1),s.translate(2*.36,0,0);let r=new pn(.12,.12*.25,2*.26,12);r.rotateZ(Math.PI/2),r.translate(-2*.36-2*.13,.04,0);let o=(h,u,f,d,g=.25,x=.02,m=14212320)=>{let p=new ai;p.moveTo(0,0),p.lineTo(-g,h),p.lineTo(-g-u*.45,h),p.lineTo(-u,0),p.closePath();let v=[];for(let _ of[1,-1]){let S=new $i(p,{depth:x,bevelEnabled:!1});S.rotateX(_*Math.PI/2),S.translate(f,d,0),v.push(ae(S,m))}return v},a=new ai;a.moveTo(0,0),a.lineTo(-.22,.42),a.lineTo(-.36,.42),a.lineTo(-.38,0),a.closePath();let c=new $i(a,{depth:.02,bevelEnabled:!1});c.translate(-2*.36,.05,-.01);let l=se([ae(n.toNonIndexed(),rn),ae(s.toNonIndexed(),rn),ae(r.toNonIndexed(),rn),...o(.95,.42,.18,-.04,.32),...o(.34,.2,-2*.42,.06,.12,.014),ae(c,i),L(2*.7,.03,2*.12+.004,-.02,-.02,0,i),L(2*.62,.025,2*.12+.006,0,.03,0,2766144),L(.06,.04,2*.12-.02,2*.38,.03,0,on),Wt(.055,.24,.08,-.1,.36,i,"x",10),Wt(.055,.24,.08,-.1,-.36,i,"x",10),Wt(.02,.1,.5,-.14,0,os,"y",6),Wt(.025,.1,-.05,-.14,.1,os,"y",6),Wt(.025,.1,-.05,-.14,-.1,os,"y",6)]);return l.translate(0,.19,0),l}var ti=15906075,rs=14260754,No=2764080;function Jd(){let i=[];for(let[s,r]of[[.32/2,.32/2],[-.32/2,.32/2],[.32/2,-.32/2],[-.32/2,-.32/2]])i.push(L(.04,4.6,.04,s,0,r,ti));for(let s=.3;s<4.6;s+=.4)i.push(L(.32,.03,.03,0,s,.32/2,rs),L(.32,.03,.03,0,s,-.32/2,rs),L(.03,.03,.32,.32/2,s,0,rs),L(.03,.03,.32,-.32/2,s,0,rs));i.push(L(.9,.12,.9,0,0,0,9079428));let n=[L(6.4,.16,.22,3,0,0,ti),L(6.4,.03,.06,3,.16,0,rs),L(2,.14,.24,-1,0,0,ti),L(.5,.35,.38,-1.7,-.2,0,9079428),L(.36,.3,.3,.32,-.32,.18,ti),L(.2,.16,.304,.4,-.22,.18,on),L(.12,.9,.12,0,.12,0,ti),L(4,.012,.012,1.95,.6,0,5593438,{rz:-.12}),L(2.2,.012,.012,-.95,.55,0,5593438,{rz:.35})];return{mast:se(i),jib:se(n),trolley:se([L(.24,.08,.26,0,-.08,0,No)]),cable:se([L(.012,1,.012,0,-1,0,1842204)]),hook:se([L(.08,.1,.08,0,-.1,0,ti),L(.02,.06,.02,0,-.16,0,No)]),load:se([L(.7,.05,.08,0,-.32,.06,12076586),L(.7,.05,.08,0,-.32,-.06,12076586),L(.7,.05,.08,0,-.27,0,12076586),L(.012,.13,.012,.2,-.2,0,1842204,{rz:.5}),L(.012,.13,.012,-.2,-.2,0,1842204,{rz:-.5})])}}function $d(){let i=se([L(.7,.12,.16,0,0,.2,2764080),L(.7,.12,.16,0,0,-.2,2764080),L(.42,.08,.3,0,.06,0,3816768)]),t=se([L(.6,.18,.46,-.06,.14,0,ti),L(.22,.2,.2,.14,.32,.12,ti),L(.2,.12,.205,.15,.36,.12,on),L(.2,.14,.42,-.3,.16,0,rs),Wt(.02,.12,-.18,.38,-.12,No,"y",6)]),e=se([L(.72,.09,.08,.36,-.045,0,ti)]),n=se([L(.56,.07,.06,.28,-.035,0,rs)]),s=se([L(.12,.14,.16,.04,-.14,0,No),L(.16,.02,.16,.08,-.16,0,5593438)]),r=se([ae(new Zn(.08,6,4).scale(1,.6,1).translate(.05,-.04,0).toNonIndexed(),8018492)]);return{tracks:i,house:t,boom:e,stick:n,bucket:s,dirt:r}}function Kd(){return se([L(.6,.12,.14,0,0,.17,2764080),L(.6,.12,.14,0,0,-.17,2764080),L(.5,.18,.3,-.02,.1,0,ti),L(.22,.2,.26,-.12,.28,0,ti),L(.2,.12,.265,-.12,.33,0,on),L(.06,.24,.62,.38,0,0,rs),Wt(.02,.15,.12,.33,.08,No,"y",6)])}function jd(){return se([L(.3,.1,.11,.06,.07,0,3115566),L(.04,.07,.112,.21,.08,0,2764080),L(.16,.2,.15,-.1,.1,0,3115566),L(.162,.12,.152,-.1,.18,0,on),L(.19,.014,.18,-.1,.3,0,3115566),Wt(.015,.08,.1,.2,.03,2764080,"y",6),Wt(.085,.05,-.12,.085,.1,os,"z",12),Wt(.085,.05,-.12,.085,-.1,os,"z",12),Wt(.05,.052,-.12,.085,.1,15908888,"z",10),Wt(.05,.052,-.12,.085,-.1,15908888,"z",10),Wt(.05,.04,.15,.05,.075,os,"z",10),Wt(.05,.04,.15,.05,-.075,os,"z",10),Wt(.028,.042,.15,.05,.075,15908888,"z",8),Wt(.028,.042,.15,.05,-.075,15908888,"z",8),L(.1,.03,.34,-.3,.02,0,9080724)])}function Qd(i){let{w:t,d:e,floors:n}=i,s=.3*n+.08,r=[L(e,s,t,0,0,0,i.body)],o=new xe,a=.24,c=e/2+.04,l=t/2+.05,h=[[-c,s,-l],[c,s,-l],[0,s+a,-l],[-c,s,l],[c,s,l],[0,s+a,l]],u=(f,d,g)=>[...h[f],...h[d],...h[g]];o.setAttribute("position",new Qt([...u(0,2,1),...u(3,4,5),...u(1,2,5),...u(1,5,4),...u(0,3,5),...u(0,5,2)],3)),o.computeVertexNormals(),r.push(ae(o,i.roof)),r.push(L(.01,.15,.08,e/2,0,0,7031344));for(let f=0;f<n;f++)for(let d of[-t*.3,t*.3])r.push(L(.01,.09,.1,e/2,.1+f*.3,d,9418960));return i.garage&&r.push(L(e*.8,.2,.3,-.04,0,t/2+.15,i.body),L(e*.8+.04,.03,.34,-.04,.2,t/2+.15,i.roof),L(.01,.15,.24,e*.36,0,t/2+.15,15263970)),se(r)}function tp(i){let t=new dn(i.w,i.h,i.d);t.translate(i.x,i.h/2,i.z);let e=t.attributes.uv,n=t.attributes.normal;for(let r=0;r<e.count;r++){let o=Math.abs(n.getY(r)),a=Math.abs(n.getX(r));if(o>.5){e.setXY(r,.02,.02);continue}e.setXY(r,e.getX(r)*(a>.5?i.d:i.w)/.25,e.getY(r)*i.h/.3)}let s=[ae(t,i.color)];if(i.top){let r=ae(new dn(i.w*.4,.25,i.d*.4).translate(i.x,i.h+.125,i.z),9080724);r.attributes.uv.array.fill(.02),s.push(r)}return s}var he=null,ui=null,$h=!1,Bc=null;function zs(){if(he){he.state==="suspended"&&he.resume();return}let i=globalThis.AudioContext||globalThis.webkitAudioContext;if(!i)return;he=new i,ui=he.createGain(),ui.gain.value=$h?0:.85,ui.connect(he.destination),Bc=he.createBuffer(1,he.sampleRate*2,he.sampleRate);let t=Bc.getChannelData(0);for(let r=0;r<t.length;r++)t[r]=Math.random()*2-1;let e=he.createBufferSource(),n=he.createBiquadFilter(),s=he.createGain();e.buffer=Bc,e.loop=!0,n.type="lowpass",n.frequency.value=220,s.gain.value=.035,e.connect(n).connect(s).connect(ui),e.start()}function Kh(i){$h=i,ui&&(ui.gain.value=i?0:.85)}var kc=()=>$h;function ve(i,t,e,n=.2,s="triangle",r=i,o=.015){if(!he)return;let a=he.createOscillator(),c=he.createGain(),l=he.currentTime+t;a.type=s,a.frequency.setValueAtTime(i,l),a.frequency.exponentialRampToValueAtTime(r,l+e),c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(n,l+o),c.gain.exponentialRampToValueAtTime(.001,l+e),a.connect(c).connect(ui),a.start(l),a.stop(l+e+.05)}function as(i,t,e,n,s="sawtooth",r=1400){if(!he)return;let o=he.currentTime+t,a=he.createGain(),c=he.createBiquadFilter();c.type="lowpass",c.frequency.value=r,c.Q.value=.7,a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(n,o+.06),a.gain.setValueAtTime(n,o+e-.12),a.gain.linearRampToValueAtTime(0,o+e),c.connect(a).connect(ui);for(let l of i){let h=he.createOscillator();h.type=s,h.frequency.setValueAtTime(l*.97,o),h.frequency.linearRampToValueAtTime(l,o+.08),h.connect(c),h.start(o),h.stop(o+e+.05)}}function Pe(i,t,e,n,s=1,r=n,o="bandpass"){if(!he)return;let a=he.createBufferSource(),c=he.createBiquadFilter(),l=he.createGain(),h=he.currentTime+i;a.buffer=Bc,a.loop=!0,c.type=o,c.Q.value=s,c.frequency.setValueAtTime(n,h),c.frequency.exponentialRampToValueAtTime(r,h+t),l.gain.setValueAtTime(0,h),l.gain.linearRampToValueAtTime(e,h+.01),l.gain.exponentialRampToValueAtTime(.001,h+t),a.connect(c).connect(l).connect(ui),a.start(h,Math.random()),a.stop(h+t+.05)}var ep=()=>{ve(520,0,.09,.12,"sine",900)};function np(){let i=[311,370,415,494,622];as(i,0,.9,.06),as(i,1,.35,.06),as(i,1.45,1.1,.06),Pe(0,2.6,.02,300,.5,300,"lowpass")}function ip(){for(let i=0;i<6;i++)ve(1180,i*.42,.6,.11,"sine"),ve(1180*2.76,i*.42,.25,.04,"sine");for(let i=0;i<8;i++)Pe(.4+i*.32,.18,.12,700,1.2,300)}var zo=(i=1)=>{for(let t of[0,.2])ve(440*i,t,.15,.09,"square"),ve(554*i,t,.15,.07,"square")},Hc=()=>{as([155,185,233],0,.75,.08,"sawtooth",900)};function Oo(){for(let i=0;i<4;i++)ve(1050,i*.45,.25,.08,"square");Pe(.6,1.4,.18,500,.7,150,"lowpass");for(let i=0;i<10;i++)Pe(.7+i*.1+Math.random()*.05,.08,.1,600+Math.random()*900,3)}function sp(){as([294,349,440],0,.5,.07,"triangle",2200),as([294,349,440],.65,.8,.07,"triangle",2200),Pe(.2,1.6,.1,900,.6,300,"lowpass")}function rp(){for(let i=0;i<7;i++)Pe(i*.07,.18,.12,3500+Math.random()*2500,1.5);for(let i=0;i<3;i++)ve(2600+i*300,.25+i*.13,.09,.06,"sine",4200)}var op=()=>{ve(300,0,.18,.15,"sine",900),Pe(.02,.25,.06,1200,1,500)},ap=()=>{Pe(0,.05,.08,1800,2)};function Os(i=!1){ve(i?1500:2100,0,i?.9:.35,.035,"sine",i?1250:1800,.05),Pe(i?.5:.15,i?.9:.4,i?.09:.06,2500,.5,1200,"highpass")}var cp=(i=1)=>{ve(392*i,0,.28,.09,"square"),ve(494*i,0,.28,.07,"square")},lp=()=>{Pe(0,.7,.14,3e3,.4,1500,"highpass")};function hp(i=2){for(let t=0;t<i;t++)ve(960,t*.7,.35,.07,"sawtooth",960),ve(720,t*.7+.35,.35,.07,"sawtooth",720)}function up(){ve(500,0,1,.07,"sawtooth",1100),ve(1100,1,.9,.07,"sawtooth",500),as([110,139,165],.1,.6,.08,"sawtooth",700)}function jh(){as([98,123,147],0,1.3,.1,"sawtooth",600),Pe(0,1.3,.03,200,.5,200,"lowpass")}function fp(){if(!he)return;let i=he.createOscillator(),t=he.createBiquadFilter(),e=he.createGain(),n=he.currentTime;i.type="sawtooth",i.frequency.setValueAtTime(70,n),i.frequency.exponentialRampToValueAtTime(190,n+.5),i.frequency.exponentialRampToValueAtTime(120,n+1.2),t.type="lowpass",t.frequency.value=900,e.gain.setValueAtTime(0,n),e.gain.linearRampToValueAtTime(.09,n+.05),e.gain.exponentialRampToValueAtTime(.001,n+1.3),i.connect(t).connect(e).connect(ui),i.start(n),i.stop(n+1.4),Pe(.1,1.2,.08,800,.6,400,"lowpass")}var dp=()=>{for(let i=0;i<2;i++)ve(1568,i*.35,.8,.09,"sine"),ve(1568*2.4,i*.35,.3,.03,"sine")},pp=()=>{Pe(0,.35,.16,1800,.6,600),Pe(.4,.3,.12,2200,.6,700),ve(260,.02,.12,.06,"sine",700)};function mp(){Pe(0,.12,.05,2500,1),ve(1200,.14,.08,.06,"square"),ve(900,.24,.08,.06,"square"),Pe(.3,1.4,.07,1800,.5,300,"bandpass")}function gp(){ve(300,0,1.6,.04,"sawtooth",1400,.4),Pe(.2,2.2,.12,400,.4,2200,"bandpass")}function xp(){Pe(0,2.4,.16,300,.4,900,"lowpass"),Pe(.3,1.8,.05,3e3,.5,1500,"bandpass")}function _p(){ve(220,0,.3,.12,"square",180),ve(660,0,.15,.06,"triangle",500),Pe(0,.2,.1,1500,2)}function yp(){for(let i=0;i<8;i++)Pe(i*.07,.04,.12,2500,3)}function vp(){Pe(0,.9,.12,1200,.8,3200,"bandpass"),ve(90,0,.9,.06,"sawtooth",70)}function Mp(){for(let i=0;i<10;i++)ve(55+i%2*6,i*.09,.08,.1,"sawtooth",50)}function bp(){for(let i=0;i<8;i++)ve(85,i*.16,.08,.13,"square",60),Pe(i*.16,.05,.06,500,1)}var Vc=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Xv=(i,t)=>Math.sin(i*1.7+Math.sin(t*2.3))*.5+Math.sin(t*3.1+i*.7)*.3+Math.sin(i*7.3-t*5.9)*.2,Me=i=>new Vt(i),Gc=(i,t)=>Math.atan2(-t,i);function zr(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Zi(s);return r.colorSpace=Ae,r.anisotropy=4,n&&(r.wrapS=r.wrapT=Ms),r}function Fo(i,t,e=0,n=0,s=i.len,r=.25){let o=[],a=[],c=[],l=Math.max(2,Math.ceil((s-n)/r));for(let u=0;u<=l;u++){let f=n+(s-n)*u/l,d=i.at(f),g=-d.hz,x=d.hx;if(o.push(d.x+g*t/2,d.y+e,d.z+x*t/2,d.x-g*t/2,d.y+e,d.z-x*t/2),a.push(0,f,1,f),u<l){let m=u*2;c.push(m,m+2,m+1,m+1,m+2,m+3)}}let h=new xe;if(h.setAttribute("position",new Qt(o,3)),h.setAttribute("uv",new Qt(a,2)),h.setIndex(c),h.computeVertexNormals(),h.attributes.normal.getY(0)<0){for(let u=0;u<c.length;u+=3){let f=c[u+1];c[u+1]=c[u+2],c[u+2]=f}h.setIndex(c),h.computeVertexNormals()}return h.toNonIndexed()}var Qh=(i,t,e,n,s,r=null)=>{let o=new qn(e-i,n-t);return o.rotateX(-Math.PI/2),o.translate((i+e)/2,s,(t+n)/2),r&&o.attributes.uv.array.fill(r),o.toNonIndexed()};function Bo(i,t,e){let n=Math.max(Mt.x0,Math.min(Mt.x1,i)),s=Math.max(Mt.z0,Math.min(Mt.z1,t)),r=Math.hypot(i-n,t-s);if(r===0)return Math.max(0,e(i,t));let o=Math.max(0,e(n,s)),a=Vc(0,3.5,r);return o*(1-a)+a*Id(i,t)}function Sp(i,{quality:t,terrain:e}){let n={ground:[],water:[],trees:[]},s=[],r=(T,W=!0,D=!0)=>(T.castShadow=W,T.receiveShadow=D,T.matrixAutoUpdate=!1,T.updateMatrix(),i.add(T),s.push(T),T),o=(T={})=>new De({vertexColors:!0,...T});{let Ct=t>0?.9:1.2,Tt=Math.round(160/Ct),Ut=Math.round(122/Ct),M=new qn(160,122,Tt,Ut);M.rotateX(-Math.PI/2),M.translate(0/2,0,2/2);let C=M.attributes.position,k=new Float32Array(C.count*3),H=new Vt,G=new Vt,dt=Me(6265402),Dt=Me(8829006),Ot=Me(10134106),kt=Me(7646533),$t=Me(11775910),Xt=Me(10657429),qt=Me(10517590),ge=Me(8018492),cn=Me(4155948),Oe=Me(14207392),Fn=Me(4151898),Ee=Me(5668922),ne=Me(7229492),Ko=Me(9420618),we=Me(9417562);for(let Bn=0;Bn<C.count;Bn++){let Ie=C.getX(Bn),Fe=C.getZ(Bn),Le=Xv(Ie*.6,Fe*.6),An=Ie>Mt.x0&&Ie<Mt.x1&&Fe>Mt.z0&&Fe<Mt.z1?-.3:Bo(Ie,Fe,e);C.setY(Bn,An),H.copy(dt).lerp(Dt,.5+.5*Le),Le>.55&&H.lerp(Ot,(Le-.55)*1.2),(Ye(Ic,Ie,Fe,.5)||Ye(Lc,Ie,Fe,.5)||Fe>21&&Fe<34&&Ie<8&&Ie>-48)&&H.lerp(kt,.6),Ye(Yh,Ie,Fe,.6)&&H.copy($t).lerp(Xt,.5+.5*Math.sin(Ie*3)*Math.sin(Fe*3)),Ye(Ge,Ie,Fe,.2)&&H.copy(qt).lerp(ge,.5+.5*Le),Ye(En,Ie,Fe,-1)&&H.lerp(cn,Vc(0,3,Math.min(Ie-En.x0,En.z1-Fe))),Ye(Uc,Ie,Fe)&&H.copy(we).lerp(Dt,.3+.3*Le),Ye(_e,Ie,Fe,.3)&&H.copy(ne),An>.4&&H.lerp(Ee,Vc(.4,2.5,An)*.7);let Hs=Math.abs(Fe-Ir(Ie));Hs<li+.9&&H.lerp(Oe,1-Vc(li+.3,li+.9,Hs)),An<Lr&&H.copy(Fn),k[Bn*3]=H.r,k[Bn*3+1]=H.g,k[Bn*3+2]=H.b}M.setAttribute("color",new Ue(k,3)),M.computeVertexNormals();let ii=r(new Nt(M,o()),!1,!0);ii.name="city-ground",n.ground.push(ii)}let a=zr(256,256,(T,W,D)=>{T.fillStyle="#ffffff",T.fillRect(0,0,W,D);let $=He(4);T.strokeStyle="rgba(30,60,80,0.16)",T.lineWidth=2;for(let Ct=0;Ct<60;Ct++){let Tt=$()*W,Ut=$()*D,M=15+$()*40;T.beginPath(),T.moveTo(Tt,Ut),T.quadraticCurveTo(Tt+M/2,Ut+3,Tt+M,Ut),T.stroke()}T.strokeStyle="rgba(255,255,255,0.4)";for(let Ct=0;Ct<40;Ct++){let Tt=$()*W,Ut=$()*D,M=8+$()*30;T.beginPath(),T.moveTo(Tt,Ut),T.lineTo(Tt+M,Ut+1),T.stroke()}});{let T=Fo(Pr,li*2+1.4,Lr,0,Pr.len,.5),W=T.attributes.uv;for(let $=0;$<W.count;$++)W.setXY($,W.getX($)*1.2,W.getY($)/4);let D=r(new Nt(T,new xn({map:a,color:4884136,roughness:.2,metalness:.05,transparent:!0,opacity:.92})),!1,!0);D.name="river",n.water.push(D)}let c=zr(64,128,(T,W,D)=>{T.fillStyle="#55585c",T.fillRect(0,0,W,D);let $=He(3);for(let Ct=0;Ct<900;Ct++)T.fillStyle=["#4b4e52","#606366","#5a5d61"][Math.floor($()*3)],T.fillRect($()*W,$()*D,1.5,1.5);T.fillStyle="#ecece6",T.fillRect(3,0,2,D),T.fillRect(W-5,0,2,D),T.fillStyle="#e8c840",T.fillRect(W/2-1,0,2,D/2)});c.anisotropy=8;let l=new De({map:c,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});{let T=[];for(let D of Pc)T.push(Fo(Ne(D.pts),wn,.012,0,void 0,.5));for(let D of Cd)T.push(Qh(D.x-wn/2-.02,D.z-wn/2-.02,D.x+wn/2+.02,D.z+wn/2+.02,.016,.3));let W=r(new Nt(Tr(T),l),!1,!0);W.name="streets",n.ground.push(W)}{let T=[];for(let W of Pc){let D=W.pts,$=(D[0][0]+D[D.length-1][0])/2,Ct=(D[0][1]+D[D.length-1][1])/2;if(!(Ye(Yh,$,Ct,.5)||Ye(Ic,$,Ct,.5)||Ye(Lc,$,Ct,.5))||D.some(Ut=>Ut[2]>0))continue;let Tt=Ne(D);for(let Ut of[-1,1])T.push(ae(Fo(Tt.shifted(Ut*(wn/2+.07)),.12,.02,.3,Tt.len-.3,1),13618114))}r(new Nt(se(T),o({polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),!1,!0)}{let T=[];for(let $ of Cc){let Ct=Pc.find(Ut=>Ut.pts.length>2&&Ut.pts[0][0]===$),Tt=Ne(Ct.pts);for(let Ut=0;Ut<Tt.len;Ut+=.25){let M=Tt.at(Ut),C=Tt.at(Ut+.25);if(M.y<.02&&C.y<.02)continue;let k=Math.atan2(C.y-M.y,C.z-M.z),H=(M.y+C.y)/2,G=(M.z+C.z)/2,dt=(Dt,Ot,kt,$t,Xt,qt)=>{let ge=new dn(Dt,Ot,kt);return ge.rotateX(-k),ge.translate($+$t,H+Xt,G),ae(ge,qt)};T.push(dt(wn+.22,.1,.27,0,-.045,11841446),dt(.04,.09,.27,wn/2+.09,.05,14210252),dt(.04,.09,.27,-wn/2-.09,.05,14210252))}for(let Ut=13.4;Ut<22;Ut+=2.1){let M=Tt.at(Ut-10),C=Bo($,Ut,e);T.push(L(.2,M.y-.1-C+.3,.7,$,C-.3,Ut,11841446,{ry:Math.PI/2}))}if($===8){for(let k of[-1,1]){let H=$+k*(wn/2+.14);for(let G=0;G<24;G++){let dt=G/24,Dt=(G+1)/24,Ot=13.9+(21.3-13.9)*dt,kt=13.9+(21.3-13.9)*Dt,$t=hi+1.25*Math.sin(Math.PI*dt),Xt=hi+1.25*Math.sin(Math.PI*Dt),qt=new dn(.07,.07,Math.hypot(kt-Ot,Xt-$t)+.02);qt.rotateX(-Math.atan2(Xt-$t,kt-Ot)),qt.translate(H,($t+Xt)/2,(Ot+kt)/2),T.push(ae(qt,12073259)),G%3===0&&G>0&&T.push(L(.015,$t-hi,.015,H,hi,Ot,9054752))}}for(let k=2;k<23;k+=4){let H=k/24,G=13.9+(21.3-13.9)*H,dt=hi+1.25*Math.sin(Math.PI*H);dt>hi+.75&&T.push(L(.05,.05,wn+.3,$,dt-.03,G,12073259,{ry:Math.PI/2}))}}}r(new Nt(se(T),o()),!0,!0).name="bridges"}let h=new Do,u=[];{let T=[];for(let W of Ro)for(let D of Sn.filter($=>$.to===W.node)){let $=D.path.at(D.path.len),Ct=$.x-$.hz*.3,Tt=$.z+$.hx*.3;T.push(Wt(.014,.42,Ct,.21,Tt,3816768,"y",5),L(.05,.1,.05,Ct,.38,Tt,2764080)),u.push({x:Ct,z:Tt,node:W.node,group:D.group,id:W.id})}r(new Nt(se(T),o()),!0,!1)}let f=new Xe(new Zn(.03,6,4),new Yn({color:16777215}),u.length);{let T=new ye;u.forEach((W,D)=>{T.position.set(W.x,.45,W.z),T.updateMatrix(),f.setMatrixAt(D,T.matrix),f.setColorAt(D,Me(16711680))}),i.add(f)}let d={red:Me(16722458),amber:Me(16756736),green:Me(2817882)},g=qh();{let T=[];for(let W of g){let D=Qd(W);D.rotateY(Math.atan2(-W.fz,W.fx)),D.translate(W.x,0,W.z),T.push(D);let $=W.garage?W.w/2+.15:W.w*.3,Ct=-W.fz,Tt=W.fx,Ut=W.x+W.fx*(W.d/2+.3)+Ct*$,M=W.z+W.fz*(W.d/2+.3)+Tt*$,C=new qn(.62,.2);C.rotateX(-Math.PI/2),C.rotateY(Math.atan2(-W.fz,W.fx)),C.translate(Ut,.008,M),T.push(ae(C.toNonIndexed(),10131343))}r(new Nt(se(T),o()),!0,!0).name="houses"}let x=zr(32,32,T=>{T.fillStyle="#ffffff",T.fillRect(0,0,32,32),T.fillStyle="#56687a",T.fillRect(6,8,20,16),T.fillStyle="#7d93a8",T.fillRect(6,8,9,7)});{let T=Ud().flatMap($=>tp($)),W=r(new Nt(Tr(T),new De({map:x,vertexColors:!0})),!0,!0);W.name="towers";let D=[Wt(.9,.12,0,.06,-14.4,13157044,"y",20),Wt(.8,.02,0,.12,-14.4,7321304,"y",20),Wt(.1,.5,0,.25,-14.4,13157044,"y",8),Wt(.3,.05,0,.45,-14.4,13157044,"y",12)];r(new Nt(se(D),o()),!0,!0)}let m=Dd(),p=[];{let T=new ye,W=He(61),D=[4156206,4946484,3497768,5933628,3101734,4617007],$=new De({color:16777215,flatShading:!0}),Ct=new wi(1,0);Ct.translate(0,1,0);let Tt=new Ji(.75,2.4,6,1,!0);Tt.translate(0,1.2,0);let Ut=new Map,M=30;for(let C of m){let k=`${Math.floor(C.x/M)},${Math.floor(C.z/M)},${C.pine}`;Ut.has(k)||Ut.set(k,[]),Ut.get(k).push(C)}for(let C of Ut.values()){let k=C[0].pine,H=new Xe(k?Tt:Ct,$,C.length);C.forEach((G,dt)=>{G.y=Bo(G.x,G.z,e)-.02,G.yaw=W()*6.3,G.shake=0,G.i=dt,G.mesh=H,T.position.set(G.x,G.y,G.z),T.rotation.set(0,G.yaw,0),k?T.scale.set(G.r*1,G.r*1.15,G.r*1):T.scale.set(G.r,G.r*.95,G.r),T.updateMatrix(),H.setMatrixAt(dt,T.matrix),H.setColorAt(dt,Me(k?[2902570,3496496,2639146][Math.floor(W()*3)]:D[Math.floor(W()*D.length)]))}),H.computeBoundingSphere(),H.castShadow=!0,H.receiveShadow=!0,H.name=k?"city-pines":"city-trees",i.add(H),p.push({mesh:H,list:C,pine:k}),n.trees.push(H)}}let v=new Set,_=(T,W)=>{let D=_.o||(_.o=new ye),$=T.shake*Math.sin(W*28)*.22;D.position.set(T.x,T.y,T.z),D.rotation.set(0,T.yaw,$),T.pine?D.scale.set(T.r,T.r*1.15,T.r):D.scale.set(T.r,T.r*.95,T.r),D.scale.multiplyScalar(1+T.shake*.25),D.updateMatrix(),T.mesh.setMatrixAt(T.i,D.matrix),T.mesh.instanceMatrix.needsUpdate=!0};{let T=ue.x1-ue.x0,W=zr(1024,64,(C,k,H)=>{C.fillStyle="#3e4146",C.fillRect(0,0,k,H);let G=He(8);for(let dt=0;dt<3e3;dt++)C.fillStyle=["#36393d","#46494d"][Math.floor(G()*2)],C.fillRect(G()*k,G()*H,2,2);C.fillStyle="#f0f0ea";for(let dt=70;dt<k-70;dt+=28)C.fillRect(dt,H/2-1,14,2);for(let dt of[6,k-26])for(let Dt=6;Dt<H-6;Dt+=6)C.fillRect(dt,Dt,20,3);C.fillRect(0,2,k,1.5),C.fillRect(0,H-3.5,k,1.5),C.save(),C.font="bold 22px sans-serif",C.textAlign="center",C.textBaseline="middle",C.translate(44,H/2),C.rotate(Math.PI/2),C.fillText("09",0,0),C.restore(),C.save(),C.translate(k-44,H/2),C.rotate(-Math.PI/2),C.font="bold 22px sans-serif",C.textAlign="center",C.textBaseline="middle",C.fillText("27",0,0),C.restore()},!1),D=new qn(T,ue.half*2);D.rotateX(-Math.PI/2),D.translate((ue.x0+ue.x1)/2,.012,ue.z),r(new Nt(D,new De({map:W,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),!1,!0).name="runway";let $=zr(32,64,(C,k,H)=>{C.fillStyle="#5a5d61",C.fillRect(0,0,k,H),C.fillStyle="#e8c840",C.fillRect(k/2-1.5,0,3,H)}),Ct=ns,Tt=[Fo(jn,.75,.008-0,0,Ct.rollStart-.6,.2),Fo(jn,.75,.008,Ct.exit+.6,jn.len,.2)];Tt.forEach(C=>{let k=C.attributes.position;for(let H=0;H<k.count;H++)k.setY(H,.009)}),r(new Nt(Tr(Tt),new De({map:$,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),!1,!0);let Ut=[ae(Qh(zn.x0,zn.z0,zn.x1,zn.z1,.006),9277330),L(10.5,.55,.9,16.8,0,22.75,15131350),L(10.52,.22,.92,16.8,.2,22.75,3824248),L(10.8,.05,1.1,16.8,.55,22.75,11578530),L(.25,.12,.9,17.5,.28,23.6,14210252),Wt(.28,2.2,25.2,1.1,23.2,15131350,"y",10),Wt(.52,.32,25.2,2.35,23.2,2771560,"y",10),Wt(.58,.06,25.2,2.54,23.2,5922145,"y",10),Wt(.012,.6,45.5,.3,29.6,14540253,"y",5),Wt(.04,.22,45.62,.56,29.6,16738842,"x",6,.02)],M=new pn(1.3,1.3,3.2,14,1,!1,0,Math.PI);M.rotateZ(Math.PI/2),M.rotateY(Math.PI/2),M.translate(32,0,24.6),Ut.push(ae(M.toNonIndexed(),10134445),L(2,.95,.04,32,0,26.21,5923952)),r(new Nt(se(Ut),o()),!0,!0).name="airport"}{let T=zr(64,256,(Tt,Ut,M)=>{Tt.fillStyle="#6e5034",Tt.fillRect(0,0,Ut,M);for(let C=0;C<M;C+=16)Tt.fillStyle="#5a4028",Tt.fillRect(0,C,Ut,6),Tt.fillStyle=C<M/2?"#8fbf4a":"#7a5a3c",Tt.fillRect(0,C+8,Ut,4)}),W=Qh(_e.x0,_e.z0,_e.x1,_e.z1,.01),D=W.attributes.uv;for(let Tt=0;Tt<D.count;Tt++)D.setXY(Tt,D.getX(Tt)*(_e.x1-_e.x0)/2,D.getY(Tt)*(_e.z1-_e.z0)/6);r(new Nt(W,new De({map:T,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),!1,!0).name="field";let $=new pn(.7,.7,2,10,1,!1,0,Math.PI);$.rotateZ(Math.PI/2),$.rotateX(-Math.PI/2),$.scale(1,.7,1),$.translate(-36,.8,30.5);let Ct=[L(2,.8,1.4,-36,0,30.5,11022890),L(.02,.5,.5,-35,0,30.5,16053488),ae($.toNonIndexed(),5913130),Wt(.35,1.8,-37.6,.9,31.4,13159632,"y",12),ae(new Zn(.35,12,6,0,Math.PI*2,0,Math.PI/2).translate(-37.6,1.8,31.4).toNonIndexed(),10134445)];for(let Tt=_e.x0;Tt<=_e.x1;Tt+=.8)for(let Ut of[_e.z0-.3,_e.z1+.3])Ct.push(L(.03,.12,.03,Tt,0,Ut,9071176));for(let Tt of[_e.z0-.3,_e.z1+.3])Ct.push(L(_e.x1-_e.x0,.02,.015,(_e.x0+_e.x1)/2,.08,Tt,9071176));r(new Nt(se(Ct),o()),!0,!0).name="farm"}let S=Ds.at(Io),I={x:S.x-S.hx*.75,z:S.z-S.hz*.75+.15};{let T=[],W=($,Ct,Tt,Ut)=>{let M=Math.hypot(Tt-$,Ut-Ct);for(let C=0;C<M;C+=.6){let k=C/M;T.push(L(.6,.18,.02,$+(Tt-$)*(k+.3/M),0,Ct+(Ut-Ct)*(k+.3/M),Math.floor(C/.6)%2?15884827:16053488,{ry:Math.atan2(-(Ut-Ct),Tt-$)}))}};W(Ge.x0,Ge.z0,Ge.x1,Ge.z0),W(Ge.x0,Ge.z1,Ge.x1,Ge.z1),W(Ge.x0,Ge.z0,Ge.x0,Ge.z1),W(Ge.x1,Ge.z0,Ge.x1,Ge.z1);let D=Ns;for(let $=0;$<D.floors;$++){let Ct=$*D.floorH;$>0&&T.push(L(D.w,.06,D.d,D.x,Ct-.06,D.z,11841446));for(let Tt=0;Tt<4;Tt++)for(let Ut=0;Ut<4;Ut++)$===D.floors-1&&(Tt+Ut)%2||T.push(L(.08,D.floorH-.06,.08,D.x-D.w/2+.1+Tt*(D.w-.2)/3,Ct,D.z-D.d/2+.1+Ut*(D.d-.2)/3,10130828))}T.push(L(D.w+.3,.04,D.d+.3,D.x,0,D.z,10130828));for(let[$,Ct]of[[-1,-1],[1,-1],[-1,1],[1,1]])T.push(L(.02,D.floorH*3,.02,D.x+$*(D.w/2+.1),0,D.z+Ct*(D.d/2+.1),15906075));for(let $=0;$<4;$++)T.push(L(.75,.05,.08,te.stack.x,.06+Math.floor($/2)*.05,te.stack.z-.15+$%2*.3,12076586));T.push(L(.1,.06,.6,te.stack.x-.3,0,te.stack.z,9071176),L(.1,.06,.6,te.stack.x+.3,0,te.stack.z,9071176)),T.push(ae(new rc(.75,16).rotateX(-Math.PI/2).translate(Po.x,.01,Po.z).toNonIndexed(),4863268));for(let[$,Ct,Tt,Ut]of[[I.x,I.z,.6,.38],[Po.x-.9,Po.z-.6,.45,.25],[Qn.x+.15,Qn.z0-.6,.4,.22],[Qn.x+.1,Qn.z1+.65,.42,.24]])T.push(ae(new Ji(Tt,Ut,10).translate($,Ut/2,Ct).toNonIndexed(),9071176));T.push(L(1.2,.35,.5,17.9,0,-11.6,16053488),L(1.22,.03,.52,17.9,.35,-11.6,3105488),L(1.21,.1,.3,17.9,.18,-11.6,3824248),L(.18,.32,.18,9.4,0,-11.4,3105488),...[[14.2,-11.4],[14.6,-11.4],[15,-11.4],[9.5,-18.6]].map(([$,Ct])=>ae(new Ji(.04,.12,6).translate($,.06,Ct).toNonIndexed(),15884827)),L(.62,.04,.17,10.2,.03,-10.7-.2+0,2764080),L(.16,.13,.17,10.45,.05,-10.9,16053488),ae(new pn(.1,.12,.36,10).rotateZ(Math.PI/2-.25).translate(10.1,.2,-10.9).toNonIndexed(),15884827)),r(new Nt(se(T),o()),!0,!0).name="site"}let R=[],P=()=>new N,q=T=>T.popT!==void 0&&T.popT<.45?1+Math.sin(T.popT/.45*Math.PI)*.35:1,b=T=>T.popT!==void 0?Math.max(0,1-T.popT/.9):0,w=()=>new xn({vertexColors:!0,roughness:.55,metalness:.1,emissive:0}),V=(T,W=w())=>{let D=new Nt(T,W);return D.castShadow=!0,D.receiveShadow=!0,D.rotation.order="YXZ",i.add(D),D},Q=(T,W)=>{let D=b(W);T.emissive.setRGB(.55*D,.45*D,.05*D)},nt=new Dc(h),U=nt.cars.filter(T=>T.kind==="car"||T.kind==="taxi"),Y=nt.cars.filter(T=>T.kind==="van"),J=new xn({vertexColors:!0,roughness:.55,metalness:.1}),at=new Xe(Od(),J,U.length),it=new Xe(Fd(),J,Y.length);for(let[T,W]of[[at,U],[it,Y]])W.forEach((D,$)=>{D.inst=T,D.i=$,T.setColorAt($,Me(D.color))}),T.castShadow=!0,T.receiveShadow=!0,T.frustumCulled=!1,i.add(T);let tt={bus:T=>Bd(T.color),garbage:()=>kd(),police:()=>Hd(),fire:()=>Vd()};for(let T of nt.cars)tt[T.kind]&&(T.mesh=V(tt[T.kind](T)),T.kind==="police"&&(T.bar=new Nt(Gd(),new Yn({vertexColors:!0})),T.bar.position.set(-.02,.145,0),T.mesh.add(T.bar)));let ct=new Vt,et=new ye;for(let T of nt.cars){let W={name:T.kind,mover:T,pos:(()=>{let D=P();return()=>{let $=nt.where(T);return D.set($.x,$.y+.05,$.z)}})(),size:T.len,signY:.42};W.tap=D=>{let $=nt.toggle(T);if(T.kind==="police"&&(T.siren=$?0:3,hp($?1:2)),$)return T.kind==="bus"?(lp(),D.stop("PSSSH!")):T.kind==="garbage"?(Os(),Oo(),D.stop("BEEP BEEP BEEP")):T.kind==="fire"?(Os(!0),up(),D.stop("WOOO-WOOO!")):T.kind==="police"?(Os(),D.stop("WEE-OO!")):(Os(),cp(1+T.id%4*.07),D.stop("HONK!"));T.kind==="bus"||T.kind==="garbage"||T.kind==="fire"?Hc():T.kind!=="police"&&zo(1+T.id%3*.08),D.go(T.kind==="police"?"WEE-OO!":"BEEP BEEP!")},R.push(W),T.entry=W}function Et(T){for(let W of nt.cars){let D=nt.where(W),$=W.entry,Ct=q($);if(et.position.set(D.x,D.y+.012,D.z),et.rotation.set(0,Gc(D.hx,D.hz),D.pitch,"YXZ"),et.rotation.order="YXZ",et.scale.setScalar(Ct),W.mesh){if(W.mesh.position.copy(et.position),W.mesh.rotation.set(0,et.rotation.y,D.pitch),W.mesh.scale.setScalar(Ct),Q(W.mesh.material,$),W.bar){let Tt=!W.stopped||W.siren>0;W.bar.visible=Tt?Math.sin(T*14)>-.2:!0,W.bar.rotation.y=Tt?Math.sin(T*14)>0?0:Math.PI:0}}else{et.updateMatrix(),W.inst.setMatrixAt(W.i,et.matrix);let Tt=b($);ct.set(W.color),Tt>0&&ct.lerp(Me(16773792),Tt*.6),W.inst.setColorAt(W.i,ct)}}for(let W of[at,it])W.instanceMatrix.needsUpdate=!0,W.instanceColor.needsUpdate=!0}let Z=new Nc,ht=Z.boats.filter(T=>T.kind==="kayak"),bt=new Xe(Xd(),J,ht.length),It=new Xe(Yd(),J,ht.length),F=new Xe(qd(),J,ht.length);ht.forEach((T,W)=>{T.i=W,bt.setColorAt(W,Me(T.color)),It.setColorAt(W,Me(16777215)),F.setColorAt(W,Me(16777215))});for(let T of[bt,It,F])T.frustumCulled=!1,T.castShadow=!0,i.add(T);for(let T of Z.boats){T.kind!=="kayak"&&(T.mesh=V(Wd(T.kind)));let W={name:T.kind,mover:T,pos:(()=>{let D=P();return()=>{let $=Z.where(T);return D.set($.x,$.y+.06,$.z)}})(),size:T.len,signY:T.kind==="sail"?.8:.45};W.tap=D=>{let $=Z.toggle(T),Ct={tug:"BWAAAMP!",ferry:"BWAAAMP!",speed:"VROOOM!",sail:"DING DING!",kayak:"SPLASH!"}[T.kind];({tug:jh,ferry:jh,speed:fp,sail:dp,kayak:pp})[T.kind](),$?D.stop(T.kind==="kayak"?"SPLASH! STOP!":Ct):(D.go(Ct),T.burst=1)},R.push(W),T.entry=W}let ut=60,lt=new Xe(new Ss(.6,1,16).rotateX(-Math.PI/2),new Yn({color:16777215,transparent:!0,blending:Ra,depthWrite:!1}),ut),pt=Array.from({length:ut},()=>({t:9,life:1,x:0,z:0,size:.3}));lt.frustumCulled=!1,i.add(lt);let yt=0,A=(T,W,D,$=1.8)=>{let Ct=pt[yt];yt=(yt+1)%ut,Object.assign(Ct,{t:0,life:$,x:T,z:W,size:D})};function ot(T,W){for(let D of Z.boats){let $=Z.where(D),Ct=D.entry,Tt=q(Ct),Ut=Gc($.hx,$.hz),M=Math.sin(T*1.7+D.id)*.006;if(D.mesh)D.mesh.position.set($.x,$.y+M,$.z),D.mesh.rotation.set(Math.sin(T*1.3+D.id)*.03,Ut,0),D.mesh.scale.setScalar(Tt),Q(D.mesh.material,Ct);else{et.position.set($.x,$.y+M+.02,$.z),et.rotation.set(0,Ut,0),et.scale.setScalar(Tt),et.updateMatrix(),bt.setMatrixAt(D.i,et.matrix),It.setMatrixAt(D.i,et.matrix),et.rotation.set(Math.sin(D.paddle)*.6,Ut,0,"YXZ"),et.rotation.order="YXZ",et.position.y+=.05,et.updateMatrix(),F.setMatrixAt(D.i,et.matrix),ct.set(D.color);let C=b(Ct);C>0&&ct.lerp(Me(16773792),C*.6),bt.setColorAt(D.i,ct)}D.wakeT=(D.wakeT||0)-W,D.v>.05&&D.wakeT<=0&&(D.wakeT=D.kind==="speed"?.12:D.kind==="kayak"?.9:.45,A($.x-$.hx*D.len*.5,$.z-$.hz*D.len*.5,D.kind==="kayak"?.12:D.kind==="speed"?.22:.3)),D.burst>0&&(D.burst-=W,Math.random()<.3&&A($.x,$.z,D.len*.6,2.4))}for(let D of[bt,It,F])D.instanceMatrix.needsUpdate=!0;bt.instanceColor.needsUpdate=!0,pt.forEach((D,$)=>{D.t+=W;let Ct=Math.min(1,D.t/D.life),Tt=D.size*(.3+Ct*1.4);et.position.set(D.x,Lr+.006,D.z),et.rotation.set(0,0,0),et.scale.set(Tt,1,Tt),et.updateMatrix(),lt.setMatrixAt($,et.matrix),ct.setScalar(.5*(1-Ct)),lt.setColorAt($,ct)}),lt.instanceMatrix.needsUpdate=!0,lt.instanceColor.needsUpdate=!0}let X=new zc;for(let T of X.planes){T.mesh=V(Zd(T.color));let W={name:"plane",mover:T,big:!0,pos:(()=>{let D=P();return()=>{let $=X.where(T);return D.set($.x,$.y+.3,$.z)}})(),size:1.2,signY:.9};W.tap=D=>{let $=X.toggle(T);$==="hold"?(mp(),D.stop("HOLD!")):$==="go"?(gp(),D.go("CLEARED! ZOOOM!")):(xp(),D.other("WHOOOSH!"))},R.push(W),T.entry=W}function rt(){for(let T of X.planes){let W=X.where(T),D=T.entry;T.mesh.position.set(W.x,W.y,W.z),T.mesh.rotation.set(W.roll,W.yaw,W.pitch),T.mesh.scale.setScalar(q(D)),Q(T.mesh.material,D)}}let B=new Oc,xt=w(),gt=1.8,E=2.3,y=Jd(),O=new ke;O.position.set(te.x,0,te.z),i.add(O);let K=new Nt(y.mast,xt);O.add(K);let j=new ke;j.position.y=te.h,O.add(j);let st=new Nt(y.jib,xt);j.add(st);let Pt=new ke;j.add(Pt),Pt.add(new Nt(y.trolley,xt));let _t=new Nt(y.cable,xt);Pt.add(_t);let Rt=new ke;Pt.add(Rt),Rt.add(new Nt(y.hook,xt));let Ft=new Nt(y.load,xt);Rt.add(Ft),O.traverse(T=>{T.isMesh&&(T.castShadow=!0,T.receiveShadow=!0)});let Zt=$d(),ft=w(),ee=new ke;ee.position.set(Ur.x,0,Ur.z),ee.scale.setScalar(gt),i.add(ee),ee.add(new Nt(Zt.tracks,ft));let Kt=new ke;Kt.position.y=.12,ee.add(Kt),Kt.add(new Nt(Zt.house,ft));let Yt=new ke;Yt.position.set(.18,.2,-.08),Kt.add(Yt),Yt.add(new Nt(Zt.boom,ft));let zt=new ke;zt.position.set(.72,0,0),Yt.add(zt),zt.add(new Nt(Zt.stick,ft));let Lt=new ke;Lt.position.set(.56,0,0),zt.add(Lt),Lt.add(new Nt(Zt.bucket,ft));let jt=new Nt(Zt.dirt,ft);Lt.add(jt),ee.traverse(T=>{T.isMesh&&(T.castShadow=!0)});let ce=Tc(),me=w(),Jt=new ke;Jt.scale.setScalar(E),i.add(Jt),Jt.add(new Nt(ce.body,me));let vt=new ke;vt.position.set(ce.bedAt.x,ce.bedAt.y,0),Jt.add(vt),vt.add(new Nt(ce.bed,me));let z=new Nt(ae(new Zn(.12,8,5).scale(1.1,.45,.55).translate(.15,.03,0).toNonIndexed(),8018492),me);vt.add(z),Jt.traverse(T=>{T.isMesh&&(T.castShadow=!0)});let At=w(),St=V(Kd(),At);St.scale.setScalar(gt*.9);let Bt=new Fc,Ht=w(),le=V(jd(),Ht);le.scale.setScalar(1.6);let Gt={crane:{name:"crane",big:!0,size:1.2,signY:.6,pos:()=>Rt.getWorldPosition(Gt.crane.p).setY(Rt.getWorldPosition(Gt.crane.p).y+.1),p:P(),mats:[xt],tap:T=>{B.toggle("crane")?(_p(),T.stop("CLANK!")):(yp(),T.go("CLICK CLACK!"))}},digger:{name:"excavator",size:.9,signY:1.4,pos:()=>Gt.digger.p.set(Ur.x,.3,Ur.z),p:P(),mats:[ft],tap:T=>{let W=B.toggle("digger");vp(),W?T.stop("PSSSHHH!"):T.go("DIG DIG!")}},truck:{name:"dump truck",size:.8,signY:.7,pos:()=>{let T=B.truckPlace();return Gt.truck.p.set(T.x,.2,T.z)},p:P(),mats:[me],tap:T=>{let W=B.toggle("truck");Oo(),W?T.stop("BEEP BEEP!"):T.go("BEEP BEEP!")}},dozer:{name:"bulldozer",size:.8,signY:.8,pos:()=>Gt.dozer.p.set(Qn.x,.2,B.dozer.z),p:P(),mats:[At],tap:T=>{let W=B.toggle("dozer");Mp(),W?T.stop("RUMBLE!"):T.go("PUSH!")}},tractor:{name:"tractor",size:.6,signY:.7,pos:()=>{let T=Bt.where();return Gt.tractor.p.set(T.x,.15,T.z)},p:P(),mats:[Ht],tap:T=>{let W=Bt.toggle();bp(),W?T.stop("PUTT\u2026 PUTT\u2026"):T.go("PUTT PUTT PUTT!")}}};Gt.crane.mover=B.crane,Gt.digger.mover=B.digger,Gt.truck.mover=B.truck,Gt.dozer.mover=B.dozer,Gt.tractor.mover=Bt,R.push(...Object.values(Gt));function ze(T){let W=B.crane;j.rotation.y=W.yaw,Pt.position.x=W.trolley;let D=Math.max(.3,W.hook),$=W.stopped?0:Math.sin(W.swing*1.7)*.04;_t.scale.y=D,Rt.position.y=-D,Rt.rotation.z=$,Ft.visible=W.carrying;let Ct=B.digger;Kt.rotation.y=Ct.yaw,Yt.rotation.z=Ct.boom,zt.rotation.z=Ct.stick,Lt.rotation.z=Ct.bucket,jt.visible=Ct.full;let Tt=B.truckPlace(),Ut=B.truck;Jt.position.set(Tt.x,.005,Tt.z),Jt.rotation.y=Gc(Tt.hx,Tt.hz),vt.rotation.z=Ut.tip>=0?-Math.sin(Math.min(1,Ut.tip/4)*Math.PI)*.8:0,z.visible=Ut.load>0&&!(Ut.tip>2),z.scale.setScalar(.5+.2*Math.min(3,Ut.load));let M=B.dozer;St.position.set(Qn.x,.005+Math.sin(T*20)*.003*(M.v>.05?1:0),M.z),St.rotation.y=-Math.PI/2;let C=Bt.where();le.position.set(C.x,.005,C.z),le.rotation.set(0,Gc(C.hx,C.hz),Math.sin(T*9)*.01);for(let[k,H,G]of[[Gt.crane,O,1],[Gt.digger,ee,gt],[Gt.truck,Jt,E],[Gt.dozer,St,gt*.9],[Gt.tractor,le,1.6]]){H.scale.setScalar(G*(k===Gt.crane?1+(q(k)-1)*.15:q(k)));for(let dt of k.mats)Q(dt,k)}}function je(T,W){nt.step(W),Z.step(W),X.step(W),B.step(W),Bt.step(W);for(let D of R)D.popT!==void 0&&(D.popT+=W,D.popT>.9&&delete D.popT);Et(T),ot(T,W),rt(),ze(T);for(let D of nt.cars)D.siren>0&&(D.siren-=W);u.forEach((D,$)=>{let Ct=h.phase(h.list[D.id]);f.setColorAt($,Ct===D.group?h.amber(D.node,D.group)?d.amber:d.green:d.red)}),f.instanceColor.needsUpdate=!0;for(let D of v)D.shake=Math.max(0,D.shake-W*.9),_(D,T),D.shake<=0&&v.delete(D);a.offset.x=T*.01,a.offset.y=T*.004}let fe=()=>R,be=new Map;for(let T of R){let W=T.mover.mesh;W&&be.set(W,T)}be.set(st,Gt.crane),be.set(K,Gt.crane),ee.traverse(T=>T.isMesh&&be.set(T,Gt.digger)),Jt.traverse(T=>T.isMesh&&be.set(T,Gt.truck)),be.set(St,Gt.dozer),be.set(le,Gt.tractor);let Tn=[...be.keys(),at,it,bt];function $o(T){var W,D,$;return T.object===at?((W=U[T.instanceId])==null?void 0:W.entry)||null:T.object===it?((D=Y[T.instanceId])==null?void 0:D.entry)||null:T.object===bt?(($=ht[T.instanceId])==null?void 0:$.entry)||null:be.get(T.object)||null}function Jc(T){let W=p.find(D=>D.mesh===T.object);return W?W.list[T.instanceId]:null}function ks(T){T.shake=1,v.add(T)}return{pickables:n,update:je,candidates:fe,rayTargets:Tn,fromHit:$o,treeFromHit:Jc,shakeTree:ks,traffic:nt,river:Z,airport:X,site:B,tractor:Bt,lights:h,entries:R,siteEntries:Gt,houses:g.length}}var Ho=[new mn(new N(1,0,0),-Mt.x0),new mn(new N(-1,0,0),Mt.x1),new mn(new N(0,0,1),-Mt.z0),new mn(new N(0,0,-1),Mt.z1)],ko=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Yv=(i,t)=>Math.sin(i*1.7+Math.sin(t*2.3))*.5+Math.sin(t*3.1+i*.7)*.3+Math.sin(i*7.3-t*5.9)*.2,en=i=>new Vt(i);function wp(i,t,e,n=!1){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Zi(s);return r.colorSpace=Ae,r.anisotropy=4,n&&(r.wrapS=r.wrapT=Ms),r}var Wc=(i,t,e,n,s,r=2)=>{let o=He(9);for(let a=0;a<n;a++)i.fillStyle=s[Math.floor(o()*s.length)],i.fillRect(o()*t,o()*e,r,r)};function Tp(i,{quality:t}){let e={trees:null,ground:[],water:[]},n=t>0?260:182,s=t>0?60:42,r=new qn(Mt.x1-Mt.x0,Mt.z1-Mt.z0,n,s);r.rotateX(-Math.PI/2);let o=r.attributes.position,a=new Float32Array(o.count*3),c=new Vt,l=new Vt,h=en(6265402),u=en(8829006),f=en(10134106),d=en(10517590),g=en(8018492),x=en(6179892),m=en(3951148),p=en(12562064),v=en(9211791),_=en(6251108),S=en(4610142),I=en(9404264);for(let F=0;F<o.count;F++){let ut=o.getX(F),lt=o.getZ(F),pt=Nn(ut,lt),yt=Yv(ut,lt);o.setY(F,pt),c.copy(h).lerp(u,.5+.5*yt),yt>.55&&c.lerp(f,(yt-.55)*1.5);let A=Sr(ut,lt),ot=ko(-3.8,-6.5,ut)*ko(-2.1,-1.5,lt)*(.75+.25*yt);(A>.02||ot>0)&&c.lerp(l.copy(d).lerp(g,.5+.5*Math.sin(ut*5+lt*7)*Math.sin(ut*3.3)),Math.max(ko(.02,.16,A),ot));let X=Math.abs(Qi(ut,lt).off)-re.half;if(X<.5&&X>-.05&&c.lerp(f,.35*(1-X/.5)),Dh(ut,lt)>.3&&c.lerp(f,.5),lt>-1.6&&lt<2.2){let B=Je.near(ut,lt),xt=Je.at(B.s).y;B.d<.19&&pt>xt-.09?c.copy(p).multiplyScalar(.92+.08*Math.sin(ut*40+lt*30)):B.d<.6+xt&&xt>.15&&pt>.05&&c.lerp(d,.35)}ut<-3.5&&lt>-2.2&&lt<1&&bn.near(ut,lt).d<.15&&c.copy(I);let rt=Cs(ut);if(ut<Ki+.3&&lt>rt-.45&&c.lerp(x,ko(rt-.45,rt-.2,lt)),pt<Rs&&c.copy(m),ut>7.5&&lt>.4){let B=Ps.near(ut,lt).d;B<.6&&c.lerp(l.copy(v).lerp(_,.5+.5*Math.sin(ut*31)*Math.sin(lt*27)),1-ko(.35,.6,B)),B<.1&&c.copy(S)}a[F*3]=c.r,a[F*3+1]=c.g,a[F*3+2]=c.b}r.setAttribute("color",new Ue(a,3)),r.computeVertexNormals();let R=new Nt(r,new De({vertexColors:!0}));R.receiveShadow=!0,R.name="ground",i.add(R),e.ground.push(R);{let F=[],pt=(A,ot,X,rt,B)=>{for(let xt=0;xt<B;xt++){let gt=xt/B,E=(xt+1)/B,y=A+(X-A)*gt,O=ot+(rt-ot)*gt,K=A+(X-A)*E,j=ot+(rt-ot)*E,st=Math.max(0,Nn(y,O)),Pt=Math.max(0,Nn(K,j));F.push(y,st,O,K,Pt,j,K,-.28,j,y,st,O,K,-.28,j,y,-.28,O)}};pt(Mt.x0,Mt.z1,Mt.x1,Mt.z1,260),pt(Mt.x1,Mt.z0,Mt.x0,Mt.z0,260),pt(Mt.x1,Mt.z1,Mt.x1,Mt.z0,60),pt(Mt.x0,Mt.z0,Mt.x0,Mt.z1,60);let yt=new xe;yt.setAttribute("position",new Qt(F,3)),yt.computeVertexNormals(),i.add(new Nt(yt,new De({color:4151850,side:Vn})))}let P=wp(512,128,(F,ut,lt)=>{F.fillStyle="#ffffff",F.fillRect(0,0,ut,lt);let pt=He(4);F.strokeStyle="rgba(40,60,40,0.18)",F.lineWidth=2;for(let yt=0;yt<70;yt++){let A=pt()*ut,ot=pt()*lt,X=20+pt()*60;F.beginPath(),F.moveTo(A,ot),F.quadraticCurveTo(A+X/2,ot+3,A+X,ot),F.stroke()}F.strokeStyle="rgba(255,255,255,0.35)";for(let yt=0;yt<40;yt++){let A=pt()*ut,ot=pt()*lt,X=10+pt()*40;F.beginPath(),F.moveTo(A,ot),F.lineTo(A+X,ot+1),F.stroke()}},!0);P.repeat.set(5,1);let q=new xn({map:P,color:5208670,roughness:.15,metalness:.05,transparent:!0,opacity:.9});{let F=Ki+.6-Mt.x0,ut=new qn(F,1.6);ut.rotateX(-Math.PI/2);let lt=new Nt(ut,q);lt.position.set(Mt.x0+F/2,Rs,Mt.z1-.8),lt.receiveShadow=!0,lt.name="canal",i.add(lt),e.water.push(lt);let pt=Or(Ps,.12,B=>Nn(B.x,B.z)+.012),yt=new Nt(pt,new xn({color:6059648,roughness:.1,metalness:.3,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));yt.name="creek",i.add(yt),e.water.push(yt);let A=He(51),ot=[];for(let B=0;B<Ps.len;B+=.07){let xt=Ps.at(B);for(let gt=0;gt<4;gt++){let E=(A()*2-1)*.5,y=xt.x-xt.hz*E,O=xt.z+xt.hx*E,K=.03+A()*.06*(Math.abs(E)>.15?1:.6);O<Mt.z1-.05&&y<Mt.x1-.05&&ot.push({x:y,z:O,r:K})}}let X=new Xe(new wi(1,0),new De({color:16777215,flatShading:!0}),ot.length),rt=new ye;ot.forEach((B,xt)=>{rt.position.set(B.x,Nn(B.x,B.z)+B.r*.2,B.z),rt.rotation.set(A()*3,A()*3,A()*3),rt.scale.set(B.r,B.r*.6,B.r*1.2),rt.updateMatrix(),X.setMatrixAt(xt,rt.matrix);let gt=.28+A()*.25;X.setColorAt(xt,new Vt(gt,gt*1.01,gt*1.03))}),X.castShadow=!0,X.receiveShadow=!0,i.add(X)}let b=(F,ut=16777215,lt=-1)=>new xn({map:F,color:ut,roughness:.9,clippingPlanes:Ho,polygonOffset:!0,polygonOffsetFactor:lt,polygonOffsetUnits:lt});{let F=re.half,ut=re.len,lt=wp(256,2048,(y,O,K)=>{y.fillStyle="#505357",y.fillRect(0,0,O,K),Wc(y,O,K,9e3,["#46494d","#5a5d61","#4b4e52","#606366"],2);let j=st=>(st+F)/(2*F)*O;y.fillStyle="#6e8a45",y.fillRect(j(-.14),0,j(.14)-j(-.14),K),Wc(y,O,K,800,["#5d7a3a","#7f9a50","#4f6a30"],3),y.fillStyle="#505357",y.fillRect(0,0,j(-.16),K),y.fillRect(j(.16),0,O-j(.16),K),Wc(y,j(-.16),K,3e3,["#46494d","#5a5d61"],2),y.save(),y.translate(j(.16),0),Wc(y,O-j(.16),K,3e3,["#46494d","#5a5d61"],2),y.restore(),y.fillStyle="#e8c840";for(let st of[-1,1])y.fillRect(j(st*.17)-1.5,0,3,K);y.fillStyle="#f0f0ea";for(let st of[-1,1])y.fillRect(j(st*1.06)-1.5,0,3,K);for(let st of[.45,.75])for(let Pt of[-1,1])for(let _t=0;_t<K;_t+=46)y.fillRect(j(Pt*st)-1.5,_t,3,22)}),pt=ji(0,-F),yt=ji(0,F),A=ji(ut,F),ot=ji(ut,-F),X=new xe;X.setAttribute("position",new Qt([pt.x,.003,pt.z,yt.x,.003,yt.z,A.x,.003,A.z,ot.x,.003,ot.z],3)),X.setAttribute("uv",new Qt([0,0,1,0,1,1,0,1],2)),X.setIndex([0,2,1,0,3,2]),X.computeVertexNormals(),X.attributes.normal.getY(0)<0&&(X.setIndex([0,1,2,0,2,3]),X.computeVertexNormals());let rt=new Nt(X,b(lt));rt.receiveShadow=!0,rt.name="freeway",i.add(rt),e.ground.push(rt);let B=()=>.004,xt=b(null,5593180,-1),gt=b(null,15658730,-3),E=b(null,15255616,-3);for(let[y,O]of[[ts,yo],[Ai,vo]]){let K=new Nt(Or(y,O,B),xt);K.receiveShadow=!0,i.add(K),e.ground.push(K)}for(let y of[-.14,.14])i.add(new Nt(Or(ts.shifted(y),.012,B),gt));for(let y of[-.26,.26])i.add(new Nt(Or(Ai.shifted(y),.012,B),gt));i.add(new Nt(Or(Ai,.014,B),E))}{let F=[],ut=[],lt=(B,xt,gt,E,y)=>{for(let O=xt;O<gt;O+=.075)F.push({p:B.at(O),col:E});for(let O of[-.062,.062]){let K=B.shifted(O);ut.push(Or(K,.016,j=>j.y+y,K.len*(xt/B.len),K.len*(gt/B.len)))}};lt(Je,wr+.1,Eo-.1,4864556,0),lt(bn,.15,bn.len-.01,4076070,0);let pt=new dn(.05,.014,.2),yt=new Xe(pt,new De({color:16777215,clippingPlanes:Ho}),F.length),A=new ye;F.forEach((B,xt)=>{A.position.set(B.p.x,B.p.y-.022,B.p.z),A.rotation.set(0,Math.atan2(-B.p.hz,B.p.hx),0),A.updateMatrix(),yt.setMatrixAt(xt,A.matrix),yt.setColorAt(xt,en(B.col))}),yt.receiveShadow=!0,i.add(yt);let ot=new Nt($e(ut.map(B=>ae(B,10132896))),new xn({vertexColors:!0,roughness:.35,metalness:.7,clippingPlanes:Ho,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));i.add(ot);let X=bn.at(bn.len-.02),rt=new Nt($e([L(.05,.06,.18,0,0,0,7031344),L(.02,.03,.16,.02,.035,0,12597547)]),new De({vertexColors:!0}));rt.position.set(X.x,X.y-.02,X.z),rt.rotation.y=Math.atan2(-X.hz,X.hx),i.add(rt)}{let F=[],yt=Mo.s0-.25,A=Mo.s1+.25,ot=Je.at((yt+A)/2),X=Math.atan2(-ot.hz,ot.hx),rt=A-yt,B=ot.y;F.push(L(rt,.16,.022,0,B-.19,.125,3422269),L(rt,.16,.022,0,B-.19,-.125,3422269),L(rt,.018,.27,0,B-.045,0,4541008),L(rt,.012,.035,0,B-.03,.125,4541008),L(rt,.012,.035,0,B-.03,-.125,4541008));for(let y=-rt/2+.1;y<rt/2;y+=.2)for(let O of[.137,-.137])F.push(L(.012,.15,.006,y,B-.185,O,4541008));let xt=y=>{let O=Je.at(y),K=O.x-ot.x,j=O.z-ot.z;return K*Math.cos(X)-j*Math.sin(X)};for(let y of[0,-(re.half+.08),re.half+.08]){let O=yt,K=9;for(let _t=yt;_t<A;_t+=.01){let Rt=Je.at(_t),Ft=Math.abs(Qi(Rt.x,Rt.z).off-y);Ft<K&&(K=Ft,O=_t)}let j=xt(O),st=B-.19;for(let _t of[.1,-.1])F.push(L(.05,st,.05,j,0,_t,3422269));F.push(L(.07,.03,.3,j,st-.03,0,4541008));for(let _t of[.25,.6])F.push(L(.018,.018,.2,j,st*_t,0,4541008));let Pt=Math.atan2(st*.35,.2);F.push(L(.016,.016,Math.hypot(.2,st*.35),j,st*.255,0,4541008,{ry:0}))}for(let y of[yt,A]){let O=xt(y);F.push(L(.22,B-.03,.34,O,-.02,0,11117722))}let gt=$e(F),E=new Nt(gt,new xn({vertexColors:!0,roughness:.6,metalness:.4}));E.position.set(ot.x,0,ot.z),E.rotation.y=X,E.castShadow=!0,E.receiveShadow=!0,E.name="trestle",i.add(E)}{let F=[];for(let lt=wr+1.2;lt<Eo-.5;lt+=1.55){if(lt>Mo.s0-.6&&lt<Mo.s1+.6)continue;let pt=Je.at(lt),yt=pt.x+pt.hz*.34,A=pt.z-pt.hx*.34,ot=Nn(yt,A);F.push(Wt(.012,.42,yt,ot+.21,A,7033920,"y",5),L(.012,.012,.12,yt,ot+.38,A,7033920,{ry:Math.atan2(-pt.hz,pt.hx)+Math.PI/2}))}let ut=new Nt($e(F),new De({vertexColors:!0}));ut.castShadow=!0,i.add(ut)}let{trees:w,bushes:V,shrubs:Q}=md(),nt=new ye,U=He(31),Y=w.filter(F=>F.kind==="round"),J=w.filter(F=>F.kind==="pine"),at=new De({color:16777215,flatShading:!0}),it=new Xe(wd(),at,Y.length),tt=new Xe(Hh(),at,Math.max(1,J.length)),ct=new Xe(new pn(.5,.7,1,5).translate(0,.5,0),new De({color:5915440}),w.length),et=[4156206,4946484,3497768,5933628,3101734,6983486];w.forEach((F,ut)=>{F.y=Nn(F.x,F.z),nt.position.set(F.x,F.y,F.z),nt.rotation.set(0,0,0),nt.scale.set(F.r*.18,F.r*1.2,F.r*.18),nt.updateMatrix(),ct.setMatrixAt(ut,nt.matrix)});let Et=[];Y.forEach((F,ut)=>{F.inst=ut,F.mesh=it,F.phase=U()*6.3,F.shake=0,it.setColorAt(ut,en(et[Math.floor(F.shade*et.length)])),Et.push(F)}),J.forEach((F,ut)=>{F.inst=ut,F.mesh=tt,F.phase=U()*6.3,F.shake=0,tt.setColorAt(ut,en(2902570)),Et.push(F)});let Z=(F,ut)=>{let lt=Math.sin(ut*1.3+F.phase)*.025+F.shake*Math.sin(ut*28)*.22,pt=Math.cos(ut*1.1+F.phase)*.02,yt=F.kind==="pine"?F.r*.3:F.r*.9;nt.position.set(F.x,F.y+yt,F.z),nt.rotation.set(pt,F.phase,lt),F.kind==="pine"?nt.scale.set(F.r*1.1,F.r*1,F.r*1.1):nt.scale.set(F.r,F.r*.92,F.r);let A=1+F.shake*.25;nt.scale.multiplyScalar(A),nt.updateMatrix(),F.mesh.setMatrixAt(F.inst,nt.matrix)};for(let F of Et)Z(F,0);for(let F of[it,tt,ct])F.castShadow=!0,F.receiveShadow=!0,i.add(F);it.name="trees",tt.name="pines",e.trees=[it,tt];let ht=new wi(1,1),bt=[...V.map(F=>({...F,col:F.white?16052706:[4156206,5603127,7049018,3101734][Math.floor(U()*4)]})),...Q.map(F=>({...F,col:[3811870,4863268,3095074][Math.floor(U()*3)]}))],It=new Xe(ht,new De({color:16777215,flatShading:!0}),bt.length);return bt.forEach((F,ut)=>{let lt=F.white?F.r*.7:F.r;nt.position.set(F.x,Nn(F.x,F.z)+lt*.5,F.z),nt.rotation.set(U(),U()*6,U()),nt.scale.set(lt,lt*.8,lt),nt.updateMatrix(),It.setMatrixAt(ut,nt.matrix),It.setColorAt(ut,en(F.col))}),It.castShadow=t>0,It.receiveShadow=!0,i.add(It),Zv(i,t),{pickables:e,swayers:Et,update(F,ut){for(let lt of Et)lt.shake>0&&(lt.shake=Math.max(0,lt.shake-ut*.9)),Z(lt,F);it.instanceMatrix.needsUpdate=!0,tt.instanceMatrix.needsUpdate=!0,P.offset.x=F*.004},shakeTree(F){F.shake=1}}}function Or(i,t,e,n=0,s=i.len){let r=[],o=[],a=[],c=Math.max(2,Math.ceil((s-n)/.08));for(let h=0;h<=c;h++){let u=i.at(n+(s-n)*h/c),f=-u.hz,d=u.hx,g=e(u);if(r.push(u.x+f*t/2,g,u.z+d*t/2,u.x-f*t/2,g,u.z-d*t/2),o.push(0,h/c,1,h/c),h<c){let x=h*2;a.push(x,x+2,x+1,x+1,x+2,x+3)}}let l=new xe;if(l.setAttribute("position",new Qt(r,3)),l.setAttribute("uv",new Qt(o,2)),l.setIndex(a),l.computeVertexNormals(),l.attributes.normal.getY(0)<0){for(let h=0;h<a.length;h+=3){let u=a[h+1];a[h+1]=a[h+2],a[h+2]=u}l.setIndex(a),l.computeVertexNormals()}return l}var qv=(i,t)=>Bo(i,t,Nn);function Zv(i,t){let e=He(83),n=[],s=[[Mt.x0,Mt.z0,Mt.x1,Mt.z0,0,-1],[Mt.x0,Mt.z1,Mt.x1,Mt.z1,0,1],[Mt.x0,Mt.z0,Mt.x0,Mt.z1,-1,0],[Mt.x1,Mt.z0,Mt.x1,Mt.z1,1,0]];for(let[u,f,d,g,x,m]of s){let p=Math.hypot(d-u,g-f);for(let v=-1.4;v<p+1.4;v+=.3)for(let _ of[.02,.4,.8,1.25,1.75]){if(_>1.3&&e()<.45||_<.1&&m>0&&u+(d-u)*(v/p)<Ki+.6)continue;let S=v/p,I=(e()-.5)*.24;n.push({x:u+(d-u)*S+x*(_+I)+(m?(e()-.5)*.2:0),z:f+(g-f)*S+m*(_+I)+(x?(e()-.5)*.2:0),r:.3+e()*.16})}}let r=[],o=[];for(let u of n)(e()<.25?o:r).push(u);let a=[4156206,4946484,3497768,5933628,3101734,4617007],c=new ye,l=new De({color:16777215,flatShading:!0}),h=new ac(1,0);h.translate(0,1,0);for(let[u,f,d]of[[r,h,!1],[o,Hh(),!0]]){let g=new Xe(f,l,u.length);u.forEach((x,m)=>{c.position.set(x.x,qv(x.x,x.z)+(d?0:x.r*.25),x.z),c.rotation.set(0,e()*6.3,0),d?c.scale.set(x.r*1.1,x.r*1.05,x.r*1.1):c.scale.set(x.r,x.r*.95,x.r),c.updateMatrix(),g.setMatrixAt(m,c.matrix),g.setColorAt(m,en(d?2902570:a[Math.floor(e()*a.length)]))}),g.castShadow=!0,g.receiveShadow=!0,g.name=d?"wood-pines":"woods",i.add(g)}}var Jv=1.18,Go={min:2.2,max:230},tu=[{name:"Hidden Valley",x:0,z:.3,dist:22,tilt:.35},{name:"Downtown",x:-4,z:-19,dist:34,tilt:.7},{name:"Construction site",x:14,z:-15,dist:13,tilt:.7},{name:"The river",x:-10,z:17.5,dist:18,tilt:.6},{name:"The airport",x:28,z:28,dist:26,tilt:.6},{name:"The farm",x:-24,z:30,dist:14,tilt:.6},{name:"The neighborhood",x:-32,z:-6,dist:18,tilt:.65},{name:"The forest",x:36,z:-24,dist:22,tilt:.7},{name:"The whole city",x:0,z:0,dist:0,tilt:.25}],Xc=class{constructor(t,e,n){this.camera=t,this.el=e,this.onTap=n,this.target=new N(0,0,0),this.yaw=0,this.tilt=0,this.dist=20,this.goal=null,this.pointers=new Map,this.gesture=null,this.home(),this.apply(!0),e.addEventListener("pointerdown",s=>this.down(s)),addEventListener("pointermove",s=>this.move(s)),addEventListener("pointerup",s=>this.up(s)),addEventListener("pointercancel",s=>this.up(s,!0)),e.addEventListener("wheel",s=>{s.preventDefault(),this.goal=null,this.zoomBy(Math.exp(s.deltaY*(s.ctrlKey?.01:.0015)))},{passive:!1}),e.addEventListener("contextmenu",s=>s.preventDefault())}cityDist(){let t=innerWidth/innerHeight,e=Math.tan($n.degToRad(this.camera.fov/2)),n=t<1,s=tn.x1-tn.x0,r=tn.z1-tn.z0,o=n?r:s,a=n?s:r;return Math.min(Go.max,Math.max(o/(2*e*t),a/(2*e))*.92)}goTo(t){let e=innerWidth<innerHeight;this.goal={target:new N(t.x,0,t.z),yaw:e?-Math.PI/2:0,tilt:t.tilt,dist:t.dist||this.cityDist()}}homeView(){let t=innerWidth/innerHeight,e=Math.tan($n.degToRad(this.camera.fov/2)),n=t<1,s=Mt.x1-Mt.x0+1,r=Mt.z1-Mt.z0+1.6,o=n?r:s,a=n?s:r,c=Math.max(o/(2*e*t),a/(2*e));n&&(c=Math.min(c,Math.max(o/(2*e*t),20/(2*e))));let l=n?24:46,h=n?46:24;return c=Math.max(c,l/(2*e*t),h/(2*e)),{target:new N(n?1:0,0,.3),yaw:n?-Math.PI/2:0,tilt:0,dist:c}}home(t=!1){let e=this.homeView();t?this.goal=e:Object.assign(this,e)}peek(){let t=this.tilt>.4;this.goal={target:this.target.clone(),yaw:this.yaw,tilt:t?0:1,dist:t?this.dist:Math.min(this.dist,13)}}zoomBy(t){this.dist=$n.clamp(this.dist*t,Go.min,Go.max)}clamp(){this.target.x=$n.clamp(this.target.x,tn.x0,tn.x1),this.target.z=$n.clamp(this.target.z,tn.z0,tn.z1),this.tilt=$n.clamp(this.tilt,0,Jv),this.dist=$n.clamp(this.dist,Go.min,Go.max)}apply(t=!1){if(this.goal){let s=this.goal,r=.12;this.target.lerp(s.target,r),this.yaw+=(s.yaw-this.yaw)*r,this.tilt+=(s.tilt-this.tilt)*r,this.dist+=(s.dist-this.dist)*r,Math.abs(s.tilt-this.tilt)<.002&&Math.abs(s.dist-this.dist)<.01&&Math.abs(s.yaw-this.yaw)<.002&&(this.goal=null)}this.clamp();let e=this.camera;e.rotation.order="YXZ",e.rotation.set(-Math.PI/2+this.tilt,this.yaw,0);let n=new N(0,0,1).applyEuler(e.rotation).multiplyScalar(this.dist);e.position.copy(this.target).add(n),e.near=Math.max(.05,this.dist*.02),e.far=this.dist*3.4+40,e.updateProjectionMatrix()}groundAt(t,e){let n=new mt(t/innerWidth*2-1,-(e/innerHeight)*2+1),s=new Mr;s.setFromCamera(n,this.camera);let r=-s.ray.origin.y/s.ray.direction.y;return r>0&&Number.isFinite(r)?s.ray.origin.clone().addScaledVector(s.ray.direction,r):null}down(t){var e,n;(n=(e=this.el).setPointerCapture)==null||n.call(e,t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY,x0:t.clientX,y0:t.clientY,t0:performance.now(),button:t.button,shift:t.shiftKey}),this.goal=null,this.startGesture()}startGesture(){let t=[...this.pointers.values()];if(t.length===1)this.gesture={kind:t[0].button===2||t[0].shift?"turn":"pan",moved:0,tap:!0};else if(t.length>=2){let[e,n]=t;this.gesture={kind:"two",d:Math.hypot(e.x-n.x,e.y-n.y),ang:Math.atan2(n.y-e.y,n.x-e.x),my:(e.y+n.y)/2,moved:0,tap:!1}}}move(t){let e=this.pointers.get(t.pointerId);if(!e||!this.gesture)return;let n=t.clientX-e.x,s=t.clientY-e.y;e.x=t.clientX,e.y=t.clientY;let r=this.gesture;if(Math.hypot(e.x-e.x0,e.y-e.y0)>9&&(r.tap=!1),r.kind==="pan"){let o=this.groundAt(e.x-n,e.y-s),a=this.groundAt(e.x,e.y);o&&a&&(this.target.x-=a.x-o.x,this.target.z-=a.z-o.z)}else if(r.kind==="turn")this.yaw-=n*.008,this.tilt+=s*.006;else if(r.kind==="two"){let[o,a]=[...this.pointers.values()],c=Math.hypot(o.x-a.x,o.y-a.y),l=Math.atan2(a.y-o.y,a.x-o.x),h=(o.y+a.y)/2;c>10&&r.d>10&&this.zoomBy(r.d/c);let u=l-r.ang;u>Math.PI&&(u-=2*Math.PI),u<-Math.PI&&(u+=2*Math.PI),this.yaw+=u,this.tilt+=(h-r.my)*.005,Object.assign(r,{d:c,ang:l,my:h})}}up(t,e=!1){let n=this.pointers.get(t.pointerId);if(!n)return;this.pointers.delete(t.pointerId);let s=this.gesture;s&&s.tap&&!e&&this.pointers.size===0&&performance.now()-n.t0<600&&this.onTap(n.x,n.y),this.pointers.size?(this.startGesture(),this.gesture&&(this.gesture.tap=!1)):this.gesture=null}};function Ap(){addEventListener("keydown",i=>{var t;i.code==="Escape"&&((t=document.getElementById("parent"))!=null&&t.classList.contains("open")||(i.preventDefault(),i.stopImmediatePropagation(),window.close(),setTimeout(()=>{let e=document.getElementById("quit-hint");e||(e=document.createElement("div"),e.id="quit-hint",e.textContent="Press \u2318Q to quit",e.style.cssText="position:fixed;left:50%;top:40%;transform:translateX(-50%);z-index:99;padding:16px 28px;background:#000c;color:#fff;font:bold 32px system-ui,sans-serif;border-radius:14px;pointer-events:none;transition:opacity .4s",document.body.appendChild(e)),e.style.opacity="1",clearTimeout(e.hideTimer),e.hideTimer=setTimeout(()=>{e.style.opacity="0"},2500)},400)))},!0)}Ap();var Up=new URLSearchParams(location.search),Zc=matchMedia("(pointer: coarse)").matches,Dp=Up.has("low")?0:1,Ke=new co({antialias:!0,powerPreference:"high-performance"});Ke.setPixelRatio(Math.min(devicePixelRatio,Zc?2:1.75));Ke.setSize(innerWidth,innerHeight);Ke.shadowMap.enabled=!0;Ke.shadowMap.type=fc;Ke.localClippingEnabled=!0;Ke.outputColorSpace=Ae;document.body.appendChild(Ke.domElement);var an=new Ka,Np=12375782;an.background=new Vt(Np);an.fog=new $a(Np,30,80);var Ui=new fn(32,innerWidth/innerHeight,.1,200);an.add(new lc(16054527,5918784,1.25));var _n=new hc(16774370,1.9);_n.position.set(-3,14,5);_n.target.position.set(0,0,0);_n.castShadow=!0;_n.shadow.mapSize.set(Zc?1024:2048,Zc?1024:2048);var $v=new N(-3,14,5).normalize().multiplyScalar(40);Object.assign(_n.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:90});var Rp=15;_n.shadow.bias=-8e-4;_n.shadow.normalBias=.01;an.add(_n,_n.target);var Fr=Tp(an,{quality:Dp}),fi=Sp(an,{quality:Dp,terrain:Nn}),Kv=()=>new xn({vertexColors:!0,roughness:.55,metalness:.1,clippingPlanes:Ho,emissive:0});function Br(i){let t=new Nt(i,Kv());return t.castShadow=!0,t.receiveShadow=!0,t.rotation.order="YXZ",an.add(t),t}var eu=(i,t)=>Math.atan2(-t,i),cs=new bc,Ii=new Ec,kr=new Sc,Li=new wc,Jo=cs.cars.map(i=>{if(i.kind==="semi")return Br(Ed(i.color));if(i.kind==="dump"){let t=Tc(),e=Br(t.body),n=new ke,s=new Nt(t.bed,e.material);return s.castShadow=!0,n.position.set(t.bedAt.x,t.bedAt.y,0),n.add(s),e.add(n),e.userData.bed=n,e}return Br(bd(i.kind==="taxi"?15908888:i.color,i.kind))}),ls=Ii.cars.map(i=>Br(kh(i))),Cp=Ii.dir,Hr=kr.cars.map(i=>Br(kh(i))),Bs=Br(Sd()),zp=new Ss(.5,1,18);zp.rotateX(-Math.PI/2);var ru=Array.from({length:18},()=>{let i=new Nt(zp,new Yn({color:16777215,transparent:!0,opacity:.5,depthWrite:!1}));return i.visible=!1,an.add(i),{m:i,t:0,life:1}}),Pp=0;function lu(i,t,e=!1){let n=ru.find(s=>!s.m.visible)||ru[0];Object.assign(n,{t:0,life:e?2.2:1.6,big:e}),n.m.visible=!0,n.m.position.set(i,Rs+.004,t)}var jv=document.getElementById("words");function On(i,t,e,n){let s=document.createElement("div");s.className="word",s.textContent=i,s.style.left=`${t}px`,s.style.top=`${e}px`,s.style.color=n,jv.appendChild(s),setTimeout(()=>s.remove(),1600)}var Op=new Ss(.8,1,40);Op.rotateX(-Math.PI/2);var ou=Array.from({length:5},()=>{let i=new Nt(Op,new Yn({color:16769357,transparent:!0,depthTest:!1}));return i.renderOrder=10,i.visible=!1,an.add(i),{m:i,t:0}});function Vo(i,t,e,n=.35,s=16769357){let r=ou.find(o=>!o.m.visible)||ou[0];r.t=0,r.size=n,r.m.material.color.set(s),r.m.position.set(i,t+.02,e),r.m.visible=!0}var qc=new Map,Qv=i=>qc.set(i,0),Pi={reaction:null,stopped:null,at:0,count:0},tM={freight:{toggle:()=>Ii.toggle(),meshes:()=>ls,sign:()=>ls[Math.floor(ls.length/2)],big:!0,go:(i,t)=>{np(),On("HOOONK!",i,t+34,"#ffd23f")}},old:{toggle:()=>kr.toggle(),meshes:()=>Hr,sign:()=>Hr[2],big:!0,go:(i,t)=>{ip(),On("DING DING!",i,t+34,"#ffe14d")}},boat:{toggle:()=>Li.toggle(),meshes:()=>[Bs],sign:()=>Bs,go:(i,t)=>{sp(),On("TOOT TOOT!",i,t+34,"#ffffff");for(let e=0;e<4;e++)setTimeout(()=>lu(Li.place.x,Li.place.z,!0),e*180)}}},Yo=new Map,eM=(()=>{let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");t.translate(64,64),t.beginPath();for(let n=0;n<8;n++){let s=Math.PI/8+n*Math.PI/4;t.lineTo(Math.cos(s)*60,Math.sin(s)*60)}t.closePath(),t.fillStyle="#ffffff",t.fill(),t.scale(.88,.88),t.beginPath();for(let n=0;n<8;n++){let s=Math.PI/8+n*Math.PI/4;t.lineTo(Math.cos(s)*60,Math.sin(s)*60)}t.closePath(),t.fillStyle="#d7261e",t.fill(),t.setTransform(1,0,0,1,0,0),t.fillStyle="#ffffff",t.font="900 34px system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("STOP",64,66);let e=new Zi(i);return e.colorSpace=Ae,e})();function Zo(i,t,e,n=.42){{let r=Yo.get(i);r&&(an.remove(r.sprite),Yo.delete(i))}if(!e)return;let s=new Qa(new ho({map:eM,depthTest:!1,transparent:!0}));s.renderOrder=11,s.scale.setScalar(.42),an.add(s),Yo.set(i,{at:t,sprite:s,lift:n})}var nM=(i,t,e)=>({stop:n=>{Pi.stopped=!0,On(n,t,e,"#ff5a4a"),n!=="STOP!"&&setTimeout(()=>On("STOP!",t,e+36,"#ff5a4a"),120),Zo(i,()=>({position:i.pos()}),!0,i.signY)},go:n=>{Pi.stopped=!1,On("GO!",t,e,"#7dff6a"),n&&setTimeout(()=>On(n,t,e+36,"#ffd23f"),150),Zo(i,null,!1)},other:n=>{Pi.stopped=!1,On(n,t,e,"#bfe6ff")}});function Wo(i,t,e,n){if(Pi.reaction=i,Pi.at=performance.now(),Pi.count++,ep(),i==="city"){Pi.name=n.name,n.popT=0,n.tap(nM(n,t,e));return}let s=tM[i];if(s||i==="car"){let r=n,o=i==="car"?Jo[r.id]:null,a=i==="car"?cs.toggle(r):s.toggle();if(Pi.stopped=a,(i==="car"?[o]:s.meshes()).forEach(Qv),Zo(i==="car"?r:i,i==="car"?()=>o:s.sign,a),a){Os(s==null?void 0:s.big),On("STOP!",t,e,"#ff5a4a"),i==="car"&&r.kind==="dump"&&(Oo(),o.userData.tip=0);return}On("GO!",t,e,"#7dff6a"),s?s.go(t,e):r.kind==="semi"?Hc():r.kind==="dump"?zo(.7):zo(r.kind==="van"?.8:1+r.id%3*.08);return}i==="tree"&&(rp(),n.city?fi.shakeTree(n.city):Fr.shakeTree(n),On("rustle rustle",t,e,"#c8f59a")),i==="water"&&(op(),On("PLOP!",t,e,"#bfe6ff")),i==="ground"&&ap()}var Xo=new Mr,ni=new N,au=i=>(i.getWorldPosition(ni),ni.y+=.06,ni.project(Ui),{x:(ni.x+1)/2*innerWidth,y:(1-ni.y)/2*innerHeight,front:ni.z<1}),qo=i=>i.position.x>Mt.x0&&i.position.x<Mt.x1&&i.position.z>Mt.z0&&i.position.z<Mt.z1;function iM(){let i=[];cs.cars.forEach(t=>{let e=Jo[t.id];t.active&&qo(e)&&i.push({kind:"car",obj:e,extra:t})}),ls.forEach(t=>qo(t)&&i.push({kind:"freight",obj:t})),Hr.forEach(t=>qo(t)&&i.push({kind:"old",obj:t})),i.push({kind:"boat",obj:Bs});for(let t of fi.candidates())i.push({kind:"city",obj:null,pos:t.pos(),extra:t});return i}var cu=i=>(ni.copy(i).project(Ui),{x:(ni.x+1)/2*innerWidth,y:(1-ni.y)/2*innerHeight,front:ni.z<1&&ni.z>-1}),Ip=i=>{for(;i.parent&&i.parent!==an;)i=i.parent;return i};function Fp(i,t){var h;zs();let e=Zc?38:28,n=iM(),s=null,r=1/0;for(let u of n){let f=u.obj?au(u.obj):cu(u.pos),d=Math.hypot(f.x-i,f.y-t)-((h=u.extra)!=null&&h.size?Math.min(60,u.extra.size*.5*innerHeight/(2*Math.tan($n.degToRad(Ui.fov/2))*Math.max(1,Ui.position.distanceTo(u.pos)))):0);f.front&&d<r&&(r=d,s=u)}Xo.setFromCamera(new mt(i/innerWidth*2-1,-(t/innerHeight)*2+1),Ui);let o=Xo.intersectObjects([...Jo,...ls,...Hr,Bs],!0).find(u=>qo(Ip(u.object)));if(o){let u=Ip(o.object),f=n.find(d=>d.obj===u);f&&(s=f,r=0)}let a=Xo.intersectObjects(fi.rayTargets,!1)[0];if(a&&(!o||a.distance<o.distance)){let u=fi.fromHit(a),f=u&&n.find(d=>d.extra===u);f&&(s=f,r=0)}if(s&&r<e){let u=s.obj?s.obj.position:s.extra.pos(),f=s.obj?au(s.obj):cu(u);Vo(u.x,u.y,u.z,s.kind==="freight"||s.kind==="old"?.5:s.kind==="city"?Math.max(.3,s.extra.size*.7):.3),Wo(s.kind,f.x,f.y-30,s.extra);return}let c=Xo.intersectObjects([...Fr.pickables.trees,...fi.pickables.trees],!1)[0];if(c){let u=Fr.swayers.find(d=>d.mesh===c.object&&d.inst===c.instanceId);if(u){Vo(u.x,u.y,u.z,u.r*1.6,10289003),Wo("tree",i,t-30,u);return}let f=fi.treeFromHit(c);if(f){Vo(f.x,f.y,f.z,f.r*1.6,10289003),Wo("tree",i,t-30,{city:f});return}}let l=Xo.intersectObjects([...Fr.pickables.water,...Fr.pickables.ground,...fi.pickables.water,...fi.pickables.ground],!1)[0];if(l){let u=l.point;l.object.name==="canal"||l.object.name==="creek"||l.object.name==="river"||qo({position:u})&&u.x<Ki+.3&&u.z>Cs(u.x)?(Vo(u.x,u.y,u.z,.25,16777215),l.object.name!=="river"&&lu(u.x,u.z),Wo("water",i,t-30)):(Vo(u.x,u.y,u.z,.15,16777215),Wo("ground",i,t))}}var yn=new Xc(Ui,Ke.domElement,Fp);for(let i of["pointerdown","touchend","keydown"])addEventListener(i,()=>zs(),{capture:!0});document.getElementById("home").onclick=()=>{zs(),yn.home(!0)};document.getElementById("peek").onclick=()=>{zs(),yn.peek()};var nu=-1,Fs=document.getElementById("place");document.getElementById("places").onclick=()=>{zs(),nu=(nu+1)%tu.length;let i=tu[nu];yn.goTo(i),Fs.textContent=i.name,Fs.classList.remove("away"),Fs.offsetWidth,Fs.classList.add("show"),clearTimeout(Fs.t),Fs.t=setTimeout(()=>Fs.classList.remove("show"),2200)};var hu=document.getElementById("mute");try{localStorage.getItem("birdseye-muted")==="1"&&Kh(!0)}catch{}var Bp=()=>{hu.textContent=kc()?"\u{1F507}":"\u{1F50A}"};hu.onclick=()=>{zs(),Kh(!kc()),Bp();try{localStorage.setItem("birdseye-muted",kc()?"1":"0")}catch{}};Bp();addEventListener("keydown",i=>{i.code==="KeyM"&&hu.onclick(),(i.code==="KeyH"||i.code==="Home")&&yn.home(!0),i.code==="KeyP"&&yn.peek(),i.code==="KeyG"&&document.getElementById("places").onclick()});for(let i of document.querySelectorAll("#buttons button"))i.addEventListener("pointerdown",t=>t.stopPropagation());var iu=innerWidth<innerHeight;addEventListener("resize",()=>{Ke.setSize(innerWidth,innerHeight),Ui.aspect=innerWidth/innerHeight,innerWidth<innerHeight!==iu&&(iu=!iu,yn.home())});function Yc(i,t,e,n=0){i.position.set(t.x,t.y,t.z),i.rotation.set(0,e,n)}var sM=new uc;function rM(){let i=yn.target,t=$n.clamp(yn.dist*.75,8,70);_n.target.position.set(i.x,0,i.z),_n.position.copy(_n.target.position).add($v),Math.abs(t-Rp)>t*.15&&(Rp=t,Object.assign(_n.shadow.camera,{left:-t,right:t,top:t,bottom:-t}),_n.shadow.camera.updateProjectionMatrix())}var Lp=Up.has("fps")?document.getElementById("fps"):null,ei=0,su=0,oM=0;Ke.shadowMap.autoUpdate=!1;function kp(){let i=Math.min(.05,sM.getDelta());ei+=i,cs.step(i),Ii.step(i),kr.step(i),Li.step(i),cs.cars.forEach(e=>{let n=Jo[e.id];if(n.visible=e.active,!e.active)return;let s=cs.where(e);Yc(n,{x:s.x,y:.004,z:s.z},eu(s.hx,s.hz));let r=n.userData.bed;if(r&&n.userData.tip!==void 0){let o=n.userData.tip+=i;r.rotation.z=-Math.sin(Math.min(1,o/2.6)*Math.PI)*.75,o>2.6&&(delete n.userData.tip,r.rotation.z=0)}}),Ii.dir!==Cp&&(Cp=Ii.dir,ls.reverse()),Ii.places().forEach((e,n)=>Yc(ls[n],e,eu(e.hx*e.car.facing,e.hz*e.car.facing),e.pitch)),kr.places().forEach((e,n)=>Yc(Hr[n],e,eu(e.hx,e.hz),e.pitch));let t=Li.place;Yc(Bs,{x:t.x,y:t.y+Math.sin(ei*1.6)*.004,z:t.z},t.yaw),Bs.rotation.x=Math.sin(ei*1.2)*.02,ei>Pp&&Li.turning<=0&&(Pp=ei+(Li.boost>0?.25:.7),lu(t.x-Math.cos(t.yaw)*.3,t.z+Math.sin(t.yaw)*.3));for(let e of ru)if(e.m.visible){e.t+=i;let n=e.t/e.life;if(n>=1){e.m.visible=!1;continue}let s=(e.big?.12:.06)+n*(e.big?.45:.25);e.m.scale.set(s,1,s),e.m.material.opacity=.45*(1-n)}for(let[e,n]of qc){let s=n+i;qc.set(e,s),e.scale.setScalar(s<.45?1+Math.sin(s/.45*Math.PI)*.35:1),e.material.emissive.setRGB(.55,.45,.05).multiplyScalar(Math.max(0,1-s/.9)),s>.9&&(qc.delete(e),e.scale.setScalar(1),e.material.emissive.setRGB(0,0,0))}for(let e of ou)if(e.m.visible){e.t+=i;let n=e.t/.6;if(n>=1){e.m.visible=!1;continue}let s=e.size*(.4+n*1.4);e.m.scale.set(s,1,s),e.m.material.opacity=.9*(1-n)}Fr.update(ei,i),fi.update(ei,i),yn.apply(),rM();for(let[e,n]of Yo){if(e.id!==void 0&&(!e.active||!e.stopped)){Zo(e,null,!1);continue}if(e.mover&&!e.mover.stopped){Zo(e,null,!1);continue}let s=n.at(),r=Math.max(1,yn.dist/14);n.sprite.position.set(s.position.x,s.position.y+n.lift*Math.max(1,r*.6)+Math.sin(ei*4)*.03*r,s.position.z),n.sprite.scale.setScalar(.42*r)}an.fog.near=yn.dist*1.25,an.fog.far=yn.dist*3.2,Ke.shadowMap.needsUpdate=yn.dist<60||(oM++&3)===0,Ke.render(an,Ui),ei>2&&ei<6&&(su+=i>1/40?1:0),ei>=6&&su>60&&Ke.getPixelRatio()>1&&(Ke.setPixelRatio(1),Ke.setSize(innerWidth,innerHeight),su=-1e9),Lp&&(Lp.textContent=`${Math.round(1/Math.max(i,.001))} fps \xB7 ${Ke.info.render.calls} draws \xB7 ${Ke.getPixelRatio()}x`),requestAnimationFrame(kp)}document.getElementById("loading").remove();setTimeout(()=>document.getElementById("title").classList.add("away"),5e3);requestAnimationFrame(kp);globalThis.__birdseye={traffic:cs,freight:Ii,old:kr,boat:Li,view:yn,last:Pi,camera:Ui,tap:Fp,signs:()=>Yo.size,city:fi,renderer:Ke,scene:an,screenOfEntry:i=>cu(i.pos()),screenOf:(i,t=0)=>au(i==="freight"?ls[t]:i==="old"?Hr[t]:i==="boat"?Bs:Jo[t]),snapshot:()=>({freight:Ii.head,old:kr.head,boat:Li.x,cars:cs.cars.map(i=>i.road==="fw"?i.t:i.s)})};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
