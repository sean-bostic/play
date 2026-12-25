(()=>{var Vo=/\/play\/[\w-]+-lab\//.test(location.pathname);if(Vo)for(let i of["getItem","setItem","removeItem"]){let e=Storage.prototype[i];Storage.prototype[i]=function(t,...n){return e.call(this,`lab:${t}`,...n)}}var su="160";var J0=0,Xf=1,j0=2;var Op=1,ru=2,Vi=3,Ti=0,bn=1,yt=2;var ps=0,Gr=1,qf=2,Yf=3,Zf=4,au=5,qs=100,Q0=101,eg=102,$f=103,Kf=104,tg=200,ou=201,ng=202,ig=203,vh=204,Xa=205,sg=206,rg=207,ag=208,og=209,lg=210,cg=211,hg=212,ug=213,fg=214,dg=0,pg=1,mg=2,vl=3,gg=4,xg=5,_g=6,yg=7,Fp=0,vg=1,Mg=2,ms=0,bg=1,Sg=2,Eg=3,lu=4,wg=5,Tg=6,Jf="attached",Ag="detached",zp=300,qr=301,Yr=302,Mh=303,bh=304,ec=306,en=1e3,Mn=1001,qa=1002,Qt=1003,Ml=1004;var za=1005;var Zt=1006,cu=1007;var ri=1008;var gs=1009,Rg=1010,Cg=1011,hu=1012,Bp=1013,fs=1014,Xi=1015,Yi=1016,kp=1017,Hp=1018,Zs=1020,Pg=1021,Ln=1023,Ig=1024,Lg=1025,$s=1026,Zr=1027,Ng=1028,Vp=1029,Dg=1030,Gp=1031,Wp=1033,zc=33776,Bc=33777,kc=33778,Hc=33779,jf=35840,Qf=35841,ed=35842,td=35843,Xp=36196,nd=37492,id=37496,sd=37808,rd=37809,ad=37810,od=37811,ld=37812,cd=37813,hd=37814,ud=37815,fd=37816,dd=37817,pd=37818,md=37819,gd=37820,xd=37821,Vc=36492,_d=36494,yd=36495,Ug=36283,vd=36284,Md=36285,bd=36286;var $r=2300,Js=2301,Gc=2302,Sd=2400,Ed=2401,wd=2402,Og=2500;var qp=0,tc=1,mo=2,Yp=3e3,Ks=3001,Fg=3200,zg=3201,Zp=0,Bg=1,ii="",at="srgb",tn="srgb-linear",uu="display-p3",nc="display-p3-linear",bl="linear",Lt="srgb",Sl="rec709",El="p3";var br=7680;var Td=519,kg=512,Hg=513,Vg=514,$p=515,Gg=516,Wg=517,Xg=518,qg=519,Sh=35044;var Ad="300 es",Eh=1035,qi=2e3,wl=2001,_s=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rd=1234567,Ba=Math.PI/180,Kr=180/Math.PI;function si(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function $t(i,e,t){return Math.max(e,Math.min(t,i))}function fu(i,e){return(i%e+e)%e}function Yg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Zg(i,e,t){return i!==e?(t-i)/(e-i):0}function ka(i,e,t){return(1-t)*i+t*e}function $g(i,e,t,n){return ka(i,e,1-Math.exp(-t*n))}function Kg(i,e=1){return e-Math.abs(fu(i,e*2)-e)}function Jg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function jg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ex(i,e){return i+Math.random()*(e-i)}function tx(i){return i*(.5-Math.random())}function nx(i){i!==void 0&&(Rd=i);let e=Rd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ix(i){return i*Ba}function sx(i){return i*Kr}function wh(i){return(i&i-1)===0&&i!==0}function rx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ax(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Kp={DEG2RAD:Ba,RAD2DEG:Kr,generateUUID:si,clamp:$t,euclideanModulo:fu,mapLinear:Yg,inverseLerp:Zg,lerp:ka,damp:$g,pingpong:Kg,smoothstep:Jg,smootherstep:jg,randInt:Qg,randFloat:ex,randFloatSpread:tx,seededRandom:nx,degToRad:ix,radToDeg:sx,isPowerOfTwo:wh,ceilPowerOfTwo:rx,floorPowerOfTwo:Tl,setQuaternionFromProperEuler:ax,normalize:gt,denormalize:wi},re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},it=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],y=s[1],_=s[4],M=s[7],A=s[2],w=s[5],R=s[8];return r[0]=a*x+o*y+l*A,r[3]=a*p+o*_+l*w,r[6]=a*m+o*M+l*R,r[1]=c*x+h*y+u*A,r[4]=c*p+h*_+u*w,r[7]=c*m+h*M+u*R,r[2]=f*x+d*y+g*A,r[5]=f*p+d*_+g*w,r[8]=f*m+d*M+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new it;function Jp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ox(){let i=Ya("canvas");return i.style.display="block",i}var Cd={};function Ha(i){i in Cd||(Cd[i]=!0,console.warn(i))}var Pd=new it().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Id=new it().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Go={[tn]:{transfer:bl,primaries:Sl,toReference:i=>i,fromReference:i=>i},[at]:{transfer:Lt,primaries:Sl,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[nc]:{transfer:bl,primaries:El,toReference:i=>i.applyMatrix3(Id),fromReference:i=>i.applyMatrix3(Pd)},[uu]:{transfer:Lt,primaries:El,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Id),fromReference:i=>i.applyMatrix3(Pd).convertLinearToSRGB()}},lx=new Set([tn,nc]),ut={enabled:!0,_workingColorSpace:tn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!lx.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Go[e].toReference,s=Go[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Go[i].primaries},getTransfer:function(i){return i===ii?bl:Go[i].transfer}};function Wr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sr,Al=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Sr===void 0&&(Sr=Ya("canvas")),Sr.width=e.width,Sr.height=e.height;let n=Sr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Sr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ya("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wr(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wr(t[n]/255)*255):t[n]=Wr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cx=0,Rl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=si(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qc(s[a].image)):r.push(qc(s[a]))}else r=qc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hx=0,mn=class i extends _s{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mn,s=Mn,r=Zt,a=ri,o=Ln,l=gs,c=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=si(),this.name="",this.source=new Rl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ha("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ks?at:ii),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case en:e.x=e.x-Math.floor(e.x);break;case Mn:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case en:e.y=e.y-Math.floor(e.y);break;case Mn:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ha("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===at?Ks:Yp}set encoding(e){Ha("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ks?at:ii}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=zp;mn.DEFAULT_ANISOTROPY=1;var dt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,M=(d+1)/2,A=(m+1)/2,w=(h+f)/4,R=(u+x)/4,U=(g+p)/4;return _>M&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=R/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=U/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=U/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Th=class extends _s{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(Ha("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ks?at:ii),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Rl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zi=class extends Th{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cl=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ah=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let p=1-o,m=l*f+c*d+h*g+u*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let A=Math.sqrt(_),w=Math.atan2(A,m*y);p=Math.sin(p*w)/A,o=Math.sin(o*w)/A}let M=o*y;if(l=l*p+f*M,c=c*p+d*M,h=h*p+g*M,u=u*p+x*M,p===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ld.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ld.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yc.copy(this).projectOnVector(e),this.sub(Yc)}reflect(e){return this.sub(Yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yc=new C,Ld=new wt,ai=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mi):mi.fromBufferAttribute(r,a),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(e.matrixWorld),this.union(Wo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ia),Xo.subVectors(this.max,Ia),Er.subVectors(e.a,Ia),wr.subVectors(e.b,Ia),Tr.subVectors(e.c,Ia),os.subVectors(wr,Er),ls.subVectors(Tr,wr),Hs.subVectors(Er,Tr);let t=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Hs.z,Hs.y,os.z,0,-os.x,ls.z,0,-ls.x,Hs.z,0,-Hs.x,-os.y,os.x,0,-ls.y,ls.x,0,-Hs.y,Hs.x,0];return!Zc(t,Er,wr,Tr,Xo)||(t=[1,0,0,0,1,0,0,0,1],!Zc(t,Er,wr,Tr,Xo))?!1:(qo.crossVectors(os,ls),t=[qo.x,qo.y,qo.z],Zc(t,Er,wr,Tr,Xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Oi=[new C,new C,new C,new C,new C,new C,new C,new C],mi=new C,Wo=new ai,Er=new C,wr=new C,Tr=new C,os=new C,ls=new C,Hs=new C,Ia=new C,Xo=new C,qo=new C,Vs=new C;function Zc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vs.fromArray(i,r);let o=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),l=e.dot(Vs),c=t.dot(Vs),h=n.dot(Vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ux=new ai,La=new C,$c=new C,Zn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ux.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;La.subVectors(e,this.center);let t=La.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(La,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(La.copy(e.center).add($c)),this.expandByPoint(La.copy(e.center).sub($c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fi=new C,Kc=new C,Yo=new C,cs=new C,Jc=new C,Zo=new C,jc=new C,js=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Kc.copy(e).add(t).multiplyScalar(.5),Yo.copy(t).sub(e).normalize(),cs.copy(this.origin).sub(Kc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Yo),o=cs.dot(this.direction),l=-cs.dot(Yo),c=cs.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Kc).addScaledVector(Yo,f),d}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,s,r){Jc.subVectors(t,e),Zo.subVectors(n,e),jc.crossVectors(Jc,Zo);let a=this.direction.dot(jc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;cs.subVectors(this.origin,e);let l=o*this.direction.dot(Zo.crossVectors(cs,Zo));if(l<0)return null;let c=o*this.direction.dot(Jc.cross(cs));if(c<0||l+c>a)return null;let h=-o*cs.dot(jc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,x,p)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ar.setFromMatrixColumn(e,0).length(),r=1/Ar.setFromMatrixColumn(e,1).length(),a=1/Ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f+x*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fx,e,dx)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),hs.crossVectors(n,qn),hs.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),hs.crossVectors(n,qn)),hs.normalize(),$o.crossVectors(qn,hs),s[0]=hs.x,s[4]=$o.x,s[8]=qn.x,s[1]=hs.y,s[5]=$o.y,s[9]=qn.y,s[2]=hs.z,s[6]=$o.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],y=n[3],_=n[7],M=n[11],A=n[15],w=s[0],R=s[4],U=s[8],S=s[12],E=s[1],D=s[5],k=s[9],J=s[13],I=s[2],O=s[6],H=s[10],K=s[14],j=s[3],Z=s[7],te=s[11],ie=s[15];return r[0]=a*w+o*E+l*I+c*j,r[4]=a*R+o*D+l*O+c*Z,r[8]=a*U+o*k+l*H+c*te,r[12]=a*S+o*J+l*K+c*ie,r[1]=h*w+u*E+f*I+d*j,r[5]=h*R+u*D+f*O+d*Z,r[9]=h*U+u*k+f*H+d*te,r[13]=h*S+u*J+f*K+d*ie,r[2]=g*w+x*E+p*I+m*j,r[6]=g*R+x*D+p*O+m*Z,r[10]=g*U+x*k+p*H+m*te,r[14]=g*S+x*J+p*K+m*ie,r[3]=y*w+_*E+M*I+A*j,r[7]=y*R+_*D+M*O+A*Z,r[11]=y*U+_*k+M*H+A*te,r[15]=y*S+_*J+M*K+A*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+x*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+p*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+m*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],y=u*p*c-x*f*c+x*l*d-o*p*d-u*l*m+o*f*m,_=g*f*c-h*p*c-g*l*d+a*p*d+h*l*m-a*f*m,M=h*x*c-g*u*c+g*o*d-a*x*d-h*o*m+a*u*m,A=g*u*l-h*x*l-g*o*f+a*x*f+h*o*p-a*u*p,w=t*y+n*_+s*M+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=y*R,e[1]=(x*f*r-u*p*r-x*s*d+n*p*d+u*s*m-n*f*m)*R,e[2]=(o*p*r-x*l*r+x*s*c-n*p*c-o*s*m+n*l*m)*R,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*R,e[4]=_*R,e[5]=(h*p*r-g*f*r+g*s*d-t*p*d-h*s*m+t*f*m)*R,e[6]=(g*l*r-a*p*r-g*s*c+t*p*c+a*s*m-t*l*m)*R,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*d+t*l*d)*R,e[8]=M*R,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*m-t*u*m)*R,e[10]=(a*x*r-g*o*r+g*n*c-t*x*c-a*n*m+t*o*m)*R,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*d-t*o*d)*R,e[12]=A*R,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*p+t*u*p)*R,e[14]=(g*o*s-a*x*s-g*n*l+t*x*l+a*n*p-t*o*p)*R,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,x=a*h,p=a*u,m=o*u,y=l*c,_=l*h,M=l*u,A=n.x,w=n.y,R=n.z;return s[0]=(1-(x+m))*A,s[1]=(d+M)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(f+m))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(g+_)*R,s[9]=(p-y)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ar.set(s[0],s[1],s[2]).length(),a=Ar.set(s[4],s[5],s[6]).length(),o=Ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],gi.copy(this);let c=1/r,h=1/a,u=1/o;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=u,gi.elements[9]*=u,gi.elements[10]*=u,t.setFromRotationMatrix(gi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=qi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(o===qi)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===wl)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=qi){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,d=(n+s)*h,g,x;if(o===qi)g=(a+r)*u,x=-2*u;else if(o===wl)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ar=new C,gi=new Ee,fx=new C(0,0,0),dx=new C(1,1,1),hs=new C,$o=new C,qn=new C,Nd=new Ee,Dd=new wt,Qs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qs.DEFAULT_ORDER="XYZ";var Za=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},px=0,Ud=new C,Rr=new wt,zi=new Ee,Ko=new C,Na=new C,mx=new C,gx=new wt,Od=new C(1,0,0),Fd=new C(0,1,0),zd=new C(0,0,1),xx={type:"added"},_x={type:"removed"},zt=class i extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Qs,n=new wt,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new it}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.premultiply(Rr),this}rotateX(e){return this.rotateOnAxis(Od,e)}rotateY(e){return this.rotateOnAxis(Fd,e)}rotateZ(e){return this.rotateOnAxis(zd,e)}translateOnAxis(e,t){return Ud.copy(e).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Od,e)}translateY(e){return this.translateOnAxis(Fd,e)}translateZ(e){return this.translateOnAxis(zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ko.copy(e):Ko.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Na,Ko,this.up):zi.lookAt(Ko,Na,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(zi),this.quaternion.premultiply(Rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(xx)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_x)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,e,mx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,gx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};zt.DEFAULT_UP=new C(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xi=new C,Bi=new C,Qc=new C,ki=new C,Cr=new C,Pr=new C,Bd=new C,eh=new C,th=new C,nh=new C,Jo=!1,Br=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xi.subVectors(s,t),Bi.subVectors(n,t),Qc.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(Bi),l=xi.dot(Qc),c=Bi.dot(Bi),h=Bi.dot(Qc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getUV(e,t,n,s,r,a,o,l){return Jo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Jo=!0),this.getInterpolation(e,t,n,s,r,a,o,l)}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static isFrontFacing(e,t,n,s){return xi.subVectors(n,t),Bi.subVectors(e,t),xi.cross(Bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),xi.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Jo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Jo=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Cr.subVectors(s,n),Pr.subVectors(r,n),eh.subVectors(e,n);let l=Cr.dot(eh),c=Pr.dot(eh);if(l<=0&&c<=0)return t.copy(n);th.subVectors(e,s);let h=Cr.dot(th),u=Pr.dot(th);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Cr,a);nh.subVectors(e,r);let d=Cr.dot(nh),g=Pr.dot(nh);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Pr,o);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Bd.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Bd,o);let m=1/(p+x+f);return a=x*m,o=f*m,t.copy(n).addScaledVector(Cr,a).addScaledVector(Pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},jo={h:0,s:0,l:0};function ih(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=at){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=fu(e,1),t=$t(t,0,1),n=$t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ih(a,r,e+1/3),this.g=ih(a,r,e),this.b=ih(a,r,e-1/3)}return ut.toWorkingColorSpace(this,s),this}setStyle(e,t=at){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=at){let n=jp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}copyLinearToSRGB(e){return this.r=Xc(e.r),this.g=Xc(e.g),this.b=Xc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=at){return ut.fromWorkingColorSpace(vn.copy(this),e),Math.round($t(vn.r*255,0,255))*65536+Math.round($t(vn.g*255,0,255))*256+Math.round($t(vn.b*255,0,255))}getHexString(e=at){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=at){ut.fromWorkingColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==at?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(jo);let n=ka(us.h,jo.h,t),s=ka(us.s,jo.s,t),r=ka(us.l,jo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Ae;Ae.NAMES=jp;var yx=0,$n=class extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=si(),this.name="",this.type="Material",this.blending=Gr,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=Xa,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=vl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=br,this.stencilZFail=br,this.stencilZPass=br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gr&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vh&&(n.blendSrc=this.blendSrc),this.blendDst!==Xa&&(n.blendDst=this.blendDst),this.blendEquation!==qs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vl&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Td&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==br&&(n.stencilFail=this.stencilFail),this.stencilZFail!==br&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==br&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Kt=class extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Fp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wi=vx();function vx(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Mx(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=$t(i,-65504,65504),Wi.floatView[0]=i;let e=Wi.uint32View[0],t=e>>23&511;return Wi.baseTable[t]+((e&8388607)>>Wi.shiftTable[t])}function bx(i){let e=i>>10;return Wi.uint32View[0]=Wi.mantissaTable[Wi.offsetTable[e]+(i&1023)]+Wi.exponentTable[e],Wi.floatView[0]}var Qp={toHalfFloat:Mx,fromHalfFloat:bx},Yt=new C,Qo=new re,xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sh&&(e.usage=this.usage),e}};var Pl=class extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Il=class extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pe=class extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Sx=0,ni=new Ee,sh=new zt,Ir=new C,Yn=new ai,Da=new ai,un=new C,ot=class i extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jp(e)?Il:Pl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return sh.lookAt(e),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Pe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Da.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Yn.min,Da.min),Yn.expandByPoint(un),un.addVectors(Yn.max,Da.max),Yn.expandByPoint(un)):(Yn.expandByPoint(Da.min),Yn.expandByPoint(Da.max))}Yn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(un));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)un.fromBufferAttribute(o,c),l&&(Ir.fromBufferAttribute(e,c),un.add(Ir)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<o;E++)c[E]=new C,h[E]=new C;let u=new C,f=new C,d=new C,g=new re,x=new re,p=new re,m=new C,y=new C;function _(E,D,k){u.fromArray(s,E*3),f.fromArray(s,D*3),d.fromArray(s,k*3),g.fromArray(a,E*2),x.fromArray(a,D*2),p.fromArray(a,k*2),f.sub(u),d.sub(u),x.sub(g),p.sub(g);let J=1/(x.x*p.y-p.x*x.y);isFinite(J)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-x.y).multiplyScalar(J),y.copy(d).multiplyScalar(x.x).addScaledVector(f,-p.x).multiplyScalar(J),c[E].add(m),c[D].add(m),c[k].add(m),h[E].add(y),h[D].add(y),h[k].add(y))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let E=0,D=M.length;E<D;++E){let k=M[E],J=k.start,I=k.count;for(let O=J,H=J+I;O<H;O+=3)_(n[O+0],n[O+1],n[O+2])}let A=new C,w=new C,R=new C,U=new C;function S(E){R.fromArray(r,E*3),U.copy(R);let D=c[E];A.copy(D),A.sub(R.multiplyScalar(R.dot(D))).normalize(),w.crossVectors(U,D);let J=w.dot(h[E])<0?-1:1;l[E*4]=A.x,l[E*4+1]=A.y,l[E*4+2]=A.z,l[E*4+3]=J}for(let E=0,D=M.length;E<D;++E){let k=M[E],J=k.start,I=k.count;for(let O=J,H=J+I;O<H;O+=3)S(n[O+0]),S(n[O+1]),S(n[O+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new xt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kd=new Ee,Gs=new js,el=new Zn,Hd=new C,Lr=new C,Nr=new C,Dr=new C,rh=new C,tl=new C,nl=new re,il=new re,sl=new re,Vd=new C,Gd=new C,Wd=new C,rl=new C,al=new C,Ye=class extends zt{constructor(e=new ot,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){tl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(rh.fromBufferAttribute(u,e),a?tl.addScaledVector(rh,h):tl.addScaledVector(rh.sub(t),h))}t.add(tl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),Gs.copy(e.ray).recast(e.near),!(el.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(el,Hd)===null||Gs.origin.distanceToSquared(Hd)>(e.far-e.near)**2))&&(kd.copy(r).invert(),Gs.copy(e.ray).applyMatrix4(kd),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],y=Math.max(p.start,d.start),_=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,A=_;M<A;M+=3){let w=o.getX(M),R=o.getX(M+1),U=o.getX(M+2);s=ol(this,m,e,n,c,h,u,w,R,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let y=o.getX(p),_=o.getX(p+1),M=o.getX(p+2);s=ol(this,a,e,n,c,h,u,y,_,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],y=Math.max(p.start,d.start),_=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,A=_;M<A;M+=3){let w=M,R=M+1,U=M+2;s=ol(this,m,e,n,c,h,u,w,R,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let y=p,_=p+1,M=p+2;s=ol(this,a,e,n,c,h,u,y,_,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Ex(i,e,t,n,s,r,a,o){let l;if(e.side===bn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ti,o),l===null)return null;al.copy(o),al.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(al);return c<t.near||c>t.far?null:{distance:c,point:al.clone(),object:i}}function ol(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Lr),i.getVertexPosition(l,Nr),i.getVertexPosition(c,Dr);let h=Ex(i,e,t,n,Lr,Nr,Dr,rl);if(h){s&&(nl.fromBufferAttribute(s,o),il.fromBufferAttribute(s,l),sl.fromBufferAttribute(s,c),h.uv=Br.getInterpolation(rl,Lr,Nr,Dr,nl,il,sl,new re)),r&&(nl.fromBufferAttribute(r,o),il.fromBufferAttribute(r,l),sl.fromBufferAttribute(r,c),h.uv1=Br.getInterpolation(rl,Lr,Nr,Dr,nl,il,sl,new re),h.uv2=h.uv1),a&&(Vd.fromBufferAttribute(a,o),Gd.fromBufferAttribute(a,l),Wd.fromBufferAttribute(a,c),h.normal=Br.getInterpolation(rl,Lr,Nr,Dr,Vd,Gd,Wd,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};Br.getNormal(Lr,Nr,Dr,u.normal),h.face=u}return h}var Ai=class i extends ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2));function g(x,p,m,y,_,M,A,w,R,U,S){let E=M/R,D=A/U,k=M/2,J=A/2,I=w/2,O=R+1,H=U+1,K=0,j=0,Z=new C;for(let te=0;te<H;te++){let ie=te*D-J;for(let pe=0;pe<O;pe++){let W=pe*E-k;Z[x]=W*y,Z[p]=ie*_,Z[m]=I,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[p]=0,Z[m]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(pe/R),u.push(1-te/U),K+=1}}for(let te=0;te<U;te++)for(let ie=0;ie<R;ie++){let pe=f+ie+O*te,W=f+ie+O*(te+1),ee=f+(ie+1)+O*(te+1),me=f+(ie+1)+O*te;l.push(pe,W,me),l.push(W,ee,me),j+=6}o.addGroup(d,j,S),d+=j,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Jr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=Jr(i[t]);for(let s in n)e[s]=n[s]}return e}function wx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function em(i){return i.getRenderTarget()===null?i.outputColorSpace:ut.workingColorSpace}var Tx={clone:Jr,merge:Cn},Ax=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ax,this.fragmentShader=Rx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jr(e.uniforms),this.uniformsGroups=wx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ll=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=qi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xt=class extends Ll{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ur=-90,Or=1,$a=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(Ur,Or,e,t);s.layers=this.layers,this.add(s);let r=new Xt(Ur,Or,e,t);r.layers=this.layers,this.add(r);let a=new Xt(Ur,Or,e,t);a.layers=this.layers,this.add(a);let o=new Xt(Ur,Or,e,t);o.layers=this.layers,this.add(o);let l=new Xt(Ur,Or,e,t);l.layers=this.layers,this.add(l);let c=new Xt(Ur,Or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===qi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Nl=class extends mn{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:qr,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ka=class extends Zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(Ha("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ks?at:ii),this.texture=new Nl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Zt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ai(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:Jr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:ps});r.uniforms.tEquirect.value=t;let a=new Ye(s,r),o=t.minFilter;return t.minFilter===ri&&(t.minFilter=Zt),new $a(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ah=new C,Cx=new C,Px=new it,Gi=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ah.subVectors(n,t).cross(Cx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ah),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Px.getNormalMatrix(e),s=this.coplanarPoint(ah).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ws=new Zn,ll=new C,Ja=class{constructor(e=new Gi,t=new Gi,n=new Gi,s=new Gi,r=new Gi,a=new Gi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qi){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],p=s[11],m=s[12],y=s[13],_=s[14],M=s[15];if(n[0].setComponents(l-r,f-c,p-d,M-m).normalize(),n[1].setComponents(l+r,f+c,p+d,M+m).normalize(),n[2].setComponents(l+a,f+h,p+g,M+y).normalize(),n[3].setComponents(l-a,f-h,p-g,M-y).normalize(),n[4].setComponents(l-o,f-u,p-x,M-_).normalize(),t===qi)n[5].setComponents(l+o,f+u,p+x,M+_).normalize();else if(t===wl)n[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){return Ws.center.set(0,0,0),Ws.radius=.7071067811865476,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ll.x=s.normal.x>0?e.max.x:e.min.x,ll.y=s.normal.y>0?e.max.y:e.min.y,ll.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function tm(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ix(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,f=c.usage,d=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),c.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){let f=h.array,d=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),d.count===-1&&g.length===0&&i.bufferSubData(u,0,f),g.length!==0){for(let x=0,p=g.length;x<p;x++){let m=g[x];t?i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}d.count!==-1&&(t?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var Ri=class i extends ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let y=m*f-a;for(let _=0;_<c;_++){let M=_*u-r;g.push(M,-y,0),x.push(0,0,1),p.push(_/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let _=y+c*m,M=y+c*(m+1),A=y+1+c*(m+1),w=y+1+c*m;d.push(_,M,w),d.push(M,A,w)}this.setIndex(d),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nx=`#ifdef USE_ALPHAHASH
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
#endif`,Dx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ox=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zx=`#ifdef USE_AOMAP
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
#endif`,Bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kx=`#ifdef USE_BATCHING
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
#endif`,Hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Vx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xx=`#ifdef USE_IRIDESCENCE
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
#endif`,qx=`#ifdef USE_BUMPMAP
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
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,e_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,t_=`#define PI 3.141592653589793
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
} // validated`,n_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i_=`vec3 transformedNormal = objectNormal;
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
#endif`,s_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l_="gl_FragColor = linearToOutputTexel( gl_FragColor );",c_=`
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
}`,h_=`#ifdef USE_ENVMAP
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
#endif`,u_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f_=`#ifdef USE_ENVMAP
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
#endif`,d_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,__=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y_=`#ifdef USE_GRADIENTMAP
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
}`,v_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,M_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E_=`uniform bool receiveShadow;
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
#endif`,w_=`#ifdef USE_ENVMAP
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
#endif`,T_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P_=`PhysicalMaterial material;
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
#endif`,I_=`struct PhysicalMaterial {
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
}`,L_=`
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
#endif`,N_=`#if defined( RE_IndirectDiffuse )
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
#endif`,D_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,z_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,B_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V_=`#if defined( USE_POINTS_UV )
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
#endif`,G_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X_=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q_=`#ifdef USE_MORPHNORMALS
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
#endif`,Y_=`#ifdef USE_MORPHTARGETS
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
#endif`,Z_=`#ifdef USE_MORPHTARGETS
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
#endif`,$_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ey=`#ifdef USE_NORMALMAP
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
#endif`,ty=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ny=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ay=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,oy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ly=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,my=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gy=`float getShadowMask() {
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
}`,xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_y=`#ifdef USE_SKINNING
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
#endif`,yy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vy=`#ifdef USE_SKINNING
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
#endif`,My=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,by=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ey=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wy=`#ifdef USE_TRANSMISSION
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
#endif`,Ty=`#ifdef USE_TRANSMISSION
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Py=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Iy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ly=`uniform sampler2D t2D;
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
}`,Ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Oy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fy=`#include <common>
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
}`,zy=`#if DEPTH_PACKING == 3200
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
}`,By=`#define DISTANCE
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
}`,ky=`#define DISTANCE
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`uniform float scale;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,Xy=`#include <common>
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
}`,qy=`uniform vec3 diffuse;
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
}`,Yy=`#define LAMBERT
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
}`,Zy=`#define LAMBERT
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
}`,$y=`#define MATCAP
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
}`,Ky=`#define MATCAP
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
}`,Jy=`#define NORMAL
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
}`,jy=`#define NORMAL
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
}`,Qy=`#define PHONG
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
}`,ev=`#define PHONG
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
}`,tv=`#define STANDARD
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
}`,nv=`#define STANDARD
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
}`,iv=`#define TOON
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
}`,sv=`#define TOON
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
}`,rv=`uniform float size;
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
}`,av=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,lv=`uniform vec3 color;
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
}`,cv=`uniform float rotation;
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
}`,hv=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Lx,alphahash_pars_fragment:Nx,alphamap_fragment:Dx,alphamap_pars_fragment:Ux,alphatest_fragment:Ox,alphatest_pars_fragment:Fx,aomap_fragment:zx,aomap_pars_fragment:Bx,batching_pars_vertex:kx,batching_vertex:Hx,begin_vertex:Vx,beginnormal_vertex:Gx,bsdfs:Wx,iridescence_fragment:Xx,bumpmap_pars_fragment:qx,clipping_planes_fragment:Yx,clipping_planes_pars_fragment:Zx,clipping_planes_pars_vertex:$x,clipping_planes_vertex:Kx,color_fragment:Jx,color_pars_fragment:jx,color_pars_vertex:Qx,color_vertex:e_,common:t_,cube_uv_reflection_fragment:n_,defaultnormal_vertex:i_,displacementmap_pars_vertex:s_,displacementmap_vertex:r_,emissivemap_fragment:a_,emissivemap_pars_fragment:o_,colorspace_fragment:l_,colorspace_pars_fragment:c_,envmap_fragment:h_,envmap_common_pars_fragment:u_,envmap_pars_fragment:f_,envmap_pars_vertex:d_,envmap_physical_pars_fragment:w_,envmap_vertex:p_,fog_vertex:m_,fog_pars_vertex:g_,fog_fragment:x_,fog_pars_fragment:__,gradientmap_pars_fragment:y_,lightmap_fragment:v_,lightmap_pars_fragment:M_,lights_lambert_fragment:b_,lights_lambert_pars_fragment:S_,lights_pars_begin:E_,lights_toon_fragment:T_,lights_toon_pars_fragment:A_,lights_phong_fragment:R_,lights_phong_pars_fragment:C_,lights_physical_fragment:P_,lights_physical_pars_fragment:I_,lights_fragment_begin:L_,lights_fragment_maps:N_,lights_fragment_end:D_,logdepthbuf_fragment:U_,logdepthbuf_pars_fragment:O_,logdepthbuf_pars_vertex:F_,logdepthbuf_vertex:z_,map_fragment:B_,map_pars_fragment:k_,map_particle_fragment:H_,map_particle_pars_fragment:V_,metalnessmap_fragment:G_,metalnessmap_pars_fragment:W_,morphcolor_vertex:X_,morphnormal_vertex:q_,morphtarget_pars_vertex:Y_,morphtarget_vertex:Z_,normal_fragment_begin:$_,normal_fragment_maps:K_,normal_pars_fragment:J_,normal_pars_vertex:j_,normal_vertex:Q_,normalmap_pars_fragment:ey,clearcoat_normal_fragment_begin:ty,clearcoat_normal_fragment_maps:ny,clearcoat_pars_fragment:iy,iridescence_pars_fragment:sy,opaque_fragment:ry,packing:ay,premultiplied_alpha_fragment:oy,project_vertex:ly,dithering_fragment:cy,dithering_pars_fragment:hy,roughnessmap_fragment:uy,roughnessmap_pars_fragment:fy,shadowmap_pars_fragment:dy,shadowmap_pars_vertex:py,shadowmap_vertex:my,shadowmask_pars_fragment:gy,skinbase_vertex:xy,skinning_pars_vertex:_y,skinning_vertex:yy,skinnormal_vertex:vy,specularmap_fragment:My,specularmap_pars_fragment:by,tonemapping_fragment:Sy,tonemapping_pars_fragment:Ey,transmission_fragment:wy,transmission_pars_fragment:Ty,uv_pars_fragment:Ay,uv_pars_vertex:Ry,uv_vertex:Cy,worldpos_vertex:Py,background_vert:Iy,background_frag:Ly,backgroundCube_vert:Ny,backgroundCube_frag:Dy,cube_vert:Uy,cube_frag:Oy,depth_vert:Fy,depth_frag:zy,distanceRGBA_vert:By,distanceRGBA_frag:ky,equirect_vert:Hy,equirect_frag:Vy,linedashed_vert:Gy,linedashed_frag:Wy,meshbasic_vert:Xy,meshbasic_frag:qy,meshlambert_vert:Yy,meshlambert_frag:Zy,meshmatcap_vert:$y,meshmatcap_frag:Ky,meshnormal_vert:Jy,meshnormal_frag:jy,meshphong_vert:Qy,meshphong_frag:ev,meshphysical_vert:tv,meshphysical_frag:nv,meshtoon_vert:iv,meshtoon_frag:sv,points_vert:rv,points_frag:av,shadow_vert:ov,shadow_frag:lv,sprite_vert:cv,sprite_frag:hv},fe={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Ei={basic:{uniforms:Cn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Cn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ae(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Cn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Cn([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Cn([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ae(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Cn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Cn([fe.points,fe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Cn([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Cn([fe.common,fe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Cn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Cn([fe.sprite,fe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Cn([fe.common,fe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Cn([fe.lights,fe.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Ei.physical={uniforms:Cn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var cl={r:0,b:0,g:0};function uv(i,e,t,n,s,r,a){let o=new Ae(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(p,m){let y=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?t:e).get(_)),_===null?x(o,l):_&&_.isColor&&(x(_,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===ec)?(h===void 0&&(h=new Ye(new Ai(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Jr(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=ut.getTransfer(_.colorSpace)!==Lt,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ye(new Ri(2,2),new gn({name:"BackgroundMaterial",uniforms:Jr(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=ut.getTransfer(_.colorSpace)!==Lt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function x(p,m){p.getRGB(cl,em(i)),n.buffers.color.setClear(cl.r,cl.g,cl.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(p,m=1){o.set(p),l=m,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,x(o,l)},render:g}}function fv(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=p(null),c=l,h=!1;function u(I,O,H,K,j){let Z=!1;if(a){let te=x(K,H,O);c!==te&&(c=te,d(c.object)),Z=m(I,K,H,j),Z&&y(I,K,H,j)}else{let te=O.wireframe===!0;(c.geometry!==K.id||c.program!==H.id||c.wireframe!==te)&&(c.geometry=K.id,c.program=H.id,c.wireframe=te,Z=!0)}j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(Z||h)&&(h=!1,U(I,O,H,K),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(I){return n.isWebGL2?i.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?i.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function x(I,O,H){let K=H.wireframe===!0,j=o[I.id];j===void 0&&(j={},o[I.id]=j);let Z=j[O.id];Z===void 0&&(Z={},j[O.id]=Z);let te=Z[K];return te===void 0&&(te=p(f()),Z[K]=te),te}function p(I){let O=[],H=[],K=[];for(let j=0;j<s;j++)O[j]=0,H[j]=0,K[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:K,object:I,attributes:{},index:null}}function m(I,O,H,K){let j=c.attributes,Z=O.attributes,te=0,ie=H.getAttributes();for(let pe in ie)if(ie[pe].location>=0){let ee=j[pe],me=Z[pe];if(me===void 0&&(pe==="instanceMatrix"&&I.instanceMatrix&&(me=I.instanceMatrix),pe==="instanceColor"&&I.instanceColor&&(me=I.instanceColor)),ee===void 0||ee.attribute!==me||me&&ee.data!==me.data)return!0;te++}return c.attributesNum!==te||c.index!==K}function y(I,O,H,K){let j={},Z=O.attributes,te=0,ie=H.getAttributes();for(let pe in ie)if(ie[pe].location>=0){let ee=Z[pe];ee===void 0&&(pe==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),pe==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor));let me={};me.attribute=ee,ee&&ee.data&&(me.data=ee.data),j[pe]=me,te++}c.attributes=j,c.attributesNum=te,c.index=K}function _(){let I=c.newAttributes;for(let O=0,H=I.length;O<H;O++)I[O]=0}function M(I){A(I,0)}function A(I,O){let H=c.newAttributes,K=c.enabledAttributes,j=c.attributeDivisors;H[I]=1,K[I]===0&&(i.enableVertexAttribArray(I),K[I]=1),j[I]!==O&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,O),j[I]=O)}function w(){let I=c.newAttributes,O=c.enabledAttributes;for(let H=0,K=O.length;H<K;H++)O[H]!==I[H]&&(i.disableVertexAttribArray(H),O[H]=0)}function R(I,O,H,K,j,Z,te){te===!0?i.vertexAttribIPointer(I,O,H,j,Z):i.vertexAttribPointer(I,O,H,K,j,Z)}function U(I,O,H,K){if(n.isWebGL2===!1&&(I.isInstancedMesh||K.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let j=K.attributes,Z=H.getAttributes(),te=O.defaultAttributeValues;for(let ie in Z){let pe=Z[ie];if(pe.location>=0){let W=j[ie];if(W===void 0&&(ie==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),ie==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),W!==void 0){let ee=W.normalized,me=W.itemSize,Me=t.get(W);if(Me===void 0)continue;let be=Me.buffer,Ue=Me.type,He=Me.bytesPerElement,Se=n.isWebGL2===!0&&(Ue===i.INT||Ue===i.UNSIGNED_INT||W.gpuType===Bp);if(W.isInterleavedBufferAttribute){let Fe=W.data,P=Fe.stride,ce=W.offset;if(Fe.isInstancedInterleavedBuffer){for(let Y=0;Y<pe.locationSize;Y++)A(pe.location+Y,Fe.meshPerAttribute);I.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Fe.meshPerAttribute*Fe.count)}else for(let Y=0;Y<pe.locationSize;Y++)M(pe.location+Y);i.bindBuffer(i.ARRAY_BUFFER,be);for(let Y=0;Y<pe.locationSize;Y++)R(pe.location+Y,me/pe.locationSize,Ue,ee,P*He,(ce+me/pe.locationSize*Y)*He,Se)}else{if(W.isInstancedBufferAttribute){for(let Fe=0;Fe<pe.locationSize;Fe++)A(pe.location+Fe,W.meshPerAttribute);I.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Fe=0;Fe<pe.locationSize;Fe++)M(pe.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,be);for(let Fe=0;Fe<pe.locationSize;Fe++)R(pe.location+Fe,me/pe.locationSize,Ue,ee,me*He,me/pe.locationSize*Fe*He,Se)}}else if(te!==void 0){let ee=te[ie];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(pe.location,ee);break;case 3:i.vertexAttrib3fv(pe.location,ee);break;case 4:i.vertexAttrib4fv(pe.location,ee);break;default:i.vertexAttrib1fv(pe.location,ee)}}}}w()}function S(){k();for(let I in o){let O=o[I];for(let H in O){let K=O[H];for(let j in K)g(K[j].object),delete K[j];delete O[H]}delete o[I]}}function E(I){if(o[I.id]===void 0)return;let O=o[I.id];for(let H in O){let K=O[H];for(let j in K)g(K[j].object),delete K[j];delete O[H]}delete o[I.id]}function D(I){for(let O in o){let H=o[O];if(H[I.id]===void 0)continue;let K=H[I.id];for(let j in K)g(K[j].object),delete K[j];delete H[I.id]}}function k(){J(),h=!0,c!==l&&(c=l,d(c.object))}function J(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:k,resetDefaultState:J,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:M,disableUnusedAttributes:w}}function dv(i,e,t,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,g;if(s)d=i,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,u,f),t.update(u,r,f)}function c(h,u,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function pv(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,M=a||e.has("OES_texture_float"),A=_&&M,w=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:M,floatVertexTextures:A,maxSamples:w}}function mv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Gi,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,_=y*4,M=m.clippingState||null;l.value=M,M=h(g,f,_,d);for(let A=0;A!==_;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,M=d;_!==x;++_,M+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function gv(i){let e=new WeakMap;function t(a,o){return o===Mh?a.mapping=qr:o===bh&&(a.mapping=Yr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Mh||o===bh)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ka(l.height/2);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var jr=class extends Ll{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kr=4,Xd=[.125,.215,.35,.446,.526,.582],Ys=20,oh=new jr,qd=new Ae,lh=null,ch=0,hh=0,Xs=(1+Math.sqrt(5))/2,Fr=1/Xs,Yd=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,Xs,Fr),new C(0,Xs,-Fr),new C(Fr,0,Xs),new C(-Fr,0,Xs),new C(Xs,Fr,0),new C(-Xs,Fr,0)],Qr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lh,ch,hh),e.scissorTest=!1,hl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qr||e.mapping===Yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:Yi,format:Ln,colorSpace:tn,depthBuffer:!1},s=Zd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xv(r)),this._blurMaterial=_v(r,e,t)}return s}_compileMaterial(e){let t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,oh)}_sceneToCubeUV(e,t,n,s){let o=new Xt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(qd),h.toneMapping=ms,h.autoClear=!1;let d=new Kt({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),g=new Ye(new Ai,d),x=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,x=!0):(d.color.copy(qd),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):y===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let _=this._cubeSize;hl(s,y*_,m>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===qr||e.mapping===Yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$d());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ye(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;hl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,oh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Yd[(s-1)%Yd.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ye(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ys-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):Ys;p>Ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ys}`);let m=[],y=0;for(let R=0;R<Ys;++R){let U=R/x,S=Math.exp(-U*U/2);m.push(S),R===0?y+=S:R<p&&(y+=2*S)}for(let R=0;R<m.length;R++)m[R]=m[R]/y;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let M=this._sizeLods[s],A=3*M*(s>_-kr?s-_+kr:0),w=4*(this._cubeSize-M);hl(t,A,w,3*M,2*M),l.setRenderTarget(t),l.render(u,oh)}};function xv(i){let e=[],t=[],n=[],s=i,r=i-kr+1+Xd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-kr?l=Xd[a-i+kr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,y=new Float32Array(x*g*d),_=new Float32Array(p*g*d),M=new Float32Array(m*g*d);for(let w=0;w<d;w++){let R=w%3*2/3-1,U=w>2?0:-1,S=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];y.set(S,x*g*w),_.set(f,p*g*w);let E=[w,w,w,w,w,w];M.set(E,m*g*w)}let A=new ot;A.setAttribute("position",new xt(y,x)),A.setAttribute("uv",new xt(_,p)),A.setAttribute("faceIndex",new xt(M,m)),e.push(A),s>kr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Zd(i,e,t){let n=new Zi(i,e,t);return n.texture.mapping=ec,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function _v(i,e,t){let n=new Float32Array(Ys),s=new C(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:Ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:du(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function $d(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:du(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function Kd(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ps,depthTest:!1,depthWrite:!1})}function du(){return`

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
	`}function yv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Mh||l===bh,h=l===qr||l===Yr;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new Qr(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Qr(i));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function vv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mv(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,M=y.length;_<M;_+=3){let A=y[_+0],w=y[_+1],R=y[_+2];f.push(A,w,w,R,R,A)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,M=y.length/3-1;_<M;_+=3){let A=_+0,w=_+1,R=_+2;f.push(A,w,w,R,R,A)}}else return;let p=new(Jp(f)?Il:Pl)(f,1);p.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function bv(i,e,t,n){let s=n.isWebGL2,r;function a(d){r=d}let o,l;function c(d){o=d.type,l=d.bytesPerElement}function h(d,g){i.drawElements(r,g,o,d*l),t.update(g,r,1)}function u(d,g,x){if(x===0)return;let p,m;if(s)p=i,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,o,d*l,x),t.update(g,r,x)}function f(d,g,x){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<x;m++)this.render(d[m]/l,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,o,d,0,x);let m=0;for(let y=0;y<x;y++)m+=g[y];t.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Sv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ev(i,e){return i[0]-e[0]}function wv(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Tv(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new dt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,x=r.get(h);if(x===void 0||x.count!==g){let I=function(){k.dispose(),r.delete(h),h.removeEventListener("dispose",I)};x!==void 0&&x.texture.dispose();let y=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],U=0;y===!0&&(U=1),_===!0&&(U=2),M===!0&&(U=3);let S=h.attributes.position.count*U,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let D=new Float32Array(S*E*4*g),k=new Cl(D,S,E,g);k.type=Xi,k.needsUpdate=!0;let J=U*4;for(let O=0;O<g;O++){let H=A[O],K=w[O],j=R[O],Z=S*E*4*O;for(let te=0;te<H.count;te++){let ie=te*J;y===!0&&(a.fromBufferAttribute(H,te),D[Z+ie+0]=a.x,D[Z+ie+1]=a.y,D[Z+ie+2]=a.z,D[Z+ie+3]=0),_===!0&&(a.fromBufferAttribute(K,te),D[Z+ie+4]=a.x,D[Z+ie+5]=a.y,D[Z+ie+6]=a.z,D[Z+ie+7]=0),M===!0&&(a.fromBufferAttribute(j,te),D[Z+ie+8]=a.x,D[Z+ie+9]=a.y,D[Z+ie+10]=a.z,D[Z+ie+11]=j.itemSize===4?a.w:1)}}x={count:g,texture:k,size:new re(S,E)},r.set(h,x),h.addEventListener("dispose",I)}let p=0;for(let y=0;y<f.length;y++)p+=f[y];let m=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let d=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let _=0;_<d;_++)g[_]=[_,0];n[h.id]=g}for(let _=0;_<d;_++){let M=g[_];M[0]=_,M[1]=f[_]}g.sort(wv);for(let _=0;_<8;_++)_<d&&g[_][1]?(o[_][0]=g[_][0],o[_][1]=g[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(Ev);let x=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let M=o[_],A=M[0],w=M[1];A!==Number.MAX_SAFE_INTEGER&&w?(x&&h.getAttribute("morphTarget"+_)!==x[A]&&h.setAttribute("morphTarget"+_,x[A]),p&&h.getAttribute("morphNormal"+_)!==p[A]&&h.setAttribute("morphNormal"+_,p[A]),s[_]=w,m+=w):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),p&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let y=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",y),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Av(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Dl=class extends mn{constructor(e,t,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:$s,h!==$s&&h!==Zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$s&&(n=fs),n===void 0&&h===Zr&&(n=Zs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Qt,this.minFilter=l!==void 0?l:Qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},nm=new mn,im=new Dl(1,1);im.compareFunction=$p;var sm=new Cl,rm=new Ah,am=new Nl,Jd=[],jd=[],Qd=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);function aa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Jd[s];if(r===void 0&&(r=new Float32Array(s),Jd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ic(i,e){let t=jd[e];t===void 0&&(t=new Int32Array(e),jd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function Lv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;tp.set(n),i.uniformMatrix2fv(this.addr,!1,tp),sn(t,n)}}function Nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;ep.set(n),i.uniformMatrix3fv(this.addr,!1,ep),sn(t,n)}}function Dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Qd.set(n),i.uniformMatrix4fv(this.addr,!1,Qd),sn(t,n)}}function Uv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function Bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function Gv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?im:nm;t.setTexture2D(e||r,s)}function Wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rm,s)}function Xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||am,s)}function qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sm,s)}function Yv(i){switch(i){case 5126:return Rv;case 35664:return Cv;case 35665:return Pv;case 35666:return Iv;case 35674:return Lv;case 35675:return Nv;case 35676:return Dv;case 5124:case 35670:return Uv;case 35667:case 35671:return Ov;case 35668:case 35672:return Fv;case 35669:case 35673:return zv;case 5125:return Bv;case 36294:return kv;case 36295:return Hv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}function Zv(i,e){i.uniform1fv(this.addr,e)}function $v(i,e){let t=aa(e,this.size,2);i.uniform2fv(this.addr,t)}function Kv(i,e){let t=aa(e,this.size,3);i.uniform3fv(this.addr,t)}function Jv(i,e){let t=aa(e,this.size,4);i.uniform4fv(this.addr,t)}function jv(i,e){let t=aa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qv(i,e){let t=aa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function eM(i,e){let t=aa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tM(i,e){i.uniform1iv(this.addr,e)}function nM(i,e){i.uniform2iv(this.addr,e)}function iM(i,e){i.uniform3iv(this.addr,e)}function sM(i,e){i.uniform4iv(this.addr,e)}function rM(i,e){i.uniform1uiv(this.addr,e)}function aM(i,e){i.uniform2uiv(this.addr,e)}function oM(i,e){i.uniform3uiv(this.addr,e)}function lM(i,e){i.uniform4uiv(this.addr,e)}function cM(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||nm,r[a])}function hM(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||rm,r[a])}function uM(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||am,r[a])}function fM(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||sm,r[a])}function dM(i){switch(i){case 5126:return Zv;case 35664:return $v;case 35665:return Kv;case 35666:return Jv;case 35674:return jv;case 35675:return Qv;case 35676:return eM;case 5124:case 35670:return tM;case 35667:case 35671:return nM;case 35668:case 35672:return iM;case 35669:case 35673:return sM;case 5125:return rM;case 36294:return aM;case 36295:return oM;case 36296:return lM;case 35678:case 36198:case 36298:case 36306:case 35682:return cM;case 35679:case 36299:case 36307:return hM;case 35680:case 36300:case 36308:case 36293:return uM;case 36289:case 36303:case 36311:case 36292:return fM}}var Rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yv(t.type)}},Ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dM(t.type)}},Ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},uh=/(\w+)(\])?(\[|\.)?/g;function np(i,e){i.seq.push(e),i.map[e.id]=e}function pM(i,e,t){let n=i.name,s=n.length;for(uh.lastIndex=0;;){let r=uh.exec(n),a=uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){np(t,c===void 0?new Rh(o,i,e):new Ch(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ph(o),np(t,u)),t=u}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);pM(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ip(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var mM=37297,gM=0;function xM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function _M(i){let e=ut.getPrimaries(ut.workingColorSpace),t=ut.getPrimaries(i),n;switch(e===t?n="":e===El&&t===Sl?n="LinearDisplayP3ToLinearSRGB":e===Sl&&t===El&&(n="LinearSRGBToLinearDisplayP3"),i){case tn:case nc:return[n,"LinearTransferOETF"];case at:case uu:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function sp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+xM(i.getShaderSource(e),a)}else return s}function yM(i,e){let t=_M(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function vM(i,e){let t;switch(e){case bg:t="Linear";break;case Sg:t="Reinhard";break;case Eg:t="OptimizedCineon";break;case lu:t="ACESFilmic";break;case Tg:t="AgX";break;case wg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function MM(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Hr).join(`
`)}function bM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Hr).join(`
`)}function SM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function EM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Hr(i){return i!==""}function rp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ap(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(i){return i.replace(wM,AM)}var TM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function AM(i,e){let t=$e[e];if(t===void 0){let n=TM.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ih(t)}var RM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function op(i){return i.replace(RM,CM)}function CM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lp(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function PM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Op?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ru?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vi&&(e="SHADOWMAP_TYPE_VSM"),e}function IM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qr:case Yr:e="ENVMAP_TYPE_CUBE";break;case ec:e="ENVMAP_TYPE_CUBE_UV";break}return e}function LM(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Yr:e="ENVMAP_MODE_REFRACTION";break}return e}function NM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fp:e="ENVMAP_BLENDING_MULTIPLY";break;case vg:e="ENVMAP_BLENDING_MIX";break;case Mg:e="ENVMAP_BLENDING_ADD";break}return e}function DM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function UM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=PM(t),c=IM(t),h=LM(t),u=NM(t),f=DM(t),d=t.isWebGL2?"":MM(t),g=bM(t),x=SM(r),p=s.createProgram(),m,y,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Hr).join(`
`),m.length>0&&(m+=`
`),y=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Hr).join(`
`),y.length>0&&(y+=`
`)):(m=[lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),y=[d,lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ms?"#define TONE_MAPPING":"",t.toneMapping!==ms?$e.tonemapping_pars_fragment:"",t.toneMapping!==ms?vM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,yM("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hr).join(`
`)),a=Ih(a),a=rp(a,t),a=ap(a,t),o=Ih(o),o=rp(o,t),o=ap(o,t),a=op(a),o=op(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let M=_+m+a,A=_+y+o,w=ip(s,s.VERTEX_SHADER,M),R=ip(s,s.FRAGMENT_SHADER,A);s.attachShader(p,w),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function U(k){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(p).trim(),I=s.getShaderInfoLog(w).trim(),O=s.getShaderInfoLog(R).trim(),H=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,R);else{let j=sp(s,w,"vertex"),Z=sp(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+J+`
`+j+`
`+Z)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(I===""||O==="")&&(K=!1);K&&(k.diagnostics={runnable:H,programLog:J,vertexShader:{log:I,prefix:m},fragmentShader:{log:O,prefix:y}})}s.deleteShader(w),s.deleteShader(R),S=new Xr(s,p),E=EM(s,p)}let S;this.getUniforms=function(){return S===void 0&&U(this),S};let E;this.getAttributes=function(){return E===void 0&&U(this),E};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,mM)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=R,this}var OM=0,Lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nh(e),t.set(e,n)),n}},Nh=class{constructor(e){this.id=OM++,this.code=e,this.usedTimes=0}};function FM(i,e,t,n,s,r,a){let o=new Za,l=new Lh,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return S===0?"uv":`uv${S}`}function p(S,E,D,k,J){let I=k.fog,O=J.geometry,H=S.isMeshStandardMaterial?k.environment:null,K=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),j=K&&K.mapping===ec?K.image.height:null,Z=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let te=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ie=te!==void 0?te.length:0,pe=0;O.morphAttributes.position!==void 0&&(pe=1),O.morphAttributes.normal!==void 0&&(pe=2),O.morphAttributes.color!==void 0&&(pe=3);let W,ee,me,Me;if(Z){let Tn=Ei[Z];W=Tn.vertexShader,ee=Tn.fragmentShader}else W=S.vertexShader,ee=S.fragmentShader,l.update(S),me=l.getVertexShaderID(S),Me=l.getFragmentShaderID(S);let be=i.getRenderTarget(),Ue=J.isInstancedMesh===!0,He=J.isBatchedMesh===!0,Se=!!S.map,Fe=!!S.matcap,P=!!K,ce=!!S.aoMap,Y=!!S.lightMap,ae=!!S.bumpMap,$=!!S.normalMap,Re=!!S.displacementMap,ye=!!S.emissiveMap,b=!!S.metalnessMap,v=!!S.roughnessMap,L=S.anisotropy>0,z=S.clearcoat>0,X=S.iridescence>0,q=S.sheen>0,oe=S.transmission>0,he=L&&!!S.anisotropyMap,ge=z&&!!S.clearcoatMap,De=z&&!!S.clearcoatNormalMap,We=z&&!!S.clearcoatRoughnessMap,se=X&&!!S.iridescenceMap,ht=X&&!!S.iridescenceThicknessMap,st=q&&!!S.sheenColorMap,qe=q&&!!S.sheenRoughnessMap,Le=!!S.specularMap,we=!!S.specularColorMap,Je=!!S.specularIntensityMap,mt=oe&&!!S.transmissionMap,Bt=oe&&!!S.thicknessMap,tt=!!S.gradientMap,ue=!!S.alphaMap,N=S.alphaTest>0,xe=!!S.alphaHash,_e=!!S.extensions,ke=!!O.attributes.uv1,Oe=!!O.attributes.uv2,Mt=!!O.attributes.uv3,bt=ms;return S.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(bt=i.toneMapping),{isWebGL2:h,shaderID:Z,shaderType:S.type,shaderName:S.name,vertexShader:W,fragmentShader:ee,defines:S.defines,customVertexShaderID:me,customFragmentShaderID:Me,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:He,instancing:Ue,instancingColor:Ue&&J.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:be===null?i.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:tn,map:Se,matcap:Fe,envMap:P,envMapMode:P&&K.mapping,envMapCubeUVHeight:j,aoMap:ce,lightMap:Y,bumpMap:ae,normalMap:$,displacementMap:f&&Re,emissiveMap:ye,normalMapObjectSpace:$&&S.normalMapType===Bg,normalMapTangentSpace:$&&S.normalMapType===Zp,metalnessMap:b,roughnessMap:v,anisotropy:L,anisotropyMap:he,clearcoat:z,clearcoatMap:ge,clearcoatNormalMap:De,clearcoatRoughnessMap:We,iridescence:X,iridescenceMap:se,iridescenceThicknessMap:ht,sheen:q,sheenColorMap:st,sheenRoughnessMap:qe,specularMap:Le,specularColorMap:we,specularIntensityMap:Je,transmission:oe,transmissionMap:mt,thicknessMap:Bt,gradientMap:tt,opaque:S.transparent===!1&&S.blending===Gr,alphaMap:ue,alphaTest:N,alphaHash:xe,combine:S.combine,mapUv:Se&&x(S.map.channel),aoMapUv:ce&&x(S.aoMap.channel),lightMapUv:Y&&x(S.lightMap.channel),bumpMapUv:ae&&x(S.bumpMap.channel),normalMapUv:$&&x(S.normalMap.channel),displacementMapUv:Re&&x(S.displacementMap.channel),emissiveMapUv:ye&&x(S.emissiveMap.channel),metalnessMapUv:b&&x(S.metalnessMap.channel),roughnessMapUv:v&&x(S.roughnessMap.channel),anisotropyMapUv:he&&x(S.anisotropyMap.channel),clearcoatMapUv:ge&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:De&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:We&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:st&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:qe&&x(S.sheenRoughnessMap.channel),specularMapUv:Le&&x(S.specularMap.channel),specularColorMapUv:we&&x(S.specularColorMap.channel),specularIntensityMapUv:Je&&x(S.specularIntensityMap.channel),transmissionMapUv:mt&&x(S.transmissionMap.channel),thicknessMapUv:Bt&&x(S.thicknessMap.channel),alphaMapUv:ue&&x(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&($||L),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:ke,vertexUv2s:Oe,vertexUv3s:Mt,pointsUvs:J.isPoints===!0&&!!O.attributes.uv&&(Se||ue),fog:!!I,useFog:S.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:J.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:pe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Se&&S.map.isVideoTexture===!0&&ut.getTransfer(S.map.colorSpace)===Lt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===yt,flipSided:S.side===bn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:_e&&S.extensions.derivatives===!0,extensionFragDepth:_e&&S.extensions.fragDepth===!0,extensionDrawBuffers:_e&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:_e&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:_e&&S.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function m(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)E.push(D),E.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(y(E,S),_(E,S),E.push(i.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function y(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function _(S,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),S.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),S.push(o.mask)}function M(S){let E=g[S.type],D;if(E){let k=Ei[E];D=Tx.clone(k.uniforms)}else D=S.uniforms;return D}function A(S,E){let D;for(let k=0,J=c.length;k<J;k++){let I=c[k];if(I.cacheKey===E){D=I,++D.usedTimes;break}}return D===void 0&&(D=new UM(i,E,S,r),c.push(D)),D}function w(S){if(--S.usedTimes===0){let E=c.indexOf(S);c[E]=c[c.length-1],c.pop(),S.destroy()}}function R(S){l.remove(S)}function U(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:M,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:U}}function zM(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function BM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function cp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,g,x,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),e++,m}function o(u,f,d,g,x,p){let m=a(u,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,g,x,p){let m=a(u,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||BM),n.length>1&&n.sort(f||cp),s.length>1&&s.sort(f||cp)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function kM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new hp,i.set(n,[a])):s>=r.length?(a=new hp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function HM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ae};break;case"SpotLight":t={position:new C,direction:new C,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function VM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var GM=0;function WM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function XM(i,e){let t=new HM,n=VM(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new C);let r=new C,a=new Ee,o=new Ee;function l(h,u){let f=0,d=0,g=0;for(let k=0;k<9;k++)s.probe[k].set(0,0,0);let x=0,p=0,m=0,y=0,_=0,M=0,A=0,w=0,R=0,U=0,S=0;h.sort(WM);let E=u===!0?Math.PI:1;for(let k=0,J=h.length;k<J;k++){let I=h[k],O=I.color,H=I.intensity,K=I.distance,j=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=O.r*H*E,d+=O.g*H*E,g+=O.b*H*E;else if(I.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(I.sh.coefficients[Z],H);S++}else if(I.isDirectionalLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity*E),I.castShadow){let te=I.shadow,ie=n.get(I);ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,s.directionalShadow[x]=ie,s.directionalShadowMap[x]=j,s.directionalShadowMatrix[x]=I.shadow.matrix,M++}s.directional[x]=Z,x++}else if(I.isSpotLight){let Z=t.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(O).multiplyScalar(H*E),Z.distance=K,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,s.spot[m]=Z;let te=I.shadow;if(I.map&&(s.spotLightMap[R]=I.map,R++,te.updateMatrices(I),I.castShadow&&U++),s.spotLightMatrix[m]=te.matrix,I.castShadow){let ie=n.get(I);ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,s.spotShadow[m]=ie,s.spotShadowMap[m]=j,w++}m++}else if(I.isRectAreaLight){let Z=t.get(I);Z.color.copy(O).multiplyScalar(H),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),s.rectArea[y]=Z,y++}else if(I.isPointLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity*E),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let te=I.shadow,ie=n.get(I);ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,ie.shadowCameraNear=te.camera.near,ie.shadowCameraFar=te.camera.far,s.pointShadow[p]=ie,s.pointShadowMap[p]=j,s.pointShadowMatrix[p]=I.shadow.matrix,A++}s.point[p]=Z,p++}else if(I.isHemisphereLight){let Z=t.get(I);Z.skyColor.copy(I.color).multiplyScalar(H*E),Z.groundColor.copy(I.groundColor).multiplyScalar(H*E),s.hemi[_]=Z,_++}}y>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_FLOAT_1,s.rectAreaLTC2=fe.LTC_FLOAT_2):(s.rectAreaLTC1=fe.LTC_HALF_1,s.rectAreaLTC2=fe.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_FLOAT_1,s.rectAreaLTC2=fe.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_HALF_1,s.rectAreaLTC2=fe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=g;let D=s.hash;(D.directionalLength!==x||D.pointLength!==p||D.spotLength!==m||D.rectAreaLength!==y||D.hemiLength!==_||D.numDirectionalShadows!==M||D.numPointShadows!==A||D.numSpotShadows!==w||D.numSpotMaps!==R||D.numLightProbes!==S)&&(s.directional.length=x,s.spot.length=m,s.rectArea.length=y,s.point.length=p,s.hemi.length=_,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=w+R-U,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=U,s.numLightProbes=S,D.directionalLength=x,D.pointLength=p,D.spotLength=m,D.rectAreaLength=y,D.hemiLength=_,D.numDirectionalShadows=M,D.numPointShadows=A,D.numSpotShadows=w,D.numSpotMaps=R,D.numLightProbes=S,s.version=GM++)}function c(h,u){let f=0,d=0,g=0,x=0,p=0,m=u.matrixWorldInverse;for(let y=0,_=h.length;y<_;y++){let M=h[y];if(M.isDirectionalLight){let A=s.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),f++}else if(M.isSpotLight){let A=s.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let A=s.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),o.identity(),a.copy(M.matrixWorld),a.premultiply(m),o.extractRotation(a),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let A=s.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let A=s.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:s}}function up(i,e){let t=new XM(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function qM(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),l;return o===void 0?(l=new up(i,e),t.set(r,[l])):a>=o.length?(l=new up(i,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var Dh=class extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uh=class extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},YM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZM=`uniform sampler2D shadow_pass;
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
}`;function $M(i,e,t){let n=new Ja,s=new re,r=new re,a=new dt,o=new Dh({depthPacking:zg}),l=new Uh,c={},h=t.maxTextureSize,u={[Ti]:bn,[bn]:Ti,[yt]:yt},f=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:YM,fragmentShader:ZM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ot;g.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ye(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Op;let m=this.type;this.render=function(w,R,U){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),E=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ps),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let J=m!==Vi&&this.type===Vi,I=m===Vi&&this.type!==Vi;for(let O=0,H=w.length;O<H;O++){let K=w[O],j=K.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let Z=j.getFrameExtents();if(s.multiply(Z),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,j.mapSize.y=r.y)),j.map===null||J===!0||I===!0){let ie=this.type!==Vi?{minFilter:Qt,magFilter:Qt}:{};j.map!==null&&j.map.dispose(),j.map=new Zi(s.x,s.y,ie),j.map.texture.name=K.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let te=j.getViewportCount();for(let ie=0;ie<te;ie++){let pe=j.getViewport(ie);a.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),k.viewport(a),j.updateMatrices(K,ie),n=j.getFrustum(),M(R,U,j.camera,K,this.type)}j.isPointLightShadow!==!0&&this.type===Vi&&y(j,U),j.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(S,E,D)};function y(w,R){let U=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Zi(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,U,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,U,d,x,null)}function _(w,R,U,S){let E=null,D=U.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)E=D;else if(E=U.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let k=E.uuid,J=R.uuid,I=c[k];I===void 0&&(I={},c[k]=I);let O=I[J];O===void 0&&(O=E.clone(),I[J]=O,R.addEventListener("dispose",A)),E=O}if(E.visible=R.visible,E.wireframe=R.wireframe,S===Vi?E.side=R.shadowSide!==null?R.shadowSide:R.side:E.side=R.shadowSide!==null?R.shadowSide:u[R.side],E.alphaMap=R.alphaMap,E.alphaTest=R.alphaTest,E.map=R.map,E.clipShadows=R.clipShadows,E.clippingPlanes=R.clippingPlanes,E.clipIntersection=R.clipIntersection,E.displacementMap=R.displacementMap,E.displacementScale=R.displacementScale,E.displacementBias=R.displacementBias,E.wireframeLinewidth=R.wireframeLinewidth,E.linewidth=R.linewidth,U.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let k=i.properties.get(E);k.light=U}return E}function M(w,R,U,S,E){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===Vi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,w.matrixWorld);let J=e.update(w),I=w.material;if(Array.isArray(I)){let O=J.groups;for(let H=0,K=O.length;H<K;H++){let j=O[H],Z=I[j.materialIndex];if(Z&&Z.visible){let te=_(w,Z,S,E);w.onBeforeShadow(i,w,R,U,J,te,j),i.renderBufferDirect(U,null,J,te,w,j),w.onAfterShadow(i,w,R,U,J,te,j)}}}else if(I.visible){let O=_(w,I,S,E);w.onBeforeShadow(i,w,R,U,J,O,null),i.renderBufferDirect(U,null,J,O,w,null),w.onAfterShadow(i,w,R,U,J,O,null)}}let k=w.children;for(let J=0,I=k.length;J<I;J++)M(k[J],R,U,S,E)}function A(w){w.target.removeEventListener("dispose",A);for(let U in c){let S=c[U],E=w.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}function KM(i,e,t){let n=t.isWebGL2;function s(){let N=!1,xe=new dt,_e=null,ke=new dt(0,0,0,0);return{setMask:function(Oe){_e!==Oe&&!N&&(i.colorMask(Oe,Oe,Oe,Oe),_e=Oe)},setLocked:function(Oe){N=Oe},setClear:function(Oe,Mt,bt,cn,Tn){Tn===!0&&(Oe*=cn,Mt*=cn,bt*=cn),xe.set(Oe,Mt,bt,cn),ke.equals(xe)===!1&&(i.clearColor(Oe,Mt,bt,cn),ke.copy(xe))},reset:function(){N=!1,_e=null,ke.set(-1,0,0,0)}}}function r(){let N=!1,xe=null,_e=null,ke=null;return{setTest:function(Oe){Oe?He(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(Oe){xe!==Oe&&!N&&(i.depthMask(Oe),xe=Oe)},setFunc:function(Oe){if(_e!==Oe){switch(Oe){case dg:i.depthFunc(i.NEVER);break;case pg:i.depthFunc(i.ALWAYS);break;case mg:i.depthFunc(i.LESS);break;case vl:i.depthFunc(i.LEQUAL);break;case gg:i.depthFunc(i.EQUAL);break;case xg:i.depthFunc(i.GEQUAL);break;case _g:i.depthFunc(i.GREATER);break;case yg:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Oe}},setLocked:function(Oe){N=Oe},setClear:function(Oe){ke!==Oe&&(i.clearDepth(Oe),ke=Oe)},reset:function(){N=!1,xe=null,_e=null,ke=null}}}function a(){let N=!1,xe=null,_e=null,ke=null,Oe=null,Mt=null,bt=null,cn=null,Tn=null;return{setTest:function(St){N||(St?He(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(St){xe!==St&&!N&&(i.stencilMask(St),xe=St)},setFunc:function(St,An,Si){(_e!==St||ke!==An||Oe!==Si)&&(i.stencilFunc(St,An,Si),_e=St,ke=An,Oe=Si)},setOp:function(St,An,Si){(Mt!==St||bt!==An||cn!==Si)&&(i.stencilOp(St,An,Si),Mt=St,bt=An,cn=Si)},setLocked:function(St){N=St},setClear:function(St){Tn!==St&&(i.clearStencil(St),Tn=St)},reset:function(){N=!1,xe=null,_e=null,ke=null,Oe=null,Mt=null,bt=null,cn=null,Tn=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,x=[],p=null,m=!1,y=null,_=null,M=null,A=null,w=null,R=null,U=null,S=new Ae(0,0,0),E=0,D=!1,k=null,J=null,I=null,O=null,H=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,Z=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(te)[1]),j=Z>=1):te.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),j=Z>=2);let ie=null,pe={},W=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),me=new dt().fromArray(W),Me=new dt().fromArray(ee);function be(N,xe,_e,ke){let Oe=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(N,Mt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<_e;bt++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(xe,0,i.RGBA,1,1,ke,0,i.RGBA,i.UNSIGNED_BYTE,Oe):i.texImage2D(xe+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Oe);return Mt}let Ue={};Ue[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ue[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),He(i.DEPTH_TEST),l.setFunc(vl),ye(!1),b(Xf),He(i.CULL_FACE),$(ps);function He(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function Se(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function Fe(N,xe){return d[N]!==xe?(i.bindFramebuffer(N,xe),d[N]=xe,n&&(N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=xe),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=xe)),!0):!1}function P(N,xe){let _e=x,ke=!1;if(N)if(_e=g.get(xe),_e===void 0&&(_e=[],g.set(xe,_e)),N.isWebGLMultipleRenderTargets){let Oe=N.texture;if(_e.length!==Oe.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,bt=Oe.length;Mt<bt;Mt++)_e[Mt]=i.COLOR_ATTACHMENT0+Mt;_e.length=Oe.length,ke=!0}}else _e[0]!==i.COLOR_ATTACHMENT0&&(_e[0]=i.COLOR_ATTACHMENT0,ke=!0);else _e[0]!==i.BACK&&(_e[0]=i.BACK,ke=!0);ke&&(t.isWebGL2?i.drawBuffers(_e):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(_e))}function ce(N){return p!==N?(i.useProgram(N),p=N,!0):!1}let Y={[qs]:i.FUNC_ADD,[Q0]:i.FUNC_SUBTRACT,[eg]:i.FUNC_REVERSE_SUBTRACT};if(n)Y[$f]=i.MIN,Y[Kf]=i.MAX;else{let N=e.get("EXT_blend_minmax");N!==null&&(Y[$f]=N.MIN_EXT,Y[Kf]=N.MAX_EXT)}let ae={[tg]:i.ZERO,[ou]:i.ONE,[ng]:i.SRC_COLOR,[vh]:i.SRC_ALPHA,[lg]:i.SRC_ALPHA_SATURATE,[ag]:i.DST_COLOR,[sg]:i.DST_ALPHA,[ig]:i.ONE_MINUS_SRC_COLOR,[Xa]:i.ONE_MINUS_SRC_ALPHA,[og]:i.ONE_MINUS_DST_COLOR,[rg]:i.ONE_MINUS_DST_ALPHA,[cg]:i.CONSTANT_COLOR,[hg]:i.ONE_MINUS_CONSTANT_COLOR,[ug]:i.CONSTANT_ALPHA,[fg]:i.ONE_MINUS_CONSTANT_ALPHA};function $(N,xe,_e,ke,Oe,Mt,bt,cn,Tn,St){if(N===ps){m===!0&&(Se(i.BLEND),m=!1);return}if(m===!1&&(He(i.BLEND),m=!0),N!==au){if(N!==y||St!==D){if((_!==qs||w!==qs)&&(i.blendEquation(i.FUNC_ADD),_=qs,w=qs),St)switch(N){case Gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qf:i.blendFunc(i.ONE,i.ONE);break;case Yf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qf:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,A=null,R=null,U=null,S.set(0,0,0),E=0,y=N,D=St}return}Oe=Oe||xe,Mt=Mt||_e,bt=bt||ke,(xe!==_||Oe!==w)&&(i.blendEquationSeparate(Y[xe],Y[Oe]),_=xe,w=Oe),(_e!==M||ke!==A||Mt!==R||bt!==U)&&(i.blendFuncSeparate(ae[_e],ae[ke],ae[Mt],ae[bt]),M=_e,A=ke,R=Mt,U=bt),(cn.equals(S)===!1||Tn!==E)&&(i.blendColor(cn.r,cn.g,cn.b,Tn),S.copy(cn),E=Tn),y=N,D=!1}function Re(N,xe){N.side===yt?Se(i.CULL_FACE):He(i.CULL_FACE);let _e=N.side===bn;xe&&(_e=!_e),ye(_e),N.blending===Gr&&N.transparent===!1?$(ps):$(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),o.setMask(N.colorWrite);let ke=N.stencilWrite;c.setTest(ke),ke&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),L(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?He(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(N){k!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),k=N)}function b(N){N!==J0?(He(i.CULL_FACE),N!==J&&(N===Xf?i.cullFace(i.BACK):N===j0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),J=N}function v(N){N!==I&&(j&&i.lineWidth(N),I=N)}function L(N,xe,_e){N?(He(i.POLYGON_OFFSET_FILL),(O!==xe||H!==_e)&&(i.polygonOffset(xe,_e),O=xe,H=_e)):Se(i.POLYGON_OFFSET_FILL)}function z(N){N?He(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function X(N){N===void 0&&(N=i.TEXTURE0+K-1),ie!==N&&(i.activeTexture(N),ie=N)}function q(N,xe,_e){_e===void 0&&(ie===null?_e=i.TEXTURE0+K-1:_e=ie);let ke=pe[_e];ke===void 0&&(ke={type:void 0,texture:void 0},pe[_e]=ke),(ke.type!==N||ke.texture!==xe)&&(ie!==_e&&(i.activeTexture(_e),ie=_e),i.bindTexture(N,xe||Ue[N]),ke.type=N,ke.texture=xe)}function oe(){let N=pe[ie];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function he(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function De(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function We(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function qe(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Le(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Je(N){me.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),me.copy(N))}function mt(N){Me.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Me.copy(N))}function Bt(N,xe){let _e=u.get(xe);_e===void 0&&(_e=new WeakMap,u.set(xe,_e));let ke=_e.get(N);ke===void 0&&(ke=i.getUniformBlockIndex(xe,N.name),_e.set(N,ke))}function tt(N,xe){let ke=u.get(xe).get(N);h.get(xe)!==ke&&(i.uniformBlockBinding(xe,ke,N.__bindingPointIndex),h.set(xe,ke))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ie=null,pe={},d={},g=new WeakMap,x=[],p=null,m=!1,y=null,_=null,M=null,A=null,w=null,R=null,U=null,S=new Ae(0,0,0),E=0,D=!1,k=null,J=null,I=null,O=null,H=null,me.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:He,disable:Se,bindFramebuffer:Fe,drawBuffers:P,useProgram:ce,setBlending:$,setMaterial:Re,setFlipSided:ye,setCullFace:b,setLineWidth:v,setPolygonOffset:L,setScissorTest:z,activeTexture:X,bindTexture:q,unbindTexture:oe,compressedTexImage2D:he,compressedTexImage3D:ge,texImage2D:Le,texImage3D:we,updateUBOMapping:Bt,uniformBlockBinding:tt,texStorage2D:st,texStorage3D:qe,texSubImage2D:De,texSubImage3D:We,compressedTexSubImage2D:se,compressedTexSubImage3D:ht,scissor:Je,viewport:mt,reset:ue}}function JM(i,e,t,n,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,v){return d?new OffscreenCanvas(b,v):Ya("canvas")}function x(b,v,L,z){let X=1;if((b.width>z||b.height>z)&&(X=z/Math.max(b.width,b.height)),X<1||v===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let q=v?Tl:Math.floor,oe=q(X*b.width),he=q(X*b.height);u===void 0&&(u=g(oe,he));let ge=L?g(oe,he):u;return ge.width=oe,ge.height=he,ge.getContext("2d").drawImage(b,0,0,oe,he),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+oe+"x"+he+")."),ge}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function p(b){return wh(b.width)&&wh(b.height)}function m(b){return o?!1:b.wrapS!==Mn||b.wrapT!==Mn||b.minFilter!==Qt&&b.minFilter!==Zt}function y(b,v){return b.generateMipmaps&&v&&b.minFilter!==Qt&&b.minFilter!==Zt}function _(b){i.generateMipmap(b)}function M(b,v,L,z,X=!1){if(o===!1)return v;if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let q=v;if(v===i.RED&&(L===i.FLOAT&&(q=i.R32F),L===i.HALF_FLOAT&&(q=i.R16F),L===i.UNSIGNED_BYTE&&(q=i.R8)),v===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(q=i.R8UI),L===i.UNSIGNED_SHORT&&(q=i.R16UI),L===i.UNSIGNED_INT&&(q=i.R32UI),L===i.BYTE&&(q=i.R8I),L===i.SHORT&&(q=i.R16I),L===i.INT&&(q=i.R32I)),v===i.RG&&(L===i.FLOAT&&(q=i.RG32F),L===i.HALF_FLOAT&&(q=i.RG16F),L===i.UNSIGNED_BYTE&&(q=i.RG8)),v===i.RGBA){let oe=X?bl:ut.getTransfer(z);L===i.FLOAT&&(q=i.RGBA32F),L===i.HALF_FLOAT&&(q=i.RGBA16F),L===i.UNSIGNED_BYTE&&(q=oe===Lt?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function A(b,v,L){return y(b,L)===!0||b.isFramebufferTexture&&b.minFilter!==Qt&&b.minFilter!==Zt?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function w(b){return b===Qt||b===Ml||b===za?i.NEAREST:i.LINEAR}function R(b){let v=b.target;v.removeEventListener("dispose",R),S(v),v.isVideoTexture&&h.delete(v)}function U(b){let v=b.target;v.removeEventListener("dispose",U),D(v)}function S(b){let v=n.get(b);if(v.__webglInit===void 0)return;let L=b.source,z=f.get(L);if(z){let X=z[v.__cacheKey];X.usedTimes--,X.usedTimes===0&&E(b),Object.keys(z).length===0&&f.delete(L)}n.remove(b)}function E(b){let v=n.get(b);i.deleteTexture(v.__webglTexture);let L=b.source,z=f.get(L);delete z[v.__cacheKey],a.memory.textures--}function D(b){let v=b.texture,L=n.get(b),z=n.get(v);if(z.__webglTexture!==void 0&&(i.deleteTexture(z.__webglTexture),a.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(L.__webglFramebuffer[X]))for(let q=0;q<L.__webglFramebuffer[X].length;q++)i.deleteFramebuffer(L.__webglFramebuffer[X][q]);else i.deleteFramebuffer(L.__webglFramebuffer[X]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[X])}else{if(Array.isArray(L.__webglFramebuffer))for(let X=0;X<L.__webglFramebuffer.length;X++)i.deleteFramebuffer(L.__webglFramebuffer[X]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let X=0;X<L.__webglColorRenderbuffer.length;X++)L.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[X]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let X=0,q=v.length;X<q;X++){let oe=n.get(v[X]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),n.remove(v[X])}n.remove(v),n.remove(b)}let k=0;function J(){k=0}function I(){let b=k;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),k+=1,b}function O(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function H(b,v){let L=n.get(b);if(b.isVideoTexture&&Re(b),b.isRenderTargetTexture===!1&&b.version>0&&L.__version!==b.version){let z=b.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{me(L,b,v);return}}t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+v)}function K(b,v){let L=n.get(b);if(b.version>0&&L.__version!==b.version){me(L,b,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+v)}function j(b,v){let L=n.get(b);if(b.version>0&&L.__version!==b.version){me(L,b,v);return}t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+v)}function Z(b,v){let L=n.get(b);if(b.version>0&&L.__version!==b.version){Me(L,b,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+v)}let te={[en]:i.REPEAT,[Mn]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},ie={[Qt]:i.NEAREST,[Ml]:i.NEAREST_MIPMAP_NEAREST,[za]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[cu]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},pe={[kg]:i.NEVER,[qg]:i.ALWAYS,[Hg]:i.LESS,[$p]:i.LEQUAL,[Vg]:i.EQUAL,[Xg]:i.GEQUAL,[Gg]:i.GREATER,[Wg]:i.NOTEQUAL};function W(b,v,L){if(L?(i.texParameteri(b,i.TEXTURE_WRAP_S,te[v.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,te[v.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,te[v.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,ie[v.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,ie[v.minFilter])):(i.texParameteri(b,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(b,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(v.wrapS!==Mn||v.wrapT!==Mn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(b,i.TEXTURE_MAG_FILTER,w(v.magFilter)),i.texParameteri(b,i.TEXTURE_MIN_FILTER,w(v.minFilter)),v.minFilter!==Qt&&v.minFilter!==Zt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,pe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let z=e.get("EXT_texture_filter_anisotropic");if(v.magFilter===Qt||v.minFilter!==za&&v.minFilter!==ri||v.type===Xi&&e.has("OES_texture_float_linear")===!1||o===!1&&v.type===Yi&&e.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||n.get(v).__currentAnisotropy)&&(i.texParameterf(b,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy)}}function ee(b,v){let L=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",R));let z=v.source,X=f.get(z);X===void 0&&(X={},f.set(z,X));let q=O(v);if(q!==b.__cacheKey){X[q]===void 0&&(X[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),X[q].usedTimes++;let oe=X[b.__cacheKey];oe!==void 0&&(X[b.__cacheKey].usedTimes--,oe.usedTimes===0&&E(v)),b.__cacheKey=q,b.__webglTexture=X[q].texture}return L}function me(b,v,L){let z=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(z=i.TEXTURE_3D);let X=ee(b,v),q=v.source;t.bindTexture(z,b.__webglTexture,i.TEXTURE0+L);let oe=n.get(q);if(q.version!==oe.__version||X===!0){t.activeTexture(i.TEXTURE0+L);let he=ut.getPrimaries(ut.workingColorSpace),ge=v.colorSpace===ii?null:ut.getPrimaries(v.colorSpace),De=v.colorSpace===ii||he===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let We=m(v)&&p(v.image)===!1,se=x(v.image,We,!1,s.maxTextureSize);se=ye(v,se);let ht=p(se)||o,st=r.convert(v.format,v.colorSpace),qe=r.convert(v.type),Le=M(v.internalFormat,st,qe,v.colorSpace,v.isVideoTexture);W(z,v,ht);let we,Je=v.mipmaps,mt=o&&v.isVideoTexture!==!0&&Le!==Xp,Bt=oe.__version===void 0||X===!0,tt=A(v,se,ht);if(v.isDepthTexture)Le=i.DEPTH_COMPONENT,o?v.type===Xi?Le=i.DEPTH_COMPONENT32F:v.type===fs?Le=i.DEPTH_COMPONENT24:v.type===Zs?Le=i.DEPTH24_STENCIL8:Le=i.DEPTH_COMPONENT16:v.type===Xi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===$s&&Le===i.DEPTH_COMPONENT&&v.type!==hu&&v.type!==fs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=fs,qe=r.convert(v.type)),v.format===Zr&&Le===i.DEPTH_COMPONENT&&(Le=i.DEPTH_STENCIL,v.type!==Zs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=Zs,qe=r.convert(v.type))),Bt&&(mt?t.texStorage2D(i.TEXTURE_2D,1,Le,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,Le,se.width,se.height,0,st,qe,null));else if(v.isDataTexture)if(Je.length>0&&ht){mt&&Bt&&t.texStorage2D(i.TEXTURE_2D,tt,Le,Je[0].width,Je[0].height);for(let ue=0,N=Je.length;ue<N;ue++)we=Je[ue],mt?t.texSubImage2D(i.TEXTURE_2D,ue,0,0,we.width,we.height,st,qe,we.data):t.texImage2D(i.TEXTURE_2D,ue,Le,we.width,we.height,0,st,qe,we.data);v.generateMipmaps=!1}else mt?(Bt&&t.texStorage2D(i.TEXTURE_2D,tt,Le,se.width,se.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,se.width,se.height,st,qe,se.data)):t.texImage2D(i.TEXTURE_2D,0,Le,se.width,se.height,0,st,qe,se.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){mt&&Bt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,Le,Je[0].width,Je[0].height,se.depth);for(let ue=0,N=Je.length;ue<N;ue++)we=Je[ue],v.format!==Ln?st!==null?mt?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,we.width,we.height,se.depth,st,we.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,Le,we.width,we.height,se.depth,0,we.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,we.width,we.height,se.depth,st,qe,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,Le,we.width,we.height,se.depth,0,st,qe,we.data)}else{mt&&Bt&&t.texStorage2D(i.TEXTURE_2D,tt,Le,Je[0].width,Je[0].height);for(let ue=0,N=Je.length;ue<N;ue++)we=Je[ue],v.format!==Ln?st!==null?mt?t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,we.width,we.height,st,we.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,Le,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?t.texSubImage2D(i.TEXTURE_2D,ue,0,0,we.width,we.height,st,qe,we.data):t.texImage2D(i.TEXTURE_2D,ue,Le,we.width,we.height,0,st,qe,we.data)}else if(v.isDataArrayTexture)mt?(Bt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,Le,se.width,se.height,se.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,st,qe,se.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,se.width,se.height,se.depth,0,st,qe,se.data);else if(v.isData3DTexture)mt?(Bt&&t.texStorage3D(i.TEXTURE_3D,tt,Le,se.width,se.height,se.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,st,qe,se.data)):t.texImage3D(i.TEXTURE_3D,0,Le,se.width,se.height,se.depth,0,st,qe,se.data);else if(v.isFramebufferTexture){if(Bt)if(mt)t.texStorage2D(i.TEXTURE_2D,tt,Le,se.width,se.height);else{let ue=se.width,N=se.height;for(let xe=0;xe<tt;xe++)t.texImage2D(i.TEXTURE_2D,xe,Le,ue,N,0,st,qe,null),ue>>=1,N>>=1}}else if(Je.length>0&&ht){mt&&Bt&&t.texStorage2D(i.TEXTURE_2D,tt,Le,Je[0].width,Je[0].height);for(let ue=0,N=Je.length;ue<N;ue++)we=Je[ue],mt?t.texSubImage2D(i.TEXTURE_2D,ue,0,0,st,qe,we):t.texImage2D(i.TEXTURE_2D,ue,Le,st,qe,we);v.generateMipmaps=!1}else mt?(Bt&&t.texStorage2D(i.TEXTURE_2D,tt,Le,se.width,se.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,st,qe,se)):t.texImage2D(i.TEXTURE_2D,0,Le,st,qe,se);y(v,ht)&&_(z),oe.__version=q.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Me(b,v,L){if(v.image.length!==6)return;let z=ee(b,v),X=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+L);let q=n.get(X);if(X.version!==q.__version||z===!0){t.activeTexture(i.TEXTURE0+L);let oe=ut.getPrimaries(ut.workingColorSpace),he=v.colorSpace===ii?null:ut.getPrimaries(v.colorSpace),ge=v.colorSpace===ii||oe===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let De=v.isCompressedTexture||v.image[0].isCompressedTexture,We=v.image[0]&&v.image[0].isDataTexture,se=[];for(let ue=0;ue<6;ue++)!De&&!We?se[ue]=x(v.image[ue],!1,!0,s.maxCubemapSize):se[ue]=We?v.image[ue].image:v.image[ue],se[ue]=ye(v,se[ue]);let ht=se[0],st=p(ht)||o,qe=r.convert(v.format,v.colorSpace),Le=r.convert(v.type),we=M(v.internalFormat,qe,Le,v.colorSpace),Je=o&&v.isVideoTexture!==!0,mt=q.__version===void 0||z===!0,Bt=A(v,ht,st);W(i.TEXTURE_CUBE_MAP,v,st);let tt;if(De){Je&&mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,we,ht.width,ht.height);for(let ue=0;ue<6;ue++){tt=se[ue].mipmaps;for(let N=0;N<tt.length;N++){let xe=tt[N];v.format!==Ln?qe!==null?Je?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,N,0,0,xe.width,xe.height,qe,xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,N,we,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,N,0,0,xe.width,xe.height,qe,Le,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,N,we,xe.width,xe.height,0,qe,Le,xe.data)}}}else{tt=v.mipmaps,Je&&mt&&(tt.length>0&&Bt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,we,se[0].width,se[0].height));for(let ue=0;ue<6;ue++)if(We){Je?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,se[ue].width,se[ue].height,qe,Le,se[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,we,se[ue].width,se[ue].height,0,qe,Le,se[ue].data);for(let N=0;N<tt.length;N++){let _e=tt[N].image[ue].image;Je?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,N+1,0,0,_e.width,_e.height,qe,Le,_e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,N+1,we,_e.width,_e.height,0,qe,Le,_e.data)}}else{Je?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,qe,Le,se[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,we,qe,Le,se[ue]);for(let N=0;N<tt.length;N++){let xe=tt[N];Je?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,N+1,0,0,qe,Le,xe.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,N+1,we,qe,Le,xe.image[ue])}}}y(v,st)&&_(i.TEXTURE_CUBE_MAP),q.__version=X.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function be(b,v,L,z,X,q){let oe=r.convert(L.format,L.colorSpace),he=r.convert(L.type),ge=M(L.internalFormat,oe,he,L.colorSpace);if(!n.get(v).__hasExternalTextures){let We=Math.max(1,v.width>>q),se=Math.max(1,v.height>>q);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?t.texImage3D(X,q,ge,We,se,v.depth,0,oe,he,null):t.texImage2D(X,q,ge,We,se,0,oe,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),$(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,X,n.get(L).__webglTexture,0,ae(v)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,X,n.get(L).__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(b,v,L){if(i.bindRenderbuffer(i.RENDERBUFFER,b),v.depthBuffer&&!v.stencilBuffer){let z=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(L||$(v)){let X=v.depthTexture;X&&X.isDepthTexture&&(X.type===Xi?z=i.DEPTH_COMPONENT32F:X.type===fs&&(z=i.DEPTH_COMPONENT24));let q=ae(v);$(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,z,v.width,v.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,q,z,v.width,v.height)}else i.renderbufferStorage(i.RENDERBUFFER,z,v.width,v.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,b)}else if(v.depthBuffer&&v.stencilBuffer){let z=ae(v);L&&$(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,z,i.DEPTH24_STENCIL8,v.width,v.height):$(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z,i.DEPTH24_STENCIL8,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,b)}else{let z=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let X=0;X<z.length;X++){let q=z[X],oe=r.convert(q.format,q.colorSpace),he=r.convert(q.type),ge=M(q.internalFormat,oe,he,q.colorSpace),De=ae(v);L&&$(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,ge,v.width,v.height):$(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,ge,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ge,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(b,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),H(v.depthTexture,0);let z=n.get(v.depthTexture).__webglTexture,X=ae(v);if(v.depthTexture.format===$s)$(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0);else if(v.depthTexture.format===Zr)$(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0);else throw new Error("Unknown depthTexture format")}function Se(b){let v=n.get(b),L=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!v.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");He(v.__webglFramebuffer,b)}else if(L){v.__webglDepthbuffer=[];for(let z=0;z<6;z++)t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[z]),v.__webglDepthbuffer[z]=i.createRenderbuffer(),Ue(v.__webglDepthbuffer[z],b,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=i.createRenderbuffer(),Ue(v.__webglDepthbuffer,b,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(b,v,L){let z=n.get(b);v!==void 0&&be(z.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&Se(b)}function P(b){let v=b.texture,L=n.get(b),z=n.get(v);b.addEventListener("dispose",U),b.isWebGLMultipleRenderTargets!==!0&&(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=v.version,a.memory.textures++);let X=b.isWebGLCubeRenderTarget===!0,q=b.isWebGLMultipleRenderTargets===!0,oe=p(b)||o;if(X){L.__webglFramebuffer=[];for(let he=0;he<6;he++)if(o&&v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer[he]=[];for(let ge=0;ge<v.mipmaps.length;ge++)L.__webglFramebuffer[he][ge]=i.createFramebuffer()}else L.__webglFramebuffer[he]=i.createFramebuffer()}else{if(o&&v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer=[];for(let he=0;he<v.mipmaps.length;he++)L.__webglFramebuffer[he]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(q)if(s.drawBuffers){let he=b.texture;for(let ge=0,De=he.length;ge<De;ge++){let We=n.get(he[ge]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&b.samples>0&&$(b)===!1){let he=q?v:[v];L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let ge=0;ge<he.length;ge++){let De=he[ge];L.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[ge]);let We=r.convert(De.format,De.colorSpace),se=r.convert(De.type),ht=M(De.internalFormat,We,se,De.colorSpace,b.isXRRenderTarget===!0),st=ae(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,ht,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,L.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(L.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),W(i.TEXTURE_CUBE_MAP,v,oe);for(let he=0;he<6;he++)if(o&&v.mipmaps&&v.mipmaps.length>0)for(let ge=0;ge<v.mipmaps.length;ge++)be(L.__webglFramebuffer[he][ge],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge);else be(L.__webglFramebuffer[he],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);y(v,oe)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(q){let he=b.texture;for(let ge=0,De=he.length;ge<De;ge++){let We=he[ge],se=n.get(We);t.bindTexture(i.TEXTURE_2D,se.__webglTexture),W(i.TEXTURE_2D,We,oe),be(L.__webglFramebuffer,b,We,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,0),y(We,oe)&&_(i.TEXTURE_2D)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(o?he=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(he,z.__webglTexture),W(he,v,oe),o&&v.mipmaps&&v.mipmaps.length>0)for(let ge=0;ge<v.mipmaps.length;ge++)be(L.__webglFramebuffer[ge],b,v,i.COLOR_ATTACHMENT0,he,ge);else be(L.__webglFramebuffer,b,v,i.COLOR_ATTACHMENT0,he,0);y(v,oe)&&_(he),t.unbindTexture()}b.depthBuffer&&Se(b)}function ce(b){let v=p(b)||o,L=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let z=0,X=L.length;z<X;z++){let q=L[z];if(y(q,v)){let oe=b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,he=n.get(q).__webglTexture;t.bindTexture(oe,he),_(oe),t.unbindTexture()}}}function Y(b){if(o&&b.samples>0&&$(b)===!1){let v=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],L=b.width,z=b.height,X=i.COLOR_BUFFER_BIT,q=[],oe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(b),ge=b.isWebGLMultipleRenderTargets===!0;if(ge)for(let De=0;De<v.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let De=0;De<v.length;De++){q.push(i.COLOR_ATTACHMENT0+De),b.depthBuffer&&q.push(oe);let We=he.__ignoreDepthValues!==void 0?he.__ignoreDepthValues:!1;if(We===!1&&(b.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),ge&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[De]),We===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[oe]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[oe])),ge){let se=n.get(v[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,L,z,0,0,L,z,X,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let De=0;De<v.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,he.__webglColorRenderbuffer[De]);let We=n.get(v[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}}function ae(b){return Math.min(s.maxSamples,b.samples)}function $(b){let v=n.get(b);return o&&b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Re(b){let v=a.render.frame;h.get(b)!==v&&(h.set(b,v),b.update())}function ye(b,v){let L=b.colorSpace,z=b.format,X=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===Eh||L!==tn&&L!==ii&&(ut.getTransfer(L)===Lt?o===!1?e.has("EXT_sRGB")===!0&&z===Ln?(b.format=Eh,b.minFilter=Zt,b.generateMipmaps=!1):v=Al.sRGBToLinear(v):(z!==Ln||X!==gs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),v}this.allocateTextureUnit=I,this.resetTextureUnits=J,this.setTexture2D=H,this.setTexture2DArray=K,this.setTexture3D=j,this.setTextureCube=Z,this.rebindTextures=Fe,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=be,this.useMultisampledRTT=$}function jM(i,e,t){let n=t.isWebGL2;function s(r,a=ii){let o,l=ut.getTransfer(a);if(r===gs)return i.UNSIGNED_BYTE;if(r===kp)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Hp)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Rg)return i.BYTE;if(r===Cg)return i.SHORT;if(r===hu)return i.UNSIGNED_SHORT;if(r===Bp)return i.INT;if(r===fs)return i.UNSIGNED_INT;if(r===Xi)return i.FLOAT;if(r===Yi)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Pg)return i.ALPHA;if(r===Ln)return i.RGBA;if(r===Ig)return i.LUMINANCE;if(r===Lg)return i.LUMINANCE_ALPHA;if(r===$s)return i.DEPTH_COMPONENT;if(r===Zr)return i.DEPTH_STENCIL;if(r===Eh)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Ng)return i.RED;if(r===Vp)return i.RED_INTEGER;if(r===Dg)return i.RG;if(r===Gp)return i.RG_INTEGER;if(r===Wp)return i.RGBA_INTEGER;if(r===zc||r===Bc||r===kc||r===Hc)if(l===Lt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===zc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Bc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===kc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Hc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===zc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Bc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===kc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Hc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===jf||r===Qf||r===ed||r===td)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===jf)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Qf)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ed)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===td)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Xp)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===nd||r===id)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===nd)return l===Lt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===id)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===sd||r===rd||r===ad||r===od||r===ld||r===cd||r===hd||r===ud||r===fd||r===dd||r===pd||r===md||r===gd||r===xd)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===sd)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===rd)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ad)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===od)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ld)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===cd)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===hd)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ud)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===fd)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===dd)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===pd)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===md)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===gd)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===xd)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Vc||r===_d||r===yd)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Vc)return l===Lt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===_d)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===yd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ug||r===vd||r===Md||r===bd)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Vc)return o.COMPRESSED_RED_RGTC1_EXT;if(r===vd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Md)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===bd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Zs?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Oh=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ft=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},QM={type:"move"},Va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(QM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fh=class extends _s{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=t.getContextAttributes(),p=null,m=null,y=[],_=[],M=new re,A=null,w=new Xt;w.layers.enable(1),w.viewport=new dt;let R=new Xt;R.layers.enable(2),R.viewport=new dt;let U=[w,R],S=new Oh;S.layers.enable(1),S.layers.enable(2);let E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ee=y[W];return ee===void 0&&(ee=new Va,y[W]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(W){let ee=y[W];return ee===void 0&&(ee=new Va,y[W]=ee),ee.getGripSpace()},this.getHand=function(W){let ee=y[W];return ee===void 0&&(ee=new Va,y[W]=ee),ee.getHandSpace()};function k(W){let ee=_.indexOf(W.inputSource);if(ee===-1)return;let me=y[ee];me!==void 0&&(me.update(W.inputSource,W.frame,c||a),me.dispatchEvent({type:W.type,data:W.inputSource}))}function J(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",I);for(let W=0;W<y.length;W++){let ee=_[W];ee!==null&&(_[W]=null,y[W].disconnect(ee))}E=null,D=null,e.setRenderTarget(p),d=null,f=null,u=null,s=null,m=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",J),s.addEventListener("inputsourceschange",I),x.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(M),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ee={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new Zi(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:gs,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let ee=null,me=null,Me=null;x.depth&&(Me=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=x.stencil?Zr:$s,me=x.stencil?Zs:fs);let be={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new Zi(f.textureWidth,f.textureHeight,{format:Ln,type:gs,depthTexture:new Dl(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Ue=e.properties.get(m);Ue.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(W){for(let ee=0;ee<W.removed.length;ee++){let me=W.removed[ee],Me=_.indexOf(me);Me>=0&&(_[Me]=null,y[Me].disconnect(me))}for(let ee=0;ee<W.added.length;ee++){let me=W.added[ee],Me=_.indexOf(me);if(Me===-1){for(let Ue=0;Ue<y.length;Ue++)if(Ue>=_.length){_.push(me),Me=Ue;break}else if(_[Ue]===null){_[Ue]=me,Me=Ue;break}if(Me===-1)break}let be=y[Me];be&&be.connect(me)}}let O=new C,H=new C;function K(W,ee,me){O.setFromMatrixPosition(ee.matrixWorld),H.setFromMatrixPosition(me.matrixWorld);let Me=O.distanceTo(H),be=ee.projectionMatrix.elements,Ue=me.projectionMatrix.elements,He=be[14]/(be[10]-1),Se=be[14]/(be[10]+1),Fe=(be[9]+1)/be[5],P=(be[9]-1)/be[5],ce=(be[8]-1)/be[0],Y=(Ue[8]+1)/Ue[0],ae=He*ce,$=He*Y,Re=Me/(-ce+Y),ye=Re*-ce;ee.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ye),W.translateZ(Re),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();let b=He+Re,v=Se+Re,L=ae-ye,z=$+(Me-ye),X=Fe*Se/v*b,q=P*Se/v*b;W.projectionMatrix.makePerspective(L,z,X,q,b,v),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function j(W,ee){ee===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ee.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;S.near=R.near=w.near=W.near,S.far=R.far=w.far=W.far,(E!==S.near||D!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),E=S.near,D=S.far);let ee=W.parent,me=S.cameras;j(S,ee);for(let Me=0;Me<me.length;Me++)j(me[Me],ee);me.length===2?K(S,w,R):S.projectionMatrix.copy(w.projectionMatrix),Z(W,S,ee)};function Z(W,ee,me){me===null?W.matrix.copy(ee.matrixWorld):(W.matrix.copy(me.matrixWorld),W.matrix.invert(),W.matrix.multiply(ee.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ee.projectionMatrix),W.projectionMatrixInverse.copy(ee.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Kr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)};let te=null;function ie(W,ee){if(h=ee.getViewerPose(c||a),g=ee,h!==null){let me=h.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let Me=!1;me.length!==S.cameras.length&&(S.cameras.length=0,Me=!0);for(let be=0;be<me.length;be++){let Ue=me[be],He=null;if(d!==null)He=d.getViewport(Ue);else{let Fe=u.getViewSubImage(f,Ue);He=Fe.viewport,be===0&&(e.setRenderTargetTextures(m,Fe.colorTexture,f.ignoreDepthValues?void 0:Fe.depthStencilTexture),e.setRenderTarget(m))}let Se=U[be];Se===void 0&&(Se=new Xt,Se.layers.enable(be),Se.viewport=new dt,U[be]=Se),Se.matrix.fromArray(Ue.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(Ue.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(He.x,He.y,He.width,He.height),be===0&&(S.matrix.copy(Se.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Me===!0&&S.cameras.push(Se)}}for(let me=0;me<y.length;me++){let Me=_[me],be=y[me];Me!==null&&be!==void 0&&be.update(Me,ee,c||a)}te&&te(W,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let pe=new tm;pe.setAnimationLoop(ie),this.setAnimationLoop=function(W){te=W},this.dispose=function(){}}};function e1(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,em(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,_,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===bn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===bn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m).envMap;if(y&&(p.envMap.value=y,p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*_,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t1(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,_){let M=_.program;n.uniformBlockBinding(y,M)}function c(y,_){let M=s[y.id];M===void 0&&(g(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",p));let A=_.program;n.updateUBOMapping(y,A);let w=e.render.frame;r[y.id]!==w&&(f(y),r[y.id]=w)}function h(y){let _=u();y.__bindingPointIndex=_;let M=i.createBuffer(),A=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,M),M}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,R=M.length;w<R;w++){let U=Array.isArray(M[w])?M[w]:[M[w]];for(let S=0,E=U.length;S<E;S++){let D=U[S];if(d(D,w,S,A)===!0){let k=D.__offset,J=Array.isArray(D.value)?D.value:[D.value],I=0;for(let O=0;O<J.length;O++){let H=J[O],K=x(H);typeof H=="number"||typeof H=="boolean"?(D.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,k+I,D.__data)):H.isMatrix3?(D.__data[0]=H.elements[0],D.__data[1]=H.elements[1],D.__data[2]=H.elements[2],D.__data[3]=0,D.__data[4]=H.elements[3],D.__data[5]=H.elements[4],D.__data[6]=H.elements[5],D.__data[7]=0,D.__data[8]=H.elements[6],D.__data[9]=H.elements[7],D.__data[10]=H.elements[8],D.__data[11]=0):(H.toArray(D.__data,I),I+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,M,A){let w=y.value,R=_+"_"+M;if(A[R]===void 0)return typeof w=="number"||typeof w=="boolean"?A[R]=w:A[R]=w.clone(),!0;{let U=A[R];if(typeof w=="number"||typeof w=="boolean"){if(U!==w)return A[R]=w,!0}else if(U.equals(w)===!1)return U.copy(w),!0}return!1}function g(y){let _=y.uniforms,M=0,A=16;for(let R=0,U=_.length;R<U;R++){let S=Array.isArray(_[R])?_[R]:[_[R]];for(let E=0,D=S.length;E<D;E++){let k=S[E],J=Array.isArray(k.value)?k.value:[k.value];for(let I=0,O=J.length;I<O;I++){let H=J[I],K=x(H),j=M%A;j!==0&&A-j<K.boundary&&(M+=A-j),k.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=K.storage}}}let w=M%A;return w>0&&(M+=A-w),y.__size=M,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function p(y){let _=y.target;_.removeEventListener("dispose",p);let M=a.indexOf(_.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var ja=class{constructor(e={}){let{canvas:t=ox(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let d=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=at,this._useLegacyLights=!1,this.toneMapping=ms,this.toneMappingExposure=1;let _=this,M=!1,A=0,w=0,R=null,U=-1,S=null,E=new dt,D=new dt,k=null,J=new Ae(0),I=0,O=t.width,H=t.height,K=1,j=null,Z=null,te=new dt(0,0,O,H),ie=new dt(0,0,O,H),pe=!1,W=new Ja,ee=!1,me=!1,Me=null,be=new Ee,Ue=new re,He=new C,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Fe(){return R===null?K:1}let P=n;function ce(T,F){for(let V=0;V<T.length;V++){let G=T[V],B=t.getContext(G,F);if(B!==null)return B}return null}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${su}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",N,!1),t.addEventListener("webglcontextcreationerror",xe,!1),P===null){let F=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&F.shift(),P=ce(F,T),P===null)throw ce(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&P instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),P.getShaderPrecisionFormat===void 0&&(P.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Y,ae,$,Re,ye,b,v,L,z,X,q,oe,he,ge,De,We,se,ht,st,qe,Le,we,Je,mt;function Bt(){Y=new vv(P),ae=new pv(P,Y,e),Y.init(ae),we=new jM(P,Y,ae),$=new KM(P,Y,ae),Re=new Sv(P),ye=new zM,b=new JM(P,Y,$,ye,ae,we,Re),v=new gv(_),L=new yv(_),z=new Ix(P,ae),Je=new fv(P,Y,z,ae),X=new Mv(P,z,Re,Je),q=new Av(P,X,z,Re),st=new Tv(P,ae,b),We=new mv(ye),oe=new FM(_,v,L,Y,ae,Je,We),he=new e1(_,ye),ge=new kM,De=new qM(Y,ae),ht=new uv(_,v,L,$,q,f,l),se=new $M(_,q,ae),mt=new t1(P,Re,ae,$),qe=new dv(P,Y,Re,ae),Le=new bv(P,Y,Re,ae),Re.programs=oe.programs,_.capabilities=ae,_.extensions=Y,_.properties=ye,_.renderLists=ge,_.shadowMap=se,_.state=$,_.info=Re}Bt();let tt=new Fh(_,P);this.xr=tt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=Y.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Y.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(T){T!==void 0&&(K=T,this.setSize(O,H,!1))},this.getSize=function(T){return T.set(O,H)},this.setSize=function(T,F,V=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,H=F,t.width=Math.floor(T*K),t.height=Math.floor(F*K),V===!0&&(t.style.width=T+"px",t.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(O*K,H*K).floor()},this.setDrawingBufferSize=function(T,F,V){O=T,H=F,K=V,t.width=Math.floor(T*V),t.height=Math.floor(F*V),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(E)},this.getViewport=function(T){return T.copy(te)},this.setViewport=function(T,F,V,G){T.isVector4?te.set(T.x,T.y,T.z,T.w):te.set(T,F,V,G),$.viewport(E.copy(te).multiplyScalar(K).floor())},this.getScissor=function(T){return T.copy(ie)},this.setScissor=function(T,F,V,G){T.isVector4?ie.set(T.x,T.y,T.z,T.w):ie.set(T,F,V,G),$.scissor(D.copy(ie).multiplyScalar(K).floor())},this.getScissorTest=function(){return pe},this.setScissorTest=function(T){$.setScissorTest(pe=T)},this.setOpaqueSort=function(T){j=T},this.setTransparentSort=function(T){Z=T},this.getClearColor=function(T){return T.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor.apply(ht,arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha.apply(ht,arguments)},this.clear=function(T=!0,F=!0,V=!0){let G=0;if(T){let B=!1;if(R!==null){let ve=R.texture.format;B=ve===Wp||ve===Gp||ve===Vp}if(B){let ve=R.texture.type,Ce=ve===gs||ve===fs||ve===hu||ve===Zs||ve===kp||ve===Hp,ze=ht.getClearColor(),Ve=ht.getClearAlpha(),Qe=ze.r,Ze=ze.g,Ke=ze.b;Ce?(d[0]=Qe,d[1]=Ze,d[2]=Ke,d[3]=Ve,P.clearBufferuiv(P.COLOR,0,d)):(g[0]=Qe,g[1]=Ze,g[2]=Ke,g[3]=Ve,P.clearBufferiv(P.COLOR,0,g))}else G|=P.COLOR_BUFFER_BIT}F&&(G|=P.DEPTH_BUFFER_BIT),V&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",N,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ge.dispose(),De.dispose(),ye.dispose(),v.dispose(),L.dispose(),q.dispose(),Je.dispose(),mt.dispose(),oe.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Tn),tt.removeEventListener("sessionend",St),Me&&(Me.dispose(),Me=null),An.stop()};function ue(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let T=Re.autoReset,F=se.enabled,V=se.autoUpdate,G=se.needsUpdate,B=se.type;Bt(),Re.autoReset=T,se.enabled=F,se.autoUpdate=V,se.needsUpdate=G,se.type=B}function xe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function _e(T){let F=T.target;F.removeEventListener("dispose",_e),ke(F)}function ke(T){Oe(T),ye.remove(T)}function Oe(T){let F=ye.get(T).programs;F!==void 0&&(F.forEach(function(V){oe.releaseProgram(V)}),T.isShaderMaterial&&oe.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,V,G,B,ve){F===null&&(F=Se);let Ce=B.isMesh&&B.matrixWorld.determinant()<0,ze=Y0(T,F,V,G,B);$.setMaterial(G,Ce);let Ve=V.index,Qe=1;if(G.wireframe===!0){if(Ve=X.getWireframeAttribute(V),Ve===void 0)return;Qe=2}let Ze=V.drawRange,Ke=V.attributes.position,Wt=Ze.start*Qe,Xn=(Ze.start+Ze.count)*Qe;ve!==null&&(Wt=Math.max(Wt,ve.start*Qe),Xn=Math.min(Xn,(ve.start+ve.count)*Qe)),Ve!==null?(Wt=Math.max(Wt,0),Xn=Math.min(Xn,Ve.count)):Ke!=null&&(Wt=Math.max(Wt,0),Xn=Math.min(Xn,Ke.count));let hn=Xn-Wt;if(hn<0||hn===1/0)return;Je.setup(B,G,ze,V,Ve);let Ui,Ut=qe;if(Ve!==null&&(Ui=z.get(Ve),Ut=Le,Ut.setIndex(Ui)),B.isMesh)G.wireframe===!0?($.setLineWidth(G.wireframeLinewidth*Fe()),Ut.setMode(P.LINES)):Ut.setMode(P.TRIANGLES);else if(B.isLine){let nt=G.linewidth;nt===void 0&&(nt=1),$.setLineWidth(nt*Fe()),B.isLineSegments?Ut.setMode(P.LINES):B.isLineLoop?Ut.setMode(P.LINE_LOOP):Ut.setMode(P.LINE_STRIP)}else B.isPoints?Ut.setMode(P.POINTS):B.isSprite&&Ut.setMode(P.TRIANGLES);if(B.isBatchedMesh)Ut.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)Ut.renderInstances(Wt,hn,B.count);else if(V.isInstancedBufferGeometry){let nt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Dc=Math.min(V.instanceCount,nt);Ut.renderInstances(Wt,hn,Dc)}else Ut.render(Wt,hn)};function Mt(T,F,V){T.transparent===!0&&T.side===yt&&T.forceSinglePass===!1?(T.side=bn,T.needsUpdate=!0,Ho(T,F,V),T.side=Ti,T.needsUpdate=!0,Ho(T,F,V),T.side=yt):Ho(T,F,V)}this.compile=function(T,F,V=null){V===null&&(V=T),p=De.get(V),p.init(),y.push(p),V.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==V&&T.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights(_._useLegacyLights);let G=new Set;return T.traverse(function(B){let ve=B.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){let ze=ve[Ce];Mt(ze,V,B),G.add(ze)}else Mt(ve,V,B),G.add(ve)}),y.pop(),p=null,G},this.compileAsync=function(T,F,V=null){let G=this.compile(T,F,V);return new Promise(B=>{function ve(){if(G.forEach(function(Ce){ye.get(Ce).currentProgram.isReady()&&G.delete(Ce)}),G.size===0){B(T);return}setTimeout(ve,10)}Y.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let bt=null;function cn(T){bt&&bt(T)}function Tn(){An.stop()}function St(){An.start()}let An=new tm;An.setAnimationLoop(cn),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(T){bt=T,tt.setAnimationLoop(T),T===null?An.stop():An.start()},tt.addEventListener("sessionstart",Tn),tt.addEventListener("sessionend",St),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(F),F=tt.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,F,R),p=De.get(T,y.length),p.init(),y.push(p),be.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),W.setFromProjectionMatrix(be),me=this.localClippingEnabled,ee=We.init(this.clippingPlanes,me),x=ge.get(T,m.length),x.init(),m.push(x),Si(T,F,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(j,Z),this.info.render.frame++,ee===!0&&We.beginShadows();let V=p.state.shadowsArray;if(se.render(V,T,F),ee===!0&&We.endShadows(),this.info.autoReset===!0&&this.info.reset(),ht.render(x,T),p.setupLights(_._useLegacyLights),F.isArrayCamera){let G=F.cameras;for(let B=0,ve=G.length;B<ve;B++){let Ce=G[B];Bf(x,T,Ce,Ce.viewport)}}else Bf(x,T,F);R!==null&&(b.updateMultisampleRenderTarget(R),b.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(_,T,F),Je.resetDefaultState(),U=-1,S=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function Si(T,F,V,G){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||W.intersectsSprite(T)){G&&He.setFromMatrixPosition(T.matrixWorld).applyMatrix4(be);let Ce=q.update(T),ze=T.material;ze.visible&&x.push(T,Ce,ze,V,He.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||W.intersectsObject(T))){let Ce=q.update(T),ze=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),He.copy(T.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),He.copy(Ce.boundingSphere.center)),He.applyMatrix4(T.matrixWorld).applyMatrix4(be)),Array.isArray(ze)){let Ve=Ce.groups;for(let Qe=0,Ze=Ve.length;Qe<Ze;Qe++){let Ke=Ve[Qe],Wt=ze[Ke.materialIndex];Wt&&Wt.visible&&x.push(T,Ce,Wt,V,He.z,Ke)}}else ze.visible&&x.push(T,Ce,ze,V,He.z,null)}}let ve=T.children;for(let Ce=0,ze=ve.length;Ce<ze;Ce++)Si(ve[Ce],F,V,G)}function Bf(T,F,V,G){let B=T.opaque,ve=T.transmissive,Ce=T.transparent;p.setupLightsView(V),ee===!0&&We.setGlobalState(_.clippingPlanes,V),ve.length>0&&q0(B,ve,F,V),G&&$.viewport(E.copy(G)),B.length>0&&ko(B,F,V),ve.length>0&&ko(ve,F,V),Ce.length>0&&ko(Ce,F,V),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function q0(T,F,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let ve=ae.isWebGL2;Me===null&&(Me=new Zi(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")?Yi:gs,minFilter:ri,samples:ve?4:0})),_.getDrawingBufferSize(Ue),ve?Me.setSize(Ue.x,Ue.y):Me.setSize(Tl(Ue.x),Tl(Ue.y));let Ce=_.getRenderTarget();_.setRenderTarget(Me),_.getClearColor(J),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear();let ze=_.toneMapping;_.toneMapping=ms,ko(T,V,G),b.updateMultisampleRenderTarget(Me),b.updateRenderTargetMipmap(Me);let Ve=!1;for(let Qe=0,Ze=F.length;Qe<Ze;Qe++){let Ke=F[Qe],Wt=Ke.object,Xn=Ke.geometry,hn=Ke.material,Ui=Ke.group;if(hn.side===yt&&Wt.layers.test(G.layers)){let Ut=hn.side;hn.side=bn,hn.needsUpdate=!0,kf(Wt,V,G,Xn,hn,Ui),hn.side=Ut,hn.needsUpdate=!0,Ve=!0}}Ve===!0&&(b.updateMultisampleRenderTarget(Me),b.updateRenderTargetMipmap(Me)),_.setRenderTarget(Ce),_.setClearColor(J,I),_.toneMapping=ze}function ko(T,F,V){let G=F.isScene===!0?F.overrideMaterial:null;for(let B=0,ve=T.length;B<ve;B++){let Ce=T[B],ze=Ce.object,Ve=Ce.geometry,Qe=G===null?Ce.material:G,Ze=Ce.group;ze.layers.test(V.layers)&&kf(ze,F,V,Ve,Qe,Ze)}}function kf(T,F,V,G,B,ve){T.onBeforeRender(_,F,V,G,B,ve),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(_,F,V,G,T,ve),B.transparent===!0&&B.side===yt&&B.forceSinglePass===!1?(B.side=bn,B.needsUpdate=!0,_.renderBufferDirect(V,F,G,B,T,ve),B.side=Ti,B.needsUpdate=!0,_.renderBufferDirect(V,F,G,B,T,ve),B.side=yt):_.renderBufferDirect(V,F,G,B,T,ve),T.onAfterRender(_,F,V,G,B,ve)}function Ho(T,F,V){F.isScene!==!0&&(F=Se);let G=ye.get(T),B=p.state.lights,ve=p.state.shadowsArray,Ce=B.state.version,ze=oe.getParameters(T,B.state,ve,F,V),Ve=oe.getProgramCacheKey(ze),Qe=G.programs;G.environment=T.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(T.isMeshStandardMaterial?L:v).get(T.envMap||G.environment),Qe===void 0&&(T.addEventListener("dispose",_e),Qe=new Map,G.programs=Qe);let Ze=Qe.get(Ve);if(Ze!==void 0){if(G.currentProgram===Ze&&G.lightsStateVersion===Ce)return Vf(T,ze),Ze}else ze.uniforms=oe.getUniforms(T),T.onBuild(V,ze,_),T.onBeforeCompile(ze,_),Ze=oe.acquireProgram(ze,Ve),Qe.set(Ve,Ze),G.uniforms=ze.uniforms;let Ke=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ke.clippingPlanes=We.uniform),Vf(T,ze),G.needsLights=$0(T),G.lightsStateVersion=Ce,G.needsLights&&(Ke.ambientLightColor.value=B.state.ambient,Ke.lightProbe.value=B.state.probe,Ke.directionalLights.value=B.state.directional,Ke.directionalLightShadows.value=B.state.directionalShadow,Ke.spotLights.value=B.state.spot,Ke.spotLightShadows.value=B.state.spotShadow,Ke.rectAreaLights.value=B.state.rectArea,Ke.ltc_1.value=B.state.rectAreaLTC1,Ke.ltc_2.value=B.state.rectAreaLTC2,Ke.pointLights.value=B.state.point,Ke.pointLightShadows.value=B.state.pointShadow,Ke.hemisphereLights.value=B.state.hemi,Ke.directionalShadowMap.value=B.state.directionalShadowMap,Ke.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ke.spotShadowMap.value=B.state.spotShadowMap,Ke.spotLightMatrix.value=B.state.spotLightMatrix,Ke.spotLightMap.value=B.state.spotLightMap,Ke.pointShadowMap.value=B.state.pointShadowMap,Ke.pointShadowMatrix.value=B.state.pointShadowMatrix),G.currentProgram=Ze,G.uniformsList=null,Ze}function Hf(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Xr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Vf(T,F){let V=ye.get(T);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Y0(T,F,V,G,B){F.isScene!==!0&&(F=Se),b.resetTextureUnits();let ve=F.fog,Ce=G.isMeshStandardMaterial?F.environment:null,ze=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:tn,Ve=(G.isMeshStandardMaterial?L:v).get(G.envMap||Ce),Qe=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ze=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ke=!!V.morphAttributes.position,Wt=!!V.morphAttributes.normal,Xn=!!V.morphAttributes.color,hn=ms;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(hn=_.toneMapping);let Ui=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ut=Ui!==void 0?Ui.length:0,nt=ye.get(G),Dc=p.state.lights;if(ee===!0&&(me===!0||T!==S)){let ti=T===S&&G.id===U;We.setState(G,T,ti)}let kt=!1;G.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==Dc.state.version||nt.outputColorSpace!==ze||B.isBatchedMesh&&nt.batching===!1||!B.isBatchedMesh&&nt.batching===!0||B.isInstancedMesh&&nt.instancing===!1||!B.isInstancedMesh&&nt.instancing===!0||B.isSkinnedMesh&&nt.skinning===!1||!B.isSkinnedMesh&&nt.skinning===!0||B.isInstancedMesh&&nt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&nt.instancingColor===!1&&B.instanceColor!==null||nt.envMap!==Ve||G.fog===!0&&nt.fog!==ve||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==We.numPlanes||nt.numIntersection!==We.numIntersection)||nt.vertexAlphas!==Qe||nt.vertexTangents!==Ze||nt.morphTargets!==Ke||nt.morphNormals!==Wt||nt.morphColors!==Xn||nt.toneMapping!==hn||ae.isWebGL2===!0&&nt.morphTargetsCount!==Ut)&&(kt=!0):(kt=!0,nt.__version=G.version);let Bs=nt.currentProgram;kt===!0&&(Bs=Ho(G,F,B));let Gf=!1,Pa=!1,Uc=!1,_n=Bs.getUniforms(),ks=nt.uniforms;if($.useProgram(Bs.program)&&(Gf=!0,Pa=!0,Uc=!0),G.id!==U&&(U=G.id,Pa=!0),Gf||S!==T){_n.setValue(P,"projectionMatrix",T.projectionMatrix),_n.setValue(P,"viewMatrix",T.matrixWorldInverse);let ti=_n.map.cameraPosition;ti!==void 0&&ti.setValue(P,He.setFromMatrixPosition(T.matrixWorld)),ae.logarithmicDepthBuffer&&_n.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&_n.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Pa=!0,Uc=!0)}if(B.isSkinnedMesh){_n.setOptional(P,B,"bindMatrix"),_n.setOptional(P,B,"bindMatrixInverse");let ti=B.skeleton;ti&&(ae.floatVertexTextures?(ti.boneTexture===null&&ti.computeBoneTexture(),_n.setValue(P,"boneTexture",ti.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}B.isBatchedMesh&&(_n.setOptional(P,B,"batchingTexture"),_n.setValue(P,"batchingTexture",B._matricesTexture,b));let Oc=V.morphAttributes;if((Oc.position!==void 0||Oc.normal!==void 0||Oc.color!==void 0&&ae.isWebGL2===!0)&&st.update(B,V,Bs),(Pa||nt.receiveShadow!==B.receiveShadow)&&(nt.receiveShadow=B.receiveShadow,_n.setValue(P,"receiveShadow",B.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(ks.envMap.value=Ve,ks.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),Pa&&(_n.setValue(P,"toneMappingExposure",_.toneMappingExposure),nt.needsLights&&Z0(ks,Uc),ve&&G.fog===!0&&he.refreshFogUniforms(ks,ve),he.refreshMaterialUniforms(ks,G,K,H,Me),Xr.upload(P,Hf(nt),ks,b)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Xr.upload(P,Hf(nt),ks,b),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&_n.setValue(P,"center",B.center),_n.setValue(P,"modelViewMatrix",B.modelViewMatrix),_n.setValue(P,"normalMatrix",B.normalMatrix),_n.setValue(P,"modelMatrix",B.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let ti=G.uniformsGroups;for(let Fc=0,K0=ti.length;Fc<K0;Fc++)if(ae.isWebGL2){let Wf=ti[Fc];mt.update(Wf,Bs),mt.bind(Wf,Bs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Bs}function Z0(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function $0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,F,V){ye.get(T.texture).__webglTexture=F,ye.get(T.depthTexture).__webglTexture=V;let G=ye.get(T);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||Y.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,F){let V=ye.get(T);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,V=0){R=T,A=F,w=V;let G=!0,B=null,ve=!1,Ce=!1;if(T){let Ve=ye.get(T);Ve.__useDefaultFramebuffer!==void 0?($.bindFramebuffer(P.FRAMEBUFFER,null),G=!1):Ve.__webglFramebuffer===void 0?b.setupRenderTarget(T):Ve.__hasExternalTextures&&b.rebindTextures(T,ye.get(T.texture).__webglTexture,ye.get(T.depthTexture).__webglTexture);let Qe=T.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ce=!0);let Ze=ye.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ze[F])?B=Ze[F][V]:B=Ze[F],ve=!0):ae.isWebGL2&&T.samples>0&&b.useMultisampledRTT(T)===!1?B=ye.get(T).__webglMultisampledFramebuffer:Array.isArray(Ze)?B=Ze[V]:B=Ze,E.copy(T.viewport),D.copy(T.scissor),k=T.scissorTest}else E.copy(te).multiplyScalar(K).floor(),D.copy(ie).multiplyScalar(K).floor(),k=pe;if($.bindFramebuffer(P.FRAMEBUFFER,B)&&ae.drawBuffers&&G&&$.drawBuffers(T,B),$.viewport(E),$.scissor(D),$.setScissorTest(k),ve){let Ve=ye.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ve.__webglTexture,V)}else if(Ce){let Ve=ye.get(T.texture),Qe=F||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ve.__webglTexture,V||0,Qe)}U=-1},this.readRenderTargetPixels=function(T,F,V,G,B,ve,Ce){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=ye.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(ze=ze[Ce]),ze){$.bindFramebuffer(P.FRAMEBUFFER,ze);try{let Ve=T.texture,Qe=Ve.format,Ze=Ve.type;if(Qe!==Ln&&we.convert(Qe)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ke=Ze===Yi&&(Y.has("EXT_color_buffer_half_float")||ae.isWebGL2&&Y.has("EXT_color_buffer_float"));if(Ze!==gs&&we.convert(Ze)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ze===Xi&&(ae.isWebGL2||Y.has("OES_texture_float")||Y.has("WEBGL_color_buffer_float")))&&!Ke){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-G&&V>=0&&V<=T.height-B&&P.readPixels(F,V,G,B,we.convert(Qe),we.convert(Ze),ve)}finally{let Ve=R!==null?ye.get(R).__webglFramebuffer:null;$.bindFramebuffer(P.FRAMEBUFFER,Ve)}}},this.copyFramebufferToTexture=function(T,F,V=0){let G=Math.pow(2,-V),B=Math.floor(F.image.width*G),ve=Math.floor(F.image.height*G);b.setTexture2D(F,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,T.x,T.y,B,ve),$.unbindTexture()},this.copyTextureToTexture=function(T,F,V,G=0){let B=F.image.width,ve=F.image.height,Ce=we.convert(V.format),ze=we.convert(V.type);b.setTexture2D(V,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment),F.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,G,T.x,T.y,B,ve,Ce,ze,F.image.data):F.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,G,T.x,T.y,F.mipmaps[0].width,F.mipmaps[0].height,Ce,F.mipmaps[0].data):P.texSubImage2D(P.TEXTURE_2D,G,T.x,T.y,Ce,ze,F.image),G===0&&V.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),$.unbindTexture()},this.copyTextureToTexture3D=function(T,F,V,G,B=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ve=T.max.x-T.min.x+1,Ce=T.max.y-T.min.y+1,ze=T.max.z-T.min.z+1,Ve=we.convert(G.format),Qe=we.convert(G.type),Ze;if(G.isData3DTexture)b.setTexture3D(G,0),Ze=P.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)b.setTexture2DArray(G,0),Ze=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment);let Ke=P.getParameter(P.UNPACK_ROW_LENGTH),Wt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Xn=P.getParameter(P.UNPACK_SKIP_PIXELS),hn=P.getParameter(P.UNPACK_SKIP_ROWS),Ui=P.getParameter(P.UNPACK_SKIP_IMAGES),Ut=V.isCompressedTexture?V.mipmaps[B]:V.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,Ut.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ut.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,T.min.x),P.pixelStorei(P.UNPACK_SKIP_ROWS,T.min.y),P.pixelStorei(P.UNPACK_SKIP_IMAGES,T.min.z),V.isDataTexture||V.isData3DTexture?P.texSubImage3D(Ze,B,F.x,F.y,F.z,ve,Ce,ze,Ve,Qe,Ut.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),P.compressedTexSubImage3D(Ze,B,F.x,F.y,F.z,ve,Ce,ze,Ve,Ut.data)):P.texSubImage3D(Ze,B,F.x,F.y,F.z,ve,Ce,ze,Ve,Qe,Ut),P.pixelStorei(P.UNPACK_ROW_LENGTH,Ke),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Wt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Xn),P.pixelStorei(P.UNPACK_SKIP_ROWS,hn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ui),B===0&&G.generateMipmaps&&P.generateMipmap(Ze),$.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?b.setTextureCube(T,0):T.isData3DTexture?b.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?b.setTexture2DArray(T,0):b.setTexture2D(T,0),$.unbindTexture()},this.resetState=function(){A=0,w=0,R=null,$.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===uu?"display-p3":"srgb",t.unpackColorSpace=ut.workingColorSpace===nc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===at?Ks:Yp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ks?at:tn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},zh=class extends ja{};zh.prototype.isWebGL1Renderer=!0;var Ul=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $i=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Qa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new C,eo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var fp=new C,dp=new dt,pp=new dt,n1=new C,mp=new Ee,ul=new C,fh=new Zn,gp=new Ee,dh=new js,Ol=class extends Ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jf,this.bindMatrix=new Ee,this.bindMatrixInverse=new Ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ai),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ul),this.boundingBox.expandByPoint(ul)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ul),this.boundingSphere.expandByPoint(ul)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fh.copy(this.boundingSphere),fh.applyMatrix4(s),e.ray.intersectsSphere(fh)!==!1&&(gp.copy(s).invert(),dh.copy(e.ray).applyMatrix4(gp),!(this.boundingBox!==null&&dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,dh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Jf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ag?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;dp.fromBufferAttribute(s.attributes.skinIndex,e),pp.fromBufferAttribute(s.attributes.skinWeight,e),fp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=pp.getComponent(r);if(a!==0){let o=dp.getComponent(r);mp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(n1.copy(fp).applyMatrix4(mp),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},to=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},er=class extends mn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Qt,h=Qt,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xp=new Ee,i1=new Ee,Fl=class i{constructor(e=[],t=[]){this.uuid=si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ee)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ee;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:i1;xp.multiplyMatrices(o,t[r]),xp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new er(t,e,e,Ln,Xi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new to),this.bones.push(a),this.boneInverses.push(new Ee().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ki=class extends xt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zr=new Ee,_p=new Ee,fl=[],yp=new ai,s1=new Ee,Ua=new Ye,Oa=new Zn,oi=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ki(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,s1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zr),yp.copy(e.boundingBox).applyMatrix4(zr),this.boundingBox.union(yp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zr),Oa.copy(e.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Oa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ua.geometry=this.geometry,Ua.material=this.material,Ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oa.copy(this.boundingSphere),Oa.applyMatrix4(n),e.ray.intersectsSphere(Oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),_p.multiplyMatrices(n,zr),Ua.matrixWorld=_p,Ua.raycast(e,fl);for(let a=0,o=fl.length;a<o;a++){let l=fl[a];l.instanceId=r,l.object=this,t.push(l)}fl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ki(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var no=class extends $n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vp=new C,Mp=new C,bp=new Ee,ph=new js,dl=new Zn,ea=class extends zt{constructor(e=new ot,t=new no){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)vp.fromBufferAttribute(t,s-1),Mp.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=vp.distanceTo(Mp);e.setAttribute("lineDistance",new Pe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(s),dl.radius+=r,e.ray.intersectsSphere(dl)===!1)return;bp.copy(s).invert(),ph.copy(e.ray).applyMatrix4(bp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new C,h=new C,u=new C,f=new C,d=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let m=Math.max(0,a.start),y=Math.min(g.count,a.start+a.count);for(let _=m,M=y-1;_<M;_+=d){let A=g.getX(_),w=g.getX(_+1);if(c.fromBufferAttribute(p,A),h.fromBufferAttribute(p,w),ph.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let U=e.ray.origin.distanceTo(f);U<e.near||U>e.far||t.push({distance:U,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,a.start),y=Math.min(p.count,a.start+a.count);for(let _=m,M=y-1;_<M;_+=d){if(c.fromBufferAttribute(p,_),h.fromBufferAttribute(p,_+1),ph.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(f);w<e.near||w>e.far||t.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Sp=new C,Ep=new C,zl=class extends ea{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Sp.fromBufferAttribute(t,s),Ep.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Sp.distanceTo(Ep);e.setAttribute("lineDistance",new Pe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Bl=class extends ea{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},tr=class extends $n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wp=new Ee,Bh=new js,pl=new Zn,ml=new C,ta=class extends zt{constructor(e=new ot,t=new tr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(s),pl.radius+=r,e.ray.intersectsSphere(pl)===!1)return;wp.copy(s).invert(),Bh.copy(e.ray).applyMatrix4(wp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,x=d;g<x;g++){let p=c.getX(g);ml.fromBufferAttribute(u,p),Tp(ml,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,x=d;g<x;g++)ml.fromBufferAttribute(u,g),Tp(ml,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tp(i,e,t,n,s,r,a){let o=Bh.distanceSqToPoint(i);if(o<t){let l=new C;Bh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Nn=class extends mn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new re:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new C,s=[],r=[],a=[],o=new C,l=new Ee;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos($t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos($t(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},io=class extends li{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new re,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},kh=class extends io{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function pu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var gl=new C,mh=new pu,gh=new pu,xh=new pu,so=class extends li{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(gl.subVectors(s[0],s[1]).add(s[0]),c=gl);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(gl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),mh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,p),gh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,p),xh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(mh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),gh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),xh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(mh.calc(l),gh.calc(l),xh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ap(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function r1(i,e){let t=1-i;return t*t*e}function a1(i,e){return 2*(1-i)*i*e}function o1(i,e){return i*i*e}function Ga(i,e,t,n){return r1(i,e)+a1(i,t)+o1(i,n)}function l1(i,e){let t=1-i;return t*t*t*e}function c1(i,e){let t=1-i;return 3*t*t*i*e}function h1(i,e){return 3*(1-i)*i*i*e}function u1(i,e){return i*i*i*e}function Wa(i,e,t,n,s){return l1(i,e)+c1(i,t)+h1(i,n)+u1(i,s)}var kl=class extends li{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wa(e,s.x,r.x,a.x,o.x),Wa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hh=class extends li{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wa(e,s.x,r.x,a.x,o.x),Wa(e,s.y,r.y,a.y,o.y),Wa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hl=class extends li{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vh=class extends li{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends li{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ga(e,s.x,r.x,a.x),Ga(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends li{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ga(e,s.x,r.x,a.x),Ga(e,s.y,r.y,a.y),Ga(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gl=class extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Ap(o,l.x,c.x,h.x,u.x),Ap(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},Wl=Object.freeze({__proto__:null,ArcCurve:kh,CatmullRomCurve3:so,CubicBezierCurve:kl,CubicBezierCurve3:Hh,EllipseCurve:io,LineCurve:Hl,LineCurve3:Vh,QuadraticBezierCurve:Vl,QuadraticBezierCurve3:na,SplineCurve:Gl}),Gh=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Wl[s.type]().fromJSON(s))}return this}},ys=class extends Gh{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Hl(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Vl(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new kl(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Gl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new io(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ro=class i extends ot{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=$t(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new C,f=new re,d=new C,g=new C,x=new C,p=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let y=0;y<=t;y++){let _=n+y*h*s,M=Math.sin(_),A=Math.cos(_);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*M,u.y=e[w].y,u.z=e[w].x*A,a.push(u.x,u.y,u.z),f.x=y/t,f.y=w/(e.length-1),o.push(f.x,f.y);let R=l[3*w+0]*M,U=l[3*w+1],S=l[3*w+0]*A;c.push(R,U,S)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let M=_+y*e.length,A=M,w=M+e.length,R=M+e.length+1,U=M+1;r.push(A,w,U),r.push(R,U,w)}this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("uv",new Pe(o,2)),this.setAttribute("normal",new Pe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},ao=class i extends ro{constructor(e=1,t=1,n=4,s=8){let r=new ys;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Xl=class i extends ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new C,h=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(o,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Tt=class i extends ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],p=n/2,m=0;y(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(f,3)),this.setAttribute("uv",new Pe(d,2));function y(){let M=new C,A=new C,w=0,R=(t-e)/n;for(let U=0;U<=r;U++){let S=[],E=U/r,D=E*(t-e)+e;for(let k=0;k<=s;k++){let J=k/s,I=J*l+o,O=Math.sin(I),H=Math.cos(I);A.x=D*O,A.y=-E*n+p,A.z=D*H,u.push(A.x,A.y,A.z),M.set(O,R,H).normalize(),f.push(M.x,M.y,M.z),d.push(J,1-E),S.push(g++)}x.push(S)}for(let U=0;U<s;U++)for(let S=0;S<r;S++){let E=x[S][U],D=x[S+1][U],k=x[S+1][U+1],J=x[S][U+1];h.push(E,D,J),h.push(D,k,J),w+=6}c.addGroup(m,w,0),m+=w}function _(M){let A=g,w=new re,R=new C,U=0,S=M===!0?e:t,E=M===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,p*E,0),f.push(0,E,0),d.push(.5,.5),g++;let D=g;for(let k=0;k<=s;k++){let I=k/s*l+o,O=Math.cos(I),H=Math.sin(I);R.x=S*H,R.y=p*E,R.z=S*O,u.push(R.x,R.y,R.z),f.push(0,E,0),w.x=O*.5+.5,w.y=H*.5*E+.5,d.push(w.x,w.y),g++}for(let k=0;k<s;k++){let J=A+k,I=D+k;M===!0?h.push(I,I+1,J):h.push(I+1,I,J),U+=3}c.addGroup(m,U,M===!0?1:2),m+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oo=class i extends Tt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var vs=class extends ys{constructor(e){super(e),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ys().fromJSON(s))}return this}},f1={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=om(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(n&&(r=x1(i,e,r,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return lo(r,a,t,o,l,d,0),a}};function om(i,e,t,n,s){let r,a;if(s===R1(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Rp(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Rp(r,i[r],i[r+1],a);return a&&sc(a,a.next)&&(ho(a),a=a.next),a}function nr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(sc(t,t.next)||Ot(t.prev,t,t.next)===0)){if(ho(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function lo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&b1(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?p1(i,n,s,r):d1(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),ho(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=m1(nr(i),e,t),lo(i,e,t,n,s,r,2)):a===2&&g1(i,e,t,n,s,r):lo(nr(i),e,t,n,s,r,1);break}}}function d1(i){let e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Vr(s,o,r,l,a,c,g.x,g.y)&&Ot(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function p1(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ot(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,x=o>l?o>c?o:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=Wh(d,g,e,t,n),y=Wh(x,p,e,t,n),_=i.prevZ,M=i.nextZ;for(;_&&_.z>=m&&M&&M.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Vr(o,h,l,u,c,f,_.x,_.y)&&Ot(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Vr(o,h,l,u,c,f,M.x,M.y)&&Ot(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Vr(o,h,l,u,c,f,_.x,_.y)&&Ot(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Vr(o,h,l,u,c,f,M.x,M.y)&&Ot(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function m1(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!sc(s,r)&&lm(s,n,n.next,r)&&co(s,r)&&co(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ho(n),ho(n.next),n=i=r),n=n.next}while(n!==i);return nr(n)}function g1(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&w1(a,o)){let l=cm(a,o);a=nr(a,a.next),l=nr(l,l.next),lo(a,e,t,n,s,r,0),lo(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function x1(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=om(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(E1(c));for(s.sort(_1),r=0;r<s.length;r++)t=y1(s[r],t);return t}function _1(i,e){return i.x-e.x}function y1(i,e){let t=v1(i,e);if(!t)return e;let n=cm(t,i);return nr(n,n.next),nr(t,t.next)}function v1(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Vr(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),co(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&M1(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function M1(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function b1(i,e,t,n){let s=i;do s.z===0&&(s.z=Wh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,S1(s)}function S1(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function Wh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function E1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Vr(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function w1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!T1(i,e)&&(co(i,e)&&co(e,i)&&A1(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||sc(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function sc(i,e){return i.x===e.x&&i.y===e.y}function lm(i,e,t,n){let s=_l(Ot(i,e,t)),r=_l(Ot(i,e,n)),a=_l(Ot(t,n,i)),o=_l(Ot(t,n,e));return!!(s!==r&&a!==o||s===0&&xl(i,t,e)||r===0&&xl(i,n,e)||a===0&&xl(t,i,n)||o===0&&xl(t,e,n))}function xl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _l(i){return i>0?1:i<0?-1:0}function T1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&lm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function co(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function A1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cm(i,e){let t=new Xh(i.i,i.x,i.y),n=new Xh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Rp(i,e,t,n){let s=new Xh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function R1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Cp(e),Pp(n,e);let a=e.length;t.forEach(Cp);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Pp(n,t[l]);let o=f1.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Cp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Pp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ql=class i extends ot{constructor(e=new vs([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:C1,_,M=!1,A,w,R,U;m&&(_=m.getSpacedPoints(h),M=!0,f=!1,A=m.computeFrenetFrames(h,!1),w=new C,R=new C,U=new C),f||(p=0,d=0,g=0,x=0);let S=o.extractPoints(c),E=S.shape,D=S.holes;if(!xs.isClockWise(E)){E=E.reverse();for(let P=0,ce=D.length;P<ce;P++){let Y=D[P];xs.isClockWise(Y)&&(D[P]=Y.reverse())}}let J=xs.triangulateShape(E,D),I=E;for(let P=0,ce=D.length;P<ce;P++){let Y=D[P];E=E.concat(Y)}function O(P,ce,Y){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(ce,Y)}let H=E.length,K=J.length;function j(P,ce,Y){let ae,$,Re,ye=P.x-ce.x,b=P.y-ce.y,v=Y.x-P.x,L=Y.y-P.y,z=ye*ye+b*b,X=ye*L-b*v;if(Math.abs(X)>Number.EPSILON){let q=Math.sqrt(z),oe=Math.sqrt(v*v+L*L),he=ce.x-b/q,ge=ce.y+ye/q,De=Y.x-L/oe,We=Y.y+v/oe,se=((De-he)*L-(We-ge)*v)/(ye*L-b*v);ae=he+ye*se-P.x,$=ge+b*se-P.y;let ht=ae*ae+$*$;if(ht<=2)return new re(ae,$);Re=Math.sqrt(ht/2)}else{let q=!1;ye>Number.EPSILON?v>Number.EPSILON&&(q=!0):ye<-Number.EPSILON?v<-Number.EPSILON&&(q=!0):Math.sign(b)===Math.sign(L)&&(q=!0),q?(ae=-b,$=ye,Re=Math.sqrt(z)):(ae=ye,$=b,Re=Math.sqrt(z/2))}return new re(ae/Re,$/Re)}let Z=[];for(let P=0,ce=I.length,Y=ce-1,ae=P+1;P<ce;P++,Y++,ae++)Y===ce&&(Y=0),ae===ce&&(ae=0),Z[P]=j(I[P],I[Y],I[ae]);let te=[],ie,pe=Z.concat();for(let P=0,ce=D.length;P<ce;P++){let Y=D[P];ie=[];for(let ae=0,$=Y.length,Re=$-1,ye=ae+1;ae<$;ae++,Re++,ye++)Re===$&&(Re=0),ye===$&&(ye=0),ie[ae]=j(Y[ae],Y[Re],Y[ye]);te.push(ie),pe=pe.concat(ie)}for(let P=0;P<p;P++){let ce=P/p,Y=d*Math.cos(ce*Math.PI/2),ae=g*Math.sin(ce*Math.PI/2)+x;for(let $=0,Re=I.length;$<Re;$++){let ye=O(I[$],Z[$],ae);be(ye.x,ye.y,-Y)}for(let $=0,Re=D.length;$<Re;$++){let ye=D[$];ie=te[$];for(let b=0,v=ye.length;b<v;b++){let L=O(ye[b],ie[b],ae);be(L.x,L.y,-Y)}}}let W=g+x;for(let P=0;P<H;P++){let ce=f?O(E[P],pe[P],W):E[P];M?(R.copy(A.normals[0]).multiplyScalar(ce.x),w.copy(A.binormals[0]).multiplyScalar(ce.y),U.copy(_[0]).add(R).add(w),be(U.x,U.y,U.z)):be(ce.x,ce.y,0)}for(let P=1;P<=h;P++)for(let ce=0;ce<H;ce++){let Y=f?O(E[ce],pe[ce],W):E[ce];M?(R.copy(A.normals[P]).multiplyScalar(Y.x),w.copy(A.binormals[P]).multiplyScalar(Y.y),U.copy(_[P]).add(R).add(w),be(U.x,U.y,U.z)):be(Y.x,Y.y,u/h*P)}for(let P=p-1;P>=0;P--){let ce=P/p,Y=d*Math.cos(ce*Math.PI/2),ae=g*Math.sin(ce*Math.PI/2)+x;for(let $=0,Re=I.length;$<Re;$++){let ye=O(I[$],Z[$],ae);be(ye.x,ye.y,u+Y)}for(let $=0,Re=D.length;$<Re;$++){let ye=D[$];ie=te[$];for(let b=0,v=ye.length;b<v;b++){let L=O(ye[b],ie[b],ae);M?be(L.x,L.y+_[h-1].y,_[h-1].x+Y):be(L.x,L.y,u+Y)}}}ee(),me();function ee(){let P=s.length/3;if(f){let ce=0,Y=H*ce;for(let ae=0;ae<K;ae++){let $=J[ae];Ue($[2]+Y,$[1]+Y,$[0]+Y)}ce=h+p*2,Y=H*ce;for(let ae=0;ae<K;ae++){let $=J[ae];Ue($[0]+Y,$[1]+Y,$[2]+Y)}}else{for(let ce=0;ce<K;ce++){let Y=J[ce];Ue(Y[2],Y[1],Y[0])}for(let ce=0;ce<K;ce++){let Y=J[ce];Ue(Y[0]+H*h,Y[1]+H*h,Y[2]+H*h)}}n.addGroup(P,s.length/3-P,0)}function me(){let P=s.length/3,ce=0;Me(I,ce),ce+=I.length;for(let Y=0,ae=D.length;Y<ae;Y++){let $=D[Y];Me($,ce),ce+=$.length}n.addGroup(P,s.length/3-P,1)}function Me(P,ce){let Y=P.length;for(;--Y>=0;){let ae=Y,$=Y-1;$<0&&($=P.length-1);for(let Re=0,ye=h+p*2;Re<ye;Re++){let b=H*Re,v=H*(Re+1),L=ce+ae+b,z=ce+$+b,X=ce+$+v,q=ce+ae+v;He(L,z,X,q)}}}function be(P,ce,Y){l.push(P),l.push(ce),l.push(Y)}function Ue(P,ce,Y){Se(P),Se(ce),Se(Y);let ae=s.length/3,$=y.generateTopUV(n,s,ae-3,ae-2,ae-1);Fe($[0]),Fe($[1]),Fe($[2])}function He(P,ce,Y,ae){Se(P),Se(ce),Se(ae),Se(ce),Se(Y),Se(ae);let $=s.length/3,Re=y.generateSideWallUV(n,s,$-6,$-3,$-2,$-1);Fe(Re[0]),Fe(Re[1]),Fe(Re[3]),Fe(Re[1]),Fe(Re[2]),Fe(Re[3])}function Se(P){s.push(l[P*3+0]),s.push(l[P*3+1]),s.push(l[P*3+2])}function Fe(P){r.push(P.x),r.push(P.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return P1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Wl[s.type]().fromJSON(s)),new i(n,e.options)}},C1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new re(r,a),new re(o,l),new re(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-u),new re(f,1-g),new re(x,1-m)]:[new re(o,1-l),new re(h,1-u),new re(d,1-g),new re(p,1-m)]}};function P1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ir=class i extends ot{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new C,g=new re;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let m=r+p/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let m=0;m<n;m++){let y=m+p,_=y,M=y+n+1,A=y+n+2,w=y+1;o.push(_,M,w),o.push(M,A,w)}}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Yl=class i extends ot{constructor(e=new vs([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(r,3)),this.setAttribute("uv",new Pe(a,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;xs.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let y=g[p];xs.isClockWise(y)===!0&&(g[p]=y.reverse())}let x=xs.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let y=g[p];d=d.concat(y)}for(let p=0,m=d.length;p<m;p++){let y=d[p];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let p=0,m=x.length;p<m;p++){let y=x[p],_=y[0]+u,M=y[1]+u,A=y[2]+u;n.push(_,M,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return I1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function I1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Dn=class i extends ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,f=new C,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let y=[],_=m/n,M=0;m===0&&a===0?M=.5/t:m===n&&l===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){let w=A/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(w+M,1-_),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let _=h[m][y+1],M=h[m][y],A=h[m+1][y],w=h[m+1][y+1];(m!==0||a>0)&&d.push(_,M,w),(m!==n-1||l<Math.PI)&&d.push(M,A,w)}this.setIndex(d),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var uo=class i extends ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new C,u=new C,f=new C;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,p=d/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(x),u.y=(e+t*Math.cos(p))*Math.sin(x),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,y=(s+1)*d+g;a.push(x,p,y),a.push(p,m,y)}this.setIndex(a),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Zl=class i extends ot{constructor(e=new na(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new re,h=new C,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(f,3)),this.setAttribute("uv",new Pe(d,2));function x(){for(let _=0;_<t;_++)p(_);p(r===!1?t:0),y(),m()}function p(_){h=e.getPointAt(_/t,h);let M=a.normals[_],A=a.binormals[_];for(let w=0;w<=s;w++){let R=w/s*Math.PI*2,U=Math.sin(R),S=-Math.cos(R);l.x=S*M.x+U*A.x,l.y=S*M.y+U*A.y,l.z=S*M.z+U*A.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=t;_++)for(let M=1;M<=s;M++){let A=(s+1)*(_-1)+(M-1),w=(s+1)*_+(M-1),R=(s+1)*_+M,U=(s+1)*(_-1)+M;g.push(A,w,U),g.push(w,R,U)}}function y(){for(let _=0;_<=t;_++)for(let M=0;M<=s;M++)c.x=_/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Wl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var rn=class extends $n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zp,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ht=class extends rn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function yl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function L1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function N1(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ip(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function hm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qh=class extends Ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sd,endingEnd:Sd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ed:r=e,o=2*t-n;break;case wd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ed:a=e,l=2*n-t;break;case wd:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*p+(1.5+d)*x+.5*g,M=d*p-d*x;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+y*a[c+A]+_*a[l+A]+M*a[u+A];return r}},Yh=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Zh=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ci=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yl(t,this.TimeBufferType),this.values=yl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yl(e.times,Array),values:yl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $r:t=this.InterpolantFactoryMethodDiscrete;break;case Js:t=this.InterpolantFactoryMethodLinear;break;case Gc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return Js;case this.InterpolantFactoryMethodSmooth:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&L1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Js;var bs=class extends ci{};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=$r;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends ci{};$l.prototype.ValueTypeName="color";var Ji=class extends ci{};Ji.prototype.ValueTypeName="number";var $h=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)wt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ci=class extends ci{InterpolantFactoryMethodLinear(e){return new $h(this.times,this.values,this.getValueSize(),e)}};Ci.prototype.ValueTypeName="quaternion";Ci.prototype.DefaultInterpolation=Js;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends ci{};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=$r;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends ci{};ji.prototype.ValueTypeName="vector";var Kl=class{constructor(e,t=-1,n,s=Og){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=si(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(U1(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(ci.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=N1(l);l=Ip(l,1,h),c=Ip(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ji(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let p=[],m=[];hm(d,p,m,g),p.length!==0&&x.push(new u(f,p,m))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let p=[],m=[];for(let y=0;y!==f[g].morphTargets.length;++y){let _=f[g];p.push(_.time),m.push(_.morphTarget===x?1:0)}s.push(new Ji(".morphTargetInfluence["+x+"]",p,m))}l=d.length*a}else{let d=".bones["+t[u].name+"]";n(ji,d+".position",f,"pos",s),n(Ci,d+".quaternion",f,"rot",s),n(ji,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function D1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ji;case"vector":case"vector2":case"vector3":case"vector4":return ji;case"color":return $l;case"quaternion":return Ci;case"bool":case"boolean":return bs;case"string":return Ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function U1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=D1(i.type);if(i.times===void 0){let t=[],n=[];hm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ds={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Kh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},O1=new Kh,Qi=class{constructor(e){this.manager=e!==void 0?e:O1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi={},Jh=class extends Error{constructor(e,t){super(e),this.response=t}},fo=class extends Qi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ds.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Hi[e]!==void 0){Hi[e].push({onLoad:t,onProgress:n,onError:s});return}Hi[e]=[],Hi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Hi[e],u=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),d=f?parseInt(f):0,g=d!==0,x=0,p=new ReadableStream({start(m){y();function y(){u.read().then(({done:_,value:M})=>{if(_)m.close();else{x+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let w=0,R=h.length;w<R;w++){let U=h[w];U.onProgress&&U.onProgress(A)}m.enqueue(M),y()}})}}});return new Response(p)}else throw new Jh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{ds.add(e,c);let h=Hi[e];delete Hi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Hi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Hi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var jh=class extends Qi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ds.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Ya("img");function l(){h(),ds.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Es=class extends Qi{constructor(e){super(e)}load(e,t,n,s){let r=new mn,a=new jh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ia=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},sa=class extends ia{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_h=new Ee,Lp=new C,Np=new C,po=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ja,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Lp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lp),Np.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Np),t.updateMatrixWorld(),_h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_h),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qh=class extends po{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Kr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Jl=class extends ia{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Qh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Dp=new Ee,Fa=new C,yh=new C,eu=class extends po{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Fa),yh.copy(n.position),yh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(yh),n.updateMatrixWorld(),s.makeTranslation(-Fa.x,-Fa.y,-Fa.z),Dp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dp)}},ra=class extends ia{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new eu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},tu=class extends po{constructor(){super(new jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends ia{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new tu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ts=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var jl=class extends Qi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ds.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ds.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ds.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ds.add(e,l),r.manager.itemStart(e)}};var mu="\\[\\]\\.:\\/",F1=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",z1="[^"+mu.replace("\\.","")+"]",B1=/((?:WC+[\/:])*)/.source.replace("WC",gu),k1=/(WCOD+)?/.source.replace("WCOD",z1),H1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),V1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),G1=new RegExp("^"+B1+k1+H1+V1+"$"),W1=["material","materials","bones","map"],nu=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F1,"")}static parseTrackName(e){let t=G1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);W1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=nu;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aS=new Float32Array(1);var Ql=class{constructor(e,t,n=0,s=1/0){this.ray=new js(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Za,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return iu(e,this,n,t),n.sort(Up),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)iu(e[s],this,n,t);return n.sort(Up),n}};function Up(i,e){return i.distance-e.distance}function iu(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)iu(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:su}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=su);var ac={max:1.1,end:-.22},Pi={full:.28,minFull:140,start:14,aim:12,reverse:10,tempo:.28,dead:5,scale:20,push:.25},rc=class{constructor(e=800){this.setHeight(e),this.reset()}setHeight(e){this.full=Math.max(Pi.minFull,e*Pi.full)}reset(){this.state="idle",this.power=0,this.back=0,this.miss=0,this.push=0,this.thin=0,this.tempo=1,this.angle=0,this.upT=null}down(e,t,n){this.reset(),this.state="armed",this.o={x:e,y:t,t:n},this.low={x:e,y:t,t:n}}move(e,t,n){let{o:s}=this;if(this.state==="armed"){let r=e-s.x,a=t-s.y;return a>Pi.start&&a>1.3*Math.abs(r)?(this.state="back",this.track(e,t,n),"back"):Math.abs(r)>Pi.aim&&Math.abs(r)>Math.abs(a)?(this.state="aim","aim"):null}if(this.state==="back")return t<this.low.y&&this.upT==null&&(this.upT=n),this.track(e,t,n),this.low.y-t>Pi.reverse&&(this.state="forward"),null;if(this.state==="forward"){if(t>this.low.y)return this.state="back",this.track(e,t,n),null;let r=this.low.y-t,a=Math.max(40,.45*(this.low.y-s.y));if(r>=a)return this.finish(e,t,n),"hit"}return null}track(e,t,n){t>=this.low.y&&(this.low={x:e,y:t,t:n},this.upT=null),this.back=Math.max(0,Math.min(1.1,(this.low.y-this.o.y)/this.full)),this.power=this.back}up(e,t,n){if(this.state==="forward"&&this.low.y-t>=25)return this.finish(e,t,n),"hit";let s=this.state;return this.state="idle",s==="aim"||s==="armed"?null:"cancel"}finish(e,t,n){let{o:s,low:r}=this,a=Math.max(1,r.y-t),o=this.upT!=null?Math.max(r.t,this.upT-1/60):r.t,l=Math.max(.016,n-o),c=a/l*Pi.tempo/this.full;this.tempo=Math.min(1,.6+.4*c),this.power=Math.max(.02,this.back*this.tempo),this.thin=Math.max(0,.75-this.tempo)*1.2;let h=Math.atan2(e-r.x,a)*180/Math.PI,u=r.y-s.y,f=u>4?Math.atan2(r.x-s.x,u)*180/Math.PI:0,d=h+f,g=x=>Math.abs(x)<=Pi.dead?0:Math.sign(x)*(Math.abs(x)-Pi.dead);this.angle=h,this.push=Math.max(-25,Math.min(25,g(h)))*Pi.push*Math.PI/180,this.miss=Math.max(-1.6,Math.min(1.6,g(d)/Pi.scale)),this.state="done"}},um={full:1.15,putt:3},fm=(i,e=!1)=>Math.max(0,Math.min(ac.max,i/(e?um.putt:um.full)));var sr={valley:{id:"valley",name:"Snowmelt Valley",where:"High mountain trout stream",fish:"Brown, rainbow and brook trout",style:"fly",stock:13,kinds:{brown:.4,rainbow:.42,brook:.18},middle:i=>-7.6+7*Math.sin(i/30)+1.6*(Math.sin(i/13+1)-Math.sin(1)),half:i=>8.6+1.1*Math.sin(i/17),deep:i=>1+.42*Math.sin(i/9+.9),pace:1,boulders:[[-7.5,-.28,.85,.35],[-10.5,.42,.7,.28],[-14,-.05,1.15,.6],[-15.2,.12,.6,.15],[-18.5,-.5,.9,.3],[-20,.5,1,.5],[-4,-.68,1,.5],[5,-.35,.8,.3],[-27,.05,1.3,.7],[-34,-.35,1.2,.6],[12,.1,1,.4]],look:{sky:"valley",ahead:.772,bank:"bank",trees:"trees.webp",fog:[9414328,.0035],sun:[16773336,3.4],sky2:[12572415,4867634,.55],glint:[1,.93,.8],murk:[.05,.078,.052],clear:[.5,.31,.42],body:[.045,.085,.062],thick:.35,bed:[1,1,1],litter:[.62,.74,.45],line:15855044,rod:9310240},words:{aim:"cast just upstream of the rings",wait:"Watch the fly\u2026",take:"Flick!",early:"let it take the fly, then flick",late:"flick as soon as the fly goes under"}},newriver:{id:"newriver",name:"New River",where:"Appalachian Mountains, October",fish:"Channel, flathead and bullhead catfish",style:"float",stock:12,kinds:{channel:.5,flathead:.22,bullhead:.28},middle:i=>-12.9+6*Math.sin(i/46)+1.2*(Math.sin(i/19+1)-Math.sin(1)),half:i=>14.6+1.4*Math.sin(i/23),deep:i=>2.25+.5*Math.sin(i/14+.6),pace:.62,boulders:[[-6.5,.02,1.5,.45],[-9.5,.5,.9,.22],[-13.5,-.3,1.9,.75],[-15,.28,1.2,.4],[-19,.62,1.1,.35],[-21,-.05,1.6,.5],[-3,-.5,1.4,.4],[6,.2,1.2,.3],[-30,.35,2.2,.9],[-37,-.3,2.4,1],[13,-.1,1.5,.4]],look:{sky:"newriver",ahead:.735,bank:"leaves",trees:"trees-newriver.webp",fall:!0,fog:[12171182,.0042],sun:[16767392,3.9],sky2:[13227758,6967344,.7],glint:[1,.84,.58],murk:[.066,.064,.026],clear:[.72,.66,1.15],body:[.075,.08,.032],thick:.75,bed:[1.12,.96,.72],litter:[1.15,.92,.66],line:16048250,rod:1915434},words:{aim:"cast near the bubbles: they are down there rooting",wait:"Watch the float\u2026",take:"It's under! Flick!",early:"let it nibble. Flick when the float stays under",late:"flick while the float is under"}},windriver:{id:"windriver",name:"Wind River",where:"Rocky Mountains, Wyoming, September",fish:"Cutthroat, cutbow and golden trout",style:"hopper",stock:13,kinds:{cutthroat:.5,cutbow:.3,golden:.2},middle:i=>-10.2+8*Math.sin(i/38)+1.5*(Math.sin(i/15+1)-Math.sin(1)),half:i=>11.5+1.3*Math.sin(i/19),deep:i=>1.35+.5*Math.sin(i/11+.7),pace:1.25,boulders:[[-6.5,-.2,1.1,.5],[-9,.45,.8,.3],[-12.5,.05,1.5,.8],[-14,-.5,.9,.3],[-17.5,.5,1.2,.55],[-20,-.15,1.3,.6],[-3.5,-.62,1.1,.45],[5,-.3,1,.35],[-27,.3,1.7,.9],[-35,-.3,1.8,.9],[12,.05,1.2,.45]],look:{sky:"windriver",sunAt:1.95,bank:"bank",trees:"trees-windriver.webp",woods:"aspen",peaks:!0,fog:[10335177,.0026],sun:[16772296,3.3],lamp:.9,sky2:[12375295,5919286,.6],glint:[1,.93,.78],murk:[.022,.088,.086],clear:[.5,.17,.17],body:[.022,.1,.098],thick:.5,bed:[1.05,1.05,1],litter:[.95,.88,.48],line:16167514,rod:1851238},words:{aim:"cast just upstream of the rings \xB7 a small flick twitches the hopper",wait:"Flick to twitch it\u2026",take:"Flick!",early:"let it eat the hopper, then flick",late:"flick as soon as the hopper goes under"}}},Xe=sr.valley;function dm(i){return Xe=sr[i]||sr.valley,Xe}var gm=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),lc=(i,e,t)=>{let n=gm((t-i)/(e-i));return n*n*(3-2*n)},oc=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function hi(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(oc(t,n)*(1-a)+oc(t+1,n)*a)*(1-o)+(oc(t,n+1)*(1-a)+oc(t+1,n+1)*a)*o}var Un=i=>Xe.middle(i),Kn=i=>Xe.half(i),X1=i=>Un(i+.5)-Un(i-.5),pm=null,mm=null;function oa(){return mm!==Xe&&(mm=Xe,pm=Xe.boulders.map(([i,e,t,n])=>({x:Un(i)+e*Kn(i),z:i,r:t,top:n}))),pm}var cc=i=>Xe.deep(i),ts=(i,e)=>(i-Un(e))/Kn(e);function On(i,e){let t=ts(i,e),n=Math.abs(t),s=(hi(i*.9,e*.9)-.5)*.16+(hi(i*2.7+9,e*2.7)-.5)*.06;if(n<1)return-cc(e)*(1-n**2.4)*(1-.12*t)+s*lc(1.05,.8,n)-.02;let r=(n-1)*Kn(e);return-.02+.55*lc(0,2.2,r)+.06*Math.max(0,r-1.5)+(r>1?(hi(i*.35,e*.35)-.4)*.5*lc(1,5,r):0)+s*.5+.16*Math.max(0,r-14)}function Fn(i,e){let t=ts(i,e),n=Math.abs(t);if(n>=1)return{x:0,z:0,foam:0};let s=(.22+.95*(1-n**2))*(1.05/(.55+.5*cc(e)/Math.max(1,cc(0)*.72)))*Xe.pace,r=lc(.72,.5,cc(e))*.35*(1-n),a=X1(e),o=Math.hypot(1,a),l=a/o,c=1/o,h=0;for(let u of oa()){let f=i-u.x,d=e-u.z;if(Math.abs(d)>9||Math.abs(f)>5)continue;let g=(f*l+d*c)/u.r,x=(f*c-d*l)/u.r,p=Math.exp(-((x/.95)**2));s*=1-.88*p*(g>0?Math.exp(-g/4.5):Math.exp(-(g*g))),h+=Math.sign(x)*s*.7*Math.exp(-((g+.7)**2)-(x/1.2)**2),r+=(g>-.6?Math.exp(-((Math.abs(x)-.85)**2)*9)*Math.exp(-Math.max(0,g)/2.6)*.95:0)+p*Math.exp(-((g+1)**2)*6)*.7}return{x:l*s+c*h,z:c*s-l*h,foam:gm(r)}}var rr=(i,e)=>-On(i,e),le={x:0,z:0},q1=(i,e)=>e>-30&&e<13&&rr(i,e)<.98&&(Math.abs(ts(i,e))-1)*Kn(e)<1.4&&!ar(i,e,.35);function xu(i,e,t){let n=Math.hypot(i,e)||1;for(let s of[0,.4,-.4,.8,-.8,1.3,1.8,2.5,3.2,4,5,6,7,8,9,10,11,12]){let r=Math.min(18,t)-s;if(r<1.5)continue;let a=le.x+i/n*r,o=le.z+e/n*r;if(q1(a,o))return{x:a,z:o,d:r}}return null}var ar=(i,e,t=0)=>oa().find(n=>Math.hypot(i-n.x,e-n.z)<n.r*.85+t)||null,Sn=(i,e,t=.15)=>Math.abs(ts(i,e))<1&&rr(i,e)>t&&!ar(i,e);var Jn=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Nt=(i,e,t)=>i+(e-i)*t,la={window:1.6,bite:1,strong:.8,tippet:1.25,marker:1,help:1,finder:1},yu={Easy:{...la},Medium:{window:.9,bite:.85,strong:1,tippet:1,marker:1,help:0,finder:1},Hard:{window:.6,bite:.65,strong:1.15,tippet:.9,marker:0,help:0,finder:0}},xn={brown:{name:"Brown trout",mean:13.5,max:29,den:2750,from:8,span:18,jump:.12,worth:1.1},rainbow:{name:"Rainbow trout",mean:13,max:27,den:2750,from:8,span:18,jump:.42,worth:1},brook:{name:"Brook trout",mean:9,max:17,den:2750,from:8,span:18,jump:.1,worth:1.6},cutthroat:{name:"Cutthroat trout",mean:15,max:30,den:2700,from:8,span:20,jump:.14,bolt:.35,worth:1},cutbow:{name:"Cutbow trout",mean:16.5,max:32,den:2600,from:8,span:21,jump:.38,bolt:.5,worth:1.05},golden:{name:"Golden trout",mean:10,max:20,den:2650,from:8,span:18,jump:.3,bolt:.3,worth:1.8},channel:{name:"Channel catfish",mean:19,max:37,den:2480,from:9,span:28,jump:0,sulk:.42,worth:.8,cat:!0},flathead:{name:"Flathead catfish",mean:26,max:47,den:1720,from:9,span:32,jump:0,sulk:.6,worth:1,cat:!0},bullhead:{name:"Brown bullhead",mean:10.5,max:17,den:1750,from:8,span:28,jump:0,sulk:.2,worth:1,cat:!0}},Y1=(i,e="brown")=>i**3/xn[e].den,vu=i=>{let e=Math.round(i*16);return e<16?`${e} oz`:`${Math.floor(e/16)} lb ${e%16} oz`},xo=i=>{let e=Math.round(i*4),t=["","\xBC","\xBD","\xBE"][e%4];return`${Math.floor(e/4)}${t} in`},En=i=>{let e=xn[i.kind];return Jn((i.inches-e.from)/e.span)};function Z1(i=Math.random,e=0){let t=i(),n="";for(let[o,l]of Object.entries(Xe.kinds)){if(n=o,t<l)break;t-=l}let s=xn[n],r=(i()+i()+i()+i()-2)*1.05,a=Jn(s.mean*Math.exp(r*.42+(i()<.08?.45:0)),6,s.max);return{id:e,kind:n,inches:a,lb:Y1(a,n)*Nt(.92,1.1,i()),..._u(i,{kind:n,inches:a}),state:"hold",t:0,rise:2+i()*14,tried:-1,face:0,seed:i()*9}}function _u(i,e){let t=xn[e.kind].cat,n=null,s=oa().filter(r=>Math.hypot(r.x-le.x,r.z-le.z)<23);for(let r=0;r<26;r++){let a,o;if(s.length&&i()<.55){let f=s[Math.floor(i()*s.length)],d=i()<.5?-1:1;a=f.x+d*f.r*Nt(.2,1.3,i()),o=f.z+f.r*Nt(1.2,3.4,i())}else o=le.z+Nt(-20,7,i()),a=Un(o)+Kn(o)*Nt(-.85,.85,i());let l=Math.hypot(a-le.x,o-le.z);if(l<4.8||l>19.5||!Sn(a,o,.35)||ar(a,o,.25))continue;let c=Fn(a,o),h=Math.hypot(c.x,c.z),u=-Math.abs(h-(t?.25:.55))*1.5+rr(a,o)*(t?.6+En(e):En(e)*2)+i()*.9-(o-le.z>1?.8:0);(!n||u>n.score)&&(n={x:a,z:o,score:u})}return n||={x:Un(le.z-9),z:le.z-9},{x:n.x,z:n.z,hx:n.x,hz:n.z,y:hc(t,n.x,n.z)}}var hc=(i,e,t)=>i?-Math.max(.2,rr(e,t)-.12):-Math.max(.2,rr(e,t)*.62),uc=class{constructor(e=la,t=Xe.stock,n=Math.random){for(this.S=e,this.rnd=n,this.cast=0,this.next=0,this.all=[];this.all.length<t;)this.add()}add(){let e;for(let t=0;t<12&&(e=Z1(this.rnd,this.next),!!this.all.some(n=>Math.hypot(n.hx-e.hx,n.hz-e.hz)<1.4));t++);return this.next++,this.all.push(e),e}replace(e){let t=this.all.indexOf(e);t>=0&&this.all.splice(t,1);let n=this.add();return n.state="away",n.t=4+this.rnd()*8,n}moved(e){let{rnd:t}=this,n=le.x-e.x,s=le.z-e.z,r=n*n+s*s||1;this.eater=null;for(let a of this.all){let o=Jn(((a.x-e.x)*n+(a.z-e.z)*s)/r),l=Math.hypot(a.x-e.x-n*o,a.z-e.z-s*o),c=Math.hypot(a.hx-le.x,a.hz-le.z);c>19.5?Object.assign(a,_u(t,a),{state:"hold",rise:1+t()*8}):(l<1.8||c<3)&&this.spook(a,13.9)}}spook(e,t=14){e.state="spook",e.t=t,this.eater===e&&(this.eater=null)}land(e,t){this.cast++,this.eater=null;let n=this.all.filter(s=>s.state==="hold"&&Math.hypot(s.x-e.x,s.z-e.z)<(this.S.help?.2+.4*t:.35+1.9*t));for(let s of n)this.spook(s);return n}lift(){this.eater&&(this.eater.state="hold",this.eater=null)}step(e,t){let n=[],{rnd:s,S:r}=this;for(let a of this.all){a.t-=e;let o=xn[a.kind].cat,l=()=>{a.x=Nt(a.x,a.hx,1-Math.exp(-e*1.4)),a.z=Nt(a.z,a.hz,1-Math.exp(-e*1.4)),a.y=Nt(a.y,hc(o,a.hx,a.hz),1-Math.exp(-e*2))};if(a.state==="spook"){a.z-=e*3.2*Jn(a.t-12.5),a.y=Nt(a.y,-rr(a.x,a.z)+.1,1-Math.exp(-e*4)),a.t<0&&(Object.assign(a,_u(s,a)),a.state="hold",a.rise=4+s()*10);continue}if(a.state==="away"){a.t<0&&(a.state="hold");continue}if(o&&a.state!=="take"){this.feed(a,e,t,l,n);continue}if(a.state==="hold"){if(l(),a.rise-=e,a.rise<0&&!this.eater&&(a.rise=6+s()*16,a.dimple=.5,n.push({what:"rise",fish:a})),a.dimple>0&&(a.dimple-=e,a.y=Nt(a.y,-.06,1-Math.exp(-e*9))),!t||this.eater||a.tried===this.cast)continue;let c=Fn(a.x,a.z),h=Math.hypot(c.x,c.z)||1,u=t.x-a.x,f=t.z-a.z,d=-(u*c.x+f*c.z)/h,g=Math.abs(u*c.z-f*c.x)/h;if(r.help?d<-.3||d>2.4||g>1.7:d<.1||d>1.9||g>.95)continue;a.tried=this.cast;let x=1-(r.help?.15:.45)*En(a),p=r.bite*x*(t.drag>.35?.12:1)*Nt(1,r.help?.9:.7,Math.min(1,g));s()<p?(a.state="look",a.t=Nt(.55,.95,En(a)),this.eater=a,n.push({what:"look",fish:a})):s()<.5&&(a.dimple=.35,n.push({what:"refuse",fish:a}))}else if(a.state==="look"){if(!t){a.state="hold",this.eater=null;continue}let c=Jn(e/Math.max(e,a.t));a.x+=(t.x+t.vx*Math.max(0,a.t)-a.x)*c,a.z+=(t.z+t.vz*Math.max(0,a.t)-a.z)*c,a.y=Nt(a.y,-.04,Jn(e*1.6/Math.max(e,a.t))),a.t<=0&&(a.state="take",a.t=r.window+.25*En(a),a.took=0,n.push({what:"take",fish:a}))}else a.state==="take"&&(a.took+=e,a.y=Nt(a.y,-.35,1-Math.exp(-e*2.5)),t&&(a.x=t.x,a.z=t.z),a.t<0&&(this.spook(a,13.6),n.push({what:"spit",fish:a})))}return n}feed(e,t,n,s,r){let{rnd:a,S:o}=this;if(e.state==="hold"){if(s(),e.rise-=t,e.rise<0&&(e.rise=5+a()*13,r.push({what:"bubbles",fish:e})),!n||this.eater||!(n.t>1.2))return;let l=Math.hypot(n.x-e.x,n.z-e.z);l<2.7&&a()<t*o.bite*.8*(1-.35*En(e))*(1-l/3.6)&&(e.state="look",e.t=.7+l*.55,this.eater=e,r.push({what:"look",fish:e}))}else if(!n)e.state="hold",this.eater=null;else if(e.state==="look"){let l=Jn(t/Math.max(t,e.t));e.x+=(n.x-e.x)*l,e.z+=(n.z-e.z)*l,e.y=hc(!0,e.x,e.z),e.t<=0&&(e.state="nibble",e.taps=1+Math.floor(a()*3),e.t=.1)}else if(e.state==="nibble"){if(e.x=n.x,e.z=n.z,e.y=hc(!0,e.x,e.z),e.t>0)return;e.taps-- >0?(e.t=.45+a()*.75,r.push({what:"nibble",fish:e})):(e.state="take",e.t=o.window*1.5+.3*En(e),e.took=0,r.push({what:"take",fish:e}))}}twitch(e,t){if(this.eater)return null;let{rnd:n,S:s}=this,r=this.all.filter(a=>a.state==="hold"&&Math.hypot(a.x-e.x,a.z-e.z)<2.3).sort((a,o)=>Math.hypot(a.x-e.x,a.z-e.z)-Math.hypot(o.x-e.x,o.z-e.z))[0];return r?t>3&&n()<.4?(this.spook(r),{what:"spooked",fish:r}):n()>s.bite*.62*(1-.4*En(r))?null:(r.state="look",r.t=.45+.3*Math.hypot(r.x-e.x,r.z-e.z),this.eater=r,{what:"look",fish:r}):null}targets(){return this.all.filter(e=>e.state==="hold").map(e=>{let t=Fn(e.hx,e.hz),n=Math.hypot(t.x,t.z)||1,s=xn[e.kind].cat?.2:1,r=e.hx-t.x/n*s,a=e.hz-t.z/n*s;return Sn(r,a,.08)||(r=e.hx-t.x/n*.4,a=e.hz-t.z/n*.4),{fish:e,x:r,z:a,d:Math.hypot(r-le.x,a-le.z),yaw:Math.atan2(r-le.x,le.z-a)}}).filter(e=>e.d>4&&e.d<19&&Sn(e.x,e.z,.05))}strike(){let e=this.eater;return e?this.S.help&&e.state!=="take"?{what:"wait",fish:e}:(this.eater=null,e.state==="look"||e.state==="nibble"?(this.spook(e,13.8),{what:"early",fish:e}):(e.state="hooked",{what:"hook",fish:e,late:e.took,hold:Jn(1-Math.abs(e.took-.32)/(this.S.window*1.15),.3,1)})):null}},go=class{constructor(e,t=1,n=la,s=Math.random){Object.assign(this,{fish:e,hold:t,S:n,rnd:s,x:e.x,z:e.z,y:0,vy:0,m:En(e),left:1,tension:.4,strain:0,loose:0,time:0,effort:.6,over:null,jumps:0,reel:0,hx:0,hz:-1,vx:0,vz:0,crossing:0,against:0,air:!1}),this.line=Math.hypot(this.x-le.x,this.z-le.z),this.go("run")}go(e){let{rnd:t,m:n,left:s}=this;this.phase=e;let r=Math.atan2(this.x-le.x,this.z-le.z);if(e==="run"){let a=r+(t()-.5)*2.4+(t()<.35?(t()<.5?1:-1)*.8:0);if(this.hx=Math.sin(a),this.hz=Math.cos(a),this.want=Nt(.65,1,t()),this.t=Nt(.9,2.2,t())*(.7+.8*n)*(.5+.5*s),this.bolt=!1,s>.25&&t()<(xn[this.fish.kind].bolt||0)){let o=Fn(this.x,this.z),l=Math.hypot(o.x,o.z)||1;this.bolt=!0,this.hx=o.x/l,this.hz=o.z/l,this.want=1.08,this.t*=1.35}}else e==="sulk"?(this.want=.5,this.hx=this.hz=0,this.t=Nt(1.4,3.2,t())*(.6+.6*n)):e==="shake"?(this.want=.55,this.t=Nt(.5,1.2,t())):e==="jump"?(this.want=1,this.vy=Nt(2.4,3.4,t())*(1-.12*n),this.t=9,this.jumps++,this.leapt=!0,this.air=!0):(this.want=.12,this.t=Nt(.8,1.9,t())*(1.6-s*.6))}step(e,{press:t=0,side:n=0}={}){if(this.over)return this.over;let{rnd:s,m:r,S:a,fish:o}=this;if(this.time+=e,this.t-=e,this.phase==="jump")this.vy-=9.81*e,this.y+=this.vy*e,this.y<=0&&this.vy<0&&(this.y=0,this.air=!1,this.splash=!0,this.go("run"));else if(this.phase==="sulk")this.t-=e*3*Math.abs(n),this.t<0&&this.go("run");else if(this.t<0){let S=s(),E=xn[o.kind].sulk||0;this.go(this.phase==="run"&&this.left>.22&&s()<E?"sulk":this.phase==="run"?this.left>.3&&S<xn[o.kind].jump?"jump":S<.65?"rest":"shake":this.phase==="shake"?S<.5?"run":"rest":S<.3+.55*this.left?"run":"shake")}this.effort=Nt(this.effort,this.want*(this.phase==="shake"?.75+.45*Math.sin(this.time*26):1),1-Math.exp(-e*7));let l=this.effort*(.3+.7*this.left)*(.45+.55*r)*a.strong,c=Math.hypot(this.x-le.x,this.z-le.z)||1,h=(this.x-le.x)/c,u=(this.z-le.z)/c,f=Jn(t,0,1.1);this.crossing=(this.hx*-u+this.hz*h)*(this.effort>.3?1:.2);let d=Jn(-n*this.crossing,-1,1);this.against=d;let g=l*(1.6+2.6*r)*(this.air?.55:1),x=this.hx*h+this.hz*u,p=x>0?x*Jn(f*.8):0,m=Math.max(0,f-l*.85)*Nt(2.1,1.15,r)*(this.phase==="sulk"?.12+.5*Math.abs(n):1)*(this.air?.2:1),y=Fn(this.x,this.z);this.vx=this.hx*g-h*(g*p+m)+y.x*.45*(1-this.left),this.vz=this.hz*g-u*(g*p+m)+y.z*.45*(1-this.left);let _=this.x+this.vx*e,M=this.z+this.vz*e,A=c;if(!Sn(_,M,.22)&&Math.hypot(_-le.x,M-le.z)>2.6){let S=Un(this.z)-this.x,E=Math.hypot(S,2)||1;this.hx=Nt(this.hx,S/E,.25),this.hz=Nt(this.hz,0,.1),_=this.x+S/E*e*.8-h*m*e*.5,M=this.z-u*m*e}this.x=_,this.z=M;let w=Math.hypot(_-le.x,M-le.z);this.reel=(A-w)/e,this.line=w;let R=this.reel>.2&&f<.3?.4:1,U=(f*(.42+.92*l)+.2*l)*(this.air?1.55:1)*R/a.tippet;if(this.tension=Nt(this.tension,U,1-Math.exp(-e*12)),this.strain=Jn(this.strain+(this.tension>1?(this.tension-.93)*(a.help?1.3:3.4):-.5)*e),this.strain>=1)return this.over="snapped";if(this.loose=Jn(this.loose+(this.tension<.09?a.help?.12:.5/(.5+this.hold):-.35)*e),this.loose>=1)return this.over="threw";if(this.left=Math.max(0,this.left-e*(.2+1.15*f*(1+.55*d))*(.4+.8*this.effort)/(5+34*r**1.25)),w>42)return this.over="spooled";if(w<2.5&&!this.air){if(this.left<.34)return this.over="landed";this.go("run"),this.hx=h,this.hz=u,this.want=1,this.t=1.1,this.x=le.x+h*2.55,this.z=le.z+u*2.55}return null}};var Mu=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),xm=3,$1=20.5,zn=i=>xm+($1-xm)*i,fc=(i,e)=>({x:le.x+Math.sin(i)*e,z:le.z-Math.cos(i)*e});function _m(i,e,t,n,s){let r=zn(Mu(i,.02,1)),a=n+(e+t*.02)*.25,o=fc(a,r);if(s){let c=Math.hypot(o.x-s.x,o.z-s.z),h=c<3?.15:c<4.5?.55:1;o={x:s.x+(o.x-s.x)*h,z:s.z+(o.z-s.z)*h}}let l=Math.hypot(o.x-le.x,o.z-le.z);return{...o,d:l,splash:.08,on:Sn(o.x,o.z,.05)?"water":ar(o.x,o.z)?"rock":"bank",time:.55+l*.026}}function ym({power:i,push:e=0,miss:t=0,thin:n=0},s){let r=zn(Mu(i,.02,1.1)),a=fc(s+e+t*.02,r),o=Mu(n*1.1+Math.abs(t)*.28+Math.max(0,i-1)*5);return{...a,d:r,splash:o,on:Sn(a.x,a.z,.05)?"water":ar(a.x,a.z)?"rock":"bank",time:.55+r*.026}}function ca(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ot,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=vm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let g=vm(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function vm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new e(r),o=0;for(let c=0;c<i.length;++c)a.set(i[c].array,o),o+=i[c].array.length;let l=new xt(a,t,n);return s!==void 0&&(l.gpuType=s),l}function bu(i,e){if(e===qp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===mo||e===tc){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===mo)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ua=class extends Qi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Cu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Vu(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ts.extractUrlBase(e);a=Ts.resolveURL(c,this.path)}else a=Ts.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new fo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===wm){try{a[rt.KHR_BINARY_GLTF]=new Gu(e)}catch(u){s&&s(u);return}r=JSON.parse(a[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ku(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case rt.KHR_MATERIALS_UNLIT:a[u]=new Au;break;case rt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Wu(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:a[u]=new Xu;break;case rt.KHR_MESH_QUANTIZATION:a[u]=new qu;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function K1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Tu=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ae(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],tn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ws(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ra(h),c.distance=u;break;case"spot":c=new Jl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Rs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Au=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Kt}extendParams(e,t,n){let s=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],tn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,at))}return Promise.all(s)}},Ru=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Cu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ht}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(o,o)}return Promise.all(r)}},Pu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ht}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Iu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ht}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],tn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,at)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Lu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ht}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Nu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ht}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(o[0],o[1],o[2],tn),Promise.all(r)}},Du=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ht}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Uu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ht}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(o[0],o[1],o[2],tn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,at)),Promise.all(r)}},Ou=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ht}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Fu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ht}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},zu=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Bu=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ku=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Hu=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Vu=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ui.TRIANGLES&&c.mode!==ui.TRIANGLE_STRIP&&c.mode!==ui.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let x=new Ee,p=new C,m=new wt,y=new C(1,1,1),_=new oi(g.geometry,g.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&y.fromBufferAttribute(l.SCALE,M),_.setMatrixAt(M,x.compose(p,m,y));for(let M in l)if(M==="_COLOR_0"){let A=l[M];_.instanceColor=new Ki(A.array,A.itemSize,A.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,l[M]);zt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},wm="glTF",_o=12,Mm={JSON:1313821514,BIN:5130562},Gu=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_o),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-_o,r=new DataView(e,_o),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Mm.JSON){let c=new Uint8Array(e,_o+a,o);this.content=n.decode(c)}else if(l===Mm.BIN){let c=_o+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Zu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Zu[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=ha[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}u(d)},o,c,tn,f)})})}},Xu=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},qu=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},dc=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,x=g-c,p=-2*d+3*f,m=d-f,y=1-p,_=m-f+u;for(let M=0;M!==o;M++){let A=a[x+M+o],w=a[x+M+l]*h,R=a[g+M+o],U=a[g+M]*h;r[M]=y*A+_*w+p*R+m*U}return r}},J1=new wt,Yu=class extends dc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return J1.fromArray(r).normalize().toArray(r),r}},ui={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ha={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bm={9728:Qt,9729:Zt,9984:Ml,9985:cu,9986:za,9987:ri},Sm={33071:Mn,33648:qa,10497:en},Su={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},As={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},j1={CUBICSPLINE:void 0,LINEAR:Js,STEP:$r},Eu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Q1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new rn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ti})),i.DefaultMaterial}function or(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Rs(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function eb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function tb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function nb(i){let e,t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wu(t.attributes):e=i.indices+":"+wu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+wu(i.targets[n]);return e}function wu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function $u(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ib(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var sb=new Ee,Ku=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new K1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||s&&r<98?this.textureLoader=new Es(this.options.manager):this.textureLoader=new jl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new fo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return or(r,o,s),Rs(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ts.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Su[s.type],o=ha[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new xt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Su[s.type],c=ha[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,p;if(d&&d!==u){let m=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=t.cache.get(y);_||(x=new c(o,m*d,s.count*d/h),_=new Qa(x,d/h),t.cache.add(y,_)),p=new eo(_,l,f%d/h,g)}else o===null?x=new c(s.count*l):x=new c(o,f,s.count*l),p=new xt(x,l,g);if(s.sparse!==void 0){let m=Su.SCALAR,y=ha[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,A=new y(a[1],_,s.sparse.count*m),w=new c(a[2],M,s.sparse.count*l);o!==null&&(p=new xt(p.array.slice(),p.itemSize,p.normalized));for(let R=0,U=A.length;R<U;R++){let S=A[R];if(p.setX(S,w[R*l]),l>=2&&p.setY(S,w[R*l+1]),l>=3&&p.setZ(S,w[R*l+2]),l>=4&&p.setW(S,w[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=bm[f.magFilter]||Zt,h.minFilter=bm[f.minFilter]||ri,h.wrapS=Sm[f.wrapS]||en,h.wrapT=Sm[f.wrapT]||en,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let p=new mn(x);p.needsUpdate=!0,f(p)}),t.load(Ts.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),u.userData.mimeType=a.mimeType||ib(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new tr,$n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new no,$n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return rn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){let u=s[rt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ae(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],tn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,at)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=yt);let h=r.alphaMode||Eu.OPAQUE;if(h===Eu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Eu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Kt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new re(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Kt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Kt){let u=r.emissiveFactor;o.emissive=new Ae().setRGB(u[0],u[1],u[2],tn)}return r.emissiveTexture!==void 0&&a!==Kt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,at)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Rs(u,r),t.associations.set(u,{materials:e}),r.extensions&&or(s,u,r),u})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Em(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=nb(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Em(new ot,c,t),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Q1(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],p=a[d],m,y=c[d];if(p.mode===ui.TRIANGLES||p.mode===ui.TRIANGLE_STRIP||p.mode===ui.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Ol(x,y):new Ye(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===ui.TRIANGLE_STRIP?m.geometry=bu(m.geometry,tc):p.mode===ui.TRIANGLE_FAN&&(m.geometry=bu(m.geometry,mo));else if(p.mode===ui.LINES)m=new zl(x,y);else if(p.mode===ui.LINE_STRIP)m=new ea(x,y);else if(p.mode===ui.LINE_LOOP)m=new Bl(x,y);else if(p.mode===ui.POINTS)m=new ta(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&tb(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Rs(m,r),p.extensions&&or(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&or(s,u[0],r),u[0];let f=new Ft;r.extensions&&or(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(Kp.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new jr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Rs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new Ee;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Fl(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,p=x.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],p=u[4],m=[];for(let y=0,_=f.length;y<_;y++){let M=f[y],A=d[y],w=g[y],R=x[y],U=p[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let S=n._createAnimationTracks(M,A,w,R,U);if(S)for(let E=0;E<S.length;E++)m.push(S[E])}return new Kl(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,sb)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new to:c.length>1?h=new Ft:c.length===1?h=c[0]:h=new zt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Rs(h,r),r.extensions&&or(n,h,r),r.matrix!==void 0){let u=new Ee;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ft;n.name&&(r.name=s.createUniqueName(n.name)),Rs(r,n),n.extensions&&or(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof $n||f instanceof mn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];As[r.path]===As.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(As[r.path]){case As.weights:c=Ji;break;case As.rotation:c=Ci;break;case As.position:case As.scale:c=ji;break;default:switch(n.itemSize){case 1:c=Ji;break;case 2:case 3:default:c=ji;break}break}let h=s.interpolation!==void 0?j1[s.interpolation]:Js,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+As[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=$u(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ci?Yu:dc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function rb(i,e,t){let n=e.attributes,s=new ai;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),o.normalized){let h=$u(ha[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new C,l=new C;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=$u(ha[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Zn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Em(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Zu[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ut.workingColorSpace!==tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Rs(i,e),rb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?eb(i,e.targets,t):i})}function Tm(i){let e=new Map,t=new Map,n=i.clone();return Am(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Am(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Am(i.children[n],e.children[n],t)}var Pn=(i=0,e=0,t=0)=>new C(i,e,t),ab=Math.PI/180,Rm=["index","middle","ring","pinky"],Ju=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]},ju=(i,e,t=1,n=1)=>{let s=new Nn(i);return s.wrapS=s.wrapT=en,s.repeat.set(t,n),s.anisotropy=8,e&&(s.colorSpace=at),s};function ob(){let[e,t]=Ju(256,256);t.fillStyle="#999",t.fillRect(0,0,256,256);for(let n=0;n<1500;n++){let s=Math.random()*256,r=Math.random()*256,a=Math.random()*3.14,o=3+Math.random()*7;t.strokeStyle=`rgba(${Math.random()<.6?"30,30,30":"230,230,230"},.22)`,t.lineWidth=1;for(let[l,c]of[[0,0],[256,0],[0,256],[-256,0],[0,-256]])t.beginPath(),t.moveTo(s+l,r+c),t.lineTo(s+l+Math.cos(a)*o,r+c+Math.sin(a)*o),t.stroke()}return ju(e,!1,9,9)}function lb(){let[e,t]=Ju(512,512),[n,s]=Ju(512,512);t.fillStyle="#a3261c",t.fillRect(0,0,512,512),s.fillStyle="#888",s.fillRect(0,0,512,512);for(let r of[0,1])t.fillStyle="rgba(16,12,14,.62)",r?t.fillRect(0,0,512,512/2):t.fillRect(0,0,512/2,512);for(let r of[0,1])for(let[a,o,l]of[[.75,9,"rgba(238,220,180,.55)"],[.25,6,"rgba(210,150,60,.45)"],[.5,5,"rgba(10,8,10,.5)"],[0,5,"rgba(10,8,10,.5)"]])t.fillStyle=l,r?t.fillRect(0,a*512,512,o):t.fillRect(a*512,0,o,512);for(let r=0;r<512;r+=4)for(let a=0;a<512;a+=4){let o=(a+r)/4%4<2;t.fillStyle=o?"rgba(255,235,215,.075)":"rgba(0,0,0,.13)",t.fillRect(a,r,4,4),s.fillStyle=o?"#bbb":"#555",s.fillRect(a,r,4,4)}for(let r=0;r<9e3;r++)t.fillStyle=Math.random()<.55?"rgba(255,230,210,.10)":"rgba(0,0,0,.12)",t.fillRect(Math.random()*512,Math.random()*512,1.5,3+Math.random()*7);return{map:ju(e,!0,3,17),bump:ju(n,!1,3,17)}}function cb(i){let s=[],r=[],a=[],o=[],l=(u,f)=>Math.sin(u*1.3+i)*Math.cos(f*2+i*2)+.6*Math.sin(u*2.9+f*1+i*3)+.35*Math.sin(u*6.1-f*3+i);for(let u=0;u<=150;u++){let f=u/150,d=u<3?0:((u-2)/148)**1.7*1.5,g=u<2,x=d<.024,p=Math.min(1,d/.3);for(let m=0;m<=40;m++){let y=m/40*Math.PI*2,_=x?4e-4:.001+.0034*Math.min(1,d/.16),M=l(d*26,y)*_-(Math.abs(d-.025)<.0028?.0012:0),A=(g?.024:.0325)+.021*p+M,w=(g?.017:.0245)+.025*p+M;s.push(g&&u===0?-.02:u===1?4e-4:-d,Math.cos(y)*A*(u===1?1.12:1),Math.sin(y)*w*(u===1?1.16:1)),r.push(m/40,d/1.5);let R=u===0?.12:d>.062&&d<.068?.45:d<.066?.86:Math.abs(d-.025)<.002?.6:1-.1*Math.max(0,-l(d*26,y));a.push(R,R,R)}}for(let u=0;u<150;u++)for(let f=0;f<40;f++){let d=u*41+f,g=d+40+1;o.push(d,d+1,g,g,d+1,g+1)}let c=new ot;c.setAttribute("position",new Pe(s,3)),c.setAttribute("uv",new Pe(r,2)),c.setAttribute("color",new Pe(a,3)),c.setIndex(o),c.computeVertexNormals();let h=c.attributes.normal;for(let u=0;u<=150;u++){let f=u*41,d=f+40,g=h.getX(f)+h.getX(d),x=h.getY(f)+h.getY(d),p=h.getZ(f)+h.getZ(d),m=Math.hypot(g,x,p);h.setXYZ(f,g/m,x/m,p/m),h.setXYZ(d,g/m,x/m,p/m)}return c}var yi={rod:{index:[41,67,36,3],middle:[75,54,48,2],ring:[88,38,34,1],pinky:[92,48,34,0],thumb:[-37,-24,20,33,11]},pinch:{index:[52,46,22,3],middle:[62,58,30,0],ring:[70,66,34,0],pinky:[74,68,34,-4],thumb:[-25,8,-11,5,-4]},hold:{index:[20,24,14,5],middle:[22,26,14,1],ring:[24,28,16,-2],pinky:[26,30,16,-8],thumb:[6,4,6,4,6]}},_i=null;async function Cm(){let[i,e]=await Promise.all([new ua().loadAsync("assets/models/arm.glb"),new Es().loadAsync("assets/tex/skin.webp")]);e.flipY=!1,e.colorSpace=at,e.anisotropy=8;let t=new Ht({map:e,bumpMap:ob(),bumpScale:1.6,roughness:.6,clearcoat:.12,clearcoatRoughness:.5,envMapIntensity:.75,color:16777215});t.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    { float l_ = dot(diffuseColor.rgb, vec3(.3, .6, .1)); vec3 warm = mix(vec3(l_), diffuseColor.rgb, 1.0); diffuseColor.rgb = pow(max(warm, 0.0), vec3(1.35)) * vec3(.88, .70, .60); }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ float rim = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.5); reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(.22, .08, .05) * rim; }`)};let n=lb(),s=new rn({map:n.map,bumpMap:n.bump,bumpScale:1.1,roughness:.92,vertexColors:!0,envMapIntensity:.6,side:yt}),r=new Ht({color:13885162,roughness:.4,clearcoat:.5,envMapIntensity:.4,transparent:!0,opacity:.96});r.onBeforeCompile=a=>{a.uniforms.uW=_i.w,a.uniforms.uB=_i.b,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uW, uB; varying float vArm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vArm = dot(position - uW, uB);`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vArm;`).replace("#include <opaque_fragment>",`float rim_ = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.2); outgoingLight = mix(outgoingLight, vec3(.05, .24, .55), rim_ * .85); diffuseColor.a *= 1.0 - smoothstep(-0.045, 0.008, vArm);
#include <opaque_fragment>`)},_i={g:i,skin:t,cloth:s,guide:r,w:{value:Pn()},b:{value:Pn()}}}var lr=class{constructor(e,t,n=!1){this.left=t;let s=this.root=Tm(_i.g.scene);s.matrixAutoUpdate=!1,s.updateMatrixWorld(!0),this.b={},s.traverse(f=>{f.isBone&&(this.b[f.name.replace(/_r$/,"")]=f),f.isMesh&&(f.material=n?_i.guide:_i.skin,f.frustumCulled=!1)});let r=f=>Pn().setFromMatrixPosition(this.b[f].matrixWorld),a=r("hand"),o=r("middle_01"),l=o.clone().sub(a).normalize(),c=r("index_01").sub(r("pinky_01")),h=Pn().crossVectors(l,c).normalize();r("middle_03").sub(r("middle_02")).normalize().sub(r("middle_02").sub(o).normalize()).dot(h)>0&&h.negate();let u=Pn().crossVectors(h,l);this.F=new Ee().makeBasis(l,u,h).setPosition(a),this.fixed=new Ee().copy(this.F).invert(),t&&this.fixed.premultiply(new Ee().makeScale(1,-1,1)),this.w=a,this.thumbSide=Math.sign(c.dot(u)),this.j={};for(let f of[...Rm,"thumb"])this.j[f]=[1,2,3].map(d=>{let g=this.b[`${f}_0${d}`],x=r(`${f}_0${d}`),p=d<3?r(`${f}_0${d+1}`):x.clone().add(x.clone().sub(r(`${f}_0${d-1}`))),m=p.sub(x).normalize(),y=g.getWorldQuaternion(new wt).invert(),_=A=>A.clone().normalize().applyQuaternion(y),M=f==="thumb"?Pn().crossVectors(r("thumb_02").sub(r("thumb_01")),r("thumb_03").sub(r("thumb_02"))):Pn().crossVectors(m,h.clone().negate());return{o:g,rest:g.quaternion.clone(),axis:_(M),up:_(h),x:_(l),y:_(u),len:x.distanceTo(r(`${f}_0${Math.min(3,d+1)}`))||.022}});if(this.low=this.b.lowerarm,this.low0=this.low.matrixWorld.clone(),this.lowP=this.low.parent.matrixWorld.clone().invert(),this.hand0=this.b.hand.matrixWorld.clone(),this.back=r("lowerarm").sub(a).normalize(),this.sleeve=new Ye(cb(t?2.1:.4),_i.cloth),this.sleeve.matrixAutoUpdate=!1,this.sleeve.frustumCulled=!1,this.guide=n,n){let f=null;s.traverse(m=>{m.isMesh&&(f=m)});let d=f.matrixWorld.clone().invert(),g=a.clone().applyMatrix4(d),x=a.clone().add(this.back).applyMatrix4(d);_i.w.value.copy(g),_i.b.value.copy(x.sub(g));let p=_i.b.value.length();_i.b.value.divideScalar(p*p)}for(let[f,d]of[[-.018,0],[-.046,0]]){let g=new Ye(new Tt(.0052,.0052,.0022,20).rotateX(Math.PI/2).translate(f,d,.0285+(f<-.03?.0035:0)),new Ht({color:15327174,roughness:.35,clearcoat:.6}));g.frustumCulled=!1,this.sleeve.add(g)}e.add(s,this.sleeve),this.now=null,this.m=new Ee}pose(e,t=e,n=0){let s=new wt,r=(o,l,c)=>o.o.quaternion.multiply(s.setFromAxisAngle(l,c*ab)),a=(o,l)=>e[o][l]+(t[o][l]-e[o][l])*n;for(let o of Rm)this.j[o].forEach((l,c)=>{l.o.quaternion.copy(l.rest),c===0&&r(l,l.up,a(o,3)),r(l,l.axis,a(o,c))});this.j.thumb.forEach((o,l)=>{o.o.quaternion.copy(o.rest),l===0?(r(o,o.x,a("thumb",0)),r(o,o.y,a("thumb",1)),r(o,o.z||=Pn().crossVectors(o.x,o.y),a("thumb",2))):r(o,o.axis,a("thumb",l+2))})}place(e,t){this.m.copy(e),this.root.matrix.multiplyMatrices(e,this.fixed),this.root.matrixWorldNeedsUpdate=!0;let n=Pn().copy(t).normalize().transformDirection(new Ee().copy(this.root.matrix).invert()),s=new Ee().makeRotationFromQuaternion(new wt().setFromUnitVectors(this.back,n)),r=new Ee().makeTranslation(this.w.x,this.w.y,this.w.z),a=new Ee().makeTranslation(-this.w.x,-this.w.y,-this.w.z),o=r.multiply(s).multiply(a).multiply(this.low0);new Ee().multiplyMatrices(this.lowP,o).decompose(this.low.position,this.low.quaternion,this.low.scale),new Ee().copy(o).invert().multiply(this.hand0).decompose(this.b.hand.position,this.b.hand.quaternion,this.b.hand.scale),this.root.updateMatrixWorld(!0);let c=Pn().copy(t).normalize().negate(),h=Pn().setFromMatrixColumn(e,2),u=Pn().crossVectors(h,c).normalize();h.crossVectors(c,u),this.sleeve.matrix.makeBasis(c,u,h).setPosition(Pn().setFromMatrixPosition(e).addScaledVector(c,.016)),this.sleeve.matrixWorldNeedsUpdate=!0}tip(e){let t=this.j[e][2],n=Pn().setFromMatrixPosition(t.o.matrixWorld),s=Pn().setFromMatrixPosition(this.j[e][1].o.matrixWorld);return n.add(n.clone().sub(s).setLength(.02))}set visible(e){this.root.visible=e,this.sleeve.visible=e&&!this.guide}};var Ii=(i=0,e=0,t=0)=>new C(i,e,t),ns=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),fa=i=>i*i*(3-2*i),Qu=(i,e,t)=>i+(e-i)*t,Pm=24,Im=.4,hb=Im/2/Math.tan(Pm*Math.PI/360);Object.assign(yi,{shut:{index:[44,34,16,2],middle:[52,52,28,0],ring:[60,62,34,0],pinky:[66,66,36,-3],thumb:[-25,8,-11,5,4]},open:{index:[22,12,6,8],middle:[48,52,30,0],ring:[60,62,36,0],pinky:[68,66,38,-3],thumb:[-8,4,26,-6,-8]},point:{index:[24,12,6,2],middle:[70,72,40,0],ring:[78,78,44,0],pinky:[82,80,44,-3],thumb:[-30,0,-6,24,26]}});var pc=class{constructor(e,t){this.r=e,this.scene=new $i,this.scene.environment=t,this.cam=new Xt(Pm,1,.1,5),this.cam.position.z=hb;let n=new ws(16773852,2.1);n.position.set(-.5,1,1.1),this.scene.add(n,new sa(14674431,8020040,.9)),this.hand=new lr(this.scene,!1,!0),this.hand.visible=!1,this.dots=[0,1].map(()=>{let s=new Ft,r=(a,o)=>{let l=new Ye(a,new Kt({color:16766528,transparent:!0,opacity:o,depthTest:!1,depthWrite:!1,toneMapped:!1}));return l.renderOrder=-1,s.add(l),l};return r(new Xl(.011,32),.35),r(new ir(.0125,.0145,40),.95),this.scene.add(s),s}),this.dim=new Ye(new Ri(4,4),new Kt({color:266252,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1})),this.dim.renderOrder=-2,this.shade=new $i,this.shade.add(this.dim),this.on=0,this.t=0,this.what=null}at(e,t){let n=Im/innerHeight;return Ii((e-innerWidth/2)*n,(innerHeight/2-t)*n,0)}step(e,t,n,s){if(t!==this.what&&t&&(this.what=t,this.t=0),this.on=ns(this.on+(t?e*2.6:-e*4)),this.t+=e,!this.on){this.open=0;return}let r={pinch:3.2,cast:2.7,strike:2,fight:3.6}[this.what],a=this.t%r,o=this.hand,l=Math.max(140,innerHeight*.28),c=0,h=1,u=n,f=s;if(this.what==="pinch")c=fa(ns((a-.65)/1.15)),h=a>.45&&a<2.35?1:0,this.open=a<2.35?c:c*(1-fa(ns((a-2.45)/.6))),c=this.open;else if(this.what==="cast"){let E=fa(ns((a-.55)/.95)),D=ns((a-1.72)/.16);f=s+l*.72*E*(1-D)-l*.3*D,h=a>.4&&a<1.88?1:0,a>2.1&&(f=Qu(f,s,fa(ns((a-2.1)/.5))))}else if(this.what==="strike"){let E=ns((a-.75)/.13);f=s-l*.42*E,h=a>.45&&a<.92?1:0,a>1.1&&(f=Qu(f,s,fa(ns((a-1.1)/.6))))}else{let E=a<.4?0:(a-.4)/3.2;f=s+Math.sin(E*Math.PI*2)*l*.28,u=n+(E>.5?Math.sin((E-.5)*Math.PI*4)*innerWidth*.16:0)}let d=this.what==="pinch",g=this.at(u,f),x=1-fa(this.on),p=(1-h)*.012;this.lifted=Qu(this.lifted??p,p,ns(e*14)),this.dim.material.opacity=.42*this.on,o.pose(d?yi.shut:yi.point,d?yi.open:yi.point,c);let m=d?Ii(-.62,.74,-.12):Ii(-.34,.92,-.16),y=d?Ii(.42,.42,.8):Ii(.1,.2,.97);m.normalize();let _=Ii().crossVectors(y,m).normalize(),M=Ii().crossVectors(m,_),A=new Ee().makeBasis(m,_,M),w=d?Ii(.6,-.78,.16):Ii(.36,-.92,.16);o.place(A,w);let R=o.tip("index"),U=o.tip("thumb"),S=d?R.clone().add(U).multiplyScalar(.5):R.clone();A.setPosition(g.clone().sub(S).add(Ii(x*.12,-x*.34,.004+this.lifted*2))),o.place(A,w),o.visible=!0,[o.tip("index"),o.tip("thumb")].forEach((E,D)=>{let k=this.dots[D];k.visible=!!h&&x<.3&&(D===0||d),k.position.set(E.x,E.y,0);let J=1+.12*Math.sin(this.t*7);k.scale.set(J,J,1)})}render(){if(!this.on)return;this.cam.aspect=innerWidth/innerHeight,this.cam.updateProjectionMatrix();let e=this.r.autoClear;this.r.autoClear=!1,this.r.clearDepth(),this.r.render(this.shade,this.cam),this.r.render(this.scene,this.cam),this.r.autoClear=e}};var yo=12;function ub({kind:i,inches:e}){let t=xn[i],n=e/t.mean,s=n>=1.55?"Trophy":n>=1.2?"Big one":"";return{pts:Math.round(e*10*t.worth*(s==="Trophy"?2:s?1.5:1)/5)*5,tier:s}}var mc=class{constructor(e,t=yo){Object.assign(this,{river:e,casts:t,used:0,fish:[],points:0,over:!1})}cast(){this.used++}land(e){let t=ub(e),n={kind:e.kind,inches:+e.inches.toFixed(2),lb:+e.lb.toFixed(2),...t};return this.fish.push(n),this.points+=t.pts,n}get left(){return this.casts?Math.max(0,this.casts-this.used):1/0}get best(){return this.fish.reduce((e,t)=>!e||t.inches>e.inches?t:e,null)}card(){return{river:this.river,casts:this.casts,points:this.points,caught:this.fish.length,best:this.best,fish:this.fish}}},ef=()=>({caught:0,best:null,points:0,trips:0});function Lm(i,e){let t=!i.best||e.inches>i.best.inches;return[{...i,caught:i.caught+1,best:t?{kind:e.kind,inches:e.inches,lb:e.lb}:i.best},t]}function Nm(i,e){let t=e.points>i.points;return[{...i,trips:i.trips+1,points:Math.max(i.points,e.points)},t]}var Cs={uT:{value:0},uCaus:{value:null},uSun:{value:new C(0,1,0)},uMurk:{value:new C},uClear:{value:new C}},gc=12,Bn={x:-46,z:-112,w:72,d:176},vo=288,xc=704;function Dm(i,e){let t=new Float32Array(i*i);for(let n=0;n<i;n++)for(let s=0;s<i;s++)t[n*i+s]=e(s/i,n/i);return t}function fb(i=256){let e=5,t=()=>(e=e*16807%2147483647)/2147483647,n=Array.from({length:56},()=>{let o=2+Math.floor(t()**1.8*22),l=t()*Math.PI*2;return[Math.round(Math.cos(l)*o),Math.round(Math.sin(l)*o),t()*7,1/o**1.25]}),s=Dm(i,(o,l)=>n.reduce((c,[h,u,f,d])=>c+d*Math.sin(2*Math.PI*(h*o+u*l)+f),0)),r=new Uint8Array(i*i*4),a=(o,l)=>s[(l+i)%i*i+(o+i)%i];for(let o=0;o<i;o++)for(let l=0;l<i;l++){let c=(o*i+l)*4,h=200;r[c]=128+Math.max(-127,Math.min(127,(a(l+1,o)-a(l-1,o))*h)),r[c+1]=128+Math.max(-127,Math.min(127,(a(l,o+1)-a(l,o-1))*h)),r[c+2]=128+Math.max(-127,Math.min(127,a(l,o)*60)),r[c+3]=255}return Um(new er(r,i,i))}function db(i=256){let e=new Uint8Array(i*i*4),t=Dm(i,(n,s)=>{let r=Math.PI*2,a=n*r-250,o=s*r-250,l=a,c=o,h=1;for(let u=0;u<5;u++){let f=3.1*(1-3.5/(u+1)),d=a+Math.cos(f-l)+Math.sin(f+c),g=o+Math.sin(f-c)+Math.cos(f+l);l=d,c=g,h+=1/Math.hypot(a/(Math.sin(l+f)/.005),o/(Math.cos(c+f)/.005))}return Math.min(1,Math.abs(1.17-(h/5)**1.4)**8)});for(let n=0;n<i*i;n++)e[n*4]=e[n*4+1]=e[n*4+2]=t[n]*255,e[n*4+3]=255;return Um(new er(e,i,i))}function Um(i){return i.wrapS=i.wrapT=en,i.magFilter=Zt,i.minFilter=ri,i.generateMipmaps=!0,i.anisotropy=8,i.needsUpdate=!0,i}function Mo(i,e){return Cs.uCaus.value||=db(),i.onBeforeCompile=t=>{Object.assign(t.uniforms,Cs),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <project_vertex>",`#include <project_vertex>
      { vec4 w_ = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        w_ = instanceMatrix * w_;
      #endif
        vWp = (modelMatrix * w_).xyz; }`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; uniform float uT; uniform sampler2D uCaus; uniform vec3 uSun, uMurk, uClear;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
      if (vWp.y < 0.0) {
        float down = -vWp.y; vec2 cp = vWp.xz + uSun.xz / uSun.y * down * 0.7;
        float ca = min(texture2D(uCaus, cp * 0.42 + vec2(uT * 0.05, -uT * 0.09)).r, texture2D(uCaus, cp * 0.36 - vec2(uT * 0.06, uT * 0.05) + 0.4).r);
        gl_FragColor.rgb *= 0.85 + ca * 4.5 * exp(-down * 0.9) * smoothstep(0.0, 0.12, down);
        vec3 v_ = normalize(cameraPosition - vWp); float far_ = down * (1.0 + 1.0 / max(0.62, v_.y)); // (bent at the surface, so never a very long way through it)
        gl_FragColor.rgb = mix(uMurk, gl_FragColor.rgb, exp(-far_ * uClear));
      }`),e?.(t)},i}var _c=class{constructor(e,t){let n=new Float32Array(vo*xc*4);for(let o=0;o<xc;o++)for(let l=0;l<vo;l++){let c=Bn.x+(l+.5)/vo*Bn.w,h=Bn.z+(o+.5)/xc*Bn.d,u=(o*vo+l)*4,f=Fn(c,h);n[u]=f.x,n[u+1]=f.z,n[u+2]=On(c,h),n[u+3]=f.foam}let s=new Uint16Array(n.length);for(let o=0;o<n.length;o++)s[o]=Qp.toHalfFloat(n[o]);let r=new er(s,vo,xc,Ln,Yi);r.magFilter=r.minFilter=Zt,r.needsUpdate=!0,this.rings=Array.from({length:gc},()=>new dt(0,0,99,0)),this.at=0,this.u={...Cs,uFlow:{value:r},uRip:{value:fb()},uEnv:{value:null},uBox:{value:new dt(Bn.x,Bn.z,Bn.w,Bn.d)},uRings:{value:this.rings},uSunC:{value:new Ae(...Xe.look.glint)},uBody:{value:new C(...Xe.look.body)},uThick:{value:Xe.look.thick}};let a=new gn({uniforms:this.u,transparent:!0,depthWrite:!1,blending:au,blendSrc:ou,blendDst:Xa,vertexShader:"varying vec3 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`
        #include <common>
        varying vec3 vP; uniform float uT; uniform sampler2D uFlow, uRip; uniform samplerCube uEnv; uniform vec4 uBox; uniform vec4 uRings[${gc}]; uniform vec3 uSun, uSunC, uBody; uniform float uThick;
        vec3 run(vec2 p, vec2 f, float size, float beat) { // the ripples carried by the current: two copies, one fading in as the other fades out
          float t = uT * beat + texture2D(uRip, p * 0.013).b * 1.5, a = fract(t), b = fract(t + 0.5);
          return mix(texture2D(uRip, (p - f * (a - 0.5) / beat) / size).rgb, texture2D(uRip, (p - f * (b - 0.5) / beat) / size + 0.37).rgb, abs(a * 2.0 - 1.0)) * 2.0 - 1.0;
        }
        void main() {
          vec4 w = texture2D(uFlow, (vP.xz - uBox.xy) / uBox.zw); vec2 f = w.xy; float deep = -w.z, sp = length(f), away = distance(cameraPosition, vP);
          if (deep < -0.02) discard;
          vec3 a = run(vP.xz, f, 3.4, 0.55), b = run(vP.xz + 7.0, f * 1.1, 1.05, 0.8), c = run(vP.xz, f * 0.8, 9.0, 0.3);
          float shallow = smoothstep(0.9, 0.2, deep), rough = 0.05 + 0.085 * sp + 0.10 * w.a + 0.05 * shallow * sp;
          vec2 n = (a.xy * 1.0 + b.xy * 0.75 * smoothstep(38.0, 6.0, away) + c.xy * 0.7) * rough * mix(1.0, 0.5, smoothstep(12.0, 80.0, away));
          for (int i = 0; i < ${gc}; i++) { vec4 r = uRings[i]; if (r.z > 5.0) continue; vec2 q = vP.xz - r.xy; float d = length(q) + 1e-4, at = 0.05 + r.z * 0.42, wd = 0.07 + r.z * 0.075, e = (d - at) / wd; n += q / d * cos(e * 3.2) * exp(-e * e) * r.w * exp(-r.z * 0.9); }
          vec3 N = normalize(vec3(-n.x, 1.0, -n.y)), V = normalize(cameraPosition - vP); float cosv = max(0.02, dot(V, N));
          float F = (0.02 + 0.98 * pow(1.0 - cosv, 5.0)) * 0.86; // (0.86: you're wearing polarised glasses)
          vec3 R = reflect(-V, N); R.y = abs(R.y) + 0.004;
          vec3 sky = textureCube(uEnv, vec3(R.x, R.y, R.z), 0.0).rgb;
          float s = max(0.0, dot(R, uSun)); sky += uSunC * (pow(s, 900.0) * 60.0 + pow(s, 90.0) * 0.9);
          vec3 fo = run(vP.xz + 3.0, f, 1.7, 0.6), f2 = run(vP.xz, f, 0.6, 0.9);
          float foam = smoothstep(0.55, 1.25, w.a * 0.95 + fo.b * 0.55 + f2.b * 0.5) * 0.7 * smoothstep(0.0, 0.2, w.a), edge = smoothstep(-0.01, 0.07, deep);
          vec3 body = uBody * 0.55; float murk = (1.0 - exp(-deep * uThick)) * 0.32; // (a little colour of its own)
          vec3 col = sky * F + body * murk * (1.0 - F); float al = F + murk * (1.0 - F);
          col = mix(col, vec3(0.78, 0.83, 0.85), foam); al = mix(al, 1.0, foam);
          gl_FragColor = vec4(col / max(al, 1e-3), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor = vec4(gl_FragColor.rgb * al, al) * edge;
        }`});this.mesh=new Ye(new Ri(Bn.w,Bn.d).rotateX(-Math.PI/2),a),this.mesh.position.set(Bn.x+Bn.w/2,0,Bn.z+Bn.d/2),this.mesh.renderOrder=5,e.add(this.mesh)}ring(e,t,n=.3){this.rings[this.at].set(e,t,0,n),this.at=(this.at+1)%gc}step(e){Cs.uT.value+=e;for(let t of this.rings)if(t.z<6){let n=Fn(t.x,t.y);t.x+=n.x*e,t.y+=n.z*e,t.z+=e}}};var Om={id:"alps_field",keep:.53,max:4,sun:{u:.6002663759996909,el:.7352507376359338,peak:115130.16319999998,patch:41},median:.25795507812499996,p90:.5120648437499999,p99:1.49739375,haze:[.1419,.1387,.0963],zenith:[2.865,2.9337,3.0398]};var Fm={id:"autumn_field_puresky",keep:.53,max:4,sun:{u:.6005809231597455,el:.5078889587220411,peak:153492.07040000003,patch:35},median:.18310078124999996,p90:.69236484375,p99:1.6150171875,haze:[.7075,.9288,1.0975],zenith:[.0966,.1895,.3636]};var zm={id:"qwantani_mid_morning_puresky",keep:.53,max:4,sun:{u:.6000219524961554,el:.701515601156127,peak:150659.4816,patch:38},median:.17694726562500002,p90:.55395546875,p99:1.053765625,haze:[.4473,.4873,.5254],zenith:[3.2675,3.1195,2.938]};var xb={valley:Om,newriver:Fm,windriver:zm},Bm=21,Ne=()=>(Bm=Bm*16807%2147483647)/2147483647,At=(i,e,t)=>i+(e-i)*t,_b=new Es,da=(i,e)=>_b.loadAsync(`assets/${i}`).then(t=>(t.wrapS=t.wrapT=en,t.anisotropy=8,e&&(t.colorSpace=at),t)),tf=i=>new ua().loadAsync(`assets/models/${i}.glb`);function km(i,e,t=!1){let s=t?[[128,15,.4,.16],[165,27,2.2,.28],[215,40,3.7,.4]]:[[128,19,0,.3],[165,34,1.7,.52],[215,50,3.1,.68],[290,72,4.6,.82],[370,98,6.3,.92]],r=(a,o)=>hi(a*o+o*7,o)*.6+hi(a*o*2.3+11,o+3)*.28+hi(a*o*5.1+23,o+9)*.12;s.forEach(([a,o,l,c],h)=>{let u=[],f=[],d=[];for(let p=0;p<=420;p++){let m=p/420,y=m*Math.PI*2,_=E=>m>.93?At(E(y),E(y-Math.PI*2),(m-.93)/.07):E(y),M=_(E=>r(E+20+l,1.5+h*.35)),A=Math.abs((y-.06*(h%2?1:-1)*(5-h)+Math.PI)%(Math.PI*2)-Math.PI),w=At([.5,.62,.72,.8,.95][h],1,Math.min(1,Math.max(0,(A-.05-.02*h)/(.5+.1*h)))**.8),R=o*(.45+.95*M)*w,U=Math.sin(y)*a-6,S=-Math.cos(y)*a;for(let[E,D]of[[-3,0],[R*.5,.5],[R,1]])u.push(U*(1+.1*D),E,S*(1+.1*D)),d.push(D)}for(let p=0;p<420;p++)for(let m of[0,1]){let y=p*3+m;f.push(y,y+3,y+1,y+1,y+3,y+4)}let g=new ot;g.setAttribute("position",new Pe(u,3)),g.setAttribute("up",new Pe(d,1)),g.setIndex(f);let x=new Ye(g,new gn({side:yt,transparent:!0,depthWrite:!1,uniforms:{haze:{value:c},sun:{value:e},spruce:{value:t?1:0},high:{value:o},rad:{value:a}},vertexShader:"attribute float up; varying vec3 p; varying float k; void main() { p = position; k = up; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 p; varying float k; uniform float haze, high, rad, spruce; uniform vec3 sun; float h(vec2 q) { return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); } float n(vec2 q) { vec2 i = floor(q), f = fract(q); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.0), f.x), f.y); }
        void main() { float a = atan(p.x + 6.0, -p.z) * rad; vec2 q = vec2(a, p.y * 1.25) * 0.34, c0; q *= 1.0 + 0.5 * spruce; q.y *= 1.0 - 0.45 * spruce; c0 = floor(q); float best = 9.0, one = 0.0; vec2 to = vec2(0.0); // every crown its own tree: the nearest of a scatter of them
          for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec2 c = c0 + vec2(i, j), o = c + 0.5 + 0.42 * (vec2(h(c), h(c + 41.0)) * 2.0 - 1.0) - q; float d = dot(o, o) / (0.6 + 0.6 * h(c + 9.0)); if (d < best) { best = d; one = h(c + 77.0); to = o; } }
          float leafy = n(q * 7.0) * 0.5 + n(q * 15.0) * 0.5, crown = clamp(1.0 - best * 1.05, 0.0, 1.0), patch_ = n(q * 0.35 + 5.0) * 0.55 + one * 0.45;
          if (k > 1.0 - (0.03 + 0.09 * (1.0 - crown) + 0.03 * leafy) * (110.0 / rad)) discard;
          vec3 c = mix(vec3(.060, .085, .024), vec3(.30, .125, .025), smoothstep(.36, .52, patch_)); c = mix(c, vec3(.40, .25, .045), smoothstep(.6, .66, patch_) * step(.45, one)); c = mix(c, vec3(.23, .045, .022), step(.86, one)); if (spruce > 0.5) { float grove = smoothstep(.60, .66, n(q * vec2(.10, .16) + 9.0) * .7 + patch_ * .3); c = mix(mix(vec3(.018, .040, .020), vec3(.040, .070, .030), one), mix(vec3(.50, .31, .035), vec3(.62, .42, .07), one), grove); } c *= (0.3 + 0.75 * crown + 0.35 * clamp(-to.y * 1.6, -0.6, 0.8)) * (0.6 + 0.8 * leafy);
          vec3 air = mix(mix(vec3(.16, .27, .46), vec3(.42, .56, .74), haze), vec3(.80, .72, .62), 0.55 * pow(max(0.0, dot(normalize(vec3(p.x, 40.0, p.z)), sun)), 8.0)); float low = exp(-max(p.y, 0.0) / (high * 0.32)) * 0.32; c = mix(c, air * mix(0.72, 1.0, haze), min(0.97, haze + low * (1.0 - haze)));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));x.renderOrder=-4-h*.1,x.frustumCulled=!1,i.add(x)})}function yb(i,e){let a=[],o=[],l=(d,g,x)=>{let p=Math.max(0,Math.min(1,(x-d)/(g-d)));return p*p*(3-2*p)},c=(d,g)=>{let x=0,p=.5,m=1/105,y=1;for(let _=0;_<6;_++){let M=1-Math.abs(hi(d*m+_*17.3,g*m+_*9.1)*2-1);M*=M*y,y=Math.min(1,M*1.9),x+=M*p,p*=.5,m*=2.07}return x},h=[[-.42,.17,128],[-.08,.12,74],[-.86,.2,92],[.42,.24,84],[-1.5,.3,96],[1.2,.35,70],[2.2,.4,80],[-2.4,.4,76],[3.1,.4,66]];for(let d=0;d<=56;d++)for(let g=0;g<=640;g++){let x=g/640*Math.PI*2-Math.PI,p=At(250,560,d/56),m=Math.sin(x)*p,y=-Math.cos(x)*p,_=d/56,M=62;for(let[w,R,U]of h){let S=Math.abs((x-w+Math.PI*3)%(Math.PI*2)-Math.PI)/R;M+=U*Math.exp(-(S**1.45))}let A=l(0,.6,_)**1.15*(1-.6*l(.62,1,_));a.push(m,-6+A*M*(.42+.95*c(m,y)),y)}for(let d=0;d<56;d++)for(let g=0;g<640;g++){let x=d*641+g;o.push(x,x+1,x+640+1,x+1,x+640+2,x+640+1)}let u=new ot;u.setAttribute("position",new Pe(a,3)),u.setIndex(o),u.computeVertexNormals();let f=new Ye(u,new gn({side:yt,uniforms:{sun:{value:e}},vertexShader:"varying vec3 p, nn; void main() { p = position; nn = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 p, nn; uniform vec3 sun; float h(vec3 q) { return fract(sin(dot(q, vec3(127.1, 311.7, 74.7))) * 43758.5453); } float n(vec3 q) { vec3 i = floor(q), f = fract(q); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h(i), h(i + vec3(1, 0, 0)), f.x), mix(h(i + vec3(0, 1, 0)), h(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h(i + vec3(0, 0, 1)), h(i + vec3(1, 0, 1)), f.x), mix(h(i + vec3(0, 1, 1)), h(i + 1.0), f.x), f.y), f.z); }
      float rough(vec3 q) { return n(q * .11) * .5 + n(q * .27) * .28 + n(q * .66) * .15 + n(q * 1.5) * .07; }
      void main() { vec3 q = p * vec3(1.0, .55, 1.0), e = vec3(1.1, 0, 0), N = normalize(nn); if (N.y < 0.0) N = -N; float a = rough(q); vec3 dn = vec3(rough(q + e) - a, rough(q + e.yxy) - a, rough(q + e.yyx) - a); vec3 M = normalize(N - (dn - N * dot(dn, N)) * 3.4);
        float band = n(vec3(p.x * .02, p.y * .22 + a * 3.0, p.z * .02)); vec3 rock = mix(vec3(.10, .092, .09), vec3(.29, .255, .225), a * .75 + band * .3);
        float snow = smoothstep(.0, .13, (M.y - .69) + (p.y - 84.0) * .0036 + (a - .5) * .55) * smoothstep(38.0, 66.0, p.y + a * 22.0), wood = smoothstep(56.0, 36.0, p.y + (a - .5) * 50.0);
        vec3 c = mix(rock, vec3(.84, .88, .95), snow); c = mix(c, vec3(.028, .050, .032) * (.6 + a), wood);
        float lit = max(0.0, dot(M, sun)) * smoothstep(-.05, .2, dot(N, sun)); vec3 l = vec3(2.3, 2.02, 1.62) * lit + vec3(.22, .32, .50) * (.55 + .45 * M.y); c *= l * .72;
        float far_ = length(p.xz), haze = clamp((1.0 - exp(-far_ * .00055)) + .24 * exp(-max(p.y, 0.0) / 30.0), 0.0, .8); c = mix(c, vec3(.40, .55, .76), haze);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));f.renderOrder=-4.8,f.frustumCulled=!1,i.add(f)}var nf=class{constructor(e,t=130){let n=new ot,s=[[0,0],[.32,.12],[.5,.42],[.3,.46],[.36,.78],[.12,.7],[0,1.05],[-.12,.7],[-.36,.78],[-.3,.46],[-.5,.42],[-.32,.12]],r=[0,.06,.45],a=[];s.forEach(([c,h],u)=>{r.push(c,.13*Math.abs(c)+u%2*.03,h),a.push(0,u+1,(u+1)%s.length+1)}),n.setAttribute("position",new Pe(r,3)),n.setIndex(a),n.computeVertexNormals(),this.n=t,this.mesh=new oi(n,new rn({side:yt,roughness:.7,envMapIntensity:.7}),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6;let o=new Ae,l=[14193962,12736282,10234650,14725184,9067046];this.l=Array.from({length:t},(c,h)=>{this.mesh.setColorAt(h,o.set(l[h%5]).multiplyScalar(.7+Ne()*.5));let u={s:.045+Ne()*.05,r:Ne()*7,w:Ne()*9};return this.put(u,!0),u}),e.add(this.mesh)}put(e,t){let n=Ne()<.22;for(let s=0;s<20&&(e.z=t?At(-34,9,Ne()):At(-38,n?4:-22,Ne()),e.x=Un(e.z)+(n?(Ne()<.5?-1:1)*At(.4,.95,Ne()):At(-.9,.9,Ne()))*Kn(e.z),!Sn(e.x,e.z,.05));s++);e.y=n?2+Ne()*9:0}step(e,t){let{M:n,Q:s,E:r,P:a,S:o}=vb;this.l.forEach((l,c)=>{if(l.y>0)l.y-=e*.75,l.x+=Math.sin(t*1.3+l.w)*e*.7,l.z+=e*.25,l.y<=0&&(l.y=0,Sn(l.x,l.z,.02)||this.put(l)),r.set(Math.sin(t*2.1+l.w)*1.1,l.r+t,Math.cos(t*1.7+l.w)*1.1);else{let h=Fn(l.x,l.z);l.x+=h.x*e,l.z+=h.z*e,l.r+=(h.x*.5+.05)*e,(l.z>11||!Sn(l.x,l.z,.02))&&this.put(l),r.set(.04*Math.sin(t+l.w),l.r,.04*Math.cos(t*1.2+l.w))}this.mesh.setMatrixAt(c,n.compose(a.set(l.x,l.y+.004,l.z),s.setFromEuler(r),o.setScalar(l.s)))}),this.mesh.instanceMatrix.needsUpdate=!0}},vb={M:new Ee,Q:new wt,E:new Qs,P:new C,S:new C};async function Hm(i,e){let t=Xe.look,n=xb[t.sky],s=t.ahead??n.sun.u-t.sunAt/(Math.PI*2),r=(()=>{let b=(n.sun.u-s)*Math.PI*2,v=n.sun.el;return new C(Math.sin(b)*Math.cos(v),Math.sin(v),-Math.cos(b)*Math.cos(v))})();Cs.uMurk.value.set(...t.murk),Cs.uClear.value.set(...t.clear);let[a,o,l,c,h,u,f,d,g]=await Promise.all([da(`sky-${t.sky}.jpg`),da("tex/bed_d.webp",!0),da("tex/bed_n.webp"),da(`tex/${t.bank}_d.webp`,!0),da(`tex/${t.bank}_n.webp`),da(t.trees,!0),tf("rocks-near"),tf("rocks-far"),tf("grass-lite")]);Cs.uSun.value.copy(r),a.wrapT=Mn,a.minFilter=Zt,a.generateMipmaps=!1;let x=new Ye(new Dn(400,48,32),new gn({side:bn,depthWrite:!1,fog:!1,uniforms:{m:{value:a},ahead:{value:s},keep:{value:n.keep},top:{value:n.max}},vertexShader:"varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 d; uniform sampler2D m; uniform float ahead, keep, top; void main() { vec3 n = normalize(d); float u = ahead + atan(n.x, -n.z) / 6.2831853, el = asin(clamp(n.y, -1.0, 1.0)); float v = (0.5 - el / 3.14159265) / keep;
      vec3 c = pow(textureLod(m, vec2(u, 1.0 - clamp(v, 0.002, 0.985)), 0.0).rgb, vec3(2.2)) * top; gl_FragColor = vec4(c * 0.95, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));x.renderOrder=-5,e.add(x);{let b=new $i;b.add(x.clone());let v=new Qr(i);e.environment=v.fromScene(b,0,.1,1e3).texture,v.dispose()}t.fall&&km(e,r),t.peaks&&(yb(e,r),km(e,r,!0)),e.fog=new Ul(...t.fog),e.add(new sa(...t.sky2));let p=new ws(...t.sun);p.position.copy(r).multiplyScalar(60).add(new C(-5,0,-8)),p.target.position.set(-5,0,-8),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),p.shadow.bias=-6e-4,p.shadow.normalBias=.04,Object.assign(p.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:5,far:130}),e.add(p,p.target);let m=200,y=280,_=new Ri(1,1,m,y),M=_.attributes.position,A=_.attributes.uv,w=new Float32Array(M.count*3);for(let b=0;b<M.count;b++){let v=M.getX(b)*2,L=M.getY(b)*-2,z=-6+62*(.3*v+.7*v**3),X=-12+112*(.25*L+.75*L**3);M.setXYZ(b,z,On(z,X),X),A.setXY(b,z/2.1,X/2.1);let q=(Math.abs(ts(z,X))-1)*Kn(X),oe=Math.max(0,Math.min(1,(q-2.2+(hi(z*.5,X*.5)-.5)*3)/4));w[b*3]=At(1,.34,oe),w[b*3+1]=At(1,.27,oe),w[b*3+2]=At(1,.24,oe)}_.setAttribute("color",new xt(w,3)),_.computeVertexNormals();let R=Mo(new rn({vertexColors:!0,map:o,normalMap:l,roughness:.9,envMapIntensity:.55}),b=>{Object.assign(b.uniforms,{uBankD:{value:c},uBankN:{value:h},uLitter:{value:new C(...t.litter)},uBedC:{value:new C(...t.bed)}}),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uBankD, uBankN; uniform vec3 uLitter, uBedC; float gDry; vec2 gUv;`).replace("#include <map_fragment>",`gUv = vMapUv; if (vWp.y < 0.0) gUv += 0.018 * min(1.0, -vWp.y * 2.0) * vec2(sin(vWp.z * 6.0 - uT * 5.0 + sin(vWp.x * 4.0 + uT * 2.0)), cos(vWp.x * 7.0 + uT * 3.6 + sin(vWp.z * 3.0 - uT * 4.0)));
        vec3 pb = mix(texture2D(map, gUv).rgb, texture2D(map, gUv * 0.41 + 0.3).rgb, 0.4), gr = mix(texture2D(uBankD, gUv * 0.8).rgb, texture2D(uBankD, gUv * 0.23 + 0.1).rgb, 0.5);
        gDry = smoothstep(0.16, 0.46, vWp.y + (pb.g - 0.3) * 0.35); pb *= uBedC * (vWp.y < 0.0 ? 1.55 : 1.0); pb = mix(pb, pb * vec3(0.92, 0.95, 0.72), smoothstep(0.0, -0.5, vWp.y));
        float wet_ = smoothstep(0.09, 0.02, vWp.y) * step(0.0, vWp.y); diffuseColor.rgb *= mix(pb, gr * uLitter, gDry) * (1.0 - 0.5 * wet_);`).replace("#include <normal_fragment_maps>",$e.normal_fragment_maps.replace("texture2D( normalMap, vNormalMapUv ).xyz","mix(texture2D(normalMap, gUv).xyz, texture2D(uBankN, gUv * 0.8).xyz, gDry)"))});R.customProgramCacheKey=()=>"land";let U=new Ye(_,R);U.receiveShadow=!0,e.add(U);let S=b=>{let v=[];return b.scene.updateMatrixWorld(!0),b.scene.traverse(L=>{if(!L.isMesh)return;let z=L.geometry.clone().applyMatrix4(L.matrixWorld);z.computeBoundingBox();let X=z.boundingBox.getCenter(new C),q=z.boundingBox.getSize(new C);z.translate(-X.x,-X.y,-X.z),v.push({g:z,s:q,m:L.material})}),v},E=S(f),D=S(d),k=new wt,J=new Qs,I=new Ee,O=new C,H=new C,K=b=>Mo(b.clone(),v=>{v.fragmentShader=v.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
{ float w_ = smoothstep(0.13, 0.03, vWp.y + 0.05 * sin(vWp.x * 9.0) * sin(vWp.z * 7.0)); diffuseColor.rgb *= vWp.y < 0.0 ? vec3(1.75, 1.75, 1.5) : mix(vec3(1.35), vec3(0.6, 0.6, 0.52), w_); }`)}),j=K(E[0].m);j.customProgramCacheKey=()=>"rock";let Z=K(D[0].m);Z.customProgramCacheKey=()=>"rock2",oa().forEach((b,v)=>{let L=E[v%E.length],z=b.r*2.5/Math.max(L.s.x,L.s.z),X=Math.min(-.35,On(b.x,b.z)-.1),q=b.top-X,oe=new Ye(L.g,j);oe.scale.set(z,q/L.s.y,z),oe.position.set(b.x,X+q/2,b.z),oe.rotation.y=v*2.4,oe.castShadow=oe.receiveShadow=!0,e.add(oe)});let te=D.map(()=>[]);for(let b=0;b<460;b++){let v=At(-40,16,Ne()),L=Ne()<.5?-1:1,z=Ne()<.45,X=z?(Ne()*2-1)*.92:L*(1+Ne()**1.6*.3-.06),q=Un(v)+X*Kn(v),oe=.1+Ne()**3*(z?.42:.62);if(Math.hypot(q,v)<1.7+oe)continue;let he=b%D.length,ge=oe/Math.max(D[he].s.x,D[he].s.z);te[he].push(I.compose(O.set(q,On(q,v)+oe*.12,v),k.setFromEuler(J.set(Ne()*.6,Ne()*7,Ne()*.6)),H.set(ge,ge*At(.7,1.1,Ne()),ge)).clone())}te.forEach((b,v)=>{let L=new oi(D[v].g,Z,b.length);b.forEach((z,X)=>L.setMatrixAt(X,z)),L.castShadow=L.receiveShadow=!0,L.frustumCulled=!1,e.add(L)});let ie=t.woods==="aspen",pe=S(g).filter(b=>b.g.index.count>1200&&b.g.index.count<2600),W=pe.map(()=>[]);for(let b=0;b<400;b++){let v=At(-26,9,Ne()),L=Ne()<.6?1:-1,z=.7+Ne()**1.4*5.5,X=Un(v)+L*(Kn(v)+z);if(Math.hypot(X,v)<1.6)continue;let q=b%pe.length,oe=At(1.6,3.4,Ne());W[q].push(I.compose(O.set(X,On(X,v)+pe[q].s.y*oe*.42,v),k.setFromEuler(J.set(0,Ne()*7,0)),H.set(oe,oe*At(.8,1.2,Ne()),oe)).clone())}W.forEach((b,v)=>{let L=pe[v].g.attributes.normal;for(let q=0;q<L.count;q++)L.setXYZ(q,0,1,0);let z=pe[v].m.clone();z.side=yt,z.transparent=!1,z.alphaTest=.4,z.envMapIntensity=.5,t.fall||ie?z.color.setRGB(4.6,3.6,1.6):z.color.setRGB(3.4,3.3,1.9),z.normalMap=null,z.aoMap=null,z.roughnessMap=z.metalnessMap=null,z.metalness=0,z.roughness=.85;let X=new oi(pe[v].g,z,b.length);b.forEach((q,oe)=>X.setMatrixAt(oe,q)),X.receiveShadow=!0,X.frustumCulled=!1,e.add(X)});let ee=t.woods==="aspen",me=ee?[.641,.429,.5,.547]:t.fall?[.931,1.324,.677,.672]:[.641,.308,.58,.442],Me=[],be=[14717482,13130268,11023392,15251528,8358452,10115624,13662756,6257204];for(let b of[-1,1])for(let v=0;v<6;v++)for(let L=-150;L<85;L+=2.6+v*.5){let z=L+(Ne()-.5)*3,X=3.2+v*4.2+Ne()*3.4+(b>0&&Math.abs(z)<12?4.5:0),q=Un(z)+b*(Kn(z)+X);if(Ne()<(v===0?.3:.1)||Math.hypot(q,z)<7.5)continue;let oe=Ne()<(v===0?.8:.45),he=oe?2+Math.floor(Ne()*2):Ne()<.8?0:1,ge=t.fall?oe?At(5,9,Ne()):At(10,17,Ne()):oe?At(3.5,9,Ne()):At(14,23,Ne());if(ee){if(hi(q*.075+3,z*.075)>.52&&v<4&&Ne()<.85){let We=At(7,13.5,Ne());Me.push({x:q,z,h:We,w:We*me[2]*(Ne()<.5?-1:1),c:2,l:At(.8,1.2,Ne())});continue}if(he===2){Me.push({x:q,z,h:ge,w:ge*me[3],c:3,l:At(.75,1.2,Ne())});continue}}Me.push({x:q,z,h:ge,w:ge*me[he]*(Ne()<.5?-1:1),c:he,l:At(.75,1.25,Ne())})}for(let b=0;b<420;b++){let v=Ne()<.5?-1:1,L=At(-95,40,Ne()),z=2.6+Ne()**1.3*15,X=Un(L)+v*(Kn(L)+z);if(Math.hypot(X,L)<6)continue;let q=At(1.1,3.6,Ne()),oe=2+b%2;Me.push({x:X,z:L,h:q,w:q*me[oe]*1.5,c:oe,l:At(.7,1.3,Ne())})}Me.sort((b,v)=>Math.hypot(b.x,b.z)-Math.hypot(v.x,v.z));let Ue=new Ri(1,1).translate(0,.5,0),He=new Float32Array(Me.length),Se=new oi(Ue,new Kt({map:u,alphaTest:.42,side:yt}),Me.length),Fe=new Ae;u.wrapS=u.wrapT=Mn,Me.forEach((b,v)=>{He[v]=b.c,Se.setMatrixAt(v,I.compose(O.set(b.x,On(b.x,b.z)-.15-(b.c<2?b.h*.045:0),b.z),k.setFromEuler(J.set(0,Math.atan2(-b.x,-b.z),0)),H.set(b.w,b.h,1))),t.fall?Fe.set(be[Math.floor(hi(b.x*.21,b.z*.21)*5+Ne()*3.2)%8]).multiplyScalar(1.05*b.l):ee&&b.c===2?Fe.set([15774760,15245342,16042058,14256668,13218876][Math.floor(Ne()*5)]).multiplyScalar(1.15*b.l):Fe.setRGB(1.5*b.l,1.55*b.l,1.25*b.l),Se.setColorAt(v,Fe)}),Ue.setAttribute("cell",new Ki(He,1)),Se.frustumCulled=!1,Se.material.onBeforeCompile=b=>{b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
attribute float cell; varying float vCell;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vCell = cell; vMapUv = vec2((uv.x + cell) * 0.25, uv.y);`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
varying float vCell;`).replace("#include <map_fragment>",t.fall||ee?`#include <map_fragment>
${ee?"if (vCell > 1.5 && vCell < 2.5)":""} { vec3 t_ = diffuseColor.rgb; float leaf = smoothstep(${ee?"0.26, 0.46":"0.10, 0.34"}, (max(t_.g, t_.r) - t_.b) / max(t_.g, 0.01)) * smoothstep(-0.02, 0.05, (t_.g - t_.r) / max(t_.g, 0.01) + 0.12), l_ = dot(t_, vec3(.35, .55, .1)); diffuseColor.rgb = mix(${ee?"vec3(.80, .78, .70) * (0.45 + 1.5 * l_)":"t_ * 1.6"} / max(vColor, vec3(0.05)), vec3(pow(l_, 0.72) * 2.3), leaf); }`:"#include <map_fragment>")},e.add(Se);let P=(b,v)=>{Me.forEach((L,z)=>Se.setMatrixAt(z,I.compose(O.set(L.x,L.y??=On(L.x,L.z)-.15-(L.c<2?L.h*.045:0),L.z),k.setFromEuler(J.set(0,Math.atan2(b-L.x,v-L.z),0)),H.set(L.w,L.h,1)))),Se.instanceMatrix.needsUpdate=!0},ce=(b,v)=>{p.target.position.set(b-5,0,v-8),p.position.copy(r).multiplyScalar(60).add(p.target.position),p.target.updateMatrixWorld()},Y=new _c(e),ae=new Ka(512,{type:Yi,generateMipmaps:!0,minFilter:ri}),$=new $a(.3,600,ae);$.position.set(-5,.9,-5),Y.mesh.visible=!1;let Re=i.toneMapping;$.update(i,e),i.toneMapping=Re,Y.mesh.visible=!0,Y.u.uEnv.value=ae.texture;let ye=t.fall?new nf(e):null;return{water:Y,sun:p,trees:Se,noise:hi,across:ts,face:P,shade:ce,step(b,v){Y.step(b),ye?.step(b,v)}}}var Mb=[[0,.004,.005,.004],[.01,.018,.017,.014],[.04,.032,.031,.026],[.09,.047,.047,.037],[.15,.06,.06,.046],[.24,.079,.082,.055],[.36,.091,.098,.059],[.48,.089,.097,.054],[.6,.076,.08,.044],[.72,.057,.056,.031],[.82,.042,.04,.02],[.91,.035,.034,.012],[1,.038,.037,.005]],Vm=.86,hr=(i,e,t)=>{let n=1;for(;n<i.length-1&&i[n][0]<e;)n++;let s=i[Math.max(0,n-2)],r=i[n-1],a=i[n],o=i[Math.min(i.length-1,n+1)],l=Math.max(0,Math.min(1,(e-r[0])/(a[0]-r[0]))),c=a[0]-r[0],h=(a[t]-s[t])/(a[0]-s[0]||1)*c,u=(o[t]-r[t])/(o[0]-r[0]||1)*c;return(2*l**3-3*l*l+1)*r[t]+(l**3-2*l*l+l)*h+(3*l*l-2*l**3)*a[t]+(l**3-l*l)*u};function rf(i,e,t=.86){let r=[],a=[],o=[];for(let c=0;c<=52;c++){let h=(c/52)**1.25,u=hr(i,h,1),f=hr(i,h,2),d=hr(i,h,3);for(let g=0;g<=28;g++){let x=g/28*Math.PI*2,p=Math.sin(x),m=Math.cos(x),y=Math.sign(p)*Math.abs(p)**t;r.push(y*d,m>0?m*u:m*f,-.5+h*e),a.push(h,Math.abs(1-g/28*2))}}for(let c=0;c<52;c++)for(let h=0;h<28;h++){let u=c*29+h,f=u+28+1;o.push(u,f,u+1,f,f+1,u+1)}let l=new ot;return l.setAttribute("position",new Pe(r,3)),l.setAttribute("uv",new Pe(a,2)),l.setIndex(o),l.computeVertexNormals(),l}function Li(i,e=t=>t){let t=new vs;t.moveTo(...i[0]),t.splineThru(i.slice(1).map(s=>new re(...s)));let n=new Yl(t,10);return n.rotateY(-Math.PI/2),n.computeBoundingBox(),e(n)}var bb=rf(Mb,Vm),Is=i=>-.5+i*Vm,bo=(i,e,t,n,s,r)=>[-1,1].map(a=>Li(i,o=>(o.rotateX(r),o.rotateZ(a*s),o.translate(a*e,t,n),o))),Sb=ca([Li([[0,.034],[.05,.075],[.115,.112],[.142,.108],[.13,.05],[.122,0],[.13,-.05],[.142,-.108],[.115,-.112],[.05,-.075],[0,-.034]],i=>i.translate(0,0,Is(.985))),Li([[0,0],[.035,.066],[.06,.078],[.1,.04],[.118,.004],[.06,-.012]],i=>i.translate(0,.083,Is(.45))),Li([[0,0],[.018,.02],[.038,.026],[.032,.008],[.022,-.002]],i=>i.translate(0,.043,Is(.8))),Li([[0,0],[.03,-.055],[.055,-.062],[.07,-.025],[.075,.006]],i=>i.translate(0,-.05,Is(.71))),...bo([[0,0],[.03,-.04],[.075,-.055],[.08,-.03],[.05,.004]],.036,-.045,Is(.2),.75,.15),...bo([[0,0],[.025,-.036],[.058,-.045],[.06,-.02],[.035,.004]],.024,-.088,Is(.54),.5,.1)]),sf={brown:{back:"#4a3a1c",side:"#a9842f",low:"#d9b45c",belly:"#e0d2a2",fin:"#7a5c2b"},rainbow:{back:"#3f5240",side:"#8f9c86",low:"#c9cdbd",belly:"#dfe2d8",fin:"#6f7862"},cutthroat:{back:"#4b4a26",side:"#a08a45",low:"#d3b068",belly:"#e2cf9c",fin:"#a8703a"},cutbow:{back:"#39492f",side:"#8f9468",low:"#cdbf8e",belly:"#e2dcc0",fin:"#94703f"},golden:{back:"#5b5a22",side:"#d79a1e",low:"#efb52c",belly:"#d8481c",fin:"#c9571f"},brook:{back:"#26361f",side:"#4d5a35",low:"#9c6a35",belly:"#c9713e",fin:"#94442a"}};function Eb(i){let n=document.createElement("canvas"),s=n.getContext("2d"),r=sf[i];n.width=1024,n.height=512;let a=77+i.length,o=()=>(a=a*16807%2147483647)/2147483647,l=(d,g,x,p,m=1)=>{s.fillStyle=p,s.beginPath(),s.ellipse(d,g,x,x*m,o()*3,0,7),s.fill()},c=s.createLinearGradient(0,0,0,512);if(c.addColorStop(0,r.back),c.addColorStop(.24,r.back),c.addColorStop(.46,r.side),c.addColorStop(.68,r.low),c.addColorStop(.86,r.belly),c.addColorStop(1,r.belly),s.fillStyle=c,s.fillRect(0,0,1024,512),i==="rainbow"||i==="cutbow"||i==="golden"){let d=s.createLinearGradient(0,204.8,0,337.92);d.addColorStop(0,"#c4566a00"),d.addColorStop(.5,"#cf5068cc"),d.addColorStop(1,"#c4566a00"),s.fillStyle=d,s.fillRect(1024*.03,512*.4,1024,512*.26)}for(let d=0;d<2600;d++)s.globalAlpha=.05+o()*.07,l(o()*1024,o()*512,1+o()*4,o()<.5?"#fff":"#000",.6);if(s.globalAlpha=1,i==="golden")for(let d=0;d<10;d++){s.globalAlpha=.5;let g=1024*(.27+d*.07);s.fillStyle="#4a4d2c",s.beginPath(),s.ellipse(g,512*.5,13,36,0,0,7),s.fill(),s.globalAlpha=1}if(sf[i].fin&&i.startsWith("cut")){let d=s.createLinearGradient(102.4,0,245.76,0);d.addColorStop(0,"#d0562a66"),d.addColorStop(1,"#d0562a00"),s.fillStyle=d,s.fillRect(1024*.1,512*.42,1024*.14,512*.4)}s.globalAlpha=.5;let h=s.createLinearGradient(0,0,1024*.2,0);h.addColorStop(0,r.back),h.addColorStop(1,`${r.back}00`),s.fillStyle=h,s.fillRect(0,0,1024*.2,512*.62),s.globalAlpha=1,s.lineCap="round";for(let[d,g,x]of[[9,.16,5],[3.5,.55,0]])s.strokeStyle=`rgba(20,14,6,${g})`,s.lineWidth=d,s.beginPath(),s.moveTo(1024*.185+x,512*.24),s.quadraticCurveTo(1024*.247+x,512*.5,1024*.19+x,512*.86),s.stroke(),s.beginPath(),s.moveTo(1024*.15+x,512*.34),s.quadraticCurveTo(1024*.175+x,512*.52,1024*.15+x,512*.74),s.stroke();if(s.strokeStyle="rgba(16,10,5,.8)",s.lineWidth=4,s.beginPath(),s.moveTo(0,512*.6),s.quadraticCurveTo(1024*.05,512*.6,1024*.094,512*.7),s.stroke(),i==="brown")for(let d=0;d<135;d++){let g=1024*(.1+.86*o()),x=512*(.05+.58*o()),p=4+o()*5.5;d%4?(l(g,x,p*1.7,"#e6cf8f55"),l(g,x,p,"#1d1408")):x>512*.36&&g>1024*.25&&(l(g,x,p*1.9,"#e9dcaebb"),l(g,x,p,"#b3321c"))}if(i==="cutthroat"||i==="golden")for(let d=0;d<(i==="golden"?120:330);d++){let g=o()**(i==="golden"?.22:.42),x=1024*(.14+.85*g),p=512*(.04+(.2+.52*g)*o());l(x,p,3+o()*3.6,"#17130ae0")}if(i.startsWith("cut")&&(s.strokeStyle="#d8301a",s.lineCap="round",s.lineWidth=15,s.beginPath(),s.moveTo(1024*.045,512*.8),s.quadraticCurveTo(1024*.1,512*.8,1024*.155,512*.87),s.stroke()),i==="rainbow"||i==="cutbow")for(let d=0;d<620;d++){let g=1024*(.06+.94*o()),x=512*.62*o()**1.35;l(g,x,1.8+o()*2.6,"#141a12d0")}if(i==="brook"){for(let d=0;d<260;d++){let g=1024*(.12+.88*o()),x=512*.36*o();s.strokeStyle="#b9b765aa",s.lineWidth=4,s.beginPath(),s.moveTo(g,x),s.quadraticCurveTo(g+o()*30-15,x+8,g+o()*44-22,x+o()*24-12),s.stroke()}for(let d=0;d<110;d++){let g=1024*(.2+.78*o()),x=512*(.34+.32*o());d%5?l(g,x,4+o()*3,"#d2c878cc"):(l(g,x,9,"#7fa0d8cc"),l(g,x,4,"#d23a22"))}}let u=s.createLinearGradient(0,0,1024,0);s.strokeStyle="rgba(20,16,8,.28)",s.lineWidth=2,s.beginPath(),s.moveTo(1024*.21,512*.44),s.lineTo(1024,512*.5),s.stroke();let f=new Nn(n);return f.colorSpace=at,f.anisotropy=8,f}var Ps=null;function wb(){if(Ps)return Ps;let i=512,e=document.createElement("canvas"),t=e.getContext("2d");e.width=e.height=i,t.fillStyle="#777",t.fillRect(0,0,i,i);let n=32;for(let s=0;s<n+1;s++)for(let r=0;r<n+1;r++){let a=s*i/n+r%2*i/n/2,o=r*i/n,l=t.createRadialGradient(a,o,0,a,o,i/n*.62);l.addColorStop(0,"#aaa"),l.addColorStop(.75,"#999"),l.addColorStop(1,"#55555500"),t.fillStyle=l,t.beginPath(),t.arc(a,o,i/n*.62,0,7),t.fill()}return Ps=new Nn(e),Ps.wrapS=Ps.wrapT=en,Ps.repeat.set(5,2.4),Ps.anisotropy=8,Ps}var cr=null;function Tb(){if(cr)return cr;let i=document.createElement("canvas"),e=i.getContext("2d");i.width=128,i.height=128,e.fillStyle="#fff",e.fillRect(0,0,128,128);for(let t=0;t<16;t++)e.fillStyle=`rgba(0,0,0,${.3+.18*(t%2)})`,e.fillRect(0,t*8,128,2.6),e.fillStyle="rgba(255,255,255,.5)",e.fillRect(0,t*8+4,128,1.5);for(let t=0;t<9;t++)e.fillStyle="rgba(20,14,8,.5)",e.beginPath(),e.ellipse(t*47%128,t*73%128,6,4,0,0,7),e.fill();return cr=new Nn(i),cr.wrapS=cr.wrapT=en,cr.repeat.set(8,8),cr}var Ab={},Rb=ca([-1,1].flatMap(i=>{let e=new Dn(.0128,18,12).scale(.45,1,1).translate(i*.0296,.0165,Is(.078)),t=new Dn(.0084,14,10).scale(.45,1,1).translate(i*.0322,.0165,Is(.0775));for(let[n,s]of[[e,[.42,.27,.07]],[t,[.005,.005,.005]]])n.setAttribute("color",new Pe(Array.from({length:n.attributes.position.count},()=>s).flat(),3));return[e,t]}));function Gm(i){return af(i,{bodyGeo:bb,finGeo:Sb,eyeGeo:Rb,skin:Ab[i]||=Eb(i),fin:sf[i].fin,drop:[.098,.078]})}function af(i,e){let t={uPhase:{value:0},uAmp:{value:.03},uBend:{value:0}},n=a=>{Object.assign(a.uniforms,t),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uPhase, uAmp, uBend;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ float a_ = position.z + 0.5; transformed.x += sin(a_ * 5.2 - uPhase) * uAmp * (0.12 + a_ * a_ * 1.25) + uBend * (a_ - 0.45) * (a_ - 0.45); }`)},s=new Ft;s.drop=e.drop;let r=(a,o)=>{Mo(o,n),o.customProgramCacheKey=()=>"trout"+a.uuid;let l=new Ye(a,o);return l.frustumCulled=!1,s.add(l),l};return r(e.bodyGeo,new Ht({map:e.skin,bumpMap:e.smooth?null:wb(),bumpScale:.6,roughness:e.smooth?.55:.36,metalness:e.smooth?0:.12,clearcoat:e.smooth?.55:.7,clearcoatRoughness:e.smooth?.3:.22,envMapIntensity:e.smooth?.6:.9})).castShadow=!0,r(e.finGeo,new rn({color:e.fin,map:Tb(),roughness:.45,side:yt,transparent:!0,opacity:e.smooth?1:.86})),r(e.eyeGeo,new rn({vertexColors:!0,roughness:.08})),s.swim={get phase(){return t.uPhase.value},set phase(a){t.uPhase.value=a},set amp(a){t.uAmp.value=a},get amp(){return t.uAmp.value},set bend(a){t.uBend.value=a}},s.kind=i,s}var Xm=.87,Ls=i=>-.5+i*Xm,qm=[[0,.01,.012,.026],[.008,.021,.021,.046],[.04,.036,.036,.066],[.1,.053,.05,.081],[.17,.07,.062,.085],[.26,.085,.076,.079],[.38,.081,.085,.067],[.52,.068,.072,.051],[.66,.055,.057,.036],[.79,.044,.044,.024],[.91,.037,.036,.013],[1,.039,.038,.005]],Wm=(i,e,t,n)=>qm.map(([s,r,a,o])=>{let l=Math.max(0,1-s/.34);return[s,r*(i+(n[0]-1)*l),a*e,o*(t+(n[1]-1)*l)]}),Cb={channel:{shape:qm,tail:[[0,.036],[.05,.066],[.125,.118],[.15,.116],[.112,.05],[.082,0],[.112,-.05],[.15,-.116],[.125,-.118],[.05,-.066],[0,-.036]],paint:{back:"#20251d",side:"#4f5340",low:"#85826a",belly:"#b9b29a",fin:"#34372b"},drop:[.084,.066]},flathead:{shape:Wm(.88,.9,1.04,[.82,1.2]),tail:[[0,.034],[.05,.062],[.1,.078],[.128,.066],[.132,.03],[.126,0],[.132,-.03],[.128,-.066],[.1,-.078],[.05,-.062],[0,-.034]],paint:{back:"#241a0b",side:"#5c431a",low:"#8a6c36",belly:"#b8a06a",fin:"#46331a"},drop:[.076,.06]},bullhead:{shape:Wm(1.08,1.12,1.08,[1,1.08]),tail:[[0,.038],[.05,.07],[.1,.088],[.128,.076],[.13,.034],[.122,0],[.13,-.034],[.128,-.076],[.1,-.088],[.05,-.07],[0,-.038]],paint:{back:"#16130a",side:"#3d3218",low:"#7a6428",belly:"#b89e52",fin:"#221c0f"},drop:[.094,.074]}},of=(i,e)=>{let t=new Ae(e);return i.setAttribute("color",new Pe(Array.from({length:i.attributes.position.count},()=>[t.r,t.g,t.b]).flat(),3)),i};function yc(i,e,t,n,s,r){let l=new na(...[e,t,n].map(([f,d,g])=>new C(f*i,d,g))),c=new Zl(l,14,s,6,!1),h=c.attributes.position,u=new C;for(let f=0;f<=14;f++){l.getPointAt(f/14,u);let d=1-.85*(f/14);for(let g=0;g<=6;g++){let x=f*7+g;h.setXYZ(x,u.x+(h.getX(x)-u.x)*d,u.y+(h.getY(x)-u.y)*d,u.z+(h.getZ(x)-u.z)*d)}}return of(c,r)}var Pb={};function Ib(i){let e=Cb[i],t=e.shape,n=x=>hr(t,x,3),s=x=>hr(t,x,1),r=x=>hr(t,x,2),a=new Ae(e.paint.back).multiplyScalar(.55),o=ca([Li(e.tail,x=>x.translate(0,0,Ls(.985))),Li([[0,0],[.018,.075],[.03,.088],[.062,.05],[.074,.004],[.04,-.012]].map(([x,p])=>[x,p*(i==="flathead"?.66:.92)]),x=>x.translate(0,s(.31)-.004,Ls(.29))),Li([[0,0],[.02,.022],[.045,.034],[.05,.018],[.034,-.002]],x=>x.translate(0,s(.79)-.003,Ls(.78))),Li([[0,0],[.02,-.038],[.08,-.052],[.17,-.04],[.2,-.018],[.2,.012],[.1,.01]],x=>x.translate(0,-r(.66)+.006,Ls(.6))),...bo([[0,0],[.035,-.05],[.075,-.062],[.09,-.034],[.05,.006]],n(.19)*.86,-r(.19)*.55,Ls(.19),1.05,.1),...bo([[0,0],[.022,-.034],[.055,-.042],[.058,-.018],[.03,.004]],n(.55)*.5,-r(.55)*.86,Ls(.53),.6,.1)]),l=.105,c=[-1,1].flatMap(x=>{let p=[x*n(l)*.8,s(l)*.62,Ls(l)],m=new Dn(.0092,16,12).scale(.7,1,1).translate(...p),y=new Dn(.0062,14,10).scale(.7,1,1).translate(p[0]+x*.0032,p[1]+6e-4,p[2]);return[of(m,"#b99a4a"),of(y,"#040404")]}),h=n(.02),u=Ls(.018),f=i==="channel"?"#c9c4b2":e.paint.low,d=[-1,1].flatMap(x=>[yc(x,[h*.96,.002,u],[h*2.5,.012,u-.03],[h*2.9,-.055,u+.13],.0042,a),yc(x,[h*.4,.024,u+.006],[h*.8,.068,u-.01],[h*1.15,.062,u+.05],.0022,a),yc(x,[h*.62,-.026,u+.03],[h*1.05,-.065,u+.02],[h*1.25,-.085,u+.09],.0027,f),yc(x,[h*.26,-.028,u+.026],[h*.4,-.066,u+.02],[h*.5,-.08,u+.07],.0024,f)]),g=x=>{let p=x.index?x.toNonIndexed():x;for(let m of Object.keys(p.attributes))["position","normal","color"].includes(m)||p.deleteAttribute(m);return p};return{bodyGeo:rf(t,Xm,.8),finGeo:o,eyeGeo:ca([...c,...d].map(g)),skin:Lb(i,e.paint),fin:e.paint.fin,drop:e.drop,smooth:!0}}function Lb(i,e){let s=document.createElement("canvas"),r=s.getContext("2d");s.width=1024,s.height=512;let a=31+i.length*7,o=()=>(a=a*16807%2147483647)/2147483647,l=(u,f,d,g,x=1)=>{r.fillStyle=g,r.beginPath(),r.ellipse(u,f,d,d*x,o()*3,0,7),r.fill()},c=r.createLinearGradient(0,0,0,512);if(c.addColorStop(0,e.back),c.addColorStop(.2,e.back),c.addColorStop(.44,e.side),c.addColorStop(.63,e.low),c.addColorStop(.76,e.belly),c.addColorStop(1,e.belly),r.fillStyle=c,r.fillRect(0,0,1024,512),i!=="channel")for(let u=0;u<420;u++){let f=358.4*o()**.9;r.globalAlpha=(i==="flathead"?.34:.16)*(1-f/512),l(o()*1024,f,8+o()*34,o()<.6?"#1c1408":"#d0ae62",.55)}r.globalAlpha=1;for(let u=0;u<260;u++)r.globalAlpha=.05+o()*.05,l(o()*1024,512*(.1+o()*.75),14+o()*46,o()<.5?e.back:"#a08a50",.5);r.globalAlpha=1;for(let u=0;u<5200;u++)r.globalAlpha=.04+o()*.08,l(o()*1024,o()*512,.8+o()*2.6,o()<.45?"#fff":"#000",.7);if(r.globalAlpha=1,i==="channel")for(let u=0;u<85;u++)l(1024*(.2+.75*o()),512*(.14+.42*o()),2.5+o()*4.5,`rgba(18,20,16,${.45+o()*.4})`);r.lineCap="round",r.strokeStyle="rgba(20,16,8,.5)",r.lineWidth=5,r.beginPath(),r.moveTo(1024*.2,512*.3),r.quadraticCurveTo(1024*.245,512*.56,1024*.17,512*.9),r.stroke(),r.strokeStyle="rgba(30,20,12,.85)",r.lineWidth=5,r.beginPath(),r.moveTo(0,512*.53),r.quadraticCurveTo(1024*.03,512*.54,1024*.055,512*.6),r.stroke(),r.strokeStyle="rgba(240,215,190,.35)",r.lineWidth=5,r.beginPath(),r.moveTo(0,512*.57),r.quadraticCurveTo(1024*.03,512*.585,1024*.052,512*.64),r.stroke(),r.strokeStyle="rgba(20,20,14,.28)",r.lineWidth=2,r.beginPath(),r.moveTo(1024*.24,512*.42),r.quadraticCurveTo(1024*.6,512*.46,1024,512*.5),r.stroke();let h=new Nn(s);return h.colorSpace=at,h.anisotropy=8,h}var Ym=i=>af(i,Pb[i]||=Ib(i));var Rt=(i=0,e=0,t=0)=>new C(i,e,t),So=class{constructor(e,t,n,s,r,a=2){this.n=t;let o=new Float32Array(t*6),l=new Float32Array(t*6),c=new Float32Array(t*2),h=new Float32Array(t*2),u=[];for(let d=0;d<t;d++)c[d*2]=1,c[d*2+1]=-1,h[d*2]=h[d*2+1]=d/(t-1),d&&u.push(d*2-2,d*2-1,d*2,d*2,d*2-1,d*2+1);let f=new ot;f.setAttribute("position",new xt(o,3)),f.setAttribute("next",new xt(l,3)),f.setAttribute("sd",new xt(c,1)),f.setAttribute("al",new xt(h,1)),f.setIndex(u),this.pts=Array.from({length:t},()=>Rt()),this.u={res:{value:new re(1,1)},col:{value:new Ae(n)},w:{value:s},px:{value:r},lead:{value:a}},this.mesh=new Ye(f,new gn({uniforms:this.u,side:yt,transparent:!0,vertexShader:"attribute vec3 next; attribute float sd, al; uniform vec2 res; uniform float w, px, lead; varying float f, vs, vl; void main() { vec4 a = projectionMatrix * viewMatrix * vec4(position, 1.0), b = projectionMatrix * viewMatrix * vec4(next, 1.0); vec2 d = (b.xy / max(b.w, 0.02) - a.xy / max(a.w, 0.02)) * res; d = length(d) < 1e-4 ? vec2(1.0, 0.0) : normalize(d); vs = sd; vl = smoothstep(lead - 0.004, lead + 0.004, al); float real = w * mix(1.0, mix(0.42, 0.16, clamp((al - lead) / max(0.001, 1.0 - lead), 0.0, 1.0)), vl) * projectionMatrix[1][1] * res.y / max(a.w, 0.02), wide = max(px * mix(1.0, 0.72, vl), real); f = clamp(real / wide, 0.45, 1.0); a.xy += vec2(-d.y, d.x) * sd * wide / res * a.w; gl_Position = a; }",fragmentShader:`uniform vec3 col; varying float f, vs, vl; void main() { float r = sqrt(max(0.0, 1.0 - vs * vs)); gl_FragColor = vec4(mix(col * (0.55 + 0.5 * r), vec3(.86, .9, .88), vl), f * mix(1.0, 0.6, vl));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,e.add(this.mesh)}update(){let e=this.mesh.geometry.attributes.position,t=this.mesh.geometry.attributes.next,n=this.pts,s=this.n;for(let r=0;r<s;r++){let a=n[r],o=r<s-1?n[r+1]:Rt().copy(a).multiplyScalar(2).sub(n[r-1]);for(let l of[0,1])e.setXYZ(r*2+l,a.x,a.y,a.z),t.setXYZ(r*2+l,o.x,o.y,o.z)}e.needsUpdate=t.needsUpdate=!0}},Zm=2.7,lf=44,vc=10,Ns=9,In=Math.PI/2,ur=.19,jn={y:-.052,z:.0705,r:.046,crank:.032,out:.036},fr=(i,e,t=0,n={})=>new rn({color:i,roughness:e,metalness:t,...n}),pa=(i,e=28)=>new ro(i.map(([t,n])=>new re(t,n)),e);function Nb(){let i=document.createElement("canvas"),e=i.getContext("2d");i.width=512,i.height=1024;let t=15,n=1024/t;for(let a=0;a<t;a++)e.fillStyle=`hsl(${30+Math.random()*4},${44+Math.random()*10}%,${62+Math.random()*9}%)`,e.fillRect(0,a*n,512,n+1);for(let a=0;a<5200;a++)e.fillStyle=Math.random()<.55?"rgba(120,76,38,.16)":"rgba(255,226,180,.16)",e.fillRect(Math.random()*512,Math.random()*1024,1+Math.random()*5,1+Math.random()*2.5);for(let a=0;a<330;a++)e.fillStyle=`rgba(${70+Math.random()*40},${40+Math.random()*20},22,${.35+Math.random()*.45})`,e.beginPath(),e.ellipse(Math.random()*512,Math.random()*1024,1+Math.random()**3*11,.8+Math.random()*2,(Math.random()-.5)*.7,0,7),e.fill();for(let a=1;a<t;a++)e.fillStyle="rgba(96,58,28,.4)",e.fillRect(0,a*n,512,1.6);let s=e.createLinearGradient(0,1024,0,0);s.addColorStop(0,"rgba(70,40,20,.38)"),s.addColorStop(.6,"rgba(70,40,20,.24)"),s.addColorStop(.75,"rgba(70,40,20,0)"),e.fillStyle=s,e.fillRect(0,0,512,1024);let r=new Nn(i);return r.colorSpace=at,r.wrapS=en,r.anisotropy=8,r}function Db(){let i=document.createElement("canvas"),e=i.getContext("2d");i.width=128,i.height=8;for(let n=0;n<128;n++){let s=Math.sin(n/128*Math.PI*2*14)*.5+.5;e.fillStyle=`rgb(${150+95*s},${148+92*s},${112+82*s})`,e.fillRect(n,0,1,8)}let t=new Nn(i);return t.colorSpace=at,t.wrapS=t.wrapT=en,t.anisotropy=8,t}function $m(i,e,t,n){let s=new vs;s.absarc(0,0,i,0,Math.PI*2);let r=.0145,a=i*.77;for(let o=0;o<e;o++){let l=o/e*Math.PI*2,c=Math.PI/e,h=new ys,u=12,f=[];for(let g=0;g<=u;g++){let x=l-c*.76+g/u*c*1.52;f.push([Math.cos(x)*a,Math.sin(x)*a])}for(let g=u;g>=0;g--){let x=g/u*2-1,p=l+x*c*.36,m=r+(a-r)*.16*x*x;f.push([Math.cos(p)*m,Math.sin(p)*m])}let d=new so(f.map(([g,x])=>Rt(g,x,0)),!0,"catmullrom",.35).getPoints(54);h.setFromPoints(d.map(g=>new re(g.x,g.y)).reverse()),s.holes.push(h)}for(let o=0;o<t;o++){let l=(o+.5)/t*Math.PI*2,c=new ys;c.absarc(Math.cos(l)*i*.885,Math.sin(l)*i*.885,.00185,0,Math.PI*2,!0),s.holes.push(c)}return new ql(s,{depth:n,bevelEnabled:!0,bevelThickness:5e-4,bevelSize:4e-4,bevelSegments:2,curveSegments:40}).translate(0,0,-n/2).rotateY(In)}var Mc=class{constructor(e,t=9310240){let n=new Tt(1,1,1,vc,lf,!0);this.geo=n,this.mesh=new Ye(n,new Ht({color:t,roughness:.38,metalness:.15,clearcoat:.55,clearcoatRoughness:.16,envMapIntensity:.55})),this.mesh.frustumCulled=!1,e.add(this.mesh);let s=this.butt=new Ft,r=(_,M,A=s)=>{let w=new Ye(_,M);return w.frustumCulled=!1,A.add(w),w},a=(_,M,A,w=32,R=_)=>new Tt(_,R,M,w).translate(0,A,0),o=fr(13948634,.24,1),l=fr(1381914,.38,.2),c=fr(13805140,.27,1),h=this.mesh.material,u=Nb();r(pa([[.0098,0],[.0138,6e-4],[.0146,.02],[.0143,.05],[.0131,.085],[.0127,.11],[.0131,.13],[.0128,.148],[.0108,.168],[.0084,.184],[.0074,ur],[.004,ur+4e-4]],40),new rn({map:u,bumpMap:u,bumpScale:1.2,roughness:.86,envMapIntensity:1.1,color:16773852})),r(a(.0068,.004,ur+.002),o),r(a(.0058,.03,ur+.019,24,.0064),fr(2753801,.25)),r(a(.0061,.0016,ur+.035),c),r(a(.0066,.0014,ur+.006),c),r(new uo(.0034,5e-4,8,18,Math.PI*1.3).rotateY(In).translate(0,ur+.024,.0068),o),r(a(.0098,.098,-.05),new Ht({color:1837846,roughness:.3,clearcoat:1,clearcoatRoughness:.08})),r(pa([[.0098,-.003],[.0118,-.003],[.0122,-.001],[.0122,6e-4]]),o);for(let _ of[-.0845,-.0935])r(pa([[.0098,_-.0036],[.0119,_-.0033],[.0123,_-.002],[.0123,_+.002],[.0119,_+.0033],[.0098,_+.0036]]),o);{let _=new oi(new Ai(9e-4,.0034,9e-4),o,72),M=new Ee;for(let A=0;A<72;A++){let w=A/36*Math.PI*2;_.setMatrixAt(A,M.makeRotationY(w).setPosition(Math.sin(w)*.0123,A<36?-.0845:-.0935,Math.cos(w)*.0123))}_.frustumCulled=!1,s.add(_)}r(pa([[0,-.1165],[.0092,-.1165],[.0112,-.115],[.0118,-.111],[.0118,-.1],[.0104,-.0985],[.0098,-.0985]]),o),r(a(.0119,.0012,-.1055),l);let{y:f,z:d,r:g}=jn;r(new Tt(.0118,.0118,.066,20,1,!1,-.6,1.2).translate(0,f,0),o),r(new Ai(.008,.026,.014).translate(0,f,.0175),c);let x=new Ft;x.position.set(0,f,d),s.add(x),r($m(g,5,0,.0022).translate(-.0152,0,0),c,x),r(new Tt(g+8e-4,g+8e-4,.031,40,1,!0,-.55,1.1).rotateZ(In).rotateX(-In),Object.assign(c.clone(),{side:yt}),x).rotation.x=0;for(let _ of[2.2,4.08])r(new Tt(.0022,.0022,.031,12).rotateZ(In).translate(0,Math.sin(_+In)*(g-.001),-Math.cos(_+In)*(g-.001)*-1),c,x);r(pa([[0,0],[.0125,0],[.0138,.0012],[.0138,.0072],[.0125,.0084],[0,.0084]],30).rotateZ(In).translate(-.0166,0,0),l,x);let p=this.spool=new Ft;x.add(p),r($m(g-6e-4,5,30,.0024).translate(.0142,0,0),c,p),r(new Tt(.0135,.0135,.027,28).rotateZ(In),fr(9071148,.4,1),p);let m=Db();r(new Tt(g*.87,g*.87,.0255,44,1,!0).rotateZ(In),fr(16777215,.6,0,{map:m,bumpMap:m,bumpScale:1,side:yt}),p).geometry.attributes.uv.array.forEach((_,M,A)=>{if(M%2===0){let w=A[M];A[M]=A[M+1],A[M+1]=w}}),r(new Tt(.0088,.0098,.004,26).rotateZ(-In).translate(.0172,0,0),l,p),r(new Tt(.0034,.0034,.0046,6).rotateZ(In).translate(.0177,0,0),o,p),r(new Tt(.0058,.0058,.0044,20).rotateZ(In).translate(.0162,-jn.crank,0),c,p),r(new Tt(.0052,.0052,.003,20).rotateZ(In).translate(.0165,jn.crank,0),o,p),r(pa([[0,0],[.0046,0],[.0038,.004],[.0042,.011],[.0056,.0185],[.0054,.0215],[.003,.0228],[0,.0229]],22).rotateZ(-In).translate(.018,jn.crank,0),l,p),e.add(s);let y=(_,M,A)=>{let w=new oi(_,M,A);return w.frustumCulled=!1,e.add(w),w};this.rings=y(new uo(1,.13,8,22),o,Ns),this.feet=y(new Ai(.0011,.0011,1),o,Ns*2),this.wraps=y(new Tt(1,1,1,12,1,!0),fr(2425866,.22),Ns+3),this.trim=y(new Tt(1,1,1,12,1,!0),c,(Ns+3)*2),this.tip=Rt(),this.guides=Array.from({length:Ns},()=>Rt()),this.down=Rt(0,-1,0),this.frame=new Ee}pose(e,t,n,s,r){let a=Rt().copy(r).addScaledVector(t,-r.dot(t)).normalize().negate(),o=this.down.crossVectors(a,t).normalize();this.frame.makeBasis(a,t,o).setPosition(e);let l=Rt().copy(t).multiplyScalar(Zm*.58).add(e),c=Rt().copy(t).lerp(n,Math.min(.5,s*.44)).normalize(),h=this.tip.copy(c).multiplyScalar(Zm*(1-.1*s)).add(e),u=(S,E)=>E.set(0,0,0).addScaledVector(e,(1-S)**2).addScaledVector(l,2*S*(1-S)).addScaledVector(h,S*S),f=(S,E)=>{let D=Math.min(.985,S);return u(D+.012,E),u(D-.012,d),E.sub(d).normalize()},d=Rt(),g=S=>.0046*(1-S)**.85+9e-4,x=this.geo.attributes.position,p=this.geo.attributes.normal,m=Rt(),y=Rt(),_=Rt(),M=Rt(),A=new Ee,w=new wt,R=Rt(0,1,0);for(let S=0;S<=lf;S++){let E=S/lf;u(E,m),f(E,y),_.crossVectors(y,o).normalize(),M.crossVectors(_,y);let D=g(E);for(let k=0;k<=vc;k++){let J=k/vc*Math.PI*2,I=_.x*Math.cos(J)+M.x*Math.sin(J),O=_.y*Math.cos(J)+M.y*Math.sin(J),H=_.z*Math.cos(J)+M.z*Math.sin(J),K=S*(vc+1)+k;x.setXYZ(K,m.x+I*D,m.y+O*D,m.z+H*D),p.setXYZ(K,I,O,H)}}x.needsUpdate=p.needsUpdate=!0;let U=(S,E,D)=>{u(E,m),f(E,y),w.setFromUnitVectors(R,y);let k=g(E)*1.16+2e-4;this.wraps.setMatrixAt(S,A.compose(m,w,Rt(k,D*2,k)));for(let J of[0,1])this.trim.setMatrixAt(S*2+J,A.compose(Rt().copy(m).addScaledVector(y,(J?1:-1)*D),w,Rt(k*1.05,.0013,k*1.05)))};for(let S=0;S<Ns;S++){let E=.27+.72*(S/(Ns-1))**.86,D=S===0?.0078:S===1?.0052:.0034-S*12e-5;U(S,E,S<2?.019:.011),u(E,m),f(E,y),_.crossVectors(o,y).normalize(),M.crossVectors(y,_).normalize();let k=D+g(E)+(S===0?.006:.0016),J=this.guides[S].copy(m).addScaledVector(M,k);this.rings.setMatrixAt(S,A.makeBasis(Rt().copy(_).multiplyScalar(D),Rt().copy(M).multiplyScalar(D),Rt().copy(y).multiplyScalar(D)).setPosition(J));for(let I of[0,1]){let O=Rt().copy(m).addScaledVector(y,(I?1:-1)*(S<2?.014:.007)).addScaledVector(M,g(E)),H=Rt().copy(J).addScaledVector(M,S===0?-D:0).addScaledVector(_,S===0?0:I?D:-D),K=H.sub(O),j=K.length();this.feet.setMatrixAt(S*2+I,A.compose(O.addScaledVector(K,.5),w.setFromUnitVectors(Rt(0,0,1),K.normalize()),Rt(1,1,j)))}}[.25,.5,.75].forEach((S,E)=>U(Ns+E,S,.02));for(let S of[this.rings,this.feet,this.wraps,this.trim])S.instanceMatrix.needsUpdate=!0;this.butt.position.copy(e),this.butt.quaternion.setFromRotationMatrix(this.frame)}point(e,t,n){return Rt(e,t,n).applyMatrix4(this.frame)}set visible(e){for(let t of[this.mesh,this.butt,this.rings,this.feet,this.wraps,this.trim])t.visible=e}};function Km(i){let e=new Ft,t=o=>new rn({color:o,roughness:.9,side:yt}),n=(o,l)=>e.add(new Ye(o,t(l)));n(new ao(.0022,.009,4,8).rotateX(Math.PI/2).translate(0,.002,0),9074504);let s=[];for(let o=0;o<26;o++){let l=o*2.4;s.push(0,.003,-.003,Math.cos(l)*.009,.003+Math.sin(l)*.008,-.003+Math.sin(o)*.003,Math.cos(l+.09)*.009,.003+Math.sin(l+.09)*.008,-.003)}let r=new ot;r.setAttribute("position",new Pe(s,3)),r.computeVertexNormals(),n(r,7031334);let a=new Ye(new oo(.0042,.014,8).rotateX(Math.PI).translate(0,.012,-.002),new Kt({color:16734751}));e.add(a);for(let o of[-1,1]){let l=new Ye(new Tt(3e-4,3e-4,.011,4).rotateX(Math.PI/2).translate(o*.0015,.002,.012),t(3811860));e.add(l)}return e.renderOrder=7,i.add(e),e}function Jm(i){let e=new Ft,t=(n,s,r=.8)=>e.add(new Ye(n,new rn({color:s,roughness:r,side:yt})));t(new ao(.0034,.017,6,12).rotateX(Math.PI/2).translate(0,.003,0),13214282),t(new Dn(.0041,14,10).translate(0,.0042,-.011),12159541),t(new oo(.0042,.021,4).rotateX(Math.PI/2).scale(1,.4,1).translate(0,.0066,.005),7297580);for(let n of[-1,1]){t(new Tt(7e-4,.0011,.014,6).rotateX(.95).rotateZ(-n*.5).translate(n*.0062,.0065,.004),11040044),t(new Tt(4e-4,6e-4,.013,5).rotateX(-.75).rotateZ(-n*.4).translate(n*.0085,.006,.0125),11740956);for(let s of[-.006,-.001])t(new Tt(3e-4,3e-4,.015,4).rotateZ(n*1.25).translate(n*.0075,.001,s),15260864)}return t(new Ai(.0045,.0032,.006).translate(0,.0095,-.004),16734858),e.renderOrder=7,i.add(e),e}function jm(i){let e=new Ft,t=s=>new Ht({color:s,roughness:.3,clearcoat:.8}),n=(s,r)=>e.add(new Ye(s,t(r)));return n(new Dn(.0085,20,10,0,Math.PI*2,0,Math.PI/2),14692378),n(new Dn(.0085,20,10,0,Math.PI*2,Math.PI/2,Math.PI/2),16052452),n(new Tt(.0088,.0088,.0012,20),1579032),n(new Tt(.0011,.0014,.017,8).translate(0,.0145,0),16756767),n(new Tt(.0012,8e-4,.012,8).translate(0,-.013,0),3811864),e.renderOrder=7,i.add(e),e}var bc=class{constructor(e,t=260){this.n=t,this.p=Array.from({length:t},()=>({x:0,y:-9,z:0,vx:0,vy:0,vz:0})),this.at=0;let n=new ot;n.setAttribute("position",new xt(new Float32Array(t*3).fill(-9),3));let s=document.createElement("canvas"),r=s.getContext("2d");s.width=s.height=32;let a=r.createRadialGradient(16,16,1,16,16,15);a.addColorStop(0,"#fff"),a.addColorStop(.5,"#ffffffaa"),a.addColorStop(1,"#fff0"),r.fillStyle=a,r.fillRect(0,0,32,32),this.mesh=new ta(n,new tr({size:.035,map:new Nn(s),transparent:!0,depthWrite:!1,color:15003378,opacity:.85})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9,e.add(this.mesh)}burst(e,t,n,s=40,r=0){for(let a=0;a<s;a++){let o=this.p[this.at];this.at=(this.at+1)%this.n;let l=Math.random()*7,c=Math.random()**.6*n;Object.assign(o,{x:e+Math.cos(l)*.05*n,y:r+.01,z:t+Math.sin(l)*.05*n,vx:Math.cos(l)*c*1.1,vy:(.8+Math.random()*2.2)*n**.7,vz:Math.sin(l)*c*1.1})}}step(e){let t=this.mesh.geometry.attributes.position;this.p.forEach((n,s)=>{n.y>-1&&(n.vy-=9.81*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.y<-.02&&(n.y=-9)),t.setXYZ(s,n.x,n.y,n.z)}),t.needsUpdate=!0}};var Jt=(i=0,e=0,t=0)=>new C(i,e,t),Qm=Math.PI/180,Eo={y:.062,tilt:34,roll:28,x:.074,z:-.03};function Ub(){let i=Eo.tilt*Qm,e=Jt(0,Math.sin(i),Math.cos(i)),t=Jt(0,Math.cos(i),-Math.sin(i)),n=new wt().setFromAxisAngle(Jt(0,1,0),Eo.roll*Qm);e.applyQuaternion(n),t.applyQuaternion(n);let s=Jt().crossVectors(e,t);return new Ee().makeBasis(e,t,s).setPosition(Jt(0,Eo.y,0).addScaledVector(e,-Eo.x).addScaledVector(s,-Eo.z))}function t0(i,e,t){i.pose(yi.rod),i.place(Ub().premultiply(e.frame),t)}var Ob=i=>Jt(jn.out+.003,jn.y+Math.cos(i)*jn.crank,jn.z+Math.sin(i)*jn.crank);function n0(i,e,t){e=e.clone().normalize();let n=Jt().crossVectors(t,e).normalize();return t=Jt().crossVectors(e,n),new Ee().makeBasis(e,n,t).setPosition(i.clone().addScaledVector(e,-cf.x).addScaledVector(n,-cf.y).addScaledVector(t,-cf.z))}var cf={x:.0973,y:-.0312,z:-.0711},i0=()=>new Ee,e0=()=>new wt,s0=i=>n0(Ob(i),Jt(-.8,.45,.35),Jt(.3,.45,-.8));var r0=i=>n0(i,Jt(.72,.42,-.55),Jt(-.15,.72,.62));function hf(i,e,t){let n=Jt(),s=e0(),r=Jt(),a=Jt(),o=e0();return i.decompose(n,s,r),e.decompose(a,o,r),i0().compose(n.lerp(a,t),s.slerp(o,t),Jt(1,1,1))}function a0(i,e,t){let n=i?-1:1,s=Jt(-.34*n,.3,-.9).normalize(),r=Jt(.05*n,-1,-.25),a=Jt().crossVectors(r,s).normalize();return r.crossVectors(s,a),i0().makeBasis(s,a,r).setPosition(Jt(e,-t,0).addScaledVector(s,-.088).addScaledVector(r,.024))}var et=null,uf=null,ff=null,o0=null,l0=()=>{try{et||=new(window.AudioContext||window.webkitAudioContext),et.state!=="running"&&et.resume()}catch{}},mf=()=>et?.state==="running";function Ni(i,e,t,n,s="bandpass",r=e,a=.004){if(!mf())return;let o=Math.floor(et.sampleRate*i),l=et.createBuffer(1,o,et.sampleRate),c=l.getChannelData(0),h=a*et.sampleRate;for(let x=0;x<o;x++)c[x]=(Math.random()*2-1)*Math.min(1,x/h)*(1-x/o)**2;let u=et.createBufferSource(),f=et.createBiquadFilter(),d=et.createGain(),g=et.currentTime;u.buffer=l,f.type=s,f.Q.value=t,f.frequency.setValueAtTime(e,g),f.frequency.exponentialRampToValueAtTime(r,g+i),d.gain.value=n,u.connect(f).connect(d).connect(et.destination),u.start()}function is(i,e,t,n=i,s="sine"){if(!mf())return;let r=et.createOscillator(),a=et.createGain(),o=et.currentTime;r.type=s,r.frequency.setValueAtTime(i,o),r.frequency.exponentialRampToValueAtTime(n,o+e),a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(t,o+Math.min(.02,e/4)),a.gain.exponentialRampToValueAtTime(1e-4,o+e),r.connect(a).connect(et.destination),r.start(),r.stop(o+e+.02)}function Fb(){let i=et.sampleRate*5,e=et.createBuffer(2,i,et.sampleRate);for(let n=0;n<2;n++){let s=e.getChannelData(n),r=0,a=0;for(let o=0;o<i;o++){let l=Math.random()*2-1;r=r*.985+l*.09,a=a*.82+l*.16;let c=o/i;s[o]=(r*.55+a*(.55+.25*Math.sin(c*44)*Math.sin(c*88+n*2)))*.5}for(let o=0;o<4e3;o++){let l=o/4e3;s[o]=s[o]*l+s[i-4e3+o]*(1-l)}}let t=et.createBufferSource();return t.buffer=e,t.loop=!0,t.loopEnd=(i-4e3)/et.sampleRate,t}function Sc(i,e=0){if(mf()){if(!uf){let t=Fb(),n=et.createGain(),s=et.createBiquadFilter();s.type="lowpass",s.frequency.value=3600,n.gain.value=0,t.connect(s).connect(n).connect(et.destination),t.start(),uf=n;let r=et.createOscillator(),a=et.createGain();r.type="triangle",a.gain.value=0,r.connect(a).connect(et.destination),r.start(),ff={o:r,h:a}}pf&&(o0||=zb(),o0.gain.setTargetAtTime(i*.011,et.currentTime,.6)),uf.gain.setTargetAtTime(i*(pf?.2:.34),et.currentTime,.4),ff.h.gain.setTargetAtTime(e*.05,et.currentTime,.04),ff.o.frequency.setTargetAtTime(520+e*620,et.currentTime,.05)}}var pf=!1,c0=i=>{pf=i==="newriver"};function zb(){let i=et.sampleRate*4,e=et.createBuffer(2,i,et.sampleRate);for(let s=0;s<2;s++){let r=e.getChannelData(s);for(let a=0;a<i;a++){let o=a/et.sampleRate,l=Math.sin(o*2*Math.PI*(4150+s*90))*Math.max(0,Math.sin(o*2*Math.PI*27))**3*(Math.sin(o*Math.PI*2*2.5)>.1?1:.12),c=Math.sin(o*2*Math.PI*5230)*Math.max(0,Math.sin(o*2*Math.PI*41))**4*(Math.sin(o*Math.PI*2*1.25+s*2)>-.2?.7:.05);r[a]=l*.6+c*.5}}let t=et.createBufferSource(),n=et.createGain();return t.buffer=e,t.loop=!0,n.gain.value=0,t.connect(n).connect(et.destination),t.start(),n}var h0=i=>{for(let e=0;e<5;e++)setTimeout(()=>is(300+Math.random()*260,.06,.09/(1+i*.12),620+Math.random()*300),e*(90+Math.random()*90))},df=4;function u0(i){if(df-=i,df>0)return;df=4+Math.random()*11;let e=2600+Math.random()*1900,t=2+Math.floor(Math.random()*4),n=.008+Math.random()*.014;for(let s=0;s<t;s++)setTimeout(()=>is(e*(.9+Math.random()*.25),.09+Math.random()*.08,n,e*(.75+Math.random()*.5)),s*(110+Math.random()*60))}var f0=()=>Ni(.5,500,.8,.22,"bandpass",1100,.15),d0=i=>Ni(.34,900,.9,.35+.4*i,"bandpass",3200,.08),ma=i=>{is(900-400*i,.07,.1+.1*i,380),Ni(.12+.25*i,1500-700*i,.7,.12+.7*i)},p0=i=>{is(420-190*i,.13,.4,130-50*i),Ni(.22+.2*i,900-350*i,.8,.45+.45*i)},m0=i=>{is(520,.08,.12/(1+i*.12),240),Ni(.14,900,1,.16/(1+i*.1))},wo=i=>{Ni(.5+.4*i,700,.5,.9+.5*i,"lowpass",300),Ni(.35,2600,.6,.4)},g0=i=>{Ni(.014,3600+Math.random()*500,3,.35+.35*i),is(1900,.012,.06,1200)},x0=()=>{Ni(.05,4200,1,1.3),is(260,.2,.35,70)},_0=()=>{Ni(.16,1400,.8,.6,"bandpass",3e3),is(150,.14,.4,80)},gf=i=>(i?[392,523,659,784,1047]:[523,659,784]).forEach((e,t)=>setTimeout(()=>is(e,.35,.13,e,"triangle"),t*95));var jt=(i=0,e=0,t=0)=>new C(i,e,t),_t=i=>document.getElementById(i),Be=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Te=(i,e,t)=>i+(e-i)*t,Vn=i=>i*i*(3-2*i),Ct=(i,e)=>1-Math.exp(-i*e),wn=()=>performance.now()/1e3,w0="fish-king",Lc=1.62,Ge={...la,casts:yo},Us={},Nc=!1,Lo=(i,e)=>Math.hypot(i-le.x,e-le.z),mr=(i,e)=>Math.atan2(i-le.x,-(e-le.z)),ga=Lc,T0=Lc,kb=()=>Be(On(le.x,le.z)+T0,1.12,Lc+.45),Ta=i=>{let e=ts(le.x,le.z);return Be(i,e<-.35?-.75:-2.1,e>.35?.75:2.1)};try{let i=JSON.parse(localStorage.getItem(w0)||"{}");i.v===2&&(Ge={...Ge,...i.S}),Us=i.bags||{},Nc=!!i.taught,i.bag?.n&&!Us.valley&&(Us.valley={...ef(),caught:i.bag.n,best:i.bag.best})}catch{}var Bo=()=>{try{localStorage.setItem(w0,JSON.stringify({v:2,S:Ge,bags:Us,taught:Nc}))}catch{}},Do=()=>Us[Xe.id]||ef(),Os=i=>{Vo||fetch("log",{method:"POST",body:JSON.stringify({river:Xe.id,...i})}).catch(()=>{})};for(let i of["pointerup","touchend","keydown"])addEventListener(i,l0,!0);var Gn=new ja({canvas:_t("c"),antialias:!0,powerPreference:"high-performance"});Gn.toneMapping=lu;Gn.toneMappingExposure=1;Gn.shadowMap.enabled=!0;Gn.shadowMap.type=ru;var fn=new $i,Gt=new Xt(56,1,.05,700);Gt.rotation.order="YXZ";var Ro=new ra(16774370,0,4,1.2);fn.add(Ro);var Pt=null,di,rs,Ra,Co,Ds,Po,pi,kn,vt,Q="load",ct=-.62,A0=0,It=0,lt=null,ne=null,Dt=null,Fs=!1,R0=0;var Df=0,dn=null,No=0,an=null,ya=0,va=0,ba=0,xf=0,pn=null;var de={p:jt(),vx:0,vz:0,drag:0,t:0,kicks:0,under:!1,len:0},_r=new Map,ei=(i,e="",t="#fff",n=2.2)=>{Dt={big:i,small:e,col:t,hold:n,t:wn()}};function Uo(){let i=Do();_t("score").innerHTML=`<b>${an.points}</b> points \xB7 <b>${an.fish.length}</b> caught<i>${an.casts?an.left?`${an.left} cast${an.left>1?"s":""} left`:"Last cast":"No limit"}${i.points?` \xB7 your best ${i.points}`:""}</i>`}function C0(){let i=an.card(),e=!1;[Us[Xe.id],e]=Nm(Do(),i),Bo(),Os({kind:"trip",...i,set:Ge}),Q="card";let t=Do(),n=s=>`<li><span>${xn[s.kind].name}${s.tier?` <em>${s.tier}</em>`:""}</span><span>${xo(s.inches)}</span><b>${s.pts}</b></li>`;_t("card").innerHTML=`<h2>${Xe.name}</h2><div class="big">${i.points}</div><p>${e&&t.trips>1?"points, your best trip here yet":e?"points on your first trip here":`points \xB7 your best here is ${t.points}`}</p><ul>${i.fish.length?i.fish.map(n).join(""):"<li><span>They were not biting. It happens to everybody.</span></li>"}</ul><p>${t.best?`Biggest ever here: ${xn[t.best.kind].name.toLowerCase()}, ${xo(t.best.inches)}, ${vu(t.best.lb)}`:""}</p><div class="row"><button data-a="again" class="go">Fish it again</button><button data-a="rivers">Another river</button></div>`,_t("card").hidden=!1,gf(e)}function Uf(){Mr.length=0,(le.x||le.z)&&Pt&&(le.x=le.z=0,Pt.face(0,0),Pt.shade(0,0),Gn.shadowMap.needsUpdate=!0,vt.moved(le)),an=new mc(Xe.id,Ge.casts),_t("card").hidden=!0,Q="aim",It=0,Uo()}var P0=i=>{location.search=i?`?river=${i}`:""};_t("card").addEventListener("click",i=>{let e=i.target.dataset.a;e==="again"?Uf():e==="rivers"&&P0("")});function I0(){lt={...Ge.help?_m(Cf(),je.push,je.miss,ct,Vt):ym({power:je.power,push:je.push,miss:je.miss,thin:je.thin},ct),t0:wn(),yaw:ct,power:je.power,tempo:je.tempo,miss:je.miss},Q="cast",R0++,pn=null,d0(Be(je.power))}function Hb(){if(lt.on!=="water"){Q="gone",Df=wn()+.9,ei(lt.on==="rock"?"On a rock":"In the bushes","pull back and go again","#ffb09c",1.6);return}zo=!1,Q="drift",an.cast(),Uo(),ya=0,Object.assign(de,{vx:0,vz:0,drag:0,t:0,under:!1,len:lt.d*1.08+.6}),de.p.set(lt.x,0,lt.z),ma(lt.splash),Pt.water.ring(lt.x,lt.z,.1+.35*lt.splash),lt.splash>.3&&pi.burst(lt.x,lt.z,.4+lt.splash*.6,24);let i=vt.land(de.p,lt.splash);if(i.length){ei("Spooked it","land the fly a little upstream of the fish, softly","#ffb09c");for(let e of i)Pt.water.ring(e.x,e.z,.5)}Os({kind:"cast",power:+lt.power.toFixed(3),tempo:+lt.tempo.toFixed(2),miss:+lt.miss.toFixed(2),d:+lt.d.toFixed(1),splash:+lt.splash.toFixed(2)})}function Vb(){if(Xe.style!=="hopper"||Q!=="drift"||de.under||wn()-y0<.55)return;y0=wn(),de.kicks++;let i=Lo(de.p.x,de.p.z)||1;Ma=1,de.p.x-=(de.p.x-le.x)/i*.1,de.p.z-=(de.p.z-le.z)/i*.1,Pt.water.ring(de.p.x,de.p.z,.28),ma(.12);let e=vt.twitch(de.p,de.kicks);e?.what==="spooked"&&(Pt.water.ring(e.fish.x,e.fish.z,.5),ei("Spooked it","two or three twitches, no more","#ffb09c"))}var y0=0,Ma=0;function Ca(){let i=vt.strike();if(!i)return Vb(),!1;if(i.what==="wait")return ei("Wait for it\u2026",Xe.style==="float"?"until the float stays under":"until it goes under","#ffe9b0",1),!1;Rc=.5;let e=i.fish;return _0(),i.what==="early"?(ei("Too soon",Xe.words.early,"#ffb09c"),Pt.water.ring(e.x,e.z,.5),Os({kind:"early",inches:e.inches}),de.drag=1,!0):(ne=new go(e,i.hold,Ge),ne.late=i.late,Q="fight",va=.45,ba=0,Dt=null,ln!==null&&(Pc={x:Hn.x,y:Hn.y}),No++,ei("Fish on!",No<3?"thumb down: pull harder \xB7 up: ease off":"","#ffd640",No<3?4:1.3),pi.burst(e.x,e.z,.7+En(e),40),Pt.water.ring(e.x,e.z,.7),wo(En(e)*.6),!0)}function L0(i){let e=ne.fish;if(Os({kind:"fight",how:i,fish:e.kind,inches:+e.inches.toFixed(1),secs:+ne.time.toFixed(1),jumps:ne.jumps,late:+ne.late.toFixed(2),hold:+ne.hold.toFixed(2),set:Ge}),i==="landed"){let t=an.land(e),n;[Us[Xe.id],n]=Lm(Do(),t),Bo(),Uo(),Q="show",dn={f:e,c:t,t:wn(),rec:n&&Do().caught>1,from:jt(ne.x,0,ne.z)},pi.burst(ne.x,ne.z,.9,50),wo(.3),gf(n),Dt=null;return}Q="gone",Df=wn()+1.5,vt.spook(e,13.9),e.x=ne.x,e.z=ne.z,i==="snapped"&&x0(),ei(i==="snapped"?"Snapped!":i==="threw"?"It got off":"Took all your line",i==="snapped"?"ease off when it runs, and when it jumps":i==="threw"?"the line went slack: keep a bend in the rod":"lean on it a little sooner","#ff8f7a",2.6)}function N0(){let i=dn.f,e=_r.get(i);Cc(i),vt.replace(i),dn=null,Q="aim",It=0,ma(.8),pn=null}function Cc(i){let e=_r.get(i);e&&(fn.remove(e),_r.delete(i),e.traverse(t=>t.material?.dispose()))}var je=new rc(innerHeight),Oo=_t("c"),ln=null,zs=null,Pc={x:0,y:0},Hn={x:0,y:0},yr=[],Gb=i=>{let e=yr.find(t=>i-t[2]<.13)||yr[yr.length-1];return[Math.hypot(Hn.x-e[0],Hn.y-e[1]),e[1]-Hn.y]};function Ic(i,e,t){if(Hn={x:i,y:e},yr.push([i,e,t]),yr.length>40&&yr.shift(),Q==="fight")return;if(Q==="drift"){let[s,r]=Gb(t),a=vt.eater;if(a?.state==="take"&&s>20){Ca();return}if(r>42&&je.state!=="back"&&je.state!=="forward"){a&&Ca(),Q==="drift"&&je.down(i,e,t);return}if(a&&Ge.help)return}if(Q!=="aim"&&Q!=="drift")return;let n=je.move(i,e,t);je.state==="aim"&&(zo=!0),je.state==="aim"&&(ct=Ta(A0+(je.o.x-i)/innerWidth*-1.1)),n==="back"&&(Q==="drift"&&D0(),f0()),n==="hit"&&Q==="aim"&&I0()}function D0(){pn={from:de.p.clone(),t:wn()},vt.lift(),Q="aim",Pt.water.ring(de.p.x,de.p.z,.15)}var bi=new Map,Mr=[],v0=new re,M0=new Ql,pt=null,on=null,Tc=0,U0=()=>{let[i,e]=[...bi.values()];return{d:Math.max(24,Math.hypot(i.x-e.x,i.y-e.y)),x:(i.x+e.x)/2,y:(i.y+e.y)/2}};function Wb(i,e){v0.set(i/innerWidth*2-1,1-e/innerHeight*2),M0.setFromCamera(v0,Gt);let{origin:t,direction:n}=M0.ray,s=n.y<-.02?t.y/-n.y*Math.hypot(n.x,n.z):18;return xu(n.x,n.z,s)}function Xb(){if(Q==="drift"&&D0(),Q!=="aim"||on||!an.left)return;let i=U0();ln=null,zs=null,je.reset(),It=0;let e=Wb(i.x,i.y);pt={d:i.d,zoom:1,to:e,yaw:Mi,fov:Sa}}function qb(){let i=pt;pt=null,i&&(i.zoom>1.22?i.to?(Mr.push({x:le.x,z:le.z,yaw:ct}),O0(i.to,mr(i.to.x,i.to.z))):ei("Too deep","pick somewhere shallower, or nearer the edge","#ffb09c",1.8):i.zoom<.8&&Mr.length&&F0())}function O0(i,e){let t={x:le.x,z:le.z},n=Math.hypot(i.x-t.x,i.z-t.z);on={from:t,to:{x:i.x,z:i.z},t:0,for:.55+n*.11,look:e,step:0},pn=null,Of()}function F0(){let i=Mr.pop();i&&Q==="aim"&&!on&&O0(i,i.yaw)}var Of=()=>{_t("undo").hidden=!(Mr.length&&Q==="aim"&&!on&&!pt&&It<.02)};_t("undo").addEventListener("click",()=>{F0(),Of()});function Yb(i){if(!on){Tc=Te(Tc,0,Ct(8,i));return}let e=on;e.t+=i;let t=Vn(Be(e.t/e.for));le.x=Te(e.from.x,e.to.x,t),le.z=Te(e.from.z,e.to.z,t),Tc=Math.sin(e.t*9.5)*.022*Math.sin(Be(e.t/e.for)*Math.PI),Pt.face(le.x,le.z),(e.step-=i)<0&&(e.step=.3,Sn(le.x,le.z,.03)&&(Pt.water.ring(le.x,le.z,.5),ma(.25+.2*Math.random()))),e.t>=e.for&&(on=null,zo=!1,ct=Ta(e.look),vt.moved(e.from),Pt.shade(le.x,le.z),Gn.shadowMap.needsUpdate=!0,ft===0&&as(1),Os({kind:"moved",x:+le.x.toFixed(1),z:+le.z.toFixed(1)}))}var Wn=null,ft=-1,Io=0,vr=!1,Ff=[["pinch","Spread two fingers to move","put them where you want to stand"],["cast","Pull down until it turns green","then flick up"],["strike","Now watch","when it goes under, tap"],["fight","Fish on! Press and hold","lower pulls harder, higher eases off"]];function as(i){i===1&&ft===0&&ei("There you go","to change your mind, tap Go back","#ffe9b0",2.2),ft=i,Io=i===1?-1.6:0,vr=!1,(i<0||i>=Ff.length)&&(ft=-1,Nc=!0,Bo()),_t("skip").hidden=ft<0}_t("skip").addEventListener("click",()=>as(-1));function Zb(i){if(ft<0){Wn.step(i,null,0,0);return}if(ft===1&&Q==="drift"&&as(2),(ft===1||ft===2)&&Q==="fight"&&(as(3),Dt=null,vr=ln===null),ft===3&&Q!=="fight"&&as(-1),ft===2&&Q==="aim"&&!pn&&(ft=1),ft<0)return;let e=ln!==null||bi.size>1||on||pt;Io=e?Math.min(Io,0):Io+i,ft===3&&ln!==null&&(vr=!1,ne?.time>5&&as(-1));let t=!e&&Io>.35&&(ft===0||ft===1?Q==="aim"&&!pn:ft===2?Q==="drift"&&de.t<5&&!vt.eater:vr)&&!(ft<0),n=Ff[Math.max(0,ft)][0],s=jt(Fo.x,0,Fo.z).project(Gt),r=n==="pinch";Wn.step(i,t?n:null,innerWidth*(r?Be(s.x*.5+.5,.22,.6):.42),innerHeight*(r?Be(.5-s.y*.5,.3,.62):.44))}Oo.addEventListener("pointerdown",i=>{if(bi.set(i.pointerId,{x:i.clientX,y:i.clientY}),bi.size===2&&!Fs&&(Q==="aim"||Q==="drift")){Xb();return}if(pt||on||bi.size>1||Fs||ln!==null||Q==="load")return;if(Q==="show"){wn()-dn.t>1.1&&N0();return}if(Q==="card"||Q==="aim"&&!an.left)return;ln=i.pointerId,Oo.setPointerCapture(ln),Hn={x:i.clientX,y:i.clientY};let e=i.timeStamp/1e3;yr=[[Hn.x,Hn.y,e]],A0=ct,Pc={...Hn},je.down(Hn.x,Hn.y,e),Q==="drift"&&vt.eater?.state==="take"&&Ca()});Oo.addEventListener("pointermove",i=>{if(bi.has(i.pointerId)&&bi.set(i.pointerId,{x:i.clientX,y:i.clientY}),pt&&bi.size>1){pt.zoom=U0().d/pt.d;return}if(i.pointerId!==ln)return;let e=i.getCoalescedEvents?.()||[];for(let t of e.length?e:[i])Ic(t.clientX,t.clientY,(t.timeStamp||i.timeStamp)/1e3)});var z0=i=>{if(bi.delete(i.pointerId),pt){qb();return}i.pointerId===ln&&(ln=null,i.type==="pointerup"&&Q==="aim"&&je.up(i.clientX,i.clientY,i.timeStamp/1e3)==="hit"&&I0(),je.state!=="done"&&je.reset())};Oo.addEventListener("pointerup",z0);Oo.addEventListener("pointercancel",z0);var vi=new Set;addEventListener("keydown",i=>{if(vi.add(i.code),!(Fs||i.repeat||Q==="load"||on)){if(i.code==="Space"||i.code==="ArrowUp")i.preventDefault();else return;if(Q==="card"){i.code==="Space"&&Uf();return}if(!(Q==="aim"&&!an.left)){if(Q==="show"){wn()-dn.t>1.1&&N0();return}if(Q==="drift"&&(vt.eater||Xe.style==="hopper"&&i.code==="ArrowUp")){Ca();return}i.code!=="Space"||Q!=="aim"&&Q!=="drift"||(zs=wn(),je.down(0,0,zs))}}});addEventListener("keyup",i=>{if(vi.delete(i.code),i.code!=="Space"||zs===null)return;let e=wn();if(zs=null,je.state!=="back"){je.reset();return}let t=je.low.y;Ic(0,t-11,e),Ic(0,t-je.full,e+.05)});var B0=[["window","How long you have to set the hook",.3,2,.05," s"],["bite","How eager the fish are",.2,1,.05,"\xD7"],["strong","How hard they fight",.5,1.6,.05,"\xD7"],["tippet","How strong the line is",.7,1.6,.05,"\xD7"]];function k0(){_t("panel").innerHTML=`<div class="row">${Object.keys(yu).map(i=>`<button data-p="${i}">${i}</button>`).join("")}</div>`+B0.map(([i,e,t,n,s,r])=>`<label>${e}<output>${Ge[i]}${r}</output><input type="range" data-k="${i}" min="${t}" max="${n}" step="${s}" value="${Ge[i]}"></label>`).join("")+`<div class="row"><button data-a="marker">Landing ring: ${Ge.marker?"on":"off"}</button><button data-a="finder">Fish finder: ${Ge.finder?"on":"off"}</button><button data-a="casts">Trip: ${Ge.casts?`${Ge.casts} casts`:"no limit"}</button></div><div class="row"><button data-a="rivers">Another river</button><button data-a="teach">Show me how</button><button data-a="reset">Default settings</button></div><div class="row"><button data-a="love" class="go">\u{1F44D} This feels good</button><button data-a="play" class="go">Fish</button></div><p style="text-align:center;margin:14px 0 0;font-size:13px"><a href="credits.txt" target="_blank" style="color:#cbbd96">Credits</a></p>`}_t("panel").addEventListener("input",i=>{let e=i.target.dataset.k;e&&(Ge[e]=+i.target.value,i.target.previousElementSibling.textContent=Ge[e]+B0.find(t=>t[0]===e)[5],Bo())});var Ac=()=>{_t("panel").hidden=!0,Fs=!1,vt.S=Ge,ne&&(ne.S=Ge)};_t("panel").addEventListener("click",i=>{let e=i.target.dataset;if(e.p)Object.assign(Ge,yu[e.p]);else if(e.a==="marker")Ge.marker=Ge.marker?0:1;else if(e.a==="rivers"){P0("");return}else if(e.a==="teach"){Ac(),Q==="aim"&&as(0);return}else if(e.a==="finder")Ge.finder=Ge.finder?0:1;else if(e.a==="casts")Ge.casts=Ge.casts?0:yo,an.casts=Ge.casts,Uo();else if(e.a==="reset")Ge={...la,casts:yo},an.casts=Ge.casts,Uo();else if(e.a==="love"){Os({kind:"feels-good",trip:an.card(),set:Ge}),ei("Saved",Vo?"kept on this phone":"Claude can see these settings"),Ac();return}else if(e.a==="play"){Ac();return}else return;Bo(),k0()});_t("gear").onclick=()=>{if(!_t("panel").hidden){Ac();return}Q==="load"||Q==="card"||(Fs=!0,ln=null,bi.clear(),pt=null,je.reset(),k0(),_t("panel").hidden=!1,Sc(0))};document.addEventListener("visibilitychange",()=>{bi.clear(),pt=null,ln=null,zs=null,je.reset(),document.hidden&&Sc(0)});var Rf=wn(),Mi=ct,_f=-.1,Sa=56,yf=.4,To=0,vf=0,gr=0,Mf=0,Rc=0,bf=0,ss=0,xa=0,Ao=null,b0=jt(),Sf=jt(),S0=jt(),dr=jt(),Di=jt(),Aa=jt(),xr=(i,e,t)=>t.set(Math.sin(i)*Math.cos(e),Math.sin(e),-Math.cos(i)*Math.cos(e)),Qn=(i,e,t)=>{let n=(e-i)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),i+n*t};function $b(i,e){let t=innerHeight>innerWidth,n=t?58:42,s=je.state==="back"||je.state==="forward";zs!==null&&Ic(0,je.full*fm(i-zs),i),(Q==="aim"||Q==="drift")&&(vi.has("ArrowLeft")||vi.has("ArrowRight"))&&(ct=Ta(ct+((vi.has("ArrowRight")?1:0)-(vi.has("ArrowLeft")?1:0))*e*.9)),Yb(e),Zb(e),Of(),Pt.step(e,i),Q==="aim"&&!an.left&&!pn&&!on&&ln===null&&(!Dt||i-Dt.t>1)&&C0(),ya>0&&(ya-=e),Ma>0&&(Ma=Math.max(0,Ma-e*4)),pi.step(e),u0(e),Sc(1,ne&&Q==="fight"?Be((ne.tension-.86)/.3):0);let r=ct,a=-.13,o=n,l=.36,c=0,h=.03;dr.copy(xr(ct,.2,Di));let u=di.tip,f=Q==="drift"?de:null;f&&(f.x=de.p.x,f.z=de.p.z);for(let{what:y,fish:_}of vt.step(e,(f&&!de.under,f))){let M=En(_),A=Lo(_.x,_.z);y==="rise"&&(Pt.water.ring(_.x,_.z,.35+.4*M),m0(A),M>.4&&pi.burst(_.x,_.z,.35,8)),y==="bubbles"&&(_.fizz=.9,h0(A)),y==="nibble"&&(ya=.3,Pt.water.ring(de.p.x,de.p.z,.22),ma(.1)),y==="refuse"&&(Pt.water.ring(_.x,_.z,.25),Os({kind:"refused",inches:_.inches})),y==="take"&&(de.under=!0,Pt.water.ring(_.x,_.z,.6+.6*M),Pt.water.ring(_.x,_.z,.4),pi.burst(_.x,_.z,.45+.5*M,16),p0(M),(Ge.help||No<4)&&ei("NOW! TAP!","","#ffd640",1.2)),y==="spit"&&(de.under=!1,de.drag=1,ei("Too late",Xe.words.late,"#ffb09c"),Os({kind:"late",inches:_.inches}))}for(let y of vt.all)y.fizz>0&&(y.fizz-=e,Math.random()<e*9&&Pt.water.ring(y.x+(Math.random()-.5)*.35,y.z+(Math.random()-.5)*.35,.09+.06*Math.random()));if(Q==="aim"&&(It=s?Cf():Math.max(0,It-e*4),l=.36+Vn(Be(It))*1.75,dr.copy(xr(ct+Math.PI,.1,Di)),h=It*.3,a=-.13+It*.015),Q==="cast"){let y=i-lt.t0;l=y<.13?.62:Te(.5,.26,Be((y-.13)/.5)),dr.copy(xr(lt.yaw,y<.1?1.6:0,Di)),h=y<.16?.5:.1,r=Qn(ct,mr(lt.x,lt.z),.5),o=Te(n,wf(lt.d,n),.35),y>lt.time&&Hb()}if(Q==="drift"){de.t+=e;let y=Fn(de.p.x,de.p.z),_=Lo(de.p.x,de.p.z),M=Xe.style==="float";if(M){let w=de.t<1?.8:.4;y.x*=w,y.z*=w}de.vx=Te(de.vx,y.x,Ct(6,e)),de.vz=Te(de.vz,y.z,Ct(6,e)),de.p.x+=de.vx*e,de.p.z+=de.vz*e,de.p.y=de.under?M?Te(de.p.y,-.32,Ct(5,e)):-.2:.004+Math.sin(i*5)*.004+.03*Math.max(0,Ma)*Math.sin((1-Ma)*Math.PI)-(M&&ya>0?.035*Math.sin((.3-ya)/.3*Math.PI)*Be(_/5,.6,2):0);let A=0;if(_>de.len){let w=de.len/Lo(de.p.x,de.p.z);w<1&&(de.p.x=le.x+(de.p.x-le.x)*w,de.p.z=le.z+(de.p.z-le.z)*w,A=1)}de.drag=Te(de.drag,A,Ct(1.5,e)),de.t>3&&de.p.z-le.z>1&&(de.drag=Math.max(de.drag,.5)),r=mr(de.p.x,de.p.z),je.state==="aim"&&(r=ct),o=wf(_,n),a=-Math.atan2(ga,_)+o*.001,l=.3,c=0,dr.copy(de.p).sub(u).normalize(),!vt.eater&&(!Sn(de.p.x,de.p.z,.03)||de.t>(M?45:26))&&(Q="aim",pn={from:de.p.clone(),t:i},vt.lift(),an.left&&ei("Cast again","","#fff",1.1))}if(Q==="fight"){let y=vi.has("Space"),_=ln!==null?Be(.45+(Hn.y-Pc.y)/je.full*.75,0,1.1):y?.95:vi.has("ArrowDown")?.6:Ge.help?.3:0;va=Te(va,_,Ct(ln!==null?14:5,e)),ba=Te(ba,ln!==null?Be((Hn.x-Pc.x)/(innerWidth*.3),-1,1):(vi.has("ArrowRight")?1:0)-(vi.has("ArrowLeft")?1:0),Ct(9,e));let M=e,A=null;for(;M>1e-5&&!A;){let R=Math.min(.008333333333333333,M);A=vr?null:ne.step(R,{press:va,side:ba}),M-=R}ne.leapt&&(ne.leapt=!1,pi.burst(ne.x,ne.z,1+ne.m,50),Pt.water.ring(ne.x,ne.z,.9),wo(ne.m*.7)),ne.splash&&(ne.splash=!1,pi.burst(ne.x,ne.z,1.1+ne.m,70),Pt.water.ring(ne.x,ne.z,1.1),Pt.water.ring(ne.x,ne.z,.7),wo(.3+ne.m*.7)),ne.effort>.6&&Math.random()<e*5&&!ne.air&&(Pt.water.ring(ne.x,ne.z,.4),pi.burst(ne.x,ne.z,.4,8)),xf+=Math.max(0,-ne.reel)*e*26+Math.max(0,ne.reel)*e*9,xf>1&&(xf%=1,g0(Be(-ne.reel/3)));let w=ne.line;r=mr(ne.x,ne.z),o=Be(wf(w,n)*1.45,30,n),a=-Math.atan2(ga-.3,w)+o*.0016+.02,l=.4+va*.2,c=ba*.75,dr.set(ne.x,Math.max(-.1,ne.y),ne.z).sub(u).normalize(),h=Be(ne.tension*.95+(ne.phase==="shake"?Math.sin(i*40)*.05:0),.03,1.2),ct=Ta(r),A&&L0(A)}if(Q==="gone"&&(l=.5,i>Df&&(Q="aim",It=0,pn=null,ne&&(ne=null))),Q==="show"&&(r=ct,a=-.12,o=n,l=-.9),pt){let y=Be(pt.zoom,.8,2.6),_=Be((y-1)/.9);o=n/y,pt.to&&(r=Qn(ct,mr(pt.to.x,pt.to.z),_),a=Te(-.13,-Math.atan2(ga,pt.to.d)+.05,_*.8))}else if(on){let y=Be(on.t/on.for);r=on.look,ct=Ta(on.look),o=n*Te(.62,1,Vn(y))}else if(Wn?.what==="pinch"&&Wn.open>0&&Wn.on>.5){let y=Wn.open,_=Fo;o=n/(1+.75*y),r=Qn(ct,mr(_.x,_.z),y*.8),a=Te(-.13,-.2,y)}let d=Ct(Q==="drift"||Q==="fight"?3.4:5,e);Mi=Qn(Mi,r,je.state==="aim"?Ct(16,e):d),_f=Te(_f,a,d),Sa=Te(Sa,o,Ct(pt?14:Q==="aim"?5:2.6,e));let g=Math.sin(i*.9)*.006;ga=Te(ga,kb(),Ct(5,e)),Gt.position.set(le.x+Math.cos(Mi)*g,ga+Tc+Math.sin(i*1.3)*.004,le.z+Math.sin(Mi)*g),Gt.rotation.set(_f,-Mi,0),Gt.fov=Sa,Gt.aspect=innerWidth/innerHeight,Gt.updateProjectionMatrix(),Gt.updateMatrixWorld(),pi.mesh.material.size=Q==="show"?.009:.035,Ro.intensity=Te(Ro.intensity,Q==="show"?Xe.look.lamp??2.2:0,Ct(6,e)),Gt.getWorldDirection(Di),Ro.position.copy(Gt.position).addScaledVector(Di,.1),Ro.position.y-=.42,yf=Te(yf,l,Ct(Q==="cast"?26:11,e)),To=Te(To,c,Ct(8,e)),vf=Te(vf,h,Ct(Q==="fight"?16:12,e));let x=Q==="fight"||Q==="show"?Mi:Qn(ct,Mi,Q==="drift"?.7:.25),p=.5543/Math.tan(Sa*.008727),m=Q==="aim"?Vn(Be(It)):0;if(gr=Te(gr,m,Ct(Q==="cast"?16:12,e)),Mf=Te(Mf,Q==="fight"?va:0,Ct(6,e)),b0.set(Te(t?.058:.15,t?.1:.2,gr)+To*.07,Te(-.192,-.05,gr)+Mf*.035+Math.sin(i*1.3)*.0015,-Te(.6,.47,gr)*p),Sf.copy(b0).applyMatrix4(Gt.matrixWorld),Rc>0&&(Rc-=e,Sf.y+=Math.sin(i*60)*.004*Rc),xr(x-.05+To,yf,S0),xr(x+Math.PI/2+To,0,Aa),di.pose(Sf,S0,dr,vf,Aa),di.visible=rs.mesh.visible=Ra.mesh.visible=Q!=="show"&&!H0(),Kb(i,e),eS(i,e),Qb(i,e,p),wa(i),Ea(i),kn.material.depthTest=!Ea.on,Ea.on||(kn.visible=!!Ge.marker&&Q==="aim"&&s&&je.back>.04),!Ea.on&&kn.visible){let y=fc(ct,zn(Cf())),_=Sn(y.x,y.z,.05);kn.position.set(y.x,.03,y.z);let M=.8+zn(je.back)*.035;kn.scale.set(M,1,M),kn.material.color.set(_?je.back>1?16752704:16773808:16734784)}}var Fo={x:0,z:0,d:8};function Ea(){let i=Wn?.what==="pinch"&&Wn.on>.5&&Wn.open>.02&&ft===0,e=pt?.to||(i?Fo:null);if(Ea.on=!!(pt||i),!Ea.on||(kn.visible=!!e,!e))return;let t=1+.08*Math.sin(wn()*6);kn.position.set(e.x,Math.max(.03,On(e.x,e.z)+.04),e.z),kn.scale.set(t,1,t),kn.material.depthTest=!1,kn.material.color.set(!pt||pt.zoom>1.22?10354570:16773808)}var Cf=()=>{let i=je.back;return Ge.help&&Ge.finder&&Vt&&Math.abs(Qn(0,Vt.yaw-ct,1))<.6?Math.min(i,(Vt.d-zn(0))/(zn(1)-zn(0))):i},H0=()=>!!Wn&&Wn.on>.35,zo=!1,Vt=null,pr=[],Ef=[];function wa(i){let e=Ge.finder&&Q==="aim"&&!on&&!pt&&ft!==0&&!Fs;if(pr=e?vt.targets():[],!(Q==="aim"&&(It>.03||pn))||Vt&&Vt.fish.state!=="hold"){let n=null,s=.6;for(let r of pr){let a=Math.abs(Qn(0,r.yaw-ct,1))+Math.abs(r.d-9)*.012;a<s&&(s=a,n=r)}!n&&Ge.help&&!zo&&(n=pr.slice().sort((r,a)=>Math.abs(Qn(0,r.yaw-ct,1))-Math.abs(Qn(0,a.yaw-ct,1)))[0]||null),Q!=="cast"&&(Vt=n)}for(e&&Ge.help&&!zo&&Vt&&ln===null&&It<.03&&(ct=Ta(Qn(ct,Vt.yaw,.045))),pr=pr.filter(n=>n.fish===Vt?.fish||Math.abs(Qn(0,n.yaw-Mi,1))<1).sort((n,s)=>(s.fish===Vt?.fish)-(n.fish===Vt?.fish)||n.d-s.d).slice(0,5);Ef.length<5;){let n=new Ft,s=(r,a,o)=>{let l=new Ye(new ir(r,a,48).rotateX(-Math.PI/2),new Kt({transparent:!0,opacity:o,depthWrite:!1,toneMapped:!1}));l.renderOrder=9,n.add(l)};s(0,.16,.9),s(.42,.56,.85),s(.86,.96,.6),fn.add(n),Ef.push(n)}let t=Vt&&It>.03&&Math.abs(zn(It)-Vt.d)<1.6&&Math.abs(Qn(0,Vt.yaw-ct,1))*Vt.d<2.4;wa.good=t,Ef.forEach((n,s)=>{let r=pr[s];if(n.visible=!!r,!r)return;let a=r.fish===Vt?.fish,o=a?1+.1*Math.sin(i*5):.55;n.position.set(r.x,.035,r.z),n.scale.set(o,1,o),n.children.forEach(l=>{l.material.color.set(a?t?7208794:16766528:16777215)})})}var wf=(i,e)=>Be(2*Math.atan(3.1/Math.max(1,i))*57.3,25,e),fi=72,_a=jt();function Kb(i,e){let t=di.tip,n=rs.pts,s=de.p,r=!1;if(Q==="aim"||Q==="gone"){let o=Vn(Be(It*1.25)),l=ct;if(Di.copy(t).add(xr(l+Math.PI,.16-.1*o,Aa).multiplyScalar(1+It*7)),_a.set(t.x+Math.sin(i*1.7)*.03,t.y-.75,t.z+Math.cos(i*1.3)*.03),_a.lerp(Di,o),pn){let c=Be((i-pn.t)/.42),h=Vn(c);s.set(Te(pn.from.x,_a.x,h),Te(pn.from.y,_a.y,h)+Math.sin(c*Math.PI)*1.3,Te(pn.from.z,_a.z,h)),c>=1&&(pn=null)}else s.lerp(_a,Ct(Q==="gone"?3:13,e));for(let c=0;c<fi;c++){let h=c/(fi-1);n[c].lerpVectors(t,s,h),n[c].y+=Math.sin(h*Math.PI)*(.06+.5*o*It)-(pn?Math.sin(h*Math.PI)*.25:0)}}else if(Q==="cast"){let o=Be((i-lt.t0)/lt.time),l=Be((o-.06)/.72),c=lt.d*(1-(1-l)**1.7),h=Vn(Be((o-.62)/.38)),u=mr(lt.x,lt.z),f=Te(.8,.1,l)*(l>0?1:.4),d=Te(-lt.d*.45,lt.d,l**1.35),g=Math.sin(u),x=-Math.cos(u),p=Lo(t.x,t.z),m=t.y+.35,y=Te(t.y,m,.7);for(let _=0;_<fi;_++){let M=_/(fi-1),A,w;if(M<.55){let U=M/.55;A=Te(p,Math.max(p,c),U),w=Te(t.y,m,Math.sin(U*1.57)*.7)-Math.sin(U*Math.PI)*.12}else if(M<.75){let U=(M-.55)/.2*Math.PI;A=Math.max(p,c)+Math.sin(U)*f,w=Te(t.y,m,.7)+f-Math.cos(U)*f}else{let U=(M-.75)/.25;A=Te(Math.max(p,c),Math.min(d,Math.max(p,c)+.3),U),w=Te(t.y,m,.7)+2*f+Math.sin(U*9-i*20)*.03*(1-l)}let R=M<.3?Te(t.y,.012,(M/.3)**.7):.012;if(n[_].set(Te(t.x,le.x+g*A,Be(M*6)),Te(w,R,h*Be(.25+M*1.4)),Te(t.z,le.z+x*A,Be(M*6))),M>=.55){let U=Math.max(0,w-y)*.85*(1-h);n[_].x-=x*U,n[_].z+=g*U}}s.copy(n[fi-1])}else if(Q==="drift"){let o=Math.hypot(s.x-t.x,s.z-t.z),l=Be((de.len-o)/9),c=.55;for(let h=0;h<fi;h++){let u=h/(fi-1),f=Math.sin(u*Math.PI)*l;n[h].set(Te(t.x,s.x,u)+Math.sin(u*9+i)*.05*l,u<c?Te(t.y,.012,1-(1-u/c)**1.8):.012,Te(t.z,s.z,u)+f*.6)}de.under&&(n[fi-1].y=Math.min(n[fi-1].y,de.p.y))}else if(Q==="fight"){let o=ne.y>0?ne.y:-.16;s.set(ne.x,o,ne.z);let l=Be(1-ne.tension*4)*1.1;Di.copy(t).sub(s);let c=Be(ne.tension)*.012;for(let h=0;h<fi;h++){let u=h/(fi-1),f=Math.sin(u*Math.PI);n[h].lerpVectors(t,s,u),n[h].y=Math.max(u>.96?-.2:.01,n[h].y-f*l+Math.sin(i*90+u*30)*c*f)}r=!0}rs.u.lead.value=Q==="cast"?.8:Math.max(.45,1-2.7/Math.max(1,t.distanceTo(s))),rs.update(),Po.visible=!r&&(!de.under||Xe.style==="float")&&Q!=="show"&&Q!=="card",(Q==="aim"||Q==="gone"||Q==="cast")&&(de.under=!1);let a=Gt.position.distanceTo(s);Po.position.copy(s),Po.scale.setScalar(Be(.9+a*Sa*.0062,1,7)),Po.rotation.y=-Mi+.6+Math.sin(i*.8)*.3}var Jb=jt(-.052,-.236,-.55),jb=jt(-.085,-.315,-.47),V0=64;function Qb(i,e,t){let n=Gt.matrixWorld,s=(E,D,k)=>jt(E,D,k).transformDirection(n);if(Q==="show"&&dn){let E=_r.get(dn.f),D=dn.f.inches*.0254,k=Vn(Be((i-dn.t-.05)/.55));if(!E)return;let J=new Ee().compose(E.position,Pf.copy(E.quaternion).multiply(If.setFromAxisAngle(G0,-Math.PI/2)),jt(1,1,1)),I=0;for(let[O,H]of[[Ds,-Math.max(.055,D*.2)],[Co,Math.max(.06,D*.24)]]){O.pose(yi.hold);let K=a0(O.left,H,D*E.drop[O.left?0:1]).premultiply(J);K.elements[13]-=I,O.place(K,s(O.left?-.22:.22,-.8,.5)),O.visible=!0}ss=0,Ao=null;return}if(H0()){Co.visible=Ds.visible=!1;return}let r=gr;t0(Co,di,s(Te(.52,.42,r),Te(-.55,-.8,r),Te(.62,.3,r)));let a=Q==="fight"?ne:null,o=a?a.reel:0,l=a&&o>.02&&!a.air?1:a&&o>-.12&&!a.air?ss:0;ss=Te(ss,l,Ct(l?9:14,e)),bf-=Be(o/.04,-60,13)*e*(o>0?ss:1),di.spool.rotation.x=bf;let c=Q==="drift"&&!de.under&&de.t>.7;xa+=e*(c?.62:0),!c&&xa%1>.02&&(xa=Math.min(Math.ceil(xa),xa+e*2));let h=xa%1,u=h<.55?Vn(h/.55):1-Vn((h-.55)/.45),f=jt().lerpVectors(Jb,jb,Be(u+gr*.9));innerWidth>innerHeight&&(f.x+=.07),a&&f.set(f.x-.045,f.y-.03,f.z+.03),f.z*=t;let d=r0(f);Ao=Ao?hf(Ao,d,Ct(16,e)):d;let g=Ao.clone().premultiply(n),x=ss>.004?hf(g,s0(bf).premultiply(di.frame),Vn(Be(ss))):g;Ds.pose(yi.pinch),Ds.place(x,s(-.5,-.62,.6)),Co.visible=Ds.visible=!0;let p=Ra.pts,m=di.point(.002,jn.y+.037,jn.z-.012),y=Ds.tip("index").lerp(Ds.tip("thumb"),.5),_=di.point(.013,.128,.0215),M=14,A=14,w=[_,...di.guides,di.tip],R=V0-M-A,U=jt().lerpVectors(m,_,.5).lerp(y,1-Vn(Be(ss*1.4))),S=(a?.02:.075)*(1-ss)+.002;for(let E=0;E<M;E++){let D=E/M;p[E].lerpVectors(m,U,D),p[E].y-=Math.sin(D*Math.PI)*S}for(let E=0;E<A;E++){let D=E/A;p[M+E].lerpVectors(U,_,D),p[M+E].y-=Math.sin(D*Math.PI)*(a?.001:.004+.02*u*0)}for(let E=0;E<R;E++){let D=E/(R-1)*(w.length-1),k=Math.min(w.length-2,Math.floor(D));p[M+A+E].lerpVectors(w[k],w[k+1],D-k)}Ra.update()}var Pf=new wt,If=new wt,G0=jt(0,1,0);function eS(i,e){for(let t of vt.all){let n=_r.get(t);if(n||(n=xn[t.kind].cat?Ym(t.kind):Gm(t.kind),n.scale.setScalar(t.inches*.0254),fn.add(n),_r.set(t,n),n.rotation.order="YXZ",n.rotation.y=0,n.head=0),dn?.f===t){let l=Vn(Be((i-dn.t)/.6)),c=t.inches*.0254,h=Gt.aspect,u=2*Math.tan(Gt.fov*.00873)*h*(h>1?.5:1),f=c/(u*Te(.62,.9,En(t))),d=Math.min(f,Te(1.12,1.5,En(t))),g=Math.acos(Be(d/f,.42,1));Gt.getWorldDirection(Di),Aa.copy(Gt.position).addScaledVector(Di,Math.max(.34,d)),Aa.y-=.02,n.position.copy(Aa),n.position.y-=(1-l)*.6*Math.max(.5,d),Pf.setFromAxisAngle(G0,Math.PI/2+g+Math.sin(i*.7)*(g?.12:.32)),g&&n.position.addScaledVector(xr(Mi+Math.PI/2,0,dr),c*.13*Math.sin(g)),n.quaternion.copy(Gt.quaternion).multiply(Pf),If.setFromAxisAngle(jt(0,0,1),Math.sin(i*.9)*.1),n.quaternion.multiply(If),n.swim.amp=.012,n.swim.bend=Math.sin(i*1.1)*.12,n.swim.phase+=e*3,n.visible=!0,Math.random()<e*9&&pi.burst(n.position.x,n.position.z,.05,1,n.position.y-.03);continue}if(n.visible=t.state!=="away",!n.visible)continue;let s,r,a=.028,o=6;if(ne?.fish===t&&Q==="fight"){t.x=ne.x,t.z=ne.z,s=ne.hx,r=ne.hz,ne.effort<.3&&(s=Te(s,le.x-t.x,.5),r=Te(r,le.z-t.z,.5)),a=.03+.07*ne.effort,o=8+16*ne.effort;let l=ne.air?ne.y:-.13-.12*ne.effort-.1*ne.left;n.position.set(t.x,ne.air?l:Te(n.position.y,l,Ct(8,e)),t.z),n.rotation.x=Te(n.rotation.x,ne.air?Be(ne.vy*.42,-1.1,1.2):0,Ct(12,e)),n.rotation.z=Te(n.rotation.z,ne.air?Math.sin(i*13)*.9:(1-ne.left)*.7*(1-ne.effort),Ct(9,e)),n.swim.bend=ne.air?Math.sin(i*17)*.9:0}else{let l=Fn(t.x,t.z);s=-l.x,r=-l.z,t.state==="look"&&(s+=(de.p.x-t.x)*3,r+=(de.p.z-t.z)*3,a=.05,o=12),t.state==="spook"&&(a=.08,o=24),t.state==="take"&&(s=.7,a=.05);let c=t.inches*.0254;n.position.set(t.x+Math.sin(i*.6+t.seed)*.05,Math.min(t.y,-c*.04),t.z+Math.sin(i*.4+t.seed*2)*.06),n.rotation.x=Te(n.rotation.x,t.y>-.12&&t.state!=="hold"?.35:0,Ct(6,e)),n.rotation.z=0,n.swim.bend=0}n.head=Qn(n.head,Math.atan2(-s,-r),Ct(t.state==="hold"?3:9,e)),n.rotation.y=n.head,n.swim.phase+=e*o,n.swim.amp=Te(n.swim.amp,a,Ct(6,e))}for(let t of _r.keys())vt.all.includes(t)||Cc(t)}var Lf=_t("hud"),Ie=Lf.getContext("2d"),E0=55,tS=305,Ec=i=>(E0+(tS-E0)*i)*Math.PI/180,W0="-apple-system,system-ui,sans-serif",qt=(i,e,t,n,s,r=800)=>{Ie.font=`${r} ${n}px ${W0}`,Ie.lineJoin="round",Ie.lineWidth=Math.max(3,n*.13),Ie.strokeStyle="rgba(0,0,0,.6)",Ie.strokeText(i,e,t),Ie.fillStyle=s,Ie.fillText(i,e,t)},Tf=(i,e,t,n,s)=>{Ie.font=`650 ${n}px ${W0}`;let r=[""];for(let a of i.split(" ")){let o=r[r.length-1];o&&Ie.measureText(`${o} ${a}`).width>innerWidth-40?r.push(a):r[r.length-1]=o?`${o} ${a}`:a}r.forEach((a,o)=>qt(a,e,t+o*n*1.3,n,s,650))};function nS(i){let e=innerWidth,t=innerHeight,n=Math.min(3,devicePixelRatio||1);if(Ie.setTransform(n,0,0,n,0,0),Ie.clearRect(0,0,e,t),Fs||Q==="load")return;Ie.textAlign="center";let s=Math.min(e*.1,46),r=e-s-26,a=t*.4,o=(c,h,u,f,d)=>{Ie.beginPath(),Ie.arc(r,a,u,Ec(c),Ec(h)),Ie.lineWidth=f,Ie.strokeStyle=d,Ie.stroke()},l=c=>{let h=Ec(Be(c));Ie.beginPath(),Ie.moveTo(r+Math.cos(h)*(s-13),a+Math.sin(h)*(s-13)),Ie.lineTo(r+Math.cos(h)*(s+9),a+Math.sin(h)*(s+9)),Ie.lineWidth=4,Ie.lineCap="round",Ie.strokeStyle="#fff",Ie.stroke(),Ie.lineCap="butt"};if(Q==="aim"&&It>.02){let c=ac.max;for(let h=0;h<28;h++){let u=(h+.5)/28*c;o(h/28+.006,(h+1)/28-.006,s-9,9,u<=It?u>1?"#ef5a4c":`hsl(${105-u*60},78%,54%)`:"rgba(255,255,255,.18)")}l(It/c),qt(`${Math.round(zn(It)*3.281)} ft`,r,a+6,16,"#fff")}if(Q==="fight"){let c=ne.tension,h=1.3;for(let u=0;u<28;u++){let f=(u+.5)/28*h;o(u/28+.006,(u+1)/28-.006,s-9,9,f<=c?f>1?"#ff4b3a":f>.88?"#ffb52e":f<.12?"#8fb7d8":"#62d26a":"rgba(255,255,255,.18)")}o(1/h,1,s+2,5,`rgba(255,75,58,${.5+.5*ne.strain})`),l(c/h),qt(`${Math.round(ne.line*3.281)} ft`,r,a+6,16,"#fff"),ne.strain>.12?(Ie.globalAlpha=.5+.5*Math.sin(i*24),qt("EASE OFF",r-4,a+s+26,15,"#ff6b58"),Ie.globalAlpha=1):ne.loose>.15&&qt("SLACK",r,a+s+26,15,"#9fd0ff"),vr||(ne.phase==="sulk"&&Math.abs(ba)<.35?qt("Dug in on the bottom: pull sideways",e/2,t*.56,17,"#ffe08a",700):ne.bolt&&ne.phase==="run"&&ne.effort>.5?qt("Off downstream! Let it go, then lean back",e/2,t*.56,17,"#ffe08a",700):ln===null&&!vi.has("Space")&&ne.time>1&&qt("Hold to put a bend in the rod",e/2,t*.62,18,"#fff",700))}for(let c of pr){let h=jt(c.fish.x,0,c.fish.z).project(Gt),u=c.fish===Vt?.fish;if(h.z>1)continue;let f=(h.x*.5+.5)*e,d=Be(f,34,e-34),g=(.5-h.y*.5)*t-(u?34:22)+Math.sin(i*3+c.d)*3;if(!u&&d!==f)continue;let x=.75+.6*En(c.fish),p=(u?15:9)*x;Ie.save(),Ie.translate(d,g),d!==f&&Ie.scale(f<d?-1:1,1),Ie.beginPath(),Ie.ellipse(0,0,p,p*.46,0,0,7),Ie.moveTo(-p*.8,0),Ie.lineTo(-p*1.55,-p*.5),Ie.lineTo(-p*1.55,p*.5),Ie.closePath(),Ie.lineWidth=4,Ie.strokeStyle="rgba(0,0,0,.55)",Ie.stroke(),Ie.fillStyle=u?wa.good?"#6dff5a":"#ffd640":"#ffffffd0",Ie.fill(),Ie.restore(),u&&qt(`${Math.round(c.d*3.281)} ft`,d,g-p*.46-8,15,"#fff")}if(Q==="aim"&&It>.02&&Vt&&Ge.finder){let c=Ec(Be((Vt.d-zn(0))/(zn(1)-zn(0))/ac.max));Ie.beginPath(),Ie.moveTo(r+Math.cos(c)*(s-16),a+Math.sin(c)*(s-16)),Ie.lineTo(r+Math.cos(c)*(s+13),a+Math.sin(c)*(s+13)),Ie.lineWidth=6,Ie.strokeStyle=wa.good?"#6dff5a":"#ffd640",Ie.stroke(),Ge.help&&qt(wa.good?"Now flick up!":zn(It)<Vt.d?"Pull further down":"Turn to face the target",e/2,t*.24,22,wa.good?"#9dff8a":"#fff")}if(pt){qt(pt.to?pt.zoom>1.22?"Let go to wade over":pt.zoom<.8&&Mr.length?"Let go to go back":"Spread to move there":"Too deep there",e/2,t*.24,24,pt.to&&pt.zoom>1.22?"#b9ffa8":"#fff");return}if(!on){if(ft>=0&&!(Dt&&i-Dt.t<Dt.hold)&&(ft!==1||It<.02)&&!(ft===2&&(vt.eater||de.t>5||Q!=="drift"))&&!(ft===3&&!vr)&&!pn&&Q!=="cast"){let[,c,h]=Ff[ft];if(qt(c,e/2,t*.17,Math.min(27,e*.066),"#ffd640"),Tf(ft===2&&Xe.style==="hopper"?"small flick: it twitches. Goes under: tap!":h,e/2,t*.17+28,16,"#fff"),ft<2)return}if(ft<0&&Q==="aim"&&It<.02&&R0<3&&!(Dt&&i-Dt.t<Dt.hold)){let c=Ge.finder?.18:.6;qt("Pull down, then flick up",e/2,t*c,20,"#fff",700),Tf(Ge.finder?"drag sideways to face a yellow target, then pull until it turns green":`drag sideways to look round \xB7 spread two fingers to move \xB7 ${Xe.words.aim}`,e/2,t*c+26,15,"#fff")}if(ft<0&&Q==="drift"&&No<2&&!vt.eater&&!(Dt&&i-Dt.t<Dt.hold)&&qt(Xe.words.wait,e/2,t*.64,17,"#fff",650),Q==="show"){let c=dn.f,h=Vn(Be((i-dn.t-.35)/.35));Ie.globalAlpha=h;let u=t*.7;qt(xn[c.kind].name,e/2,u,26,"#ffe9b0"),qt(xo(c.inches),e/2,u+50,46,"#fff"),qt(`${vu(c.lb)} \xB7 ${dn.c.pts} points`,e/2,u+82,22,"#fff",700),dn.c.tier&&qt(dn.c.tier.toUpperCase(),e/2,t*.33,34,"#ffd640"),dn.rec&&qt("YOUR BIGGEST YET",e/2,t*.27,24,"#ffd640"),i-dn.t>1.4&&qt("tap to let it go",e/2,u+114,15,"#ffffffcc",600),Ie.globalAlpha=1}if(Dt&&i-Dt.t<Dt.hold&&Q!=="show"){let c=Be((i-Dt.t)/.12),h=Math.min(52,e*.125),u=t*.23;Ie.globalAlpha=Be((Dt.hold-(i-Dt.t))/.4),qt(Dt.big,e/2,u,h*(1.3-.3*c),Dt.col),Dt.small&&Tf(Dt.small,e/2,u+30,16,"#fff"),Ie.globalAlpha=1}}}var Nf=2,Af=0,wc=0,iS=i=>{document.hidden||i>.4||(wc+=i,i>1/48&&(Af+=i),wc>2.5&&(Af/wc>.4&&Nf>1.2&&(Nf-=.25,zf()),wc=Af=0))};function zf(){let i=Math.min(Nf,devicePixelRatio||1);Gn.setPixelRatio(i),Gn.setSize(innerWidth,innerHeight,!1);let e=Math.min(3,devicePixelRatio||1);Lf.width=innerWidth*e,Lf.height=innerHeight*e,je.setHeight(innerHeight),rs&&(rs.u.res.value.set(innerWidth*i,innerHeight*i),rs.u.px.value=1.6*i,Ra.u.res.value.copy(rs.u.res.value),Ra.u.px.value=1.2*i)}addEventListener("resize",zf);function X0(){requestAnimationFrame(X0);let i=wn(),e=i-Rf,t=Math.min(.05,e);Rf=i,iS(e),Fs||$b(i,t),Gn.render(fn,Gt),Wn?.render(),nS(i)}function sS(){let i=new URLSearchParams(location.search).get("river");return sr[i]?i:(_t("load").hidden=!0,_t("rivers").hidden=!1,_t("rivers").innerHTML=`<h1>Fish King</h1><p>Pick a river</p>${Object.values(sr).map(e=>{let t=Us[e.id];return`<button data-river="${e.id}" style="background-image:linear-gradient(#0000 35%,#000b),url(assets/cards/${e.id}.jpg)"><b>${e.name}</b><span>${e.where}</span><span>${e.fish}</span><i>${t?.caught?`${t.points?`Best trip ${t.points} points \xB7 `:""}biggest ${xo(t.best.inches)}`:"Not fished yet"}</i></button>`}).join("")}`,new Promise(e=>{_t("rivers").onclick=t=>{let n=t.target.closest("[data-river]")?.dataset.river;n&&(_t("rivers").hidden=!0,_t("load").hidden=!1,history.replaceState(null,"",`?river=${n}`),e(n))}}))}(async()=>{let i=Cm();dm(await sS()),await new Promise(e=>setTimeout(e,30)),c0(Xe.id),[Pt]=await Promise.all([Hm(Gn,fn),i]),Gn.shadowMap.autoUpdate=!1,Gn.shadowMap.needsUpdate=!0,di=new Mc(fn,Xe.look.rod),rs=new So(fn,fi,Xe.look.line,.0017,1.7,.8),Ra=new So(fn,V0,Xe.look.line,.0015,1.3),Co=new lr(fn,!1),Ds=new lr(fn,!0),Po=Xe.style==="float"?jm(fn):Xe.style==="hopper"?Jm(fn):Km(fn),pi=new bc(fn),vt=new uc(Ge),kn=new Ye(new ir(.42,.5,48).rotateX(-Math.PI/2),new Kt({transparent:!0,opacity:.8,depthWrite:!1})),kn.renderOrder=9,fn.add(kn),T0=Lc-On(0,0),Wn=new pc(Gn,fn.environment);{let e=null;for(let t=-1.1;t<.1;t+=.1){let n=xu(Math.sin(t),-Math.cos(t),8);n&&(!e||n.d>e.d+.3)&&(e=n)}Object.assign(Fo,e)}zf(),Uf(),!Nc&&!new URLSearchParams(location.search).has("taught")&&as(0),Rf=wn(),_t("load").remove(),X0()})().catch(i=>{console.error(i),_t("load").hidden=!1,_t("load").textContent="It would not load. Try again?"});window.fishing={S:Ge,V:jt,R:()=>Xe,RIVERS:sr,finish:C0,scene:fn,cam:Gt,renderer:Gn,fly:de,get phase(){return Q},get school(){return vt},get fight(){return ne},get world(){return Pt},set yaw(i){ct=i},get yaw(){return ct},get trip(){return an},stand:le,been:Mr,get lesson(){return ft},teach:as,get coach(){return Wn},get aimed(){return Vt},get walking(){return!!on},strike:Ca,set press(i){this._p=i},hold(i,e){let t=vt.all[0];Cc(t),Object.assign(t,{kind:i,inches:e,lb:e**3/xn[i].den,state:"hooked"}),ne=new go(t,1,Ge),ne.late=.3,ne.x=Te(le.x,ne.x,.2),ne.z=Te(le.z,ne.z,.2),Q="fight",L0("landed")},hook(i,e){let t=vt.all[i];e&&(t.inches=e,Cc(t)),t.state="take",t.took=.3,vt.eater=t,Q="drift",Ca()}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
