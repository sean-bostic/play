(()=>{var Iu=/\/[^/]+-lab\//.test(location.pathname);if(Iu)for(let i of["getItem","setItem","removeItem"]){let t=Storage.prototype[i];Storage.prototype[i]=function(e,...n){return t.call(this,`lab:${e}`,...n)}}var ml="160";var Lu=0,Kl=1,Du=2;var Ch=1,gl=2,zn=3,Qn=0,Pe=1,we=2;var Zn=0,ji=1,Lr=2,Zl=3,Jl=4,Uu=5,gi=100,zu=101,Nu=102,jl=103,Ql=104,Fu=200,Ou=201,Bu=202,ku=203,wa=204,ba=205,Hu=206,Gu=207,Vu=208,Wu=209,Xu=210,qu=211,Yu=212,$u=213,Ku=214,Zu=0,Ju=1,ju=2,Dr=3,Qu=4,td=5,ed=6,nd=7,Ph=0,id=1,sd=2,Jn=0,rd=1,od=2,ad=3,xl=4,ld=5,cd=6;var Ih=300,es=301,ns=302,Ls=303,Ea=304,ho=306,Sn=1e3,nn=1001,Sa=1002,De=1003,tc=1004;var ko=1005;var xe=1006,hd=1007;var is=1008;var jn=1009,ud=1010,dd=1011,_l=1012,Lh=1013,Kn=1014,dn=1015,Tn=1016,Dh=1017,Uh=1018,_i=1020,fd=1021,sn=1023,pd=1024,md=1025,yi=1026,ss=1027,gd=1028,zh=1029,xd=1030,Nh=1031,Fh=1033,Ho=33776,Go=33777,Vo=33778,Wo=33779,ec=35840,nc=35841,ic=35842,sc=35843,Oh=36196,rc=37492,oc=37496,ac=37808,lc=37809,cc=37810,hc=37811,uc=37812,dc=37813,fc=37814,pc=37815,mc=37816,gc=37817,xc=37818,_c=37819,yc=37820,vc=37821,Xo=36492,Mc=36494,wc=36495,_d=36283,bc=36284,Ec=36285,Sc=36286;var Ur=2300,zr=2301,qo=2302,Tc=2400,Ac=2401,Rc=2402;var Bh=3e3,vi=3001,yd=3200,vd=3201,kh=0,Md=1,un="",le="srgb",yn="srgb-linear",yl="display-p3",uo="display-p3-linear",Nr="linear",re="srgb",Fr="rec709",Or="p3";var Ii=7680;var Cc=519,wd=512,bd=513,Ed=514,Hh=515,Sd=516,Td=517,Ad=518,Rd=519,Pc=35044,qs=35048;var Ic="300 es",Ta=1035,On=2e3,Br=2001,ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yo=Math.PI/180,Aa=180/Math.PI;function ds(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function Cd(i,t){return(i%t+t)%t}function $o(i,t,e){return(1-e)*i+e*t}function Lc(i){return(i&i-1)===0&&i!==0}function Ra(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var at=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],_=s[4],y=s[7],P=s[2],R=s[5],T=s[8];return r[0]=o*x+a*v+l*P,r[3]=o*m+a*_+l*R,r[6]=o*p+a*y+l*T,r[1]=c*x+h*v+u*P,r[4]=c*m+h*_+u*R,r[7]=c*p+h*y+u*T,r[2]=d*x+f*v+g*P,r[5]=d*m+f*_+g*R,r[8]=d*p+f*y+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ko.makeScale(t,e)),this}rotate(t){return this.premultiply(Ko.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ko.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ko=new $t;function Gh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pd(){let i=Ds("canvas");return i.style.display="block",i}var Dc={};function As(i){i in Dc||(Dc[i]=!0,console.warn(i))}var Uc=new $t().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),zc=new $t().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),nr={[yn]:{transfer:Nr,primaries:Fr,toReference:i=>i,fromReference:i=>i},[le]:{transfer:re,primaries:Fr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[uo]:{transfer:Nr,primaries:Or,toReference:i=>i.applyMatrix3(zc),fromReference:i=>i.applyMatrix3(Uc)},[yl]:{transfer:re,primaries:Or,toReference:i=>i.convertSRGBToLinear().applyMatrix3(zc),fromReference:i=>i.applyMatrix3(Uc).convertLinearToSRGB()}},Id=new Set([yn,uo]),ee={enabled:!0,_workingColorSpace:yn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Id.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=nr[t].toReference,s=nr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return nr[i].primaries},getTransfer:function(i){return i===un?Nr:nr[i].transfer}};function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Li,kr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Li===void 0&&(Li=Ds("canvas")),Li.width=t.width,Li.height=t.height;let n=Li.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Li}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ds("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qi(e[n]/255)*255):e[n]=Qi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ld=0,Hr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=ds(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jo(s[o].image)):r.push(Jo(s[o]))}else r=Jo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Jo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dd=0,Ye=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=nn,s=nn,r=xe,o=is,a=sn,l=jn,c=i.DEFAULT_ANISOTROPY,h=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=ds(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(As("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===vi?le:un),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sn:t.x=t.x-Math.floor(t.x);break;case nn:t.x=t.x<0?0:1;break;case Sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sn:t.y=t.y-Math.floor(t.y);break;case nn:t.y=t.y<0?0:1;break;case Sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return As("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===le?vi:Bh}set encoding(t){As("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===vi?le:un}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Ih;Ye.DEFAULT_ANISOTROPY=1;var Ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(f+1)/2,P=(p+1)/2,R=(h+d)/4,T=(u+x)/4,L=(g+m)/4;return _>y&&_>P?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=R/n,r=T/n):y>P?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=R/s,r=L/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=T/r,s=L/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ca=class extends ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(As("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===vi?le:un),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ye(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Hr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Ca{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Gr=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pa=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ie=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let P=Math.sqrt(_),R=Math.atan2(P,p*v);m=Math.sin(m*R)/P,a=Math.sin(a*R)/P}let y=a*v;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jo.copy(this).projectOnVector(t),this.sub(jo)}reflect(t){return this.sub(jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jo=new C,Nc=new Ie,ke=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ir.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)),ir.applyMatrix4(t.matrixWorld),this.union(ir)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ms),sr.subVectors(this.max,Ms),Di.subVectors(t.a,Ms),Ui.subVectors(t.b,Ms),zi.subVectors(t.c,Ms),Wn.subVectors(Ui,Di),Xn.subVectors(zi,Ui),ui.subVectors(Di,zi);let e=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-ui.z,ui.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,ui.z,0,-ui.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-ui.y,ui.x,0];return!Qo(e,Di,Ui,zi,sr)||(e=[1,0,0,0,1,0,0,0,1],!Qo(e,Di,Ui,zi,sr))?!1:(rr.crossVectors(Wn,Xn),e=[rr.x,rr.y,rr.z],Qo(e,Di,Ui,zi,sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Cn=[new C,new C,new C,new C,new C,new C,new C,new C],gn=new C,ir=new ke,Di=new C,Ui=new C,zi=new C,Wn=new C,Xn=new C,ui=new C,Ms=new C,sr=new C,rr=new C,di=new C;function Qo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){di.fromArray(i,r);let a=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=t.dot(di),c=e.dot(di),h=n.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ud=new ke,ws=new C,ta=new C,vn=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ud.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ws.subVectors(t,this.center);let e=ws.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ws,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ta.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ws.copy(t.center).add(ta)),this.expandByPoint(ws.copy(t.center).sub(ta))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pn=new C,ea=new C,or=new C,qn=new C,na=new C,ar=new C,ia=new C,Mi=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ea.copy(t).add(e).multiplyScalar(.5),or.copy(e).sub(t).normalize(),qn.copy(this.origin).sub(ea);let r=t.distanceTo(e)*.5,o=-this.direction.dot(or),a=qn.dot(this.direction),l=-qn.dot(or),c=qn.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ea).addScaledVector(or,d),f}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);let n=Pn.dot(this.direction),s=Pn.dot(Pn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,s,r){na.subVectors(e,t),ar.subVectors(n,t),ia.crossVectors(na,ar);let o=this.direction.dot(ia),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qn.subVectors(this.origin,t);let l=a*this.direction.dot(ar.crossVectors(qn,ar));if(l<0)return null;let c=a*this.direction.dot(na.cross(qn));if(c<0||l+c>o)return null;let h=-a*qn.dot(ia);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ni.setFromMatrixColumn(t,0).length(),r=1/Ni.setFromMatrixColumn(t,1).length(),o=1/Ni.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zd,t,Nd)}lookAt(t,e,n){let s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Yn.crossVectors(n,tn),Yn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Yn.crossVectors(n,tn)),Yn.normalize(),lr.crossVectors(tn,Yn),s[0]=Yn.x,s[4]=lr.x,s[8]=tn.x,s[1]=Yn.y,s[5]=lr.y,s[9]=tn.y,s[2]=Yn.z,s[6]=lr.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],_=n[7],y=n[11],P=n[15],R=s[0],T=s[4],L=s[8],M=s[12],b=s[1],U=s[5],H=s[9],K=s[13],I=s[2],z=s[6],B=s[10],J=s[14],Z=s[3],Y=s[7],j=s[11],nt=s[15];return r[0]=o*R+a*b+l*I+c*Z,r[4]=o*T+a*U+l*z+c*Y,r[8]=o*L+a*H+l*B+c*j,r[12]=o*M+a*K+l*J+c*nt,r[1]=h*R+u*b+d*I+f*Z,r[5]=h*T+u*U+d*z+f*Y,r[9]=h*L+u*H+d*B+f*j,r[13]=h*M+u*K+d*J+f*nt,r[2]=g*R+x*b+m*I+p*Z,r[6]=g*T+x*U+m*z+p*Y,r[10]=g*L+x*H+m*B+p*j,r[14]=g*M+x*K+m*J+p*nt,r[3]=v*R+_*b+y*I+P*Z,r[7]=v*T+_*U+y*z+P*Y,r[11]=v*L+_*H+y*B+P*j,r[15]=v*M+_*K+y*J+P*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,_=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,y=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,P=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,R=e*v+n*_+s*y+r*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/R;return t[0]=v*T,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*T,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*T,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*T,t[4]=_*T,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*T,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*T,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*T,t[8]=y*T,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*T,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*T,t[12]=P*T,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*T,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*T,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,v=l*c,_=l*h,y=l*u,P=n.x,R=n.y,T=n.z;return s[0]=(1-(x+p))*P,s[1]=(f+y)*P,s[2]=(g-_)*P,s[3]=0,s[4]=(f-y)*R,s[5]=(1-(d+p))*R,s[6]=(m+v)*R,s[7]=0,s[8]=(g+_)*T,s[9]=(m-v)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ni.set(s[0],s[1],s[2]).length(),o=Ni.set(s[4],s[5],s[6]).length(),a=Ni.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);let c=1/r,h=1/o,u=1/a;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=On){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===On)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Br)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=On){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h,g,x;if(a===On)g=(o+r)*u,x=-2*u;else if(a===Br)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ni=new C,xn=new Zt,zd=new C(0,0,0),Nd=new C(1,1,1),Yn=new C,lr=new C,tn=new C,Fc=new Zt,Oc=new Ie,ei=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fd=0,Bc=new C,Fi=new Ie,In=new Zt,cr=new C,bs=new C,Od=new C,Bd=new Ie,kc=new C(1,0,0),Hc=new C(0,1,0),Gc=new C(0,0,1),kd={type:"added"},Hd={type:"removed"},_e=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new ei,n=new Ie,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new $t}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.premultiply(Fi),this}rotateX(t){return this.rotateOnAxis(kc,t)}rotateY(t){return this.rotateOnAxis(Hc,t)}rotateZ(t){return this.rotateOnAxis(Gc,t)}translateOnAxis(t,e){return Bc.copy(t).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kc,t)}translateY(t){return this.translateOnAxis(Hc,t)}translateZ(t){return this.translateOnAxis(Gc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cr.copy(t):cr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(bs,cr,this.up):In.lookAt(cr,bs,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(In),this.quaternion.premultiply(Fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(kd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hd)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,t,Od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Bd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};_e.DEFAULT_UP=new C(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new C,Ln=new C,sa=new C,Dn=new C,Oi=new C,Bi=new C,Vc=new C,ra=new C,oa=new C,aa=new C,hr=!1,$i=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_n.subVectors(t,e),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_n.subVectors(s,e),Ln.subVectors(n,e),sa.subVectors(t,e);let o=_n.dot(_n),a=_n.dot(Ln),l=_n.dot(sa),c=Ln.dot(Ln),h=Ln.dot(sa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getUV(t,e,n,s,r,o,a,l){return hr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),hr=!0),this.getInterpolation(t,e,n,s,r,o,a,l)}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(o,Dn.y),l.addScaledVector(a,Dn.z),l)}static isFrontFacing(t,e,n,s){return _n.subVectors(n,e),Ln.subVectors(t,e),_n.cross(Ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),_n.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return hr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),hr=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Oi.subVectors(s,n),Bi.subVectors(r,n),ra.subVectors(t,n);let l=Oi.dot(ra),c=Bi.dot(ra);if(l<=0&&c<=0)return e.copy(n);oa.subVectors(t,s);let h=Oi.dot(oa),u=Bi.dot(oa);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Oi,o);aa.subVectors(t,r);let f=Oi.dot(aa),g=Bi.dot(aa);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Bi,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Vc.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Vc,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(Oi,o).addScaledVector(Bi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},ur={h:0,s:0,l:0};function la(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Cd(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=la(o,r,t+1/3),this.g=la(o,r,t),this.b=la(o,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=le){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=le){let n=Vh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=Zo(t.r),this.g=Zo(t.g),this.b=Zo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=le){return ee.fromWorkingColorSpace(Be.copy(this),t),Math.round(Ue(Be.r*255,0,255))*65536+Math.round(Ue(Be.g*255,0,255))*256+Math.round(Ue(Be.b*255,0,255))}getHexString(t=le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Be.copy(this),e);let n=Be.r,s=Be.g,r=Be.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=le){ee.fromWorkingColorSpace(Be.copy(this),t);let e=Be.r,n=Be.g,s=Be.b;return t!==le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(ur);let n=$o($n.h,ur.h,e),s=$o($n.s,ur.s,e),r=$o($n.l,ur.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new zt;zt.NAMES=Vh;var Gd=0,kn=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=ji,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=ba,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wa&&(n.blendSrc=this.blendSrc),this.blendDst!==ba&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},me=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Fn=Vd();function Vd(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Wd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ue(i,-65504,65504),Fn.floatView[0]=i;let t=Fn.uint32View[0],e=t>>23&511;return Fn.baseTable[e]+((t&8388607)>>Fn.shiftTable[e])}function Xd(i){let t=i>>10;return Fn.uint32View[0]=Fn.mantissaTable[Fn.offsetTable[t]+(i&1023)]+Fn.exponentTable[t],Fn.floatView[0]}var Ys={toHalfFloat:Wd,fromHalfFloat:Xd},ve=new C,dr=new at,pe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dr.fromBufferAttribute(this,e),dr.applyMatrix3(t),this.setXY(e,dr.x,dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pc&&(t.usage=this.usage),t}};var Wr=class extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xr=class extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}};var qd=0,hn=new Zt,ca=new _e,ki=new C,en=new ke,Es=new ke,Re=new C,he=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gh(t)?Xr:Wr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return ca.lookAt(t),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ke);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Es.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(en.min,Es.min),en.expandByPoint(Re),Re.addVectors(en.max,Es.max),en.expandByPoint(Re)):(en.expandByPoint(Es.min),en.expandByPoint(Es.max))}en.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Re));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Re.fromBufferAttribute(a,c),l&&(ki.fromBufferAttribute(t,c),Re.add(ki)),s=Math.max(s,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let b=0;b<a;b++)c[b]=new C,h[b]=new C;let u=new C,d=new C,f=new C,g=new at,x=new at,m=new at,p=new C,v=new C;function _(b,U,H){u.fromArray(s,b*3),d.fromArray(s,U*3),f.fromArray(s,H*3),g.fromArray(o,b*2),x.fromArray(o,U*2),m.fromArray(o,H*2),d.sub(u),f.sub(u),x.sub(g),m.sub(g);let K=1/(x.x*m.y-m.x*x.y);isFinite(K)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-x.y).multiplyScalar(K),v.copy(f).multiplyScalar(x.x).addScaledVector(d,-m.x).multiplyScalar(K),c[b].add(p),c[U].add(p),c[H].add(p),h[b].add(v),h[U].add(v),h[H].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let b=0,U=y.length;b<U;++b){let H=y[b],K=H.start,I=H.count;for(let z=K,B=K+I;z<B;z+=3)_(n[z+0],n[z+1],n[z+2])}let P=new C,R=new C,T=new C,L=new C;function M(b){T.fromArray(r,b*3),L.copy(T);let U=c[b];P.copy(U),P.sub(T.multiplyScalar(T.dot(U))).normalize(),R.crossVectors(L,U);let K=R.dot(h[b])<0?-1:1;l[b*4]=P.x,l[b*4+1]=P.y,l[b*4+2]=P.z,l[b*4+3]=K}for(let b=0,U=y.length;b<U;++b){let H=y[b],K=H.start,I=H.count;for(let z=K,B=K+I;z<B;z+=3)M(n[z+0]),M(n[z+1]),M(n[z+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new pe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wc=new Zt,fi=new Mi,fr=new vn,Xc=new C,Hi=new C,Gi=new C,Vi=new C,ha=new C,pr=new C,mr=new at,gr=new at,xr=new at,qc=new C,Yc=new C,$c=new C,_r=new C,yr=new C,Tt=class extends _e{constructor(t=new he,e=new me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){pr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ha.fromBufferAttribute(u,t),o?pr.addScaledVector(ha,h):pr.addScaledVector(ha.sub(e),h))}e.add(pr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(r),fi.copy(t.ray).recast(t.near),!(fr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(fr,Xc)===null||fi.origin.distanceToSquared(Xc)>(t.far-t.near)**2))&&(Wc.copy(r).invert(),fi.copy(t.ray).applyMatrix4(Wc),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,P=_;y<P;y+=3){let R=a.getX(y),T=a.getX(y+1),L=a.getX(y+2);s=vr(this,p,t,n,c,h,u,R,T,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);s=vr(this,o,t,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,P=_;y<P;y+=3){let R=y,T=y+1,L=y+2;s=vr(this,p,t,n,c,h,u,R,T,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,_=m+1,y=m+2;s=vr(this,o,t,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Yd(i,t,e,n,s,r,o,a){let l;if(t.side===Pe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Qn,a),l===null)return null;yr.copy(a),yr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yr);return c<e.near||c>e.far?null:{distance:c,point:yr.clone(),object:i}}function vr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Hi),i.getVertexPosition(l,Gi),i.getVertexPosition(c,Vi);let h=Yd(i,t,e,n,Hi,Gi,Vi,_r);if(h){s&&(mr.fromBufferAttribute(s,a),gr.fromBufferAttribute(s,l),xr.fromBufferAttribute(s,c),h.uv=$i.getInterpolation(_r,Hi,Gi,Vi,mr,gr,xr,new at)),r&&(mr.fromBufferAttribute(r,a),gr.fromBufferAttribute(r,l),xr.fromBufferAttribute(r,c),h.uv1=$i.getInterpolation(_r,Hi,Gi,Vi,mr,gr,xr,new at),h.uv2=h.uv1),o&&(qc.fromBufferAttribute(o,a),Yc.fromBufferAttribute(o,l),$c.fromBufferAttribute(o,c),h.normal=$i.getInterpolation(_r,Hi,Gi,Vi,qc,Yc,$c,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new C,materialIndex:0};$i.getNormal(Hi,Gi,Vi,u.normal),h.face=u}return h}var fn=class i extends he{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function g(x,m,p,v,_,y,P,R,T,L,M){let b=y/T,U=P/L,H=y/2,K=P/2,I=R/2,z=T+1,B=L+1,J=0,Z=0,Y=new C;for(let j=0;j<B;j++){let nt=j*U-K;for(let ot=0;ot<z;ot++){let V=ot*b-H;Y[x]=V*v,Y[m]=nt*_,Y[p]=I,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[p]=R>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(ot/T),u.push(1-j/L),J+=1}}for(let j=0;j<L;j++)for(let nt=0;nt<T;nt++){let ot=d+nt+z*j,V=d+nt+z*(j+1),tt=d+(nt+1)+z*(j+1),pt=d+(nt+1)+z*j;l.push(ot,V,pt),l.push(V,tt,pt),Z+=6}a.addGroup(f,Z,M),f+=Z,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){let t={};for(let e=0;e<i.length;e++){let n=rs(i[e]);for(let s in n)t[s]=n[s]}return t}function $d(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wh(i){return i.getRenderTarget()===null?i.outputColorSpace:ee.workingColorSpace}var vl={clone:rs,merge:We},Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=$d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},qr=class extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xe=class extends qr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Aa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Wi=-90,Xi=1,Ia=class extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(Wi,Xi,t,e);s.layers=this.layers,this.add(s);let r=new Xe(Wi,Xi,t,e);r.layers=this.layers,this.add(r);let o=new Xe(Wi,Xi,t,e);o.layers=this.layers,this.add(o);let a=new Xe(Wi,Xi,t,e);a.layers=this.layers,this.add(a);let l=new Xe(Wi,Xi,t,e);l.layers=this.layers,this.add(l);let c=new Xe(Wi,Xi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yr=class extends Ye{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:es,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},La=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(As("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===vi?le:un),this.texture=new Yr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fn(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pe,blending:Zn});r.uniforms.tEquirect.value=e;let o=new Tt(s,r),a=e.minFilter;return e.minFilter===is&&(e.minFilter=xe),new Ia(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ua=new C,Jd=new C,jd=new $t,Nn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ua.subVectors(n,e).cross(Jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ua),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jd.getNormalMatrix(t),s=this.coplanarPoint(ua).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},pi=new vn,Mr=new C,Us=class{constructor(t=new Nn,e=new Nn,n=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,m-f,y-p).normalize(),n[1].setComponents(l+r,d+c,m+f,y+p).normalize(),n[2].setComponents(l+o,d+h,m+g,y+v).normalize(),n[3].setComponents(l-o,d-h,m-g,y-v).normalize(),n[4].setComponents(l-a,d-u,m-x,y-_).normalize(),e===On)n[5].setComponents(l+a,d+u,m+x,y+_).normalize();else if(e===Br)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Mr.x=s.normal.x>0?t.max.x:t.min.x,Mr.y=s.normal.y>0?t.max.y:t.min.y,Mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qd(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),f.count===-1&&g.length===0&&i.bufferSubData(u,0,d),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];e?i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var $e=class i extends he{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let _=0;_<c;_++){let y=_*u-r;g.push(y,-v,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let _=v+c*p,y=v+c*(p+1),P=v+1+c*(p+1),R=v+1+c*p;f.push(_,y,R),f.push(y,P,R)}this.setIndex(f),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ef=`#ifdef USE_ALPHAHASH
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
#endif`,nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,af=`#ifdef USE_AOMAP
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
#endif`,lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cf=`#ifdef USE_BATCHING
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
#endif`,hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ff=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pf=`#ifdef USE_IRIDESCENCE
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
#endif`,mf=`#ifdef USE_BUMPMAP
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Ef=`#define PI 3.141592653589793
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
} // validated`,Sf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tf=`vec3 transformedNormal = objectNormal;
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
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,If="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lf=`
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
}`,Df=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zf=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gf=`#ifdef USE_GRADIENTMAP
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
}`,Vf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Wf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yf=`uniform bool receiveShadow;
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
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qf=`PhysicalMaterial material;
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
#endif`,tp=`struct PhysicalMaterial {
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
}`,ep=`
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,ap=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,up=`#if defined( USE_POINTS_UV )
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
#endif`,dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mp=`#ifdef USE_MORPHNORMALS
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
#endif`,gp=`#ifdef USE_MORPHTARGETS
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
#endif`,xp=`#ifdef USE_MORPHTARGETS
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
#endif`,_p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bp=`#ifdef USE_NORMALMAP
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
#endif`,Ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bp=`float getShadowMask() {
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
}`,kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,Wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$p=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,em=`uniform sampler2D t2D;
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`#include <common>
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
}`,am=`#if DEPTH_PACKING == 3200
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
}`,lm=`#define DISTANCE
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
}`,cm=`#define DISTANCE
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`uniform float scale;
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#define LAMBERT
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
}`,xm=`#define LAMBERT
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
}`,_m=`#define MATCAP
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
}`,ym=`#define MATCAP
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
}`,vm=`#define NORMAL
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
}`,Mm=`#define NORMAL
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
}`,wm=`#define PHONG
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
}`,bm=`#define PHONG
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
}`,Em=`#define STANDARD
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
}`,Sm=`#define STANDARD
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
}`,Tm=`#define TOON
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
}`,Am=`#define TOON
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
}`,Rm=`uniform float size;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Im=`uniform vec3 color;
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
}`,Lm=`uniform float rotation;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:tf,alphahash_pars_fragment:ef,alphamap_fragment:nf,alphamap_pars_fragment:sf,alphatest_fragment:rf,alphatest_pars_fragment:of,aomap_fragment:af,aomap_pars_fragment:lf,batching_pars_vertex:cf,batching_vertex:hf,begin_vertex:uf,beginnormal_vertex:df,bsdfs:ff,iridescence_fragment:pf,bumpmap_pars_fragment:mf,clipping_planes_fragment:gf,clipping_planes_pars_fragment:xf,clipping_planes_pars_vertex:_f,clipping_planes_vertex:yf,color_fragment:vf,color_pars_fragment:Mf,color_pars_vertex:wf,color_vertex:bf,common:Ef,cube_uv_reflection_fragment:Sf,defaultnormal_vertex:Tf,displacementmap_pars_vertex:Af,displacementmap_vertex:Rf,emissivemap_fragment:Cf,emissivemap_pars_fragment:Pf,colorspace_fragment:If,colorspace_pars_fragment:Lf,envmap_fragment:Df,envmap_common_pars_fragment:Uf,envmap_pars_fragment:zf,envmap_pars_vertex:Nf,envmap_physical_pars_fragment:$f,envmap_vertex:Ff,fog_vertex:Of,fog_pars_vertex:Bf,fog_fragment:kf,fog_pars_fragment:Hf,gradientmap_pars_fragment:Gf,lightmap_fragment:Vf,lightmap_pars_fragment:Wf,lights_lambert_fragment:Xf,lights_lambert_pars_fragment:qf,lights_pars_begin:Yf,lights_toon_fragment:Kf,lights_toon_pars_fragment:Zf,lights_phong_fragment:Jf,lights_phong_pars_fragment:jf,lights_physical_fragment:Qf,lights_physical_pars_fragment:tp,lights_fragment_begin:ep,lights_fragment_maps:np,lights_fragment_end:ip,logdepthbuf_fragment:sp,logdepthbuf_pars_fragment:rp,logdepthbuf_pars_vertex:op,logdepthbuf_vertex:ap,map_fragment:lp,map_pars_fragment:cp,map_particle_fragment:hp,map_particle_pars_fragment:up,metalnessmap_fragment:dp,metalnessmap_pars_fragment:fp,morphcolor_vertex:pp,morphnormal_vertex:mp,morphtarget_pars_vertex:gp,morphtarget_vertex:xp,normal_fragment_begin:_p,normal_fragment_maps:yp,normal_pars_fragment:vp,normal_pars_vertex:Mp,normal_vertex:wp,normalmap_pars_fragment:bp,clearcoat_normal_fragment_begin:Ep,clearcoat_normal_fragment_maps:Sp,clearcoat_pars_fragment:Tp,iridescence_pars_fragment:Ap,opaque_fragment:Rp,packing:Cp,premultiplied_alpha_fragment:Pp,project_vertex:Ip,dithering_fragment:Lp,dithering_pars_fragment:Dp,roughnessmap_fragment:Up,roughnessmap_pars_fragment:zp,shadowmap_pars_fragment:Np,shadowmap_pars_vertex:Fp,shadowmap_vertex:Op,shadowmask_pars_fragment:Bp,skinbase_vertex:kp,skinning_pars_vertex:Hp,skinning_vertex:Gp,skinnormal_vertex:Vp,specularmap_fragment:Wp,specularmap_pars_fragment:Xp,tonemapping_fragment:qp,tonemapping_pars_fragment:Yp,transmission_fragment:$p,transmission_pars_fragment:Kp,uv_pars_fragment:Zp,uv_pars_vertex:Jp,uv_vertex:jp,worldpos_vertex:Qp,background_vert:tm,background_frag:em,backgroundCube_vert:nm,backgroundCube_frag:im,cube_vert:sm,cube_frag:rm,depth_vert:om,depth_frag:am,distanceRGBA_vert:lm,distanceRGBA_frag:cm,equirect_vert:hm,equirect_frag:um,linedashed_vert:dm,linedashed_frag:fm,meshbasic_vert:pm,meshbasic_frag:mm,meshlambert_vert:gm,meshlambert_frag:xm,meshmatcap_vert:_m,meshmatcap_frag:ym,meshnormal_vert:vm,meshnormal_frag:Mm,meshphong_vert:wm,meshphong_frag:bm,meshphysical_vert:Em,meshphysical_frag:Sm,meshtoon_vert:Tm,meshtoon_frag:Am,points_vert:Rm,points_frag:Cm,shadow_vert:Pm,shadow_frag:Im,sprite_vert:Lm,sprite_frag:Dm},lt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},En={basic:{uniforms:We([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:We([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:We([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:We([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:We([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:We([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:We([lt.points,lt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:We([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:We([lt.common,lt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:We([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:We([lt.sprite,lt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:We([lt.common,lt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:We([lt.lights,lt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};En.physical={uniforms:We([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var wr={r:0,b:0,g:0};function Um(i,t,e,n,s,r,o){let a=new zt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(m,p){let v=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?e:t).get(_)),_===null?x(a,l):_&&_.isColor&&(x(_,1),v=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===ho)?(h===void 0&&(h=new Tt(new fn(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:rs(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ee.getTransfer(_.colorSpace)!==re,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Tt(new $e(2,2),new rn({name:"BackgroundMaterial",uniforms:rs(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=ee.getTransfer(_.colorSpace)!==re,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,p){m.getRGB(wr,Wh(i)),n.buffers.color.setClear(wr.r,wr.g,wr.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(a,l)},render:g}}function zm(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function u(I,z,B,J,Z){let Y=!1;if(o){let j=x(J,B,z);c!==j&&(c=j,f(c.object)),Y=p(I,J,B,Z),Y&&v(I,J,B,Z)}else{let j=z.wireframe===!0;(c.geometry!==J.id||c.program!==B.id||c.wireframe!==j)&&(c.geometry=J.id,c.program=B.id,c.wireframe=j,Y=!0)}Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,L(I,z,B,J),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(I){return n.isWebGL2?i.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?i.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function x(I,z,B){let J=B.wireframe===!0,Z=a[I.id];Z===void 0&&(Z={},a[I.id]=Z);let Y=Z[z.id];Y===void 0&&(Y={},Z[z.id]=Y);let j=Y[J];return j===void 0&&(j=m(d()),Y[J]=j),j}function m(I){let z=[],B=[],J=[];for(let Z=0;Z<s;Z++)z[Z]=0,B[Z]=0,J[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:B,attributeDivisors:J,object:I,attributes:{},index:null}}function p(I,z,B,J){let Z=c.attributes,Y=z.attributes,j=0,nt=B.getAttributes();for(let ot in nt)if(nt[ot].location>=0){let tt=Z[ot],pt=Y[ot];if(pt===void 0&&(ot==="instanceMatrix"&&I.instanceMatrix&&(pt=I.instanceMatrix),ot==="instanceColor"&&I.instanceColor&&(pt=I.instanceColor)),tt===void 0||tt.attribute!==pt||pt&&tt.data!==pt.data)return!0;j++}return c.attributesNum!==j||c.index!==J}function v(I,z,B,J){let Z={},Y=z.attributes,j=0,nt=B.getAttributes();for(let ot in nt)if(nt[ot].location>=0){let tt=Y[ot];tt===void 0&&(ot==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),ot==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor));let pt={};pt.attribute=tt,tt&&tt.data&&(pt.data=tt.data),Z[ot]=pt,j++}c.attributes=Z,c.attributesNum=j,c.index=J}function _(){let I=c.newAttributes;for(let z=0,B=I.length;z<B;z++)I[z]=0}function y(I){P(I,0)}function P(I,z){let B=c.newAttributes,J=c.enabledAttributes,Z=c.attributeDivisors;B[I]=1,J[I]===0&&(i.enableVertexAttribArray(I),J[I]=1),Z[I]!==z&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,z),Z[I]=z)}function R(){let I=c.newAttributes,z=c.enabledAttributes;for(let B=0,J=z.length;B<J;B++)z[B]!==I[B]&&(i.disableVertexAttribArray(B),z[B]=0)}function T(I,z,B,J,Z,Y,j){j===!0?i.vertexAttribIPointer(I,z,B,Z,Y):i.vertexAttribPointer(I,z,B,J,Z,Y)}function L(I,z,B,J){if(n.isWebGL2===!1&&(I.isInstancedMesh||J.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let Z=J.attributes,Y=B.getAttributes(),j=z.defaultAttributeValues;for(let nt in Y){let ot=Y[nt];if(ot.location>=0){let V=Z[nt];if(V===void 0&&(nt==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),nt==="instanceColor"&&I.instanceColor&&(V=I.instanceColor)),V!==void 0){let tt=V.normalized,pt=V.itemSize,bt=e.get(V);if(bt===void 0)continue;let vt=bt.buffer,Lt=bt.type,Ft=bt.bytesPerElement,At=n.isWebGL2===!0&&(Lt===i.INT||Lt===i.UNSIGNED_INT||V.gpuType===Lh);if(V.isInterleavedBufferAttribute){let N=V.data,A=N.stride,$=V.offset;if(N.isInstancedInterleavedBuffer){for(let k=0;k<ot.locationSize;k++)P(ot.location+k,N.meshPerAttribute);I.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let k=0;k<ot.locationSize;k++)y(ot.location+k);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let k=0;k<ot.locationSize;k++)T(ot.location+k,pt/ot.locationSize,Lt,tt,A*Ft,($+pt/ot.locationSize*k)*Ft,At)}else{if(V.isInstancedBufferAttribute){for(let N=0;N<ot.locationSize;N++)P(ot.location+N,V.meshPerAttribute);I.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let N=0;N<ot.locationSize;N++)y(ot.location+N);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let N=0;N<ot.locationSize;N++)T(ot.location+N,pt/ot.locationSize,Lt,tt,pt*Ft,pt/ot.locationSize*N*Ft,At)}}else if(j!==void 0){let tt=j[nt];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(ot.location,tt);break;case 3:i.vertexAttrib3fv(ot.location,tt);break;case 4:i.vertexAttrib4fv(ot.location,tt);break;default:i.vertexAttrib1fv(ot.location,tt)}}}}R()}function M(){H();for(let I in a){let z=a[I];for(let B in z){let J=z[B];for(let Z in J)g(J[Z].object),delete J[Z];delete z[B]}delete a[I]}}function b(I){if(a[I.id]===void 0)return;let z=a[I.id];for(let B in z){let J=z[B];for(let Z in J)g(J[Z].object),delete J[Z];delete z[B]}delete a[I.id]}function U(I){for(let z in a){let B=a[z];if(B[I.id]===void 0)continue;let J=B[I.id];for(let Z in J)g(J[Z].object),delete J[Z];delete B[I.id]}}function H(){K(),h=!0,c!==l&&(c=l,f(c.object))}function K(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:H,resetDefaultState:K,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:U,initAttributes:_,enableAttribute:y,disableUnusedAttributes:R}}function Nm(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,g;if(s)f=i,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Fm(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,y=o||t.has("OES_texture_float"),P=_&&y,R=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:y,floatVertexTextures:P,maxSamples:R}}function Om(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Nn,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,_=v*4,y=p.clippingState||null;l.value=y,y=h(g,d,_,f);for(let P=0;P!==_;++P)y[P]=e[P];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Bm(i){let t=new WeakMap;function e(o,a){return a===Ls?o.mapping=es:a===Ea&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ls||a===Ea)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new La(l.height/2);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var $r=class extends qr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ki=4,Kc=[.125,.215,.35,.446,.526,.582],xi=20,da=new $r,Zc=new zt,fa=null,pa=0,ma=0,mi=(1+Math.sqrt(5))/2,qi=1/mi,Jc=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,mi,qi),new C(0,mi,-qi),new C(qi,0,mi),new C(-qi,0,mi),new C(mi,qi,0),new C(-mi,qi,0)],os=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){fa=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fa,pa,ma),t.scissorTest=!1,br(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fa=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xe,minFilter:xe,generateMipmaps:!1,type:Tn,format:sn,colorSpace:yn,depthBuffer:!1},s=jc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=km(r)),this._blurMaterial=Hm(r,t,e)}return s}_compileMaterial(t){let e=new Tt(this._lodPlanes[0],t);this._renderer.compile(e,da)}_sceneToCubeUV(t,e,n,s){let a=new Xe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Zc),h.toneMapping=Jn,h.autoClear=!1;let f=new me({name:"PMREM.Background",side:Pe,depthWrite:!1,depthTest:!1}),g=new Tt(new fn,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Zc),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;br(s,v*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===es||t.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;br(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,da)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Jc[(s-1)%Jc.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Tt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*xi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):xi;m>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);let p=[],v=0;for(let T=0;T<xi;++T){let L=T/x,M=Math.exp(-L*L/2);p.push(M),T===0?v+=M:T<m&&(v+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let y=this._sizeLods[s],P=3*y*(s>_-Ki?s-_+Ki:0),R=4*(this._cubeSize-y);br(e,P,R,3*y,2*y),l.setRenderTarget(e),l.render(u,da)}};function km(i){let t=[],e=[],n=[],s=i,r=i-Ki+1+Kc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ki?l=Kc[o-i+Ki-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),_=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let R=0;R<f;R++){let T=R%3*2/3-1,L=R>2?0:-1,M=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];v.set(M,x*g*R),_.set(d,m*g*R);let b=[R,R,R,R,R,R];y.set(b,p*g*R)}let P=new he;P.setAttribute("position",new pe(v,x)),P.setAttribute("uv",new pe(_,m)),P.setAttribute("faceIndex",new pe(y,p)),t.push(P),s>Ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jc(i,t,e){let n=new Bn(i,t,e);return n.texture.mapping=ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function br(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Hm(i,t,e){let n=new Float32Array(xi),s=new C(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Qc(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function th(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Ml(){return`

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
	`}function Gm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ls||l===Ea,h=l===es||l===ns;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new os(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new os(i));let d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Vm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wm(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let _=0,y=v.length;_<y;_+=3){let P=v[_+0],R=v[_+1],T=v[_+2];d.push(P,R,R,T,T,P)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let P=_+0,R=_+1,T=_+2;d.push(P,R,R,T,T,P)}}else return;let m=new(Gh(d)?Xr:Wr)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Xm(i,t,e,n){let s=n.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,g){i.drawElements(r,g,a,f*l),e.update(g,r,1)}function u(f,g,x){if(x===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*l,x),e.update(g,r,x)}function d(f,g,x){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,x);let p=0;for(let v=0;v<x;v++)p+=g[v];e.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function qm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ym(i,t){return i[0]-t[0]}function $m(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Km(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Ce,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,x=r.get(h);if(x===void 0||x.count!==g){let I=function(){H.dispose(),r.delete(h),h.removeEventListener("dispose",I)};x!==void 0&&x.texture.dispose();let v=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],L=0;v===!0&&(L=1),_===!0&&(L=2),y===!0&&(L=3);let M=h.attributes.position.count*L,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let U=new Float32Array(M*b*4*g),H=new Gr(U,M,b,g);H.type=dn,H.needsUpdate=!0;let K=L*4;for(let z=0;z<g;z++){let B=P[z],J=R[z],Z=T[z],Y=M*b*4*z;for(let j=0;j<B.count;j++){let nt=j*K;v===!0&&(o.fromBufferAttribute(B,j),U[Y+nt+0]=o.x,U[Y+nt+1]=o.y,U[Y+nt+2]=o.z,U[Y+nt+3]=0),_===!0&&(o.fromBufferAttribute(J,j),U[Y+nt+4]=o.x,U[Y+nt+5]=o.y,U[Y+nt+6]=o.z,U[Y+nt+7]=0),y===!0&&(o.fromBufferAttribute(Z,j),U[Y+nt+8]=o.x,U[Y+nt+9]=o.y,U[Y+nt+10]=o.z,U[Y+nt+11]=Z.itemSize===4?o.w:1)}}x={count:g,texture:H,size:new at(M,b)},r.set(h,x),h.addEventListener("dispose",I)}let m=0;for(let v=0;v<d.length;v++)m+=d[v];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",p),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let f=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let _=0;_<f;_++)g[_]=[_,0];n[h.id]=g}for(let _=0;_<f;_++){let y=g[_];y[0]=_,y[1]=d[_]}g.sort($m);for(let _=0;_<8;_++)_<f&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(Ym);let x=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let y=a[_],P=y[0],R=y[1];P!==Number.MAX_SAFE_INTEGER&&R?(x&&h.getAttribute("morphTarget"+_)!==x[P]&&h.setAttribute("morphTarget"+_,x[P]),m&&h.getAttribute("morphNormal"+_)!==m[P]&&h.setAttribute("morphNormal"+_,m[P]),s[_]=R,p+=R):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),m&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let v=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Zm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Kr=class extends Ye{constructor(t,e,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:yi,h!==yi&&h!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===yi&&(n=Kn),n===void 0&&h===ss&&(n=_i),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:De,this.minFilter=l!==void 0?l:De,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},qh=new Ye,Yh=new Kr(1,1);Yh.compareFunction=Hh;var $h=new Gr,Kh=new Pa,Zh=new Yr,eh=[],nh=[],ih=new Float32Array(16),sh=new Float32Array(9),rh=new Float32Array(4);function fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=eh[s];if(r===void 0&&(r=new Float32Array(s),eh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ee(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fo(i,t){let e=nh[t];e===void 0&&(e=new Int32Array(t),nh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2fv(this.addr,t),Ee(e,t)}}function Qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;i.uniform3fv(this.addr,t),Ee(e,t)}}function t0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4fv(this.addr,t),Ee(e,t)}}function e0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,n))return;rh.set(n),i.uniformMatrix2fv(this.addr,!1,rh),Ee(e,n)}}function n0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,n))return;sh.set(n),i.uniformMatrix3fv(this.addr,!1,sh),Ee(e,n)}}function i0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,n))return;ih.set(n),i.uniformMatrix4fv(this.addr,!1,ih),Ee(e,n)}}function s0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function r0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2iv(this.addr,t),Ee(e,t)}}function o0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3iv(this.addr,t),Ee(e,t)}}function a0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4iv(this.addr,t),Ee(e,t)}}function l0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function c0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2uiv(this.addr,t),Ee(e,t)}}function h0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3uiv(this.addr,t),Ee(e,t)}}function u0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4uiv(this.addr,t),Ee(e,t)}}function d0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Yh:qh;e.setTexture2D(t||r,s)}function f0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kh,s)}function p0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Zh,s)}function m0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$h,s)}function g0(i){switch(i){case 5126:return Jm;case 35664:return jm;case 35665:return Qm;case 35666:return t0;case 35674:return e0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return r0;case 35668:case 35672:return o0;case 35669:case 35673:return a0;case 5125:return l0;case 36294:return c0;case 36295:return h0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}function x0(i,t){i.uniform1fv(this.addr,t)}function _0(i,t){let e=fs(t,this.size,2);i.uniform2fv(this.addr,e)}function y0(i,t){let e=fs(t,this.size,3);i.uniform3fv(this.addr,e)}function v0(i,t){let e=fs(t,this.size,4);i.uniform4fv(this.addr,e)}function M0(i,t){let e=fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function w0(i,t){let e=fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b0(i,t){let e=fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function E0(i,t){i.uniform1iv(this.addr,t)}function S0(i,t){i.uniform2iv(this.addr,t)}function T0(i,t){i.uniform3iv(this.addr,t)}function A0(i,t){i.uniform4iv(this.addr,t)}function R0(i,t){i.uniform1uiv(this.addr,t)}function C0(i,t){i.uniform2uiv(this.addr,t)}function P0(i,t){i.uniform3uiv(this.addr,t)}function I0(i,t){i.uniform4uiv(this.addr,t)}function L0(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||qh,r[o])}function D0(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Kh,r[o])}function U0(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Zh,r[o])}function z0(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$h,r[o])}function N0(i){switch(i){case 5126:return x0;case 35664:return _0;case 35665:return y0;case 35666:return v0;case 35674:return M0;case 35675:return w0;case 35676:return b0;case 5124:case 35670:return E0;case 35667:case 35671:return S0;case 35668:case 35672:return T0;case 35669:case 35673:return A0;case 5125:return R0;case 36294:return C0;case 36295:return P0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return L0;case 35679:case 36299:case 36307:return D0;case 35680:case 36300:case 36308:case 36293:return U0;case 36289:case 36303:case 36311:case 36292:return z0}}var Da=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=g0(e.type)}},Ua=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N0(e.type)}},za=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ga=/(\w+)(\])?(\[|\.)?/g;function oh(i,t){i.seq.push(t),i.map[t.id]=t}function F0(i,t,e){let n=i.name,s=n.length;for(ga.lastIndex=0;;){let r=ga.exec(n),o=ga.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){oh(e,c===void 0?new Da(a,i,t):new Ua(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new za(a),oh(e,u)),e=u}}}var ts=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);F0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ah(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var O0=37297,B0=0;function k0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function H0(i){let t=ee.getPrimaries(ee.workingColorSpace),e=ee.getPrimaries(i),n;switch(t===e?n="":t===Or&&e===Fr?n="LinearDisplayP3ToLinearSRGB":t===Fr&&e===Or&&(n="LinearSRGBToLinearDisplayP3"),i){case yn:case uo:return[n,"LinearTransferOETF"];case le:case yl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function lh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+k0(i.getShaderSource(t),o)}else return s}function G0(i,t){let e=H0(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function V0(i,t){let e;switch(t){case rd:e="Linear";break;case od:e="Reinhard";break;case ad:e="OptimizedCineon";break;case xl:e="ACESFilmic";break;case cd:e="AgX";break;case ld:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function W0(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Zi).join(`
`)}function X0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Zi).join(`
`)}function q0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Y0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Zi(i){return i!==""}function ch(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Na(i){return i.replace($0,Z0)}var K0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Z0(i,t){let e=Wt[t];if(e===void 0){let n=K0.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Na(e)}var J0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uh(i){return i.replace(J0,j0)}function j0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dh(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Q0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ch?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===gl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function tg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case es:case ns:t="ENVMAP_TYPE_CUBE";break;case ho:t="ENVMAP_TYPE_CUBE_UV";break}return t}function eg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ns:t="ENVMAP_MODE_REFRACTION";break}return t}function ng(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ph:t="ENVMAP_BLENDING_MULTIPLY";break;case id:t="ENVMAP_BLENDING_MIX";break;case sd:t="ENVMAP_BLENDING_ADD";break}return t}function ig(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function sg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Q0(e),c=tg(e),h=eg(e),u=ng(e),d=ig(e),f=e.isWebGL2?"":W0(e),g=X0(e),x=q0(r),m=s.createProgram(),p,v,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Zi).join(`
`),p.length>0&&(p+=`
`),v=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Zi).join(`
`),v.length>0&&(v+=`
`)):(p=[dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),v=[f,dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?V0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,G0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zi).join(`
`)),o=Na(o),o=ch(o,e),o=hh(o,e),a=Na(a),a=ch(a,e),a=hh(a,e),o=uh(o),a=uh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=_+p+o,P=_+v+a,R=ah(s,s.VERTEX_SHADER,y),T=ah(s,s.FRAGMENT_SHADER,P);s.attachShader(m,R),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function L(H){if(i.debug.checkShaderErrors){let K=s.getProgramInfoLog(m).trim(),I=s.getShaderInfoLog(R).trim(),z=s.getShaderInfoLog(T).trim(),B=!0,J=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,R,T);else{let Z=lh(s,R,"vertex"),Y=lh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+K+`
`+Z+`
`+Y)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(I===""||z==="")&&(J=!1);J&&(H.diagnostics={runnable:B,programLog:K,vertexShader:{log:I,prefix:p},fragmentShader:{log:z,prefix:v}})}s.deleteShader(R),s.deleteShader(T),M=new ts(s,m),b=Y0(s,m)}let M;this.getUniforms=function(){return M===void 0&&L(this),M};let b;this.getAttributes=function(){return b===void 0&&L(this),b};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,O0)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=R,this.fragmentShader=T,this}var rg=0,Fa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Oa(t),e.set(t,n)),n}},Oa=class{constructor(t){this.id=rg++,this.code=t,this.usedTimes=0}};function og(i,t,e,n,s,r,o){let a=new Vr,l=new Fa,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return M===0?"uv":`uv${M}`}function m(M,b,U,H,K){let I=H.fog,z=K.geometry,B=M.isMeshStandardMaterial?H.environment:null,J=(M.isMeshStandardMaterial?e:t).get(M.envMap||B),Z=J&&J.mapping===ho?J.image.height:null,Y=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let j=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,nt=j!==void 0?j.length:0,ot=0;z.morphAttributes.position!==void 0&&(ot=1),z.morphAttributes.normal!==void 0&&(ot=2),z.morphAttributes.color!==void 0&&(ot=3);let V,tt,pt,bt;if(Y){let Ge=En[Y];V=Ge.vertexShader,tt=Ge.fragmentShader}else V=M.vertexShader,tt=M.fragmentShader,l.update(M),pt=l.getVertexShaderID(M),bt=l.getFragmentShaderID(M);let vt=i.getRenderTarget(),Lt=K.isInstancedMesh===!0,Ft=K.isBatchedMesh===!0,At=!!M.map,N=!!M.matcap,A=!!J,$=!!M.aoMap,k=!!M.lightMap,et=!!M.bumpMap,q=!!M.normalMap,wt=!!M.displacementMap,ut=!!M.emissiveMap,E=!!M.metalnessMap,w=!!M.roughnessMap,O=M.anisotropy>0,st=M.clearcoat>0,it=M.iridescence>0,Q=M.sheen>0,Et=M.transmission>0,ct=O&&!!M.anisotropyMap,_t=st&&!!M.clearcoatMap,Rt=st&&!!M.clearcoatNormalMap,Bt=st&&!!M.clearcoatRoughnessMap,rt=it&&!!M.iridescenceMap,jt=it&&!!M.iridescenceThicknessMap,Kt=Q&&!!M.sheenColorMap,kt=Q&&!!M.sheenRoughnessMap,It=!!M.specularMap,St=!!M.specularColorMap,Vt=!!M.specularIntensityMap,te=Et&&!!M.transmissionMap,de=Et&&!!M.thicknessMap,qt=!!M.gradientMap,ht=!!M.alphaMap,D=M.alphaTest>0,mt=!!M.alphaHash,gt=!!M.extensions,Nt=!!z.attributes.uv1,Dt=!!z.attributes.uv2,ne=!!z.attributes.uv3,ie=Jn;return M.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(ie=i.toneMapping),{isWebGL2:h,shaderID:Y,shaderType:M.type,shaderName:M.name,vertexShader:V,fragmentShader:tt,defines:M.defines,customVertexShaderID:pt,customFragmentShaderID:bt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ft,instancing:Lt,instancingColor:Lt&&K.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:yn,map:At,matcap:N,envMap:A,envMapMode:A&&J.mapping,envMapCubeUVHeight:Z,aoMap:$,lightMap:k,bumpMap:et,normalMap:q,displacementMap:d&&wt,emissiveMap:ut,normalMapObjectSpace:q&&M.normalMapType===Md,normalMapTangentSpace:q&&M.normalMapType===kh,metalnessMap:E,roughnessMap:w,anisotropy:O,anisotropyMap:ct,clearcoat:st,clearcoatMap:_t,clearcoatNormalMap:Rt,clearcoatRoughnessMap:Bt,iridescence:it,iridescenceMap:rt,iridescenceThicknessMap:jt,sheen:Q,sheenColorMap:Kt,sheenRoughnessMap:kt,specularMap:It,specularColorMap:St,specularIntensityMap:Vt,transmission:Et,transmissionMap:te,thicknessMap:de,gradientMap:qt,opaque:M.transparent===!1&&M.blending===ji,alphaMap:ht,alphaTest:D,alphaHash:mt,combine:M.combine,mapUv:At&&x(M.map.channel),aoMapUv:$&&x(M.aoMap.channel),lightMapUv:k&&x(M.lightMap.channel),bumpMapUv:et&&x(M.bumpMap.channel),normalMapUv:q&&x(M.normalMap.channel),displacementMapUv:wt&&x(M.displacementMap.channel),emissiveMapUv:ut&&x(M.emissiveMap.channel),metalnessMapUv:E&&x(M.metalnessMap.channel),roughnessMapUv:w&&x(M.roughnessMap.channel),anisotropyMapUv:ct&&x(M.anisotropyMap.channel),clearcoatMapUv:_t&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Rt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:jt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:kt&&x(M.sheenRoughnessMap.channel),specularMapUv:It&&x(M.specularMap.channel),specularColorMapUv:St&&x(M.specularColorMap.channel),specularIntensityMapUv:Vt&&x(M.specularIntensityMap.channel),transmissionMapUv:te&&x(M.transmissionMap.channel),thicknessMapUv:de&&x(M.thicknessMap.channel),alphaMapUv:ht&&x(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(q||O),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,vertexUv1s:Nt,vertexUv2s:Dt,vertexUv3s:ne,pointsUvs:K.isPoints===!0&&!!z.attributes.uv&&(At||ht),fog:!!I,useFog:M.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:K.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:ot,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,useLegacyLights:i._useLegacyLights,decodeVideoTexture:At&&M.map.isVideoTexture===!0&&ee.getTransfer(M.map.colorSpace)===re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===we,flipSided:M.side===Pe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:gt&&M.extensions.derivatives===!0,extensionFragDepth:gt&&M.extensions.fragDepth===!0,extensionDrawBuffers:gt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:gt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:gt&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let U in M.defines)b.push(U),b.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(v(b,M),_(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function v(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function y(M){let b=g[M.type],U;if(b){let H=En[b];U=vl.clone(H.uniforms)}else U=M.uniforms;return U}function P(M,b){let U;for(let H=0,K=c.length;H<K;H++){let I=c[H];if(I.cacheKey===b){U=I,++U.usedTimes;break}}return U===void 0&&(U=new sg(i,b,M,r),c.push(U)),U}function R(M){if(--M.usedTimes===0){let b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),M.destroy()}}function T(M){l.remove(M)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:R,releaseShaderCache:T,programs:c,dispose:L}}function ag(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function lg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function fh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ph(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||lg),n.length>1&&n.sort(d||fh),s.length>1&&s.sort(d||fh)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function cg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ph,i.set(n,[o])):s>=r.length?(o=new ph,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function hg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new zt};break;case"SpotLight":e={position:new C,direction:new C,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function ug(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dg=0;function fg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function pg(i,t){let e=new hg,n=ug(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new C);let r=new C,o=new Zt,a=new Zt;function l(h,u){let d=0,f=0,g=0;for(let H=0;H<9;H++)s.probe[H].set(0,0,0);let x=0,m=0,p=0,v=0,_=0,y=0,P=0,R=0,T=0,L=0,M=0;h.sort(fg);let b=u===!0?Math.PI:1;for(let H=0,K=h.length;H<K;H++){let I=h[H],z=I.color,B=I.intensity,J=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=z.r*B*b,f+=z.g*B*b,g+=z.b*B*b;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(I.sh.coefficients[Y],B);M++}else if(I.isDirectionalLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity*b),I.castShadow){let j=I.shadow,nt=n.get(I);nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,s.directionalShadow[x]=nt,s.directionalShadowMap[x]=Z,s.directionalShadowMatrix[x]=I.shadow.matrix,y++}s.directional[x]=Y,x++}else if(I.isSpotLight){let Y=e.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(z).multiplyScalar(B*b),Y.distance=J,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,s.spot[p]=Y;let j=I.shadow;if(I.map&&(s.spotLightMap[T]=I.map,T++,j.updateMatrices(I),I.castShadow&&L++),s.spotLightMatrix[p]=j.matrix,I.castShadow){let nt=n.get(I);nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,s.spotShadow[p]=nt,s.spotShadowMap[p]=Z,R++}p++}else if(I.isRectAreaLight){let Y=e.get(I);Y.color.copy(z).multiplyScalar(B),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),s.rectArea[v]=Y,v++}else if(I.isPointLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity*b),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let j=I.shadow,nt=n.get(I);nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,nt.shadowCameraNear=j.camera.near,nt.shadowCameraFar=j.camera.far,s.pointShadow[m]=nt,s.pointShadowMap[m]=Z,s.pointShadowMatrix[m]=I.shadow.matrix,P++}s.point[m]=Y,m++}else if(I.isHemisphereLight){let Y=e.get(I);Y.skyColor.copy(I.color).multiplyScalar(B*b),Y.groundColor.copy(I.groundColor).multiplyScalar(B*b),s.hemi[_]=Y,_++}}v>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=lt.LTC_FLOAT_1,s.rectAreaLTC2=lt.LTC_FLOAT_2):(s.rectAreaLTC1=lt.LTC_HALF_1,s.rectAreaLTC2=lt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=lt.LTC_FLOAT_1,s.rectAreaLTC2=lt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=lt.LTC_HALF_1,s.rectAreaLTC2=lt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=g;let U=s.hash;(U.directionalLength!==x||U.pointLength!==m||U.spotLength!==p||U.rectAreaLength!==v||U.hemiLength!==_||U.numDirectionalShadows!==y||U.numPointShadows!==P||U.numSpotShadows!==R||U.numSpotMaps!==T||U.numLightProbes!==M)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=v,s.point.length=m,s.hemi.length=_,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=R+T-L,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=M,U.directionalLength=x,U.pointLength=m,U.spotLength=p,U.rectAreaLength=v,U.hemiLength=_,U.numDirectionalShadows=y,U.numPointShadows=P,U.numSpotShadows=R,U.numSpotMaps=T,U.numLightProbes=M,s.version=dg++)}function c(h,u){let d=0,f=0,g=0,x=0,m=0,p=u.matrixWorldInverse;for(let v=0,_=h.length;v<_;v++){let y=h[v];if(y.isDirectionalLight){let P=s.directional[d];P.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),d++}else if(y.isSpotLight){let P=s.spot[g];P.position.setFromMatrixPosition(y.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let P=s.rectArea[x];P.position.setFromMatrixPosition(y.matrixWorld),P.position.applyMatrix4(p),a.identity(),o.copy(y.matrixWorld),o.premultiply(p),a.extractRotation(o),P.halfWidth.set(y.width*.5,0,0),P.halfHeight.set(0,y.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let P=s.point[f];P.position.setFromMatrixPosition(y.matrixWorld),P.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let P=s.hemi[m];P.direction.setFromMatrixPosition(y.matrixWorld),P.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function mh(i,t){let e=new pg(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function mg(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new mh(i,t),e.set(r,[l])):o>=a.length?(l=new mh(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ba=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ka=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xg=`uniform sampler2D shadow_pass;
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
}`;function _g(i,t,e){let n=new Us,s=new at,r=new at,o=new Ce,a=new Ba({depthPacking:vd}),l=new ka,c={},h=e.maxTextureSize,u={[Qn]:Pe,[Pe]:Qn,[we]:we},d=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:gg,fragmentShader:xg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new he;g.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Tt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ch;let p=this.type;this.render=function(R,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Zn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let K=p!==zn&&this.type===zn,I=p===zn&&this.type!==zn;for(let z=0,B=R.length;z<B;z++){let J=R[z],Z=J.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let Y=Z.getFrameExtents();if(s.multiply(Y),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,Z.mapSize.y=r.y)),Z.map===null||K===!0||I===!0){let nt=this.type!==zn?{minFilter:De,magFilter:De}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Bn(s.x,s.y,nt),Z.map.texture.name=J.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let j=Z.getViewportCount();for(let nt=0;nt<j;nt++){let ot=Z.getViewport(nt);o.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),H.viewport(o),Z.updateMatrices(J,nt),n=Z.getFrustum(),y(T,L,Z.camera,J,this.type)}Z.isPointLightShadow!==!0&&this.type===zn&&v(Z,L),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,U)};function v(R,T){let L=t.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Bn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(T,null,L,d,x,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(T,null,L,f,x,null)}function _(R,T,L,M){let b=null,U=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(U!==void 0)b=U;else if(b=L.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let H=b.uuid,K=T.uuid,I=c[H];I===void 0&&(I={},c[H]=I);let z=I[K];z===void 0&&(z=b.clone(),I[K]=z,T.addEventListener("dispose",P)),b=z}if(b.visible=T.visible,b.wireframe=T.wireframe,M===zn?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let H=i.properties.get(b);H.light=L}return b}function y(R,T,L,M,b){if(R.visible===!1)return;if(R.layers.test(T.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===zn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);let K=t.update(R),I=R.material;if(Array.isArray(I)){let z=K.groups;for(let B=0,J=z.length;B<J;B++){let Z=z[B],Y=I[Z.materialIndex];if(Y&&Y.visible){let j=_(R,Y,M,b);R.onBeforeShadow(i,R,T,L,K,j,Z),i.renderBufferDirect(L,null,K,j,R,Z),R.onAfterShadow(i,R,T,L,K,j,Z)}}}else if(I.visible){let z=_(R,I,M,b);R.onBeforeShadow(i,R,T,L,K,z,null),i.renderBufferDirect(L,null,K,z,R,null),R.onAfterShadow(i,R,T,L,K,z,null)}}let H=R.children;for(let K=0,I=H.length;K<I;K++)y(H[K],T,L,M,b)}function P(R){R.target.removeEventListener("dispose",P);for(let L in c){let M=c[L],b=R.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function yg(i,t,e){let n=e.isWebGL2;function s(){let D=!1,mt=new Ce,gt=null,Nt=new Ce(0,0,0,0);return{setMask:function(Dt){gt!==Dt&&!D&&(i.colorMask(Dt,Dt,Dt,Dt),gt=Dt)},setLocked:function(Dt){D=Dt},setClear:function(Dt,ne,ie,Te,Ge){Ge===!0&&(Dt*=Te,ne*=Te,ie*=Te),mt.set(Dt,ne,ie,Te),Nt.equals(mt)===!1&&(i.clearColor(Dt,ne,ie,Te),Nt.copy(mt))},reset:function(){D=!1,gt=null,Nt.set(-1,0,0,0)}}}function r(){let D=!1,mt=null,gt=null,Nt=null;return{setTest:function(Dt){Dt?Ft(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(Dt){mt!==Dt&&!D&&(i.depthMask(Dt),mt=Dt)},setFunc:function(Dt){if(gt!==Dt){switch(Dt){case Zu:i.depthFunc(i.NEVER);break;case Ju:i.depthFunc(i.ALWAYS);break;case ju:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case Qu:i.depthFunc(i.EQUAL);break;case td:i.depthFunc(i.GEQUAL);break;case ed:i.depthFunc(i.GREATER);break;case nd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=Dt}},setLocked:function(Dt){D=Dt},setClear:function(Dt){Nt!==Dt&&(i.clearDepth(Dt),Nt=Dt)},reset:function(){D=!1,mt=null,gt=null,Nt=null}}}function o(){let D=!1,mt=null,gt=null,Nt=null,Dt=null,ne=null,ie=null,Te=null,Ge=null;return{setTest:function(se){D||(se?Ft(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(se){mt!==se&&!D&&(i.stencilMask(se),mt=se)},setFunc:function(se,Ve,bn){(gt!==se||Nt!==Ve||Dt!==bn)&&(i.stencilFunc(se,Ve,bn),gt=se,Nt=Ve,Dt=bn)},setOp:function(se,Ve,bn){(ne!==se||ie!==Ve||Te!==bn)&&(i.stencilOp(se,Ve,bn),ne=se,ie=Ve,Te=bn)},setLocked:function(se){D=se},setClear:function(se){Ge!==se&&(i.clearStencil(se),Ge=se)},reset:function(){D=!1,mt=null,gt=null,Nt=null,Dt=null,ne=null,ie=null,Te=null,Ge=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,x=[],m=null,p=!1,v=null,_=null,y=null,P=null,R=null,T=null,L=null,M=new zt(0,0,0),b=0,U=!1,H=null,K=null,I=null,z=null,B=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,Y=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(j)[1]),Z=Y>=1):j.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Z=Y>=2);let nt=null,ot={},V=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),pt=new Ce().fromArray(V),bt=new Ce().fromArray(tt);function vt(D,mt,gt,Nt){let Dt=new Uint8Array(4),ne=i.createTexture();i.bindTexture(D,ne),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<gt;ie++)n&&(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)?i.texImage3D(mt,0,i.RGBA,1,1,Nt,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(mt+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return ne}let Lt={};Lt[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Lt[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ft(i.DEPTH_TEST),l.setFunc(Dr),ut(!1),E(Kl),Ft(i.CULL_FACE),q(Zn);function Ft(D){d[D]!==!0&&(i.enable(D),d[D]=!0)}function At(D){d[D]!==!1&&(i.disable(D),d[D]=!1)}function N(D,mt){return f[D]!==mt?(i.bindFramebuffer(D,mt),f[D]=mt,n&&(D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=mt),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=mt)),!0):!1}function A(D,mt){let gt=x,Nt=!1;if(D)if(gt=g.get(mt),gt===void 0&&(gt=[],g.set(mt,gt)),D.isWebGLMultipleRenderTargets){let Dt=D.texture;if(gt.length!==Dt.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,ie=Dt.length;ne<ie;ne++)gt[ne]=i.COLOR_ATTACHMENT0+ne;gt.length=Dt.length,Nt=!0}}else gt[0]!==i.COLOR_ATTACHMENT0&&(gt[0]=i.COLOR_ATTACHMENT0,Nt=!0);else gt[0]!==i.BACK&&(gt[0]=i.BACK,Nt=!0);Nt&&(e.isWebGL2?i.drawBuffers(gt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(gt))}function $(D){return m!==D?(i.useProgram(D),m=D,!0):!1}let k={[gi]:i.FUNC_ADD,[zu]:i.FUNC_SUBTRACT,[Nu]:i.FUNC_REVERSE_SUBTRACT};if(n)k[jl]=i.MIN,k[Ql]=i.MAX;else{let D=t.get("EXT_blend_minmax");D!==null&&(k[jl]=D.MIN_EXT,k[Ql]=D.MAX_EXT)}let et={[Fu]:i.ZERO,[Ou]:i.ONE,[Bu]:i.SRC_COLOR,[wa]:i.SRC_ALPHA,[Xu]:i.SRC_ALPHA_SATURATE,[Vu]:i.DST_COLOR,[Hu]:i.DST_ALPHA,[ku]:i.ONE_MINUS_SRC_COLOR,[ba]:i.ONE_MINUS_SRC_ALPHA,[Wu]:i.ONE_MINUS_DST_COLOR,[Gu]:i.ONE_MINUS_DST_ALPHA,[qu]:i.CONSTANT_COLOR,[Yu]:i.ONE_MINUS_CONSTANT_COLOR,[$u]:i.CONSTANT_ALPHA,[Ku]:i.ONE_MINUS_CONSTANT_ALPHA};function q(D,mt,gt,Nt,Dt,ne,ie,Te,Ge,se){if(D===Zn){p===!0&&(At(i.BLEND),p=!1);return}if(p===!1&&(Ft(i.BLEND),p=!0),D!==Uu){if(D!==v||se!==U){if((_!==gi||R!==gi)&&(i.blendEquation(i.FUNC_ADD),_=gi,R=gi),se)switch(D){case ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lr:i.blendFunc(i.ONE,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,P=null,T=null,L=null,M.set(0,0,0),b=0,v=D,U=se}return}Dt=Dt||mt,ne=ne||gt,ie=ie||Nt,(mt!==_||Dt!==R)&&(i.blendEquationSeparate(k[mt],k[Dt]),_=mt,R=Dt),(gt!==y||Nt!==P||ne!==T||ie!==L)&&(i.blendFuncSeparate(et[gt],et[Nt],et[ne],et[ie]),y=gt,P=Nt,T=ne,L=ie),(Te.equals(M)===!1||Ge!==b)&&(i.blendColor(Te.r,Te.g,Te.b,Ge),M.copy(Te),b=Ge),v=D,U=!1}function wt(D,mt){D.side===we?At(i.CULL_FACE):Ft(i.CULL_FACE);let gt=D.side===Pe;mt&&(gt=!gt),ut(gt),D.blending===ji&&D.transparent===!1?q(Zn):q(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),a.setMask(D.colorWrite);let Nt=D.stencilWrite;c.setTest(Nt),Nt&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),O(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Ft(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(D){H!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),H=D)}function E(D){D!==Lu?(Ft(i.CULL_FACE),D!==K&&(D===Kl?i.cullFace(i.BACK):D===Du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),K=D}function w(D){D!==I&&(Z&&i.lineWidth(D),I=D)}function O(D,mt,gt){D?(Ft(i.POLYGON_OFFSET_FILL),(z!==mt||B!==gt)&&(i.polygonOffset(mt,gt),z=mt,B=gt)):At(i.POLYGON_OFFSET_FILL)}function st(D){D?Ft(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function it(D){D===void 0&&(D=i.TEXTURE0+J-1),nt!==D&&(i.activeTexture(D),nt=D)}function Q(D,mt,gt){gt===void 0&&(nt===null?gt=i.TEXTURE0+J-1:gt=nt);let Nt=ot[gt];Nt===void 0&&(Nt={type:void 0,texture:void 0},ot[gt]=Nt),(Nt.type!==D||Nt.texture!==mt)&&(nt!==gt&&(i.activeTexture(gt),nt=gt),i.bindTexture(D,mt||Lt[D]),Nt.type=D,Nt.texture=mt)}function Et(){let D=ot[nt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Bt(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function jt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function kt(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function It(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Vt(D){pt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),pt.copy(D))}function te(D){bt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),bt.copy(D))}function de(D,mt){let gt=u.get(mt);gt===void 0&&(gt=new WeakMap,u.set(mt,gt));let Nt=gt.get(D);Nt===void 0&&(Nt=i.getUniformBlockIndex(mt,D.name),gt.set(D,Nt))}function qt(D,mt){let Nt=u.get(mt).get(D);h.get(mt)!==Nt&&(i.uniformBlockBinding(mt,Nt,D.__bindingPointIndex),h.set(mt,Nt))}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},nt=null,ot={},f={},g=new WeakMap,x=[],m=null,p=!1,v=null,_=null,y=null,P=null,R=null,T=null,L=null,M=new zt(0,0,0),b=0,U=!1,H=null,K=null,I=null,z=null,B=null,pt.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Ft,disable:At,bindFramebuffer:N,drawBuffers:A,useProgram:$,setBlending:q,setMaterial:wt,setFlipSided:ut,setCullFace:E,setLineWidth:w,setPolygonOffset:O,setScissorTest:st,activeTexture:it,bindTexture:Q,unbindTexture:Et,compressedTexImage2D:ct,compressedTexImage3D:_t,texImage2D:It,texImage3D:St,updateUBOMapping:de,uniformBlockBinding:qt,texStorage2D:Kt,texStorage3D:kt,texSubImage2D:Rt,texSubImage3D:Bt,compressedTexSubImage2D:rt,compressedTexSubImage3D:jt,scissor:Vt,viewport:te,reset:ht}}function vg(i,t,e,n,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,w){return f?new OffscreenCanvas(E,w):Ds("canvas")}function x(E,w,O,st){let it=1;if((E.width>st||E.height>st)&&(it=st/Math.max(E.width,E.height)),it<1||w===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let Q=w?Ra:Math.floor,Et=Q(it*E.width),ct=Q(it*E.height);u===void 0&&(u=g(Et,ct));let _t=O?g(Et,ct):u;return _t.width=Et,_t.height=ct,_t.getContext("2d").drawImage(E,0,0,Et,ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+Et+"x"+ct+")."),_t}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function m(E){return Lc(E.width)&&Lc(E.height)}function p(E){return a?!1:E.wrapS!==nn||E.wrapT!==nn||E.minFilter!==De&&E.minFilter!==xe}function v(E,w){return E.generateMipmaps&&w&&E.minFilter!==De&&E.minFilter!==xe}function _(E){i.generateMipmap(E)}function y(E,w,O,st,it=!1){if(a===!1)return w;if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Q=w;if(w===i.RED&&(O===i.FLOAT&&(Q=i.R32F),O===i.HALF_FLOAT&&(Q=i.R16F),O===i.UNSIGNED_BYTE&&(Q=i.R8)),w===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Q=i.R8UI),O===i.UNSIGNED_SHORT&&(Q=i.R16UI),O===i.UNSIGNED_INT&&(Q=i.R32UI),O===i.BYTE&&(Q=i.R8I),O===i.SHORT&&(Q=i.R16I),O===i.INT&&(Q=i.R32I)),w===i.RG&&(O===i.FLOAT&&(Q=i.RG32F),O===i.HALF_FLOAT&&(Q=i.RG16F),O===i.UNSIGNED_BYTE&&(Q=i.RG8)),w===i.RGBA){let Et=it?Nr:ee.getTransfer(st);O===i.FLOAT&&(Q=i.RGBA32F),O===i.HALF_FLOAT&&(Q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Q=Et===re?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function P(E,w,O){return v(E,O)===!0||E.isFramebufferTexture&&E.minFilter!==De&&E.minFilter!==xe?Math.log2(Math.max(w.width,w.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?w.mipmaps.length:1}function R(E){return E===De||E===tc||E===ko?i.NEAREST:i.LINEAR}function T(E){let w=E.target;w.removeEventListener("dispose",T),M(w),w.isVideoTexture&&h.delete(w)}function L(E){let w=E.target;w.removeEventListener("dispose",L),U(w)}function M(E){let w=n.get(E);if(w.__webglInit===void 0)return;let O=E.source,st=d.get(O);if(st){let it=st[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(E),Object.keys(st).length===0&&d.delete(O)}n.remove(E)}function b(E){let w=n.get(E);i.deleteTexture(w.__webglTexture);let O=E.source,st=d.get(O);delete st[w.__cacheKey],o.memory.textures--}function U(E){let w=E.texture,O=n.get(E),st=n.get(w);if(st.__webglTexture!==void 0&&(i.deleteTexture(st.__webglTexture),o.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(O.__webglFramebuffer[it]))for(let Q=0;Q<O.__webglFramebuffer[it].length;Q++)i.deleteFramebuffer(O.__webglFramebuffer[it][Q]);else i.deleteFramebuffer(O.__webglFramebuffer[it]);O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer[it])}else{if(Array.isArray(O.__webglFramebuffer))for(let it=0;it<O.__webglFramebuffer.length;it++)i.deleteFramebuffer(O.__webglFramebuffer[it]);else i.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&i.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let it=0;it<O.__webglColorRenderbuffer.length;it++)O.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(O.__webglColorRenderbuffer[it]);O.__webglDepthRenderbuffer&&i.deleteRenderbuffer(O.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let it=0,Q=w.length;it<Q;it++){let Et=n.get(w[it]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),o.memory.textures--),n.remove(w[it])}n.remove(w),n.remove(E)}let H=0;function K(){H=0}function I(){let E=H;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),H+=1,E}function z(E){let w=[];return w.push(E.wrapS),w.push(E.wrapT),w.push(E.wrapR||0),w.push(E.magFilter),w.push(E.minFilter),w.push(E.anisotropy),w.push(E.internalFormat),w.push(E.format),w.push(E.type),w.push(E.generateMipmaps),w.push(E.premultiplyAlpha),w.push(E.flipY),w.push(E.unpackAlignment),w.push(E.colorSpace),w.join()}function B(E,w){let O=n.get(E);if(E.isVideoTexture&&wt(E),E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){let st=E.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pt(O,E,w);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+w)}function J(E,w){let O=n.get(E);if(E.version>0&&O.__version!==E.version){pt(O,E,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+w)}function Z(E,w){let O=n.get(E);if(E.version>0&&O.__version!==E.version){pt(O,E,w);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+w)}function Y(E,w){let O=n.get(E);if(E.version>0&&O.__version!==E.version){bt(O,E,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+w)}let j={[Sn]:i.REPEAT,[nn]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},nt={[De]:i.NEAREST,[tc]:i.NEAREST_MIPMAP_NEAREST,[ko]:i.NEAREST_MIPMAP_LINEAR,[xe]:i.LINEAR,[hd]:i.LINEAR_MIPMAP_NEAREST,[is]:i.LINEAR_MIPMAP_LINEAR},ot={[wd]:i.NEVER,[Rd]:i.ALWAYS,[bd]:i.LESS,[Hh]:i.LEQUAL,[Ed]:i.EQUAL,[Ad]:i.GEQUAL,[Sd]:i.GREATER,[Td]:i.NOTEQUAL};function V(E,w,O){if(O?(i.texParameteri(E,i.TEXTURE_WRAP_S,j[w.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,j[w.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,j[w.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,nt[w.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,nt[w.minFilter])):(i.texParameteri(E,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(E,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(w.wrapS!==nn||w.wrapT!==nn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(E,i.TEXTURE_MAG_FILTER,R(w.magFilter)),i.texParameteri(E,i.TEXTURE_MIN_FILTER,R(w.minFilter)),w.minFilter!==De&&w.minFilter!==xe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ot[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let st=t.get("EXT_texture_filter_anisotropic");if(w.magFilter===De||w.minFilter!==ko&&w.minFilter!==is||w.type===dn&&t.has("OES_texture_float_linear")===!1||a===!1&&w.type===Tn&&t.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(i.texParameterf(E,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function tt(E,w){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,w.addEventListener("dispose",T));let st=w.source,it=d.get(st);it===void 0&&(it={},d.set(st,it));let Q=z(w);if(Q!==E.__cacheKey){it[Q]===void 0&&(it[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),it[Q].usedTimes++;let Et=it[E.__cacheKey];Et!==void 0&&(it[E.__cacheKey].usedTimes--,Et.usedTimes===0&&b(w)),E.__cacheKey=Q,E.__webglTexture=it[Q].texture}return O}function pt(E,w,O){let st=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(st=i.TEXTURE_3D);let it=tt(E,w),Q=w.source;e.bindTexture(st,E.__webglTexture,i.TEXTURE0+O);let Et=n.get(Q);if(Q.version!==Et.__version||it===!0){e.activeTexture(i.TEXTURE0+O);let ct=ee.getPrimaries(ee.workingColorSpace),_t=w.colorSpace===un?null:ee.getPrimaries(w.colorSpace),Rt=w.colorSpace===un||ct===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Bt=p(w)&&m(w.image)===!1,rt=x(w.image,Bt,!1,s.maxTextureSize);rt=ut(w,rt);let jt=m(rt)||a,Kt=r.convert(w.format,w.colorSpace),kt=r.convert(w.type),It=y(w.internalFormat,Kt,kt,w.colorSpace,w.isVideoTexture);V(st,w,jt);let St,Vt=w.mipmaps,te=a&&w.isVideoTexture!==!0&&It!==Oh,de=Et.__version===void 0||it===!0,qt=P(w,rt,jt);if(w.isDepthTexture)It=i.DEPTH_COMPONENT,a?w.type===dn?It=i.DEPTH_COMPONENT32F:w.type===Kn?It=i.DEPTH_COMPONENT24:w.type===_i?It=i.DEPTH24_STENCIL8:It=i.DEPTH_COMPONENT16:w.type===dn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===yi&&It===i.DEPTH_COMPONENT&&w.type!==_l&&w.type!==Kn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Kn,kt=r.convert(w.type)),w.format===ss&&It===i.DEPTH_COMPONENT&&(It=i.DEPTH_STENCIL,w.type!==_i&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=_i,kt=r.convert(w.type))),de&&(te?e.texStorage2D(i.TEXTURE_2D,1,It,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,It,rt.width,rt.height,0,Kt,kt,null));else if(w.isDataTexture)if(Vt.length>0&&jt){te&&de&&e.texStorage2D(i.TEXTURE_2D,qt,It,Vt[0].width,Vt[0].height);for(let ht=0,D=Vt.length;ht<D;ht++)St=Vt[ht],te?e.texSubImage2D(i.TEXTURE_2D,ht,0,0,St.width,St.height,Kt,kt,St.data):e.texImage2D(i.TEXTURE_2D,ht,It,St.width,St.height,0,Kt,kt,St.data);w.generateMipmaps=!1}else te?(de&&e.texStorage2D(i.TEXTURE_2D,qt,It,rt.width,rt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,Kt,kt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,It,rt.width,rt.height,0,Kt,kt,rt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){te&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,It,Vt[0].width,Vt[0].height,rt.depth);for(let ht=0,D=Vt.length;ht<D;ht++)St=Vt[ht],w.format!==sn?Kt!==null?te?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,St.width,St.height,rt.depth,Kt,St.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,It,St.width,St.height,rt.depth,0,St.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,St.width,St.height,rt.depth,Kt,kt,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,It,St.width,St.height,rt.depth,0,Kt,kt,St.data)}else{te&&de&&e.texStorage2D(i.TEXTURE_2D,qt,It,Vt[0].width,Vt[0].height);for(let ht=0,D=Vt.length;ht<D;ht++)St=Vt[ht],w.format!==sn?Kt!==null?te?e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,St.width,St.height,Kt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,It,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?e.texSubImage2D(i.TEXTURE_2D,ht,0,0,St.width,St.height,Kt,kt,St.data):e.texImage2D(i.TEXTURE_2D,ht,It,St.width,St.height,0,Kt,kt,St.data)}else if(w.isDataArrayTexture)te?(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,It,rt.width,rt.height,rt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Kt,kt,rt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,rt.width,rt.height,rt.depth,0,Kt,kt,rt.data);else if(w.isData3DTexture)te?(de&&e.texStorage3D(i.TEXTURE_3D,qt,It,rt.width,rt.height,rt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Kt,kt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,It,rt.width,rt.height,rt.depth,0,Kt,kt,rt.data);else if(w.isFramebufferTexture){if(de)if(te)e.texStorage2D(i.TEXTURE_2D,qt,It,rt.width,rt.height);else{let ht=rt.width,D=rt.height;for(let mt=0;mt<qt;mt++)e.texImage2D(i.TEXTURE_2D,mt,It,ht,D,0,Kt,kt,null),ht>>=1,D>>=1}}else if(Vt.length>0&&jt){te&&de&&e.texStorage2D(i.TEXTURE_2D,qt,It,Vt[0].width,Vt[0].height);for(let ht=0,D=Vt.length;ht<D;ht++)St=Vt[ht],te?e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Kt,kt,St):e.texImage2D(i.TEXTURE_2D,ht,It,Kt,kt,St);w.generateMipmaps=!1}else te?(de&&e.texStorage2D(i.TEXTURE_2D,qt,It,rt.width,rt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Kt,kt,rt)):e.texImage2D(i.TEXTURE_2D,0,It,Kt,kt,rt);v(w,jt)&&_(st),Et.__version=Q.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function bt(E,w,O){if(w.image.length!==6)return;let st=tt(E,w),it=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+O);let Q=n.get(it);if(it.version!==Q.__version||st===!0){e.activeTexture(i.TEXTURE0+O);let Et=ee.getPrimaries(ee.workingColorSpace),ct=w.colorSpace===un?null:ee.getPrimaries(w.colorSpace),_t=w.colorSpace===un||Et===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Rt=w.isCompressedTexture||w.image[0].isCompressedTexture,Bt=w.image[0]&&w.image[0].isDataTexture,rt=[];for(let ht=0;ht<6;ht++)!Rt&&!Bt?rt[ht]=x(w.image[ht],!1,!0,s.maxCubemapSize):rt[ht]=Bt?w.image[ht].image:w.image[ht],rt[ht]=ut(w,rt[ht]);let jt=rt[0],Kt=m(jt)||a,kt=r.convert(w.format,w.colorSpace),It=r.convert(w.type),St=y(w.internalFormat,kt,It,w.colorSpace),Vt=a&&w.isVideoTexture!==!0,te=Q.__version===void 0||st===!0,de=P(w,jt,Kt);V(i.TEXTURE_CUBE_MAP,w,Kt);let qt;if(Rt){Vt&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,de,St,jt.width,jt.height);for(let ht=0;ht<6;ht++){qt=rt[ht].mipmaps;for(let D=0;D<qt.length;D++){let mt=qt[D];w.format!==sn?kt!==null?Vt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,D,0,0,mt.width,mt.height,kt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,D,St,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,D,0,0,mt.width,mt.height,kt,It,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,D,St,mt.width,mt.height,0,kt,It,mt.data)}}}else{qt=w.mipmaps,Vt&&te&&(qt.length>0&&de++,e.texStorage2D(i.TEXTURE_CUBE_MAP,de,St,rt[0].width,rt[0].height));for(let ht=0;ht<6;ht++)if(Bt){Vt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,rt[ht].width,rt[ht].height,kt,It,rt[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,St,rt[ht].width,rt[ht].height,0,kt,It,rt[ht].data);for(let D=0;D<qt.length;D++){let gt=qt[D].image[ht].image;Vt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,D+1,0,0,gt.width,gt.height,kt,It,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,D+1,St,gt.width,gt.height,0,kt,It,gt.data)}}else{Vt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,kt,It,rt[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,St,kt,It,rt[ht]);for(let D=0;D<qt.length;D++){let mt=qt[D];Vt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,D+1,0,0,kt,It,mt.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,D+1,St,kt,It,mt.image[ht])}}}v(w,Kt)&&_(i.TEXTURE_CUBE_MAP),Q.__version=it.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function vt(E,w,O,st,it,Q){let Et=r.convert(O.format,O.colorSpace),ct=r.convert(O.type),_t=y(O.internalFormat,Et,ct,O.colorSpace);if(!n.get(w).__hasExternalTextures){let Bt=Math.max(1,w.width>>Q),rt=Math.max(1,w.height>>Q);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,_t,Bt,rt,w.depth,0,Et,ct,null):e.texImage2D(it,Q,_t,Bt,rt,0,Et,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),q(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,it,n.get(O).__webglTexture,0,et(w)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,it,n.get(O).__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(E,w,O){if(i.bindRenderbuffer(i.RENDERBUFFER,E),w.depthBuffer&&!w.stencilBuffer){let st=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(O||q(w)){let it=w.depthTexture;it&&it.isDepthTexture&&(it.type===dn?st=i.DEPTH_COMPONENT32F:it.type===Kn&&(st=i.DEPTH_COMPONENT24));let Q=et(w);q(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,st,w.width,w.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,st,w.width,w.height)}else i.renderbufferStorage(i.RENDERBUFFER,st,w.width,w.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,E)}else if(w.depthBuffer&&w.stencilBuffer){let st=et(w);O&&q(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,i.DEPTH24_STENCIL8,w.width,w.height):q(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,i.DEPTH24_STENCIL8,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,E)}else{let st=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let it=0;it<st.length;it++){let Q=st[it],Et=r.convert(Q.format,Q.colorSpace),ct=r.convert(Q.type),_t=y(Q.internalFormat,Et,ct,Q.colorSpace),Rt=et(w);O&&q(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,_t,w.width,w.height):q(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,_t,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,_t,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(E,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);let st=n.get(w.depthTexture).__webglTexture,it=et(w);if(w.depthTexture.format===yi)q(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(w.depthTexture.format===ss)q(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function At(E){let w=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!w.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ft(w.__webglFramebuffer,E)}else if(O){w.__webglDepthbuffer=[];for(let st=0;st<6;st++)e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[st]),w.__webglDepthbuffer[st]=i.createRenderbuffer(),Lt(w.__webglDepthbuffer[st],E,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=i.createRenderbuffer(),Lt(w.__webglDepthbuffer,E,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function N(E,w,O){let st=n.get(E);w!==void 0&&vt(st.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&At(E)}function A(E){let w=E.texture,O=n.get(E),st=n.get(w);E.addEventListener("dispose",L),E.isWebGLMultipleRenderTargets!==!0&&(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=w.version,o.memory.textures++);let it=E.isWebGLCubeRenderTarget===!0,Q=E.isWebGLMultipleRenderTargets===!0,Et=m(E)||a;if(it){O.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(a&&w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer[ct]=[];for(let _t=0;_t<w.mipmaps.length;_t++)O.__webglFramebuffer[ct][_t]=i.createFramebuffer()}else O.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer=[];for(let ct=0;ct<w.mipmaps.length;ct++)O.__webglFramebuffer[ct]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Q)if(s.drawBuffers){let ct=E.texture;for(let _t=0,Rt=ct.length;_t<Rt;_t++){let Bt=n.get(ct[_t]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&E.samples>0&&q(E)===!1){let ct=Q?w:[w];O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let _t=0;_t<ct.length;_t++){let Rt=ct[_t];O.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[_t]);let Bt=r.convert(Rt.format,Rt.colorSpace),rt=r.convert(Rt.type),jt=y(Rt.internalFormat,Bt,rt,Rt.colorSpace,E.isXRRenderTarget===!0),Kt=et(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,jt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,O.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(O.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),V(i.TEXTURE_CUBE_MAP,w,Et);for(let ct=0;ct<6;ct++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)vt(O.__webglFramebuffer[ct][_t],E,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,_t);else vt(O.__webglFramebuffer[ct],E,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);v(w,Et)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Q){let ct=E.texture;for(let _t=0,Rt=ct.length;_t<Rt;_t++){let Bt=ct[_t],rt=n.get(Bt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),V(i.TEXTURE_2D,Bt,Et),vt(O.__webglFramebuffer,E,Bt,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,0),v(Bt,Et)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(a?ct=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ct,st.__webglTexture),V(ct,w,Et),a&&w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)vt(O.__webglFramebuffer[_t],E,w,i.COLOR_ATTACHMENT0,ct,_t);else vt(O.__webglFramebuffer,E,w,i.COLOR_ATTACHMENT0,ct,0);v(w,Et)&&_(ct),e.unbindTexture()}E.depthBuffer&&At(E)}function $(E){let w=m(E)||a,O=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let st=0,it=O.length;st<it;st++){let Q=O[st];if(v(Q,w)){let Et=E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ct=n.get(Q).__webglTexture;e.bindTexture(Et,ct),_(Et),e.unbindTexture()}}}function k(E){if(a&&E.samples>0&&q(E)===!1){let w=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],O=E.width,st=E.height,it=i.COLOR_BUFFER_BIT,Q=[],Et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(E),_t=E.isWebGLMultipleRenderTargets===!0;if(_t)for(let Rt=0;Rt<w.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let Rt=0;Rt<w.length;Rt++){Q.push(i.COLOR_ATTACHMENT0+Rt),E.depthBuffer&&Q.push(Et);let Bt=ct.__ignoreDepthValues!==void 0?ct.__ignoreDepthValues:!1;if(Bt===!1&&(E.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),_t&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[Rt]),Bt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Et]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Et])),_t){let rt=n.get(w[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,O,st,0,0,O,st,it,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Rt=0;Rt<w.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,ct.__webglColorRenderbuffer[Rt]);let Bt=n.get(w[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}}function et(E){return Math.min(s.maxSamples,E.samples)}function q(E){let w=n.get(E);return a&&E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function wt(E){let w=o.render.frame;h.get(E)!==w&&(h.set(E,w),E.update())}function ut(E,w){let O=E.colorSpace,st=E.format,it=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===Ta||O!==yn&&O!==un&&(ee.getTransfer(O)===re?a===!1?t.has("EXT_sRGB")===!0&&st===sn?(E.format=Ta,E.minFilter=xe,E.generateMipmaps=!1):w=kr.sRGBToLinear(w):(st!==sn||it!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),w}this.allocateTextureUnit=I,this.resetTextureUnits=K,this.setTexture2D=B,this.setTexture2DArray=J,this.setTexture3D=Z,this.setTextureCube=Y,this.rebindTextures=N,this.setupRenderTarget=A,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=k,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=q}function Mg(i,t,e){let n=e.isWebGL2;function s(r,o=un){let a,l=ee.getTransfer(o);if(r===jn)return i.UNSIGNED_BYTE;if(r===Dh)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Uh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===ud)return i.BYTE;if(r===dd)return i.SHORT;if(r===_l)return i.UNSIGNED_SHORT;if(r===Lh)return i.INT;if(r===Kn)return i.UNSIGNED_INT;if(r===dn)return i.FLOAT;if(r===Tn)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===fd)return i.ALPHA;if(r===sn)return i.RGBA;if(r===pd)return i.LUMINANCE;if(r===md)return i.LUMINANCE_ALPHA;if(r===yi)return i.DEPTH_COMPONENT;if(r===ss)return i.DEPTH_STENCIL;if(r===Ta)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===gd)return i.RED;if(r===zh)return i.RED_INTEGER;if(r===xd)return i.RG;if(r===Nh)return i.RG_INTEGER;if(r===Fh)return i.RGBA_INTEGER;if(r===Ho||r===Go||r===Vo||r===Wo)if(l===re)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Ho)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Go)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Vo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Wo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Ho)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Go)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Vo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Wo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ec||r===nc||r===ic||r===sc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ec)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===nc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ic)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===sc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Oh)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===rc||r===oc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===rc)return l===re?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===oc)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ac||r===lc||r===cc||r===hc||r===uc||r===dc||r===fc||r===pc||r===mc||r===gc||r===xc||r===_c||r===yc||r===vc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===ac)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===lc)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===cc)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===hc)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===uc)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===dc)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===fc)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===pc)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===mc)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===gc)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===xc)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===_c)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===yc)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===vc)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Xo||r===Mc||r===wc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Xo)return l===re?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Mc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===wc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===_d||r===bc||r===Ec||r===Sc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Xo)return a.COMPRESSED_RED_RGTC1_EXT;if(r===bc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ec)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Sc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===_i?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Ha=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},dt=class extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}},wg={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ga=class extends ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=e.getContextAttributes(),m=null,p=null,v=[],_=[],y=new at,P=null,R=new Xe;R.layers.enable(1),R.viewport=new Ce;let T=new Xe;T.layers.enable(2),T.viewport=new Ce;let L=[R,T],M=new Ha;M.layers.enable(1),M.layers.enable(2);let b=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let tt=v[V];return tt===void 0&&(tt=new Rs,v[V]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(V){let tt=v[V];return tt===void 0&&(tt=new Rs,v[V]=tt),tt.getGripSpace()},this.getHand=function(V){let tt=v[V];return tt===void 0&&(tt=new Rs,v[V]=tt),tt.getHandSpace()};function H(V){let tt=_.indexOf(V.inputSource);if(tt===-1)return;let pt=v[tt];pt!==void 0&&(pt.update(V.inputSource,V.frame,c||o),pt.dispatchEvent({type:V.type,data:V.inputSource}))}function K(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",I);for(let V=0;V<v.length;V++){let tt=_[V];tt!==null&&(_[V]=null,v[V].disconnect(tt))}b=null,U=null,t.setRenderTarget(m),f=null,d=null,u=null,s=null,p=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",K),s.addEventListener("inputsourceschange",I),x.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(y),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let tt={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Bn(f.framebufferWidth,f.framebufferHeight,{format:sn,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let tt=null,pt=null,bt=null;x.depth&&(bt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=x.stencil?ss:yi,pt=x.stencil?_i:Kn);let vt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),p=new Bn(d.textureWidth,d.textureHeight,{format:sn,type:jn,depthTexture:new Kr(d.textureWidth,d.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let Lt=t.properties.get(p);Lt.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(V){for(let tt=0;tt<V.removed.length;tt++){let pt=V.removed[tt],bt=_.indexOf(pt);bt>=0&&(_[bt]=null,v[bt].disconnect(pt))}for(let tt=0;tt<V.added.length;tt++){let pt=V.added[tt],bt=_.indexOf(pt);if(bt===-1){for(let Lt=0;Lt<v.length;Lt++)if(Lt>=_.length){_.push(pt),bt=Lt;break}else if(_[Lt]===null){_[Lt]=pt,bt=Lt;break}if(bt===-1)break}let vt=v[bt];vt&&vt.connect(pt)}}let z=new C,B=new C;function J(V,tt,pt){z.setFromMatrixPosition(tt.matrixWorld),B.setFromMatrixPosition(pt.matrixWorld);let bt=z.distanceTo(B),vt=tt.projectionMatrix.elements,Lt=pt.projectionMatrix.elements,Ft=vt[14]/(vt[10]-1),At=vt[14]/(vt[10]+1),N=(vt[9]+1)/vt[5],A=(vt[9]-1)/vt[5],$=(vt[8]-1)/vt[0],k=(Lt[8]+1)/Lt[0],et=Ft*$,q=Ft*k,wt=bt/(-$+k),ut=wt*-$;tt.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ut),V.translateZ(wt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();let E=Ft+wt,w=At+wt,O=et-ut,st=q+(bt-ut),it=N*At/w*E,Q=A*At/w*E;V.projectionMatrix.makePerspective(O,st,it,Q,E,w),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function Z(V,tt){tt===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(tt.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;M.near=T.near=R.near=V.near,M.far=T.far=R.far=V.far,(b!==M.near||U!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),b=M.near,U=M.far);let tt=V.parent,pt=M.cameras;Z(M,tt);for(let bt=0;bt<pt.length;bt++)Z(pt[bt],tt);pt.length===2?J(M,R,T):M.projectionMatrix.copy(R.projectionMatrix),Y(V,M,tt)};function Y(V,tt,pt){pt===null?V.matrix.copy(tt.matrixWorld):(V.matrix.copy(pt.matrixWorld),V.matrix.invert(),V.matrix.multiply(tt.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(tt.projectionMatrix),V.projectionMatrixInverse.copy(tt.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Aa*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)};let j=null;function nt(V,tt){if(h=tt.getViewerPose(c||o),g=tt,h!==null){let pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let bt=!1;pt.length!==M.cameras.length&&(M.cameras.length=0,bt=!0);for(let vt=0;vt<pt.length;vt++){let Lt=pt[vt],Ft=null;if(f!==null)Ft=f.getViewport(Lt);else{let N=u.getViewSubImage(d,Lt);Ft=N.viewport,vt===0&&(t.setRenderTargetTextures(p,N.colorTexture,d.ignoreDepthValues?void 0:N.depthStencilTexture),t.setRenderTarget(p))}let At=L[vt];At===void 0&&(At=new Xe,At.layers.enable(vt),At.viewport=new Ce,L[vt]=At),At.matrix.fromArray(Lt.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(Lt.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),vt===0&&(M.matrix.copy(At.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),bt===!0&&M.cameras.push(At)}}for(let pt=0;pt<v.length;pt++){let bt=_[pt],vt=v[pt];bt!==null&&vt!==void 0&&vt.update(bt,tt,c||o)}j&&j(V,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let ot=new Xh;ot.setAnimationLoop(nt),this.setAnimationLoop=function(V){j=V},this.dispose=function(){}}};function bg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Wh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Pe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Pe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*_,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pe&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Eg(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function c(v,_){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",m));let P=_.program;n.updateUBOMapping(v,P);let R=t.render.frame;r[v.id]!==R&&(d(v),r[v.id]=R)}function h(v){let _=u();v.__bindingPointIndex=_;let y=i.createBuffer(),P=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,P,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=s[v.id],y=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let R=0,T=y.length;R<T;R++){let L=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,b=L.length;M<b;M++){let U=L[M];if(f(U,R,M,P)===!0){let H=U.__offset,K=Array.isArray(U.value)?U.value:[U.value],I=0;for(let z=0;z<K.length;z++){let B=K[z],J=x(B);typeof B=="number"||typeof B=="boolean"?(U.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,H+I,U.__data)):B.isMatrix3?(U.__data[0]=B.elements[0],U.__data[1]=B.elements[1],U.__data[2]=B.elements[2],U.__data[3]=0,U.__data[4]=B.elements[3],U.__data[5]=B.elements[4],U.__data[6]=B.elements[5],U.__data[7]=0,U.__data[8]=B.elements[6],U.__data[9]=B.elements[7],U.__data[10]=B.elements[8],U.__data[11]=0):(B.toArray(U.__data,I),I+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,_,y,P){let R=v.value,T=_+"_"+y;if(P[T]===void 0)return typeof R=="number"||typeof R=="boolean"?P[T]=R:P[T]=R.clone(),!0;{let L=P[T];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return P[T]=R,!0}else if(L.equals(R)===!1)return L.copy(R),!0}return!1}function g(v){let _=v.uniforms,y=0,P=16;for(let T=0,L=_.length;T<L;T++){let M=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,U=M.length;b<U;b++){let H=M[b],K=Array.isArray(H.value)?H.value:[H.value];for(let I=0,z=K.length;I<z;I++){let B=K[I],J=x(B),Z=y%P;Z!==0&&P-Z<J.boundary&&(y+=P-Z),H.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=J.storage}}}let R=y%P;return R>0&&(y+=P-R),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var zs=class{constructor(t={}){let{canvas:e=Pd(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=le,this._useLegacyLights=!1,this.toneMapping=Jn,this.toneMappingExposure=1;let _=this,y=!1,P=0,R=0,T=null,L=-1,M=null,b=new Ce,U=new Ce,H=null,K=new zt(0),I=0,z=e.width,B=e.height,J=1,Z=null,Y=null,j=new Ce(0,0,z,B),nt=new Ce(0,0,z,B),ot=!1,V=new Us,tt=!1,pt=!1,bt=null,vt=new Zt,Lt=new at,Ft=new C,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function N(){return T===null?J:1}let A=n;function $(S,F){for(let W=0;W<S.length;W++){let X=S[W],G=e.getContext(X,F);if(G!==null)return G}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ml}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",D,!1),e.addEventListener("webglcontextcreationerror",mt,!1),A===null){let F=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&F.shift(),A=$(F,S),A===null)throw $(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&A instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),A.getShaderPrecisionFormat===void 0&&(A.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let k,et,q,wt,ut,E,w,O,st,it,Q,Et,ct,_t,Rt,Bt,rt,jt,Kt,kt,It,St,Vt,te;function de(){k=new Vm(A),et=new Fm(A,k,t),k.init(et),St=new Mg(A,k,et),q=new yg(A,k,et),wt=new qm(A),ut=new ag,E=new vg(A,k,q,ut,et,St,wt),w=new Bm(_),O=new Gm(_),st=new Qd(A,et),Vt=new zm(A,k,st,et),it=new Wm(A,st,wt,Vt),Q=new Zm(A,it,st,wt),Kt=new Km(A,et,E),Bt=new Om(ut),Et=new og(_,w,O,k,et,Vt,Bt),ct=new bg(_,ut),_t=new cg,Rt=new mg(k,et),jt=new Um(_,w,O,q,Q,d,l),rt=new _g(_,Q,et),te=new Eg(A,wt,et,q),kt=new Nm(A,k,wt,et),It=new Xm(A,k,wt,et),wt.programs=Et.programs,_.capabilities=et,_.extensions=k,_.properties=ut,_.renderLists=_t,_.shadowMap=rt,_.state=q,_.info=wt}de();let qt=new Ga(_,A);this.xr=qt,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let S=k.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=k.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(S){S!==void 0&&(J=S,this.setSize(z,B,!1))},this.getSize=function(S){return S.set(z,B)},this.setSize=function(S,F,W=!0){if(qt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=S,B=F,e.width=Math.floor(S*J),e.height=Math.floor(F*J),W===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(z*J,B*J).floor()},this.setDrawingBufferSize=function(S,F,W){z=S,B=F,J=W,e.width=Math.floor(S*W),e.height=Math.floor(F*W),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(b)},this.getViewport=function(S){return S.copy(j)},this.setViewport=function(S,F,W,X){S.isVector4?j.set(S.x,S.y,S.z,S.w):j.set(S,F,W,X),q.viewport(b.copy(j).multiplyScalar(J).floor())},this.getScissor=function(S){return S.copy(nt)},this.setScissor=function(S,F,W,X){S.isVector4?nt.set(S.x,S.y,S.z,S.w):nt.set(S,F,W,X),q.scissor(U.copy(nt).multiplyScalar(J).floor())},this.getScissorTest=function(){return ot},this.setScissorTest=function(S){q.setScissorTest(ot=S)},this.setOpaqueSort=function(S){Z=S},this.setTransparentSort=function(S){Y=S},this.getClearColor=function(S){return S.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor.apply(jt,arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha.apply(jt,arguments)},this.clear=function(S=!0,F=!0,W=!0){let X=0;if(S){let G=!1;if(T!==null){let Mt=T.texture.format;G=Mt===Fh||Mt===Nh||Mt===zh}if(G){let Mt=T.texture.type,Ct=Mt===jn||Mt===Kn||Mt===_l||Mt===_i||Mt===Dh||Mt===Uh,Ut=jt.getClearColor(),Ot=jt.getClearAlpha(),Xt=Ut.r,Ht=Ut.g,Gt=Ut.b;Ct?(f[0]=Xt,f[1]=Ht,f[2]=Gt,f[3]=Ot,A.clearBufferuiv(A.COLOR,0,f)):(g[0]=Xt,g[1]=Ht,g[2]=Gt,g[3]=Ot,A.clearBufferiv(A.COLOR,0,g))}else X|=A.COLOR_BUFFER_BIT}F&&(X|=A.DEPTH_BUFFER_BIT),W&&(X|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",D,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),_t.dispose(),Rt.dispose(),ut.dispose(),w.dispose(),O.dispose(),Q.dispose(),Vt.dispose(),te.dispose(),Et.dispose(),qt.dispose(),qt.removeEventListener("sessionstart",Ge),qt.removeEventListener("sessionend",se),bt&&(bt.dispose(),bt=null),Ve.stop()};function ht(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let S=wt.autoReset,F=rt.enabled,W=rt.autoUpdate,X=rt.needsUpdate,G=rt.type;de(),wt.autoReset=S,rt.enabled=F,rt.autoUpdate=W,rt.needsUpdate=X,rt.type=G}function mt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function gt(S){let F=S.target;F.removeEventListener("dispose",gt),Nt(F)}function Nt(S){Dt(S),ut.remove(S)}function Dt(S){let F=ut.get(S).programs;F!==void 0&&(F.forEach(function(W){Et.releaseProgram(W)}),S.isShaderMaterial&&Et.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,W,X,G,Mt){F===null&&(F=At);let Ct=G.isMesh&&G.matrixWorld.determinant()<0,Ut=Au(S,F,W,X,G);q.setMaterial(X,Ct);let Ot=W.index,Xt=1;if(X.wireframe===!0){if(Ot=it.getWireframeAttribute(W),Ot===void 0)return;Xt=2}let Ht=W.drawRange,Gt=W.attributes.position,ge=Ht.start*Xt,Qe=(Ht.start+Ht.count)*Xt;Mt!==null&&(ge=Math.max(ge,Mt.start*Xt),Qe=Math.min(Qe,(Mt.start+Mt.count)*Xt)),Ot!==null?(ge=Math.max(ge,0),Qe=Math.min(Qe,Ot.count)):Gt!=null&&(ge=Math.max(ge,0),Qe=Math.min(Qe,Gt.count));let Ae=Qe-ge;if(Ae<0||Ae===1/0)return;Vt.setup(G,X,Ut,W,Ot);let Rn,ae=kt;if(Ot!==null&&(Rn=st.get(Ot),ae=It,ae.setIndex(Rn)),G.isMesh)X.wireframe===!0?(q.setLineWidth(X.wireframeLinewidth*N()),ae.setMode(A.LINES)):ae.setMode(A.TRIANGLES);else if(G.isLine){let Yt=X.linewidth;Yt===void 0&&(Yt=1),q.setLineWidth(Yt*N()),G.isLineSegments?ae.setMode(A.LINES):G.isLineLoop?ae.setMode(A.LINE_LOOP):ae.setMode(A.LINE_STRIP)}else G.isPoints?ae.setMode(A.POINTS):G.isSprite&&ae.setMode(A.TRIANGLES);if(G.isBatchedMesh)ae.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)ae.renderInstances(ge,Ae,G.count);else if(W.isInstancedBufferGeometry){let Yt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,No=Math.min(W.instanceCount,Yt);ae.renderInstances(ge,Ae,No)}else ae.render(ge,Ae)};function ne(S,F,W){S.transparent===!0&&S.side===we&&S.forceSinglePass===!1?(S.side=Pe,S.needsUpdate=!0,er(S,F,W),S.side=Qn,S.needsUpdate=!0,er(S,F,W),S.side=we):er(S,F,W)}this.compile=function(S,F,W=null){W===null&&(W=S),m=Rt.get(W),m.init(),v.push(m),W.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),S!==W&&S.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights(_._useLegacyLights);let X=new Set;return S.traverse(function(G){let Mt=G.material;if(Mt)if(Array.isArray(Mt))for(let Ct=0;Ct<Mt.length;Ct++){let Ut=Mt[Ct];ne(Ut,W,G),X.add(Ut)}else ne(Mt,W,G),X.add(Mt)}),v.pop(),m=null,X},this.compileAsync=function(S,F,W=null){let X=this.compile(S,F,W);return new Promise(G=>{function Mt(){if(X.forEach(function(Ct){ut.get(Ct).currentProgram.isReady()&&X.delete(Ct)}),X.size===0){G(S);return}setTimeout(Mt,10)}k.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let ie=null;function Te(S){ie&&ie(S)}function Ge(){Ve.stop()}function se(){Ve.start()}let Ve=new Xh;Ve.setAnimationLoop(Te),typeof self<"u"&&Ve.setContext(self),this.setAnimationLoop=function(S){ie=S,qt.setAnimationLoop(S),S===null?Ve.stop():Ve.start()},qt.addEventListener("sessionstart",Ge),qt.addEventListener("sessionend",se),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),qt.enabled===!0&&qt.isPresenting===!0&&(qt.cameraAutoUpdate===!0&&qt.updateCamera(F),F=qt.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,F,T),m=Rt.get(S,v.length),m.init(),v.push(m),vt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),V.setFromProjectionMatrix(vt),pt=this.localClippingEnabled,tt=Bt.init(this.clippingPlanes,pt),x=_t.get(S,p.length),x.init(),p.push(x),bn(S,F,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(Z,Y),this.info.render.frame++,tt===!0&&Bt.beginShadows();let W=m.state.shadowsArray;if(rt.render(W,S,F),tt===!0&&Bt.endShadows(),this.info.autoReset===!0&&this.info.reset(),jt.render(x,S),m.setupLights(_._useLegacyLights),F.isArrayCamera){let X=F.cameras;for(let G=0,Mt=X.length;G<Mt;G++){let Ct=X[G];Vl(x,S,Ct,Ct.viewport)}}else Vl(x,S,F);T!==null&&(E.updateMultisampleRenderTarget(T),E.updateRenderTargetMipmap(T)),S.isScene===!0&&S.onAfterRender(_,S,F),Vt.resetDefaultState(),L=-1,M=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function bn(S,F,W,X){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||V.intersectsSprite(S)){X&&Ft.setFromMatrixPosition(S.matrixWorld).applyMatrix4(vt);let Ct=Q.update(S),Ut=S.material;Ut.visible&&x.push(S,Ct,Ut,W,Ft.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||V.intersectsObject(S))){let Ct=Q.update(S),Ut=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ft.copy(S.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Ft.copy(Ct.boundingSphere.center)),Ft.applyMatrix4(S.matrixWorld).applyMatrix4(vt)),Array.isArray(Ut)){let Ot=Ct.groups;for(let Xt=0,Ht=Ot.length;Xt<Ht;Xt++){let Gt=Ot[Xt],ge=Ut[Gt.materialIndex];ge&&ge.visible&&x.push(S,Ct,ge,W,Ft.z,Gt)}}else Ut.visible&&x.push(S,Ct,Ut,W,Ft.z,null)}}let Mt=S.children;for(let Ct=0,Ut=Mt.length;Ct<Ut;Ct++)bn(Mt[Ct],F,W,X)}function Vl(S,F,W,X){let G=S.opaque,Mt=S.transmissive,Ct=S.transparent;m.setupLightsView(W),tt===!0&&Bt.setGlobalState(_.clippingPlanes,W),Mt.length>0&&Tu(G,Mt,F,W),X&&q.viewport(b.copy(X)),G.length>0&&tr(G,F,W),Mt.length>0&&tr(Mt,F,W),Ct.length>0&&tr(Ct,F,W),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Tu(S,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;let Mt=et.isWebGL2;bt===null&&(bt=new Bn(1,1,{generateMipmaps:!0,type:k.has("EXT_color_buffer_half_float")?Tn:jn,minFilter:is,samples:Mt?4:0})),_.getDrawingBufferSize(Lt),Mt?bt.setSize(Lt.x,Lt.y):bt.setSize(Ra(Lt.x),Ra(Lt.y));let Ct=_.getRenderTarget();_.setRenderTarget(bt),_.getClearColor(K),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear();let Ut=_.toneMapping;_.toneMapping=Jn,tr(S,W,X),E.updateMultisampleRenderTarget(bt),E.updateRenderTargetMipmap(bt);let Ot=!1;for(let Xt=0,Ht=F.length;Xt<Ht;Xt++){let Gt=F[Xt],ge=Gt.object,Qe=Gt.geometry,Ae=Gt.material,Rn=Gt.group;if(Ae.side===we&&ge.layers.test(X.layers)){let ae=Ae.side;Ae.side=Pe,Ae.needsUpdate=!0,Wl(ge,W,X,Qe,Ae,Rn),Ae.side=ae,Ae.needsUpdate=!0,Ot=!0}}Ot===!0&&(E.updateMultisampleRenderTarget(bt),E.updateRenderTargetMipmap(bt)),_.setRenderTarget(Ct),_.setClearColor(K,I),_.toneMapping=Ut}function tr(S,F,W){let X=F.isScene===!0?F.overrideMaterial:null;for(let G=0,Mt=S.length;G<Mt;G++){let Ct=S[G],Ut=Ct.object,Ot=Ct.geometry,Xt=X===null?Ct.material:X,Ht=Ct.group;Ut.layers.test(W.layers)&&Wl(Ut,F,W,Ot,Xt,Ht)}}function Wl(S,F,W,X,G,Mt){S.onBeforeRender(_,F,W,X,G,Mt),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(_,F,W,X,S,Mt),G.transparent===!0&&G.side===we&&G.forceSinglePass===!1?(G.side=Pe,G.needsUpdate=!0,_.renderBufferDirect(W,F,X,G,S,Mt),G.side=Qn,G.needsUpdate=!0,_.renderBufferDirect(W,F,X,G,S,Mt),G.side=we):_.renderBufferDirect(W,F,X,G,S,Mt),S.onAfterRender(_,F,W,X,G,Mt)}function er(S,F,W){F.isScene!==!0&&(F=At);let X=ut.get(S),G=m.state.lights,Mt=m.state.shadowsArray,Ct=G.state.version,Ut=Et.getParameters(S,G.state,Mt,F,W),Ot=Et.getProgramCacheKey(Ut),Xt=X.programs;X.environment=S.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(S.isMeshStandardMaterial?O:w).get(S.envMap||X.environment),Xt===void 0&&(S.addEventListener("dispose",gt),Xt=new Map,X.programs=Xt);let Ht=Xt.get(Ot);if(Ht!==void 0){if(X.currentProgram===Ht&&X.lightsStateVersion===Ct)return ql(S,Ut),Ht}else Ut.uniforms=Et.getUniforms(S),S.onBuild(W,Ut,_),S.onBeforeCompile(Ut,_),Ht=Et.acquireProgram(Ut,Ot),Xt.set(Ot,Ht),X.uniforms=Ut.uniforms;let Gt=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Gt.clippingPlanes=Bt.uniform),ql(S,Ut),X.needsLights=Cu(S),X.lightsStateVersion=Ct,X.needsLights&&(Gt.ambientLightColor.value=G.state.ambient,Gt.lightProbe.value=G.state.probe,Gt.directionalLights.value=G.state.directional,Gt.directionalLightShadows.value=G.state.directionalShadow,Gt.spotLights.value=G.state.spot,Gt.spotLightShadows.value=G.state.spotShadow,Gt.rectAreaLights.value=G.state.rectArea,Gt.ltc_1.value=G.state.rectAreaLTC1,Gt.ltc_2.value=G.state.rectAreaLTC2,Gt.pointLights.value=G.state.point,Gt.pointLightShadows.value=G.state.pointShadow,Gt.hemisphereLights.value=G.state.hemi,Gt.directionalShadowMap.value=G.state.directionalShadowMap,Gt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Gt.spotShadowMap.value=G.state.spotShadowMap,Gt.spotLightMatrix.value=G.state.spotLightMatrix,Gt.spotLightMap.value=G.state.spotLightMap,Gt.pointShadowMap.value=G.state.pointShadowMap,Gt.pointShadowMatrix.value=G.state.pointShadowMatrix),X.currentProgram=Ht,X.uniformsList=null,Ht}function Xl(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=ts.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function ql(S,F){let W=ut.get(S);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function Au(S,F,W,X,G){F.isScene!==!0&&(F=At),E.resetTextureUnits();let Mt=F.fog,Ct=X.isMeshStandardMaterial?F.environment:null,Ut=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:yn,Ot=(X.isMeshStandardMaterial?O:w).get(X.envMap||Ct),Xt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ht=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Gt=!!W.morphAttributes.position,ge=!!W.morphAttributes.normal,Qe=!!W.morphAttributes.color,Ae=Jn;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ae=_.toneMapping);let Rn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ae=Rn!==void 0?Rn.length:0,Yt=ut.get(X),No=m.state.lights;if(tt===!0&&(pt===!0||S!==M)){let cn=S===M&&X.id===L;Bt.setState(X,S,cn)}let fe=!1;X.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==No.state.version||Yt.outputColorSpace!==Ut||G.isBatchedMesh&&Yt.batching===!1||!G.isBatchedMesh&&Yt.batching===!0||G.isInstancedMesh&&Yt.instancing===!1||!G.isInstancedMesh&&Yt.instancing===!0||G.isSkinnedMesh&&Yt.skinning===!1||!G.isSkinnedMesh&&Yt.skinning===!0||G.isInstancedMesh&&Yt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Yt.instancingColor===!1&&G.instanceColor!==null||Yt.envMap!==Ot||X.fog===!0&&Yt.fog!==Mt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Bt.numPlanes||Yt.numIntersection!==Bt.numIntersection)||Yt.vertexAlphas!==Xt||Yt.vertexTangents!==Ht||Yt.morphTargets!==Gt||Yt.morphNormals!==ge||Yt.morphColors!==Qe||Yt.toneMapping!==Ae||et.isWebGL2===!0&&Yt.morphTargetsCount!==ae)&&(fe=!0):(fe=!0,Yt.__version=X.version);let ci=Yt.currentProgram;fe===!0&&(ci=er(X,F,G));let Yl=!1,ys=!1,Fo=!1,Fe=ci.getUniforms(),hi=Yt.uniforms;if(q.useProgram(ci.program)&&(Yl=!0,ys=!0,Fo=!0),X.id!==L&&(L=X.id,ys=!0),Yl||M!==S){Fe.setValue(A,"projectionMatrix",S.projectionMatrix),Fe.setValue(A,"viewMatrix",S.matrixWorldInverse);let cn=Fe.map.cameraPosition;cn!==void 0&&cn.setValue(A,Ft.setFromMatrixPosition(S.matrixWorld)),et.logarithmicDepthBuffer&&Fe.setValue(A,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Fe.setValue(A,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,ys=!0,Fo=!0)}if(G.isSkinnedMesh){Fe.setOptional(A,G,"bindMatrix"),Fe.setOptional(A,G,"bindMatrixInverse");let cn=G.skeleton;cn&&(et.floatVertexTextures?(cn.boneTexture===null&&cn.computeBoneTexture(),Fe.setValue(A,"boneTexture",cn.boneTexture,E)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}G.isBatchedMesh&&(Fe.setOptional(A,G,"batchingTexture"),Fe.setValue(A,"batchingTexture",G._matricesTexture,E));let Oo=W.morphAttributes;if((Oo.position!==void 0||Oo.normal!==void 0||Oo.color!==void 0&&et.isWebGL2===!0)&&Kt.update(G,W,ci),(ys||Yt.receiveShadow!==G.receiveShadow)&&(Yt.receiveShadow=G.receiveShadow,Fe.setValue(A,"receiveShadow",G.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(hi.envMap.value=Ot,hi.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),ys&&(Fe.setValue(A,"toneMappingExposure",_.toneMappingExposure),Yt.needsLights&&Ru(hi,Fo),Mt&&X.fog===!0&&ct.refreshFogUniforms(hi,Mt),ct.refreshMaterialUniforms(hi,X,J,B,bt),ts.upload(A,Xl(Yt),hi,E)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ts.upload(A,Xl(Yt),hi,E),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Fe.setValue(A,"center",G.center),Fe.setValue(A,"modelViewMatrix",G.modelViewMatrix),Fe.setValue(A,"normalMatrix",G.normalMatrix),Fe.setValue(A,"modelMatrix",G.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let cn=X.uniformsGroups;for(let Bo=0,Pu=cn.length;Bo<Pu;Bo++)if(et.isWebGL2){let $l=cn[Bo];te.update($l,ci),te.bind($l,ci)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ci}function Ru(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Cu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(S,F,W){ut.get(S.texture).__webglTexture=F,ut.get(S.depthTexture).__webglTexture=W;let X=ut.get(S);X.__hasExternalTextures=!0,X.__hasExternalTextures&&(X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||k.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,F){let W=ut.get(S);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,W=0){T=S,P=F,R=W;let X=!0,G=null,Mt=!1,Ct=!1;if(S){let Ot=ut.get(S);Ot.__useDefaultFramebuffer!==void 0?(q.bindFramebuffer(A.FRAMEBUFFER,null),X=!1):Ot.__webglFramebuffer===void 0?E.setupRenderTarget(S):Ot.__hasExternalTextures&&E.rebindTextures(S,ut.get(S.texture).__webglTexture,ut.get(S.depthTexture).__webglTexture);let Xt=S.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Ct=!0);let Ht=ut.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ht[F])?G=Ht[F][W]:G=Ht[F],Mt=!0):et.isWebGL2&&S.samples>0&&E.useMultisampledRTT(S)===!1?G=ut.get(S).__webglMultisampledFramebuffer:Array.isArray(Ht)?G=Ht[W]:G=Ht,b.copy(S.viewport),U.copy(S.scissor),H=S.scissorTest}else b.copy(j).multiplyScalar(J).floor(),U.copy(nt).multiplyScalar(J).floor(),H=ot;if(q.bindFramebuffer(A.FRAMEBUFFER,G)&&et.drawBuffers&&X&&q.drawBuffers(S,G),q.viewport(b),q.scissor(U),q.setScissorTest(H),Mt){let Ot=ut.get(S.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ot.__webglTexture,W)}else if(Ct){let Ot=ut.get(S.texture),Xt=F||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ot.__webglTexture,W||0,Xt)}L=-1},this.readRenderTargetPixels=function(S,F,W,X,G,Mt,Ct){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ut=Ut[Ct]),Ut){q.bindFramebuffer(A.FRAMEBUFFER,Ut);try{let Ot=S.texture,Xt=Ot.format,Ht=Ot.type;if(Xt!==sn&&St.convert(Xt)!==A.getParameter(A.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Gt=Ht===Tn&&(k.has("EXT_color_buffer_half_float")||et.isWebGL2&&k.has("EXT_color_buffer_float"));if(Ht!==jn&&St.convert(Ht)!==A.getParameter(A.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ht===dn&&(et.isWebGL2||k.has("OES_texture_float")||k.has("WEBGL_color_buffer_float")))&&!Gt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-X&&W>=0&&W<=S.height-G&&A.readPixels(F,W,X,G,St.convert(Xt),St.convert(Ht),Mt)}finally{let Ot=T!==null?ut.get(T).__webglFramebuffer:null;q.bindFramebuffer(A.FRAMEBUFFER,Ot)}}},this.copyFramebufferToTexture=function(S,F,W=0){let X=Math.pow(2,-W),G=Math.floor(F.image.width*X),Mt=Math.floor(F.image.height*X);E.setTexture2D(F,0),A.copyTexSubImage2D(A.TEXTURE_2D,W,0,0,S.x,S.y,G,Mt),q.unbindTexture()},this.copyTextureToTexture=function(S,F,W,X=0){let G=F.image.width,Mt=F.image.height,Ct=St.convert(W.format),Ut=St.convert(W.type);E.setTexture2D(W,0),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,W.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,W.unpackAlignment),F.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,X,S.x,S.y,G,Mt,Ct,Ut,F.image.data):F.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,X,S.x,S.y,F.mipmaps[0].width,F.mipmaps[0].height,Ct,F.mipmaps[0].data):A.texSubImage2D(A.TEXTURE_2D,X,S.x,S.y,Ct,Ut,F.image),X===0&&W.generateMipmaps&&A.generateMipmap(A.TEXTURE_2D),q.unbindTexture()},this.copyTextureToTexture3D=function(S,F,W,X,G=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Mt=S.max.x-S.min.x+1,Ct=S.max.y-S.min.y+1,Ut=S.max.z-S.min.z+1,Ot=St.convert(X.format),Xt=St.convert(X.type),Ht;if(X.isData3DTexture)E.setTexture3D(X,0),Ht=A.TEXTURE_3D;else if(X.isDataArrayTexture||X.isCompressedArrayTexture)E.setTexture2DArray(X,0),Ht=A.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,X.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,X.unpackAlignment);let Gt=A.getParameter(A.UNPACK_ROW_LENGTH),ge=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Qe=A.getParameter(A.UNPACK_SKIP_PIXELS),Ae=A.getParameter(A.UNPACK_SKIP_ROWS),Rn=A.getParameter(A.UNPACK_SKIP_IMAGES),ae=W.isCompressedTexture?W.mipmaps[G]:W.image;A.pixelStorei(A.UNPACK_ROW_LENGTH,ae.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ae.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,S.min.x),A.pixelStorei(A.UNPACK_SKIP_ROWS,S.min.y),A.pixelStorei(A.UNPACK_SKIP_IMAGES,S.min.z),W.isDataTexture||W.isData3DTexture?A.texSubImage3D(Ht,G,F.x,F.y,F.z,Mt,Ct,Ut,Ot,Xt,ae.data):W.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),A.compressedTexSubImage3D(Ht,G,F.x,F.y,F.z,Mt,Ct,Ut,Ot,ae.data)):A.texSubImage3D(Ht,G,F.x,F.y,F.z,Mt,Ct,Ut,Ot,Xt,ae),A.pixelStorei(A.UNPACK_ROW_LENGTH,Gt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ge),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Qe),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ae),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Rn),G===0&&X.generateMipmaps&&A.generateMipmap(Ht),q.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),q.unbindTexture()},this.resetState=function(){P=0,R=0,T=null,q.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===yl?"display-p3":"srgb",e.unpackColorSpace=ee.workingColorSpace===uo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===le?vi:Bh}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===vi?le:yn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Va=class extends zs{};Va.prototype.isWebGL1Renderer=!0;var Zr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Jr=class extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Ns=class extends Ye{constructor(t=null,e=1,n=1,s,r,o,a,l,c=De,h=De,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fs=class extends pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Yi=new Zt,gh=new Zt,Er=[],xh=new ke,Sg=new Zt,Ss=new Tt,Ts=new vn,Hn=class extends Tt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ke),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),xh.copy(t.boundingBox).applyMatrix4(Yi),this.boundingBox.union(xh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),Ts.copy(t.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Ts)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(n),t.ray.intersectsSphere(Ts)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yi),gh.multiplyMatrices(n,Yi),Ss.matrixWorld=gh,Ss.raycast(t,Er);for(let o=0,a=Er.length;o<a;o++){let l=Er[o];l.instanceId=r,l.object=this,e.push(l)}Er.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Os=class extends kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},_h=new C,yh=new C,vh=new Zt,xa=new Mi,Sr=new vn,jr=class extends _e{constructor(t=new he,e=new Os){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)_h.fromBufferAttribute(e,s-1),yh.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=_h.distanceTo(yh);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(s),Sr.radius+=r,t.ray.intersectsSphere(Sr)===!1)return;vh.copy(s).invert(),xa.copy(t.ray).applyMatrix4(vh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new C,h=new C,u=new C,d=new C,f=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let _=p,y=v-1;_<y;_+=f){let P=g.getX(_),R=g.getX(_+1);if(c.fromBufferAttribute(m,P),h.fromBufferAttribute(m,R),xa.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let L=t.ray.origin.distanceTo(d);L<t.near||L>t.far||e.push({distance:L,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),v=Math.min(m.count,o.start+o.count);for(let _=p,y=v-1;_<y;_+=f){if(c.fromBufferAttribute(m,_),h.fromBufferAttribute(m,_+1),xa.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let R=t.ray.origin.distanceTo(d);R<t.near||R>t.far||e.push({distance:R,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};var Bs=class extends kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mh=new Zt,Wa=new Mi,Tr=new vn,Ar=new C,as=class extends _e{constructor(t=new he,e=new Bs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(s),Tr.radius+=r,t.ray.intersectsSphere(Tr)===!1)return;Mh.copy(s).invert(),Wa.copy(t.ray).applyMatrix4(Mh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);Ar.fromBufferAttribute(u,m),wh(Ar,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Ar.fromBufferAttribute(u,g),wh(Ar,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wh(i,t,e,n,s,r,o){let a=Wa.distanceSqToPoint(i);if(a<e){let l=new C;Wa.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var ni=class extends Ye{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new at:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,s=[],r=[],o=[],a=new C,l=new Zt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ue(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ue(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ks=class extends pn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){let n=e||new at,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xa=class extends ks{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function wl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Rr=new C,_a=new wl,ya=new wl,va=new wl,qa=class extends pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Rr.subVectors(s[0],s[1]).add(s[0]),c=Rr);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Rr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Rr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),_a.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),ya.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),va.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(_a.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ya.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),va.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(_a.calc(l),ya.calc(l),va.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Tg(i,t){let e=1-i;return e*e*t}function Ag(i,t){return 2*(1-i)*i*t}function Rg(i,t){return i*i*t}function Cs(i,t,e,n){return Tg(i,t)+Ag(i,e)+Rg(i,n)}function Cg(i,t){let e=1-i;return e*e*e*t}function Pg(i,t){let e=1-i;return 3*e*e*i*t}function Ig(i,t){return 3*(1-i)*i*i*t}function Lg(i,t){return i*i*i*t}function Ps(i,t,e,n,s){return Cg(i,t)+Pg(i,e)+Ig(i,n)+Lg(i,s)}var Qr=class extends pn{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ps(t,s.x,r.x,o.x,a.x),Ps(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ya=class extends pn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ps(t,s.x,r.x,o.x,a.x),Ps(t,s.y,r.y,o.y,a.y),Ps(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},to=class extends pn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends pn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends pn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Cs(t,s.x,r.x,o.x),Cs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends pn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Cs(t,s.x,r.x,o.x),Cs(t,s.y,r.y,o.y),Cs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(bh(a,l.x,c.x,h.x,u.x),bh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},Za=Object.freeze({__proto__:null,ArcCurve:Xa,CatmullRomCurve3:qa,CubicBezierCurve:Qr,CubicBezierCurve3:Ya,EllipseCurve:ks,LineCurve:to,LineCurve3:$a,QuadraticBezierCurve:eo,QuadraticBezierCurve3:Ka,SplineCurve:no}),Ja=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Za[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Za[s.type]().fromJSON(s))}return this}},io=class extends Ja{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new to(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new eo(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Qr(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new no(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ks(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var ls=class i extends he{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new C,h=new at;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Se=class i extends he{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(f,2));function v(){let y=new C,P=new C,R=0,T=(e-t)/n;for(let L=0;L<=r;L++){let M=[],b=L/r,U=b*(e-t)+t;for(let H=0;H<=s;H++){let K=H/s,I=K*l+a,z=Math.sin(I),B=Math.cos(I);P.x=U*z,P.y=-b*n+m,P.z=U*B,u.push(P.x,P.y,P.z),y.set(z,T,B).normalize(),d.push(y.x,y.y,y.z),f.push(K,1-b),M.push(g++)}x.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){let b=x[M][L],U=x[M+1][L],H=x[M+1][L+1],K=x[M][L+1];h.push(b,U,K),h.push(U,H,K),R+=6}c.addGroup(p,R,0),p+=R}function _(y){let P=g,R=new at,T=new C,L=0,M=y===!0?t:e,b=y===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let U=g;for(let H=0;H<=s;H++){let I=H/s*l+a,z=Math.cos(I),B=Math.sin(I);T.x=M*B,T.y=m*b,T.z=M*z,u.push(T.x,T.y,T.z),d.push(0,b,0),R.x=z*.5+.5,R.y=B*.5*b+.5,f.push(R.x,R.y),g++}for(let H=0;H<s;H++){let K=P+H,I=U+H;y===!0?h.push(I,I+1,K):h.push(I+1,I,K),L+=3}c.addGroup(p,L,y===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mn=class i extends Se{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ja=class i extends he{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new C,y=new C,P=new C;for(let R=0;R<e.length;R+=3)f(e[R+0],_),f(e[R+1],y),f(e[R+2],P),l(_,y,P,v)}function l(v,_,y,P){let R=P+1,T=[];for(let L=0;L<=R;L++){T[L]=[];let M=v.clone().lerp(y,L/R),b=_.clone().lerp(y,L/R),U=R-L;for(let H=0;H<=U;H++)H===0&&L===R?T[L][H]=M:T[L][H]=M.clone().lerp(b,H/U)}for(let L=0;L<R;L++)for(let M=0;M<2*(R-L)-1;M++){let b=Math.floor(M/2);M%2===0?(d(T[L][b+1]),d(T[L+1][b]),d(T[L][b])):(d(T[L][b+1]),d(T[L+1][b+1]),d(T[L+1][b]))}}function c(v){let _=new C;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new C;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=m(v)/2/Math.PI+.5,P=p(v)/Math.PI+.5;o.push(y,1-P)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],P=o[v+4],R=Math.max(_,y,P),T=Math.min(_,y,P);R>.9&&T<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),P<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,_){let y=v*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){let v=new C,_=new C,y=new C,P=new C,R=new at,T=new at,L=new at;for(let M=0,b=0;M<r.length;M+=9,b+=6){v.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),R.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),L.set(o[b+4],o[b+5]),P.copy(v).add(_).add(y).divideScalar(3);let U=m(P);x(R,b+0,v,U),x(T,b+2,_,U),x(L,b+4,y,U)}}function x(v,_,y,P){P<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=P/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var cs=class extends io{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new io().fromJSON(s))}return this}},Dg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Jh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=Og(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Hs(r,o,e,a,l,f,0),o}};function Jh(i,t,e,n,s){let r,o;if(s===Kg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Eh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Eh(r,i[r],i[r+1],o);return o&&po(o,o.next)&&(Vs(o),o=o.next),o}function wi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(po(e,e.next)||ce(e.prev,e,e.next)===0)){if(Vs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Hs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Vg(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?zg(i,n,s,r):Ug(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Vs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ng(wi(i),t,e),Hs(i,t,e,n,s,r,2)):o===2&&Fg(i,t,e,n,s,r):Hs(wi(i),t,e,n,s,r,1);break}}}function Ug(i){let t=i.prev,e=i,n=i.next;if(ce(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ji(s,a,r,l,o,c,g.x,g.y)&&ce(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ce(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Qa(f,g,t,e,n),v=Qa(x,m,t,e,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=p&&y&&y.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ji(a,h,l,u,c,d,_.x,_.y)&&ce(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ji(a,h,l,u,c,d,y.x,y.y)&&ce(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ji(a,h,l,u,c,d,_.x,_.y)&&ce(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ji(a,h,l,u,c,d,y.x,y.y)&&ce(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ng(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!po(s,r)&&jh(s,n,n.next,r)&&Gs(s,r)&&Gs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Vs(n),Vs(n.next),n=i=r),n=n.next}while(n!==i);return wi(n)}function Fg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qg(o,a)){let l=Qh(o,a);o=wi(o,o.next),l=wi(l,l.next),Hs(o,t,e,n,s,r,0),Hs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Og(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Jh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Xg(c));for(s.sort(Bg),r=0;r<s.length;r++)e=kg(s[r],e);return e}function Bg(i,t){return i.x-t.x}function kg(i,t){let e=Hg(i,t);if(!e)return t;let n=Qh(e,i);return wi(n,n.next),wi(e,e.next)}function Hg(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ji(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Gs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Gg(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Gg(i,t){return ce(i.prev,i,t.prev)<0&&ce(t.next,i,i.next)<0}function Vg(i,t,e,n){let s=i;do s.z===0&&(s.z=Qa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wg(s)}function Wg(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Qa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Xg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ji(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function qg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Yg(i,t)&&(Gs(i,t)&&Gs(t,i)&&$g(i,t)&&(ce(i.prev,i,t.prev)||ce(i,t.prev,t))||po(i,t)&&ce(i.prev,i,i.next)>0&&ce(t.prev,t,t.next)>0)}function ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function po(i,t){return i.x===t.x&&i.y===t.y}function jh(i,t,e,n){let s=Pr(ce(i,t,e)),r=Pr(ce(i,t,n)),o=Pr(ce(e,n,i)),a=Pr(ce(e,n,t));return!!(s!==r&&o!==a||s===0&&Cr(i,e,t)||r===0&&Cr(i,n,t)||o===0&&Cr(e,i,n)||a===0&&Cr(e,t,n))}function Cr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Pr(i){return i>0?1:i<0?-1:0}function Yg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&jh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Gs(i,t){return ce(i.prev,i,i.next)<0?ce(i,t,i.next)>=0&&ce(i,i.prev,t)>=0:ce(i,t,i.prev)<0||ce(i,i.next,t)<0}function $g(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qh(i,t){let e=new tl(i.i,i.x,i.y),n=new tl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Eh(i,t,e,n){let s=new tl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Kg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Is=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Sh(t),Th(n,t);let o=t.length;e.forEach(Sh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Th(n,e[l]);let a=Dg.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Sh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Th(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ws=class i extends he{constructor(t=new cs([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Zg,_,y=!1,P,R,T,L;p&&(_=p.getSpacedPoints(h),y=!0,d=!1,P=p.computeFrenetFrames(h,!1),R=new C,T=new C,L=new C),d||(m=0,f=0,g=0,x=0);let M=a.extractPoints(c),b=M.shape,U=M.holes;if(!Is.isClockWise(b)){b=b.reverse();for(let A=0,$=U.length;A<$;A++){let k=U[A];Is.isClockWise(k)&&(U[A]=k.reverse())}}let K=Is.triangulateShape(b,U),I=b;for(let A=0,$=U.length;A<$;A++){let k=U[A];b=b.concat(k)}function z(A,$,k){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),A.clone().addScaledVector($,k)}let B=b.length,J=K.length;function Z(A,$,k){let et,q,wt,ut=A.x-$.x,E=A.y-$.y,w=k.x-A.x,O=k.y-A.y,st=ut*ut+E*E,it=ut*O-E*w;if(Math.abs(it)>Number.EPSILON){let Q=Math.sqrt(st),Et=Math.sqrt(w*w+O*O),ct=$.x-E/Q,_t=$.y+ut/Q,Rt=k.x-O/Et,Bt=k.y+w/Et,rt=((Rt-ct)*O-(Bt-_t)*w)/(ut*O-E*w);et=ct+ut*rt-A.x,q=_t+E*rt-A.y;let jt=et*et+q*q;if(jt<=2)return new at(et,q);wt=Math.sqrt(jt/2)}else{let Q=!1;ut>Number.EPSILON?w>Number.EPSILON&&(Q=!0):ut<-Number.EPSILON?w<-Number.EPSILON&&(Q=!0):Math.sign(E)===Math.sign(O)&&(Q=!0),Q?(et=-E,q=ut,wt=Math.sqrt(st)):(et=ut,q=E,wt=Math.sqrt(st/2))}return new at(et/wt,q/wt)}let Y=[];for(let A=0,$=I.length,k=$-1,et=A+1;A<$;A++,k++,et++)k===$&&(k=0),et===$&&(et=0),Y[A]=Z(I[A],I[k],I[et]);let j=[],nt,ot=Y.concat();for(let A=0,$=U.length;A<$;A++){let k=U[A];nt=[];for(let et=0,q=k.length,wt=q-1,ut=et+1;et<q;et++,wt++,ut++)wt===q&&(wt=0),ut===q&&(ut=0),nt[et]=Z(k[et],k[wt],k[ut]);j.push(nt),ot=ot.concat(nt)}for(let A=0;A<m;A++){let $=A/m,k=f*Math.cos($*Math.PI/2),et=g*Math.sin($*Math.PI/2)+x;for(let q=0,wt=I.length;q<wt;q++){let ut=z(I[q],Y[q],et);vt(ut.x,ut.y,-k)}for(let q=0,wt=U.length;q<wt;q++){let ut=U[q];nt=j[q];for(let E=0,w=ut.length;E<w;E++){let O=z(ut[E],nt[E],et);vt(O.x,O.y,-k)}}}let V=g+x;for(let A=0;A<B;A++){let $=d?z(b[A],ot[A],V):b[A];y?(T.copy(P.normals[0]).multiplyScalar($.x),R.copy(P.binormals[0]).multiplyScalar($.y),L.copy(_[0]).add(T).add(R),vt(L.x,L.y,L.z)):vt($.x,$.y,0)}for(let A=1;A<=h;A++)for(let $=0;$<B;$++){let k=d?z(b[$],ot[$],V):b[$];y?(T.copy(P.normals[A]).multiplyScalar(k.x),R.copy(P.binormals[A]).multiplyScalar(k.y),L.copy(_[A]).add(T).add(R),vt(L.x,L.y,L.z)):vt(k.x,k.y,u/h*A)}for(let A=m-1;A>=0;A--){let $=A/m,k=f*Math.cos($*Math.PI/2),et=g*Math.sin($*Math.PI/2)+x;for(let q=0,wt=I.length;q<wt;q++){let ut=z(I[q],Y[q],et);vt(ut.x,ut.y,u+k)}for(let q=0,wt=U.length;q<wt;q++){let ut=U[q];nt=j[q];for(let E=0,w=ut.length;E<w;E++){let O=z(ut[E],nt[E],et);y?vt(O.x,O.y+_[h-1].y,_[h-1].x+k):vt(O.x,O.y,u+k)}}}tt(),pt();function tt(){let A=s.length/3;if(d){let $=0,k=B*$;for(let et=0;et<J;et++){let q=K[et];Lt(q[2]+k,q[1]+k,q[0]+k)}$=h+m*2,k=B*$;for(let et=0;et<J;et++){let q=K[et];Lt(q[0]+k,q[1]+k,q[2]+k)}}else{for(let $=0;$<J;$++){let k=K[$];Lt(k[2],k[1],k[0])}for(let $=0;$<J;$++){let k=K[$];Lt(k[0]+B*h,k[1]+B*h,k[2]+B*h)}}n.addGroup(A,s.length/3-A,0)}function pt(){let A=s.length/3,$=0;bt(I,$),$+=I.length;for(let k=0,et=U.length;k<et;k++){let q=U[k];bt(q,$),$+=q.length}n.addGroup(A,s.length/3-A,1)}function bt(A,$){let k=A.length;for(;--k>=0;){let et=k,q=k-1;q<0&&(q=A.length-1);for(let wt=0,ut=h+m*2;wt<ut;wt++){let E=B*wt,w=B*(wt+1),O=$+et+E,st=$+q+E,it=$+q+w,Q=$+et+w;Ft(O,st,it,Q)}}}function vt(A,$,k){l.push(A),l.push($),l.push(k)}function Lt(A,$,k){At(A),At($),At(k);let et=s.length/3,q=v.generateTopUV(n,s,et-3,et-2,et-1);N(q[0]),N(q[1]),N(q[2])}function Ft(A,$,k,et){At(A),At($),At(et),At($),At(k),At(et);let q=s.length/3,wt=v.generateSideWallUV(n,s,q-6,q-3,q-2,q-1);N(wt[0]),N(wt[1]),N(wt[3]),N(wt[1]),N(wt[2]),N(wt[3])}function At(A){s.push(l[A*3+0]),s.push(l[A*3+1]),s.push(l[A*3+2])}function N(A){r.push(A.x),r.push(A.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Jg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Za[s.type]().fromJSON(s)),new i(n,t.options)}},Zg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new at(r,o),new at(a,l),new at(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-u),new at(d,1-g),new at(x,1-p)]:[new at(a,1-l),new at(h,1-u),new at(f,1-g),new at(m,1-p)]}};function Jg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ii=class i extends ja{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var hs=class i extends he{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new C,g=new at;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,_=v,y=v+n+1,P=v+n+2,R=v+1;a.push(_,y,R),a.push(y,P,R)}}this.setIndex(a),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ze=class i extends he{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new C,d=new C,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],_=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){let R=P/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(R+y,1-_),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let _=h[p][v+1],y=h[p][v],P=h[p+1][v],R=h[p+1][v+1];(p!==0||o>0)&&f.push(_,y,R),(p!==n-1||l<Math.PI)&&f.push(y,P,R)}this.setIndex(f),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var so=class i extends he{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new C,u=new C,d=new C;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,v=(s+1)*f+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ye=class extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kh,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ir(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function jg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},el=class extends us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tc,endingEnd:Tc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ac:r=t,a=2*e-n;break;case Rc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ac:o=t,l=2*n-e;break;case Rc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+v*o[c+P]+_*o[l+P]+y*o[u+P];return r}},nl=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},il=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ir(e,this.TimeBufferType),this.values=Ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ir(t.times,Array),values:Ir(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new el(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case zr:e=this.InterpolantFactoryMethodLinear;break;case qo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return zr;case this.InterpolantFactoryMethodSmooth:return qo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&jg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=zr;var bi=class extends wn{};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Ur;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends wn{};sl.prototype.ValueTypeName="color";var rl=class extends wn{};rl.prototype.ValueTypeName="number";var ol=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ie.slerpFlat(r,0,o,c-a,o,c,l);return r}},Xs=class extends wn{InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}};Xs.prototype.ValueTypeName="quaternion";Xs.prototype.DefaultInterpolation=zr;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends wn{};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Ur;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends wn{};al.prototype.ValueTypeName="vector";var ro={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ll=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Qg=new ll,Si=class{constructor(t){this.manager=t!==void 0?t:Qg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Si.DEFAULT_MATERIAL_NAME="__DEFAULT";var Un={},cl=class extends Error{constructor(t,e){super(t),this.response=e}},hl=class extends Si{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=ro.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Un[t]!==void 0){Un[t].push({onLoad:e,onProgress:n,onError:s});return}Un[t]=[],Un[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Un[t],u=c.body.getReader(),d=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:_,value:y})=>{if(_)p.close();else{x+=y.byteLength;let P=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let R=0,T=h.length;R<T;R++){let L=h[R];L.onProgress&&L.onProgress(P)}p.enqueue(y),v()}})}}});return new Response(m)}else throw new cl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ro.add(t,c);let h=Un[t];delete Un[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Un[t];if(h===void 0)throw this.manager.itemError(t),c;delete Un[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var ul=class extends Si{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ro.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Ds("img");function l(){h(),ro.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var oo=class extends Si{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new Ns,a=new hl(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(l){let c;try{c=r.parse(l)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:nn,o.wrapT=c.wrapT!==void 0?c.wrapT:nn,o.magFilter=c.magFilter!==void 0?c.magFilter:xe,o.minFilter=c.minFilter!==void 0?c.minFilter:xe,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0?o.colorSpace=c.colorSpace:c.encoding!==void 0&&(o.encoding=c.encoding),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=is),c.mipmapCount===1&&(o.minFilter=xe),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,e&&e(o,c)},n,s),o}},Ti=class extends Si{constructor(t){super(t)}load(t,e,n,s){let r=new Ye,o=new ul(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ao=class extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},lo=class extends ao{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ma=new Zt,Ah=new C,Rh=new C,dl=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ah.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ah),Rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rh),e.updateMatrixWorld(),Ma.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ma),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ma)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var fl=class extends dl{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},co=class extends ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new fl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var bl="\\[\\]\\.:\\/",tx=new RegExp("["+bl+"]","g"),El="[^"+bl+"]",ex="[^"+bl.replace("\\.","")+"]",nx=/((?:WC+[\/:])*)/.source.replace("WC",El),ix=/(WCOD+)?/.source.replace("WCOD",ex),sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",El),rx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",El),ox=new RegExp("^"+nx+ix+sx+rx+"$"),ax=["material","materials","bones","map"],pl=class{constructor(t,e,n){let s=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tx,"")}static parseTrackName(t){let e=ox.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ax.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=pl;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ml}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ml);var Ai=i=>{let t=i;return()=>(t=t*16807%2147483647,(t-1)/2147483646)},Ke=(i,t=i)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},lx={grass(){let[i,t]=Ke(256),e=Ai(3);t.fillStyle="#5f8f3a",t.fillRect(0,0,256,256);for(let n=0;n<9e3;n++){let s=e();t.fillStyle=s<.33?"#4d7b2c":s<.66?"#77a44a":"#6a9a3d",t.fillRect(e()*256,e()*256,1+e()*2,2+e()*3)}for(let n=0;n<60;n++)t.fillStyle=e()<.5?"#9a7a45":"#b8955a",t.fillRect(e()*256,e()*256,2,2);return i},slate(){let[i,t]=Ke(512),e=Ai(11);t.fillStyle="#5d6168",t.fillRect(0,0,512,512);let n=[0,140,260,400,512];for(let s=0;s<4;s++){let r=-e()*120;for(;r<512;){let o=110+e()*150,a=n[s],l=n[s+1]-a,c=70+e()*40;t.fillStyle=`rgb(${c+18},${c+22},${c+30})`,t.fillRect(r+3,a+3,o-6,l-6);for(let h=0;h<40;h++)t.fillStyle=`rgba(${e()<.5?"40,45,55":"120,118,110"},${.08+e()*.12})`,t.beginPath(),t.arc(r+e()*o,a+e()*l,6+e()*26,0,7),t.fill();r+=o}}return i},siding(){let[i,t]=Ke(64,128);t.fillStyle="#ffffff",t.fillRect(0,0,64,128);for(let e=0;e<128;e+=16)t.fillStyle="#c9c9c9",t.fillRect(0,e+13,64,3),t.fillStyle="#eeeeee",t.fillRect(0,e,64,3);return i},brick(){let[i,t]=Ke(128);t.fillStyle="#d8d0c0",t.fillRect(0,0,128,128);let e=Ai(5);for(let n=0,s=0;n<128;n+=16,s++)for(let r=s%2?-16:0;r<128;r+=32){let o=200+e()*40;t.fillStyle=`rgb(${o},${o-15},${o-40})`,t.fillRect(r+1,n+1,30,14)}return i},chain(){let[i,t]=Ke(64);return t.clearRect(0,0,64,64),t.strokeStyle="#111",t.lineWidth=3,t.beginPath(),t.moveTo(0,32),t.lineTo(32,0),t.lineTo(64,32),t.lineTo(32,64),t.closePath(),t.stroke(),i},shingle(){let[i,t]=Ke(128),e=Ai(9);t.fillStyle="#ffffff",t.fillRect(0,0,128,128);for(let n=0,s=0;n<128;n+=16,s++)for(let r=s%2?-12:0;r<128;r+=24){let o=150+e()*70;t.fillStyle=`rgb(${o},${o},${o})`,t.fillRect(r+1,n,22,14)}return i},metalRoof(){let[i,t]=Ke(64);t.fillStyle="#ffffff",t.fillRect(0,0,64,64);for(let e=0;e<64;e+=16)t.fillStyle="#bdbdbd",t.fillRect(e,0,3,64);return i},boards(){let[i,t]=Ke(128),e=Ai(4);t.fillStyle="#ffffff",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=16){let s=200+e()*50;t.fillStyle=`rgb(${s},${s},${s})`,t.fillRect(n+1,0,14,128);for(let r=0;r<8;r++)t.fillStyle="rgba(0,0,0,0.06)",t.fillRect(n+2+e()*12,0,1,128)}return i},bark(){let[i,t]=Ke(64),e=Ai(2);t.fillStyle="#6a5a4a",t.fillRect(0,0,64,64);for(let n=0;n<70;n++)t.fillStyle=e()<.5?"#4a3d32":"#857463",t.fillRect(e()*64,e()*64,2,8+e()*20);return i},concrete(){let[i,t]=Ke(128),e=Ai(8);t.fillStyle="#c8c4bb",t.fillRect(0,0,128,128);for(let n=0;n<1500;n++){let s=170+e()*60;t.fillStyle=`rgb(${s},${s-3},${s-8})`,t.fillRect(e()*128,e()*128,1,1)}return i},rug(){let[i,t]=Ke(128);t.fillStyle="#d7cdb5",t.fillRect(0,0,128,128),t.strokeStyle="#b9ad92",t.lineWidth=3;for(let e=8;e<128;e+=16){t.beginPath();for(let n=0;n<=128;n+=16)t.lineTo(n,e+(n/16%2?6:-6));t.stroke()}return i},wicker(){let[i,t]=Ke(32);t.fillStyle="#5a4436",t.fillRect(0,0,32,32),t.fillStyle="#3e2e24";for(let e=0;e<32;e+=4)t.fillRect(e,0,1,32),t.fillRect(0,e,32,1);return i},leaf(){let[i,t]=Ke(32);t.translate(16,16),t.fillStyle="#ffffff",t.beginPath();for(let e=0;e<6.3;e+=.35){let n=9+Math.sin(e*4)*4;t.lineTo(Math.cos(e)*n*.6,Math.sin(e)*n)}return t.fill(),i},sky(){let[i,t]=Ke(4,256),e=t.createLinearGradient(0,0,0,256);return e.addColorStop(0,"#7f9fc6"),e.addColorStop(.45,"#b9c8d8"),e.addColorStop(.5,"#d7dde2"),e.addColorStop(1,"#d7dde2"),t.fillStyle=e,t.fillRect(0,0,4,256),i}},mo={};function ps(i,t=1,e=1){if(!mo[i]){let s=new ni(lx[i]());s.colorSpace=le,s.wrapS=s.wrapT=Sn,s.anisotropy=4,mo[i]=s}if(t===1&&e===1)return mo[i];let n=mo[i].clone();return n.repeat.set(t,e),n.needsUpdate=!0,n}var Sl=new Map;function ft(i,{map:t,rx:e=1,ry:n=1,rough:s=.85,metal:r=0,...o}={}){let a=[i,t,e.toFixed(2),n.toFixed(2),s,r,JSON.stringify(o)].join("|");return Sl.has(a)||Sl.set(a,new ye({color:i,roughness:s,metalness:r,map:t?ps(t,e,n):null,...o})),Sl.get(a)}var Tl=new Map,tu=(i,t,e)=>{let n=`b${i.toFixed(3)},${t.toFixed(3)},${e.toFixed(3)}`;return Tl.has(n)||Tl.set(n,new fn(i,t,e)),Tl.get(n)};function ue(i,t,e,n,s,{ghost:r=!1,shadow:o=!0}={}){return t.position.set(e,n,s),t.castShadow=o,t.receiveShadow=!0,r&&(t.userData.ghost=!0),i.add(t),t}var Pt=(i,t,e,n,s,r=0,o=0,a=0,l)=>ue(i,new Tt(tu(Math.max(t,.005),Math.max(e,.005),Math.max(n,.005)),s),r,o+e/2,a,l),Ze=(i,t,e,n,s,r=0,o=0,a=0,l=12,c)=>ue(i,new Tt(new Se(t,e,n,l),s),r,o+n/2,a,c),go=(i,t,e,n,s,r,o=1,a)=>ue(i,new Tt(new ii(t,o),e),n,s,r,a),mn=(i,t,e,n,s,r)=>new ke(new C(i,t,e),new C(n,s,r)),Gn=16052972;function Al(i,t,e,n,s,r,o,a=.35){let l=e/2+a,c=t+a*2,h=new cs;h.moveTo(-l,0),h.lineTo(l,0),h.lineTo(0,s),h.closePath();let u=new Tt(new Ws(h,{depth:c,bevelEnabled:!1}),[o,r]);u.rotation.y=Math.PI/2,ue(i,u,-c/2,n,0);let d=[];for(let f=0;f<4;f++){let g=s*f/4,x=l*(1-f/4);d.push(mn(-c/2,n+g,-x,c/2,n+g+s/4,x))}return d}function xo(i){i.updateMatrixWorld(!0);let t=[];return i.traverse(e=>{e.isMesh&&!e.userData.ghost&&(e.geometry.computeBoundingBox(),t.push(e.geometry.boundingBox.clone().applyMatrix4(e.matrix)))}),t}var _o={house:{label:"House (plain)",emoji:"\u{1F3D8}\uFE0F",w:20,d:10,h:5.5,color:"#e6dd9c",build(i){let t=new dt,e=Math.min(i.h*.55,3.2),n=i.h-e;Pt(t,i.w,e,i.d,ft(i.color,{map:"siding",rx:i.w/3,ry:e/1.6})),Pt(t,i.w+.1,.35,i.d+.1,ft(14273976,{map:"brick",rx:i.w/2,ry:.3}),0,0,0);for(let o of[-1,1])Pt(t,i.w+.7,.22,.12,ft(Gn),0,e-.2,o*(i.d/2+.38));let s=xo(t),r=Al(t,i.w,i.d,e,n,ft(5592922,{map:"shingle",rx:i.w/2,ry:2}),ft(i.color,{map:"siding",rx:2,ry:2}));return t.userData.colliders=[...s,...r],t}},home:{label:"House (ours)",emoji:"\u{1F3E0}",w:13,d:9,h:7,color:"#e6dd9c",build(i){let t=new dt,e=i.w/2,n=i.h*.8,s=i.h*.45,r=e-i.w*.23,o=.4,a=ft(i.color,{map:"siding",rx:1/3,ry:1/1.6}),l=new cs;l.moveTo(-e,0),l.lineTo(e,0),l.lineTo(e,n),l.lineTo(r,i.h),l.lineTo(-e,s),l.closePath();let c=new Tt(new Ws(l,{depth:i.d,bevelEnabled:!1}),[a,a]);ue(t,c,0,0,-i.d/2),Pt(t,i.w+.1,.45,i.d+.1,ft(14273976,{map:"brick",rx:i.w/2,ry:.35}));let h=ft(5198164,{map:"shingle",rx:4,ry:i.d/2}),u=(x,m,p,v)=>{let _=Math.hypot(p-x,v-m),y=(p-x)/_,P=(v-m)/_,R=new Tt(tu(_+o,.16,i.d+o*2),h),[T,L]=y>0?[-P,y]:[P,-y];R.rotation.z=Math.atan2(P,y),ue(t,R,(x+p)/2-y*o/2+T*.08,(m+v)/2-P*o/2+L*.08,0)};u(-e,s,r,i.h),u(e,n,r,i.h),Pt(t,.9,1.6,.7,ft(10115652,{map:"brick",rx:1,ry:2}),r-.9,i.h-.9,-i.d*.15);let d=[],f=10,g=x=>x<=r?s+(i.h-s)*(x+e)/(r+e):i.h+(n-i.h)*(x-r)/(e-r);for(let x=0;x<f;x++){let m=-e+i.w*x/f,p=-e+i.w*(x+1)/f;d.push(mn(m-(x?0:o),0,-i.d/2-o,p+(x<f-1?0:o),Math.max(g(m),g(p))+.15,i.d/2+o))}return t.userData.colliders=d,t}},door:{label:"Door",emoji:"\u{1F6AA}",w:.95,d:.08,h:2.1,ghost:!0,color:"#f4f2ec",build(i){let t=new dt;return Pt(t,i.w+.16,i.h+.08,i.d,ft(Gn)),Pt(t,i.w,i.h,i.d+.02,ft(i.color,{rough:.6})),go(t,.035,ft(2236962,{metal:.6,rough:.3}),i.w*.38,i.h*.48,i.d/2+.03,0),t}},slider:{label:"Glass door",emoji:"\u{1FA9F}",w:1.8,d:.08,h:2.1,ghost:!0,build(i){let t=new dt;return Pt(t,i.w+.12,i.h+.08,i.d,ft(Gn)),Pt(t,i.w-.1,i.h-.12,i.d+.02,ft(2700093,{rough:.15,metal:.3}),0,.06,0),Pt(t,.06,i.h,i.d+.04,ft(Gn),0,0,0),t}},window:{label:"Window",emoji:"\u{1F532}",w:1.2,d:.08,h:1,y:1.1,ghost:!0,build(i){let t=new dt;return Pt(t,i.w+.14,i.h+.14,i.d,ft(Gn),0,-.07,0),Pt(t,i.w,i.h,i.d+.02,ft(2831680,{rough:.15,metal:.3})),Pt(t,.05,i.h,i.d+.04,ft(Gn)),Pt(t,i.w,.05,i.d+.04,ft(Gn),0,i.h/2-.025,0),t}},patio:{label:"Patio",emoji:"\u2B1B",w:18,d:7,h:.06,build(i){let t=new dt;return Pt(t,i.w,i.h,i.d,ft(16777215,{map:"slate",rx:i.w/3.2,ry:i.d/3.2,rough:.7}),0,0,0,{shadow:!1}),t}},pad:{label:"Concrete",emoji:"\u25FB\uFE0F",w:3,d:2,h:.1,build(i){let t=new dt;return Pt(t,i.w,i.h,i.d,ft(16777215,{map:"concrete",rx:i.w/2,ry:i.d/2}),0,0,0,{shadow:!1}),t}},stone:{label:"Stepping stone",emoji:"\u{1FAA8}",w:.75,d:.55,h:.04,ghost:!0,flat:!0,build(i){let t=new dt;return Pt(t,i.w,i.h,i.d,ft(16777215,{map:"concrete"}),0,0,0,{shadow:!1}),t}},rug:{label:"Rug",emoji:"\u{1F7EB}",w:2.4,d:1.6,h:.02,ghost:!0,flat:!0,build(i){let t=new dt;return Pt(t,i.w,i.h,i.d,ft(16777215,{map:"rug",rx:i.w/1.2,ry:i.d/1.2}),0,0,0,{shadow:!1}),t}},gazebo:{label:"Gazebo",emoji:"\u26FA",w:3.7,d:3.7,h:3.6,color:"#8a7d6e",build(i){let t=new dt,e=ft(i.color,{map:"boards",rx:.3,ry:1}),n=i.h*.66,s=.16,r=[-i.w/2+s,i.w/2-s],o=[-i.d/2+s,i.d/2-s];for(let f of r)for(let g of o){Pt(t,s,n,s,e,f,0,g),Pt(t,s*2,.35,s*2,e,f,0,g);for(let[x,m]of[[-Math.sign(f),0],[0,-Math.sign(g)]]){let p=Pt(t,.09,.85,.09,e,f+x*.35,n-.85,g+m*.35);p.rotation.set(m*.75,0,-x*.75),p.position.y=n-.42}}for(let f of o)Pt(t,i.w,.22,.12,e,0,n,f);for(let f of r)Pt(t,.12,.22,i.d,e,f,n,0);let a=i.h-n-.22,l=Math.max(i.w,i.d)/2+.35,c=new Tt(new Mn(l*Math.SQRT2,a,4,1,!0),ft(8093568,{map:"metalRoof",rx:6,ry:1,side:we,metal:.3,rough:.5}));c.rotation.y=Math.PI/4,c.scale.z=(i.d/2+.35)/l,c.scale.x=(i.w/2+.35)/l,ue(t,c,0,n+.22+a/2,0).layers.set(1),Pt(t,.5,.25,.5,ft(7172466),0,i.h-.12,0).layers.set(1);let h=xo(t).filter(f=>f.max.y<n+.3),u=i.w/2+.35,d=i.d/2+.35;for(let f=0;f<3;f++){let g=1-f/3,x=n+.22+a*f/3;h.push(mn(-u*g,x,-d*g,u*g,x+a/3,d*g))}return t.userData.colliders=h,t}},sofa:{label:"Wicker sofa",emoji:"\u{1F6CB}\uFE0F",w:2.3,d:.9,h:.8,build(i){let t=new dt,e=ft(16777215,{map:"wicker",rx:i.w*3,ry:2}),n=ft(15657180,{rough:1}),s=i.h*.5;Pt(t,i.w,s-.12,i.d,e),Pt(t,i.w,i.h,.18,e,0,0,-i.d/2+.09);for(let o of[-1,1])Pt(t,.18,i.h*.78,i.d,e,o*(i.w/2-.09),0,0);let r=Math.max(1,Math.round((i.w-.36)/.7));for(let o=0;o<r;o++){let a=(i.w-.36)/r,l=-i.w/2+.18+a*(o+.5);Pt(t,a-.03,.14,i.d-.22,n,l,s-.12,.04),Pt(t,a-.05,i.h*.45,.14,n,l,s,-i.d/2+.25)}return t}},chair:{label:"Wicker chair",emoji:"\u{1FA91}",w:.9,d:.85,h:.8,build(i){return _o.sofa.build(i)}},ottoman:{label:"Ottoman",emoji:"\u{1F7E4}",w:.8,d:.8,h:.42,build(i){let t=new dt;return Pt(t,i.w,i.h-.1,i.d,ft(16777215,{map:"wicker",rx:3,ry:2})),Pt(t,i.w-.06,.12,i.d-.06,ft(15657180,{rough:1}),0,i.h-.12,0),t}},grill:{label:"Grill (covered)",emoji:"\u{1F356}",w:1.4,d:.65,h:1.15,build(i){let t=new dt,e=ft(1908514,{rough:.55});Pt(t,i.w,i.h*.72,i.d,e,0,.1,0);let n=new Tt(new Se(i.d/2,i.d/2,i.w*.72,16,1,!1,0,Math.PI),e);n.rotation.z=Math.PI/2,ue(t,n,0,.1+i.h*.72,0),n.scale.set(1,1,1),n.rotation.y=0;for(let s of[-1,1]){let r=new Tt(new Se(.09,.09,.05,12),ft(1118481));r.rotation.x=Math.PI/2,ue(t,r,s*(i.w/2-.15),.09,i.d/2)}return t}},dining:{label:"Patio table + chairs",emoji:"\u{1F37D}\uFE0F",w:2.1,d:1.05,h:.75,build(i){let t=new dt,e=ft(2762790,{rough:.5,metal:.4});Pt(t,i.w,.05,i.d,e,0,i.h-.05,0);for(let r of[-1,1])for(let o of[-1,1])Pt(t,.05,i.h-.05,.05,e,r*(i.w/2-.15),0,o*(i.d/2-.12));let n=(r,o,a)=>{let l=new dt;l.position.set(r,0,o),l.rotation.y=a,t.add(l),Pt(l,.5,.05,.5,e,0,.45,0),Pt(l,.5,.5,.05,e,0,.5,-.24);for(let c of[-1,1])for(let h of[-1,1])Pt(l,.04,.45,.04,e,c*.22,0,h*.22)},s=Math.max(1,Math.round(i.w/.8));for(let r=0;r<s;r++){let o=-i.w/2+i.w*(r+.5)/s;n(o,i.d/2+.3,Math.PI),n(o,-i.d/2-.3,0)}return n(-i.w/2-.35,0,-Math.PI/2),n(i.w/2+.35,0,Math.PI/2),t}},umbrella:{label:"Umbrella (closed)",emoji:"\u26F1\uFE0F",w:.45,d:.45,h:2.6,color:"#c9b79a",build(i){let t=new dt;Ze(t,.22,.25,.12,ft(2236962),0,0,0,16),Ze(t,.025,.025,i.h,ft(3815994,{metal:.5}),0,0,0,8);let e=Ze(t,.04,i.w/2,i.h*.42,ft(i.color,{rough:1}),0,i.h*.5,0,10);return e.rotation.x=Math.PI,e.position.y=i.h*.71,t}},hosereel:{label:"Hose reel",emoji:"\u{1F9EF}",w:.6,d:.35,h:.7,build(i){let t=new dt;Pt(t,i.w,i.h,i.d,ft(9211795,{metal:.3,rough:.5}));let e=new Tt(new Se(i.h*.25,i.h*.25,.05,16),ft(14117407));return e.rotation.x=Math.PI/2,ue(t,e,0,i.h*.55,i.d/2+.03),t}},trash:{label:"Trash can",emoji:"\u{1F5D1}\uFE0F",w:.7,d:.8,h:1.1,color:"#2f5b3a",build(i){let t=new dt,e=ft(i.color,{rough:.6});Pt(t,i.w,i.h-.08,i.d,e).scale.set(1,1,1),Pt(t,i.w+.05,.08,i.d+.08,e,0,i.h-.08,0);for(let s of[-1,1]){let r=new Tt(new Se(.1,.1,.06,12),ft(1118481));r.rotation.z=Math.PI/2,ue(t,r,s*(i.w/2),.1,-i.d/2+.1)}return t}},fence:{label:"Chain-link fence",emoji:"\u26D3\uFE0F",w:10,d:.08,h:1.2,drape:!0,build(i){let t=new dt,e=ft(1381653,{rough:.5,metal:.3}),n=Math.max(1,Math.ceil(i.w/2.5));for(let o=0;o<=n;o++)Ze(t,.03,.03,i.h+.05,e,-i.w/2+i.w*o/n,0,0,6);let s=ue(t,new Tt(new Se(.02,.02,i.w,6,Math.ceil(i.w)),e),0,i.h,0);s.rotation.z=Math.PI/2;let r=new Tt(new $e(i.w,i.h,Math.ceil(i.w),1),ft(16777215,{map:"chain",rx:i.w/.12,ry:i.h/.12,transparent:!1,alphaTest:.4,side:we}));return ue(t,r,0,i.h/2,0,{shadow:!1}),t.userData.colliders=[mn(-i.w/2,0,-.06,i.w/2,i.h+.05,.06)],t}},woodfence:{label:"Wood fence",emoji:"\u{1FAB5}",w:10,d:.06,h:1.8,color:"#8a6a4c",drape:!0,build(i){let t=new dt;ue(t,new Tt(new fn(i.w,i.h,i.d,Math.ceil(i.w)),ft(i.color,{map:"boards",rx:i.w/1.2,ry:1})),0,i.h/2,0);let e=Math.max(1,Math.ceil(i.w/2.4));for(let n=0;n<=e;n++)Pt(t,.1,i.h+.08,.1,ft(i.color),-i.w/2+i.w*n/e,0,-.07);return t}},arbor:{label:"Arborvitae",emoji:"\u{1F332}",w:1,d:1,h:3.4,color:"#2f5a2a",build(i){let t=new dt,e=ft(i.color,{rough:1,flatShading:!0}),n=i.w/2,s=Ze(t,n*.55,n,i.h*.55,e,0,.1,0,9);s.scale.z=i.d/i.w;let r=new Tt(new Mn(n*.62,i.h*.6,9),e);return r.scale.z=i.d/i.w,ue(t,r,0,.1+i.h*.55+i.h*.3-.15,0),t.userData.colliders=[0,1,2].map(o=>{let a=1-o*.3;return mn(-n*a,i.h*o/3,-n*a*i.d/i.w,n*a,i.h*(o+1)/3,n*a*i.d/i.w)}),t}},bush:{label:"Burning bush",emoji:"\u{1F534}",w:2.6,d:2.4,h:2.4,color:"#c42a3a",build(i){let t=new dt,e=ft(i.color,{rough:1,flatShading:!0}),n=Math.min(i.w,i.d)*.3,s=[[0,.55,0],[-.3,.45,.1],[.3,.5,-.1],[.05,.75,.05],[-.15,.35,-.25],[.2,.35,.25]];for(let[r,o,a]of s){let l=go(t,n,e,r*i.w,o*i.h,a*i.d);l.scale.y=i.h/(n*2)*.55}return t.userData.colliders=[mn(-i.w*.4,0,-i.d*.4,i.w*.4,i.h*.95,i.d*.4)],t}},tree:{label:"Big tree",emoji:"\u{1F333}",w:8,d:8,h:14,color:"#c99a2e",build(i){let t=new dt,e=ft(16777215,{map:"bark",rx:1,ry:3}),n=Math.max(.15,i.w*.035),s=i.h*.6;Ze(t,n*.7,n,s,e,0,0,0,9);let r=[i.color,"#b0802a","#8f8a2f","#c96d2a"].map(c=>ft(c,{rough:1,flatShading:!0})),o=[mn(-n,0,-n,n,s,n)],a=(i.id||1)*97,l=()=>(a=a*16807%2147483647,a/2147483647);for(let c=0;c<9;c++){let h=c*2.4+l(),u=c===0?0:.25+l()*.25,d=(.22+l()*.12)*Math.min(i.w,i.d),f=Math.cos(h)*u*i.w,g=Math.sin(h)*u*i.d,x=i.h*(.55+l()*.3),m=go(t,d,r[c%r.length],f,Math.min(x,i.h-d),g);m.layers.set(1);let p=.7*d;if(o.push(mn(f-p,m.position.y-p,g-p,f+p,m.position.y+p,g+p)),c&&c<5){let v=new C(0,s*.8,0),_=new C(f,m.position.y,g),y=v.distanceTo(_)*.85,P=Ze(t,n*.22,n*.42,y,e,0,0,0,6);P.position.copy(v).lerp(_,.425),P.lookAt(_),P.rotateX(Math.PI/2)}}return t.userData.colliders=o,t}},picnic:{label:"Kids' picnic table",emoji:"\u{1F7E9}",w:1,d:1,h:.5,build(i){let t=new dt,e=ft(8176746,{rough:.5}),n=ft(11831898,{rough:.7});Ze(t,i.w*.48,i.w*.48,.05,e,0,i.h-.05,0,20).scale.z=i.d/i.w,Ze(t,.08,.12,i.h-.05,n,0,0,0,8);for(let s of[-1,1])Pt(t,i.w*.9,.05,.22,e,0,i.h*.5,s*i.d*.62),Pt(t,i.w*.5,i.h*.5,.12,n,0,0,s*i.d*.62);return t}},pine:{label:"Pine (tall)",emoji:"\u{1F332}",w:4,d:4,h:13,color:"#3d5a32",build(i){let t=new dt,e=ft(16777215,{map:"bark",rx:1,ry:3}),n=ft(i.color,{rough:1,flatShading:!0}),s=i.w/2;Ze(t,.12,.22,i.h*.92,e,0,0,0,8);let r=[mn(-.22,0,-.22,.22,i.h,.22)];for(let o=0;o<5;o++){let a=i.h*(.45+o*.12),l=s*(1-o*.16),c=new Tt(new Mn(l,i.h*.16,8),n);c.layers.set(1),ue(t,c,(o%2?.3:-.3)*s*.3,a,0),r.push(mn(-l*.75,a-i.h*.08,-l*.75,l*.75,a+i.h*.05,l*.75))}return t.userData.colliders=r,t}},spruce:{label:"Blue spruce",emoji:"\u{1F384}",w:3.2,d:3.2,h:7,color:"#3f5f5a",build(i){let t=new dt,e=ft(i.color,{rough:1,flatShading:!0}),n=i.w/2;Ze(t,.1,.15,.6,ft(5917244),0,0,0,6);for(let s=0;s<4;s++){let r=new Tt(new Mn(n*(1-s*.2),i.h*.42,9),e);ue(t,r,0,.3+i.h*(.2+s*.19),0)}return t.userData.colliders=[0,1,2,3].map(s=>{let r=.85-s*.2;return mn(-n*r,i.h*s/4,-n*r,n*r,i.h*(s+1)/4,n*r)}),t}},shed:{label:"Shed",emoji:"\u{1F6D6}",w:3,d:2.4,h:2.7,color:"#2e5a46",build(i){let t=new dt,e=i.h*.68;Pt(t,i.w,e,i.d,ft(i.color,{map:"boards",rx:i.w/1.4,ry:1}));for(let s of[-1,1])Pt(t,.1,e,.06,ft(Gn),s*(i.w/2-.05),0,i.d/2+.01);Pt(t,Math.min(1.4,i.w*.5),e*.85,.05,ft(i.color,{map:"boards",rx:1,ry:1}),0,0,i.d/2+.02),Pt(t,.04,e*.85,.07,ft(Gn),0,0,i.d/2+.02);let n=xo(t);return t.userData.colliders=[...n,...Al(t,i.d,i.w,e,i.h-e,ft(7236196,{map:"shingle",rx:2,ry:1}),ft(i.color),.15).map(s=>new ke(new C(s.min.z,s.min.y,s.min.x),new C(s.max.z,s.max.y,s.max.x)))],t.children[t.children.length-1].rotation.y=0,t.children[t.children.length-1].position.set(0,e,-(i.d/2+.15)),t}},playhouse:{label:"Playhouse",emoji:"\u{1F3E1}",w:1.3,d:1.1,h:1.5,color:"#e9dfc8",build(i){let t=new dt,e=i.h*.6;Pt(t,i.w,e,i.d,ft(i.color,{rough:.7})),Pt(t,i.w*.3,e*.8,.03,ft(4008480),0,0,i.d/2+.01,{ghost:!0});for(let n of[-1,1])Pt(t,i.w*.22,e*.3,.03,ft(2763306),n*i.w*.32,e*.45,i.d/2+.01,{ghost:!0});return t.userData.colliders=[...xo(t),...Al(t,i.w,i.d,e,i.h-e,ft(4157392,{rough:.5}),ft(i.color),.1)],t}},firepit:{label:"Fire pit",emoji:"\u{1F525}",w:1.4,d:1.4,h:.35,build(i){let t=new dt,e=ft(12169893,{map:"concrete",rough:1}),n=14;for(let s=0;s<n;s++){let r=s/n*Math.PI*2,o=Pt(t,i.w*.24,i.h,.18,e,Math.cos(r)*i.w*.42,0,Math.sin(r)*i.d*.42);o.rotation.y=-r+Math.PI/2}return Pt(t,i.w*.65,.04,i.d*.65,ft(2828068),0,0,0,{ghost:!0}),t.userData.colliders=[mn(-i.w/2,0,-i.d/2,i.w/2,i.h,i.d/2)],t}},pole:{label:"Utility pole",emoji:"\u{1FAA7}",w:.3,d:.3,h:10,build(i){let t=new dt,e=ft(6048314,{rough:1});Ze(t,i.w*.4,i.w/2,i.h,e,0,0,0,8),Pt(t,2.2,.12,.12,e,0,i.h-.7,0);for(let n of[-.9,0,.9])Ze(t,.04,.05,.18,ft(9080710),n,i.h-.58,0,6);return t}},ball:{label:"Ball",emoji:"\u{1F3C0}",w:.3,d:.3,h:.3,color:"#e86a1c",build(i){let t=new dt;return go(t,i.w/2,ft(i.color,{rough:.6}),0,i.w/2,0,2),t}},block:{label:"Box (anything)",emoji:"\u{1F4E6}",w:1,d:1,h:1,color:"#9a8f80",build(i){let t=new dt;return Pt(t,i.w,i.h,i.d,ft(i.color)),t}},grade:{label:"Slope starts",emoji:"\u26F0\uFE0F",w:30,d:.2,h:1.2,editorOnly:!0,ghost:!0,flat:!1,build(i){let t=new dt,e=new me({color:16765503,transparent:!0,opacity:.8,depthWrite:!1}),n=new Tt(new $e(i.w,.12),e);n.rotation.x=-Math.PI/2,ue(t,n,0,.05,0,{ghost:!0}).castShadow=!1;let s=new Tt(new Mn(.35,.8,10),e);return s.rotation.x=-Math.PI/2,ue(t,s,0,.3,-.6,{ghost:!0}).castShadow=!1,t}},bound:{label:"Boundary line",emoji:"\u{1F6AB}",w:5,d:.2,h:.1,editorOnly:!0,ghost:!0,build(i){let t=new dt,e=new me({color:16726843,transparent:!0,opacity:.85,depthWrite:!1}),n=new Tt(new $e(i.w,.15),e);n.rotation.x=-Math.PI/2,ue(t,n,0,.06,0,{ghost:!0}).castShadow=!1;for(let s of[-i.w/2,i.w/2]){let r=new Tt(new Se(.08,.08,1.2,8),e);ue(t,r,s,.6,0,{ghost:!0}).castShadow=!1}return t}},spawn:{label:"Plane start",emoji:"\u2708\uFE0F",w:1,d:1,h:4,editorOnly:!0,ghost:!0,build(i){let t=new dt,e=new me({color:16765503,transparent:!0,opacity:.85}),n=Ze(t,.03,.03,i.h,e,0,0,0,6,{ghost:!0});n.castShadow=!1;let s=new Tt(new Mn(.35,1,12),e);s.rotation.x=Math.PI/2,ue(t,s,0,i.h,.3,{ghost:!0}).castShadow=!1;let r=new Tt(new hs(.4,.55,24),e);return r.rotation.x=-Math.PI/2,ue(t,r,0,.03,0,{ghost:!0}).castShadow=!1,t}}};var Rl=Math.PI/180,ms={x0:-19,x1:9,z0:-40,z1:9},cx=i=>i*i*(3-2*i),vo=class{constructor(t,e){this.scene=t,this.root=new dt,t.add(this.root),this.labels=new dt,t.add(this.labels),this.things=[],this.slope={from:12,rise:1.2};let n=e.find(s=>s.kind==="grade");n&&(this.slope={from:-n.z,rise:n.h??_o.grade.h}),this.setting(t);for(let s of e)this.add(s);this.onRegrade=null}ground(t,e){let n=-e,{from:s,rise:r}=this.slope,o=-ms.z0;return n<=s||o<=s?0:r*cx(Math.min(1,(n-s)/(o-s)))}setting(t){let e=new $e(400,400,40,400);e.rotateX(-Math.PI/2),this.lawn=new Tt(e,new ye({map:ps("grass",400/3,400/3),roughness:1})),this.lawn.receiveShadow=!0,t.add(this.lawn);let n=new $e(.16,.16);n.rotateX(-Math.PI/2),this.leaves=new Hn(n,new ye({map:ps("leaf"),alphaTest:.5,roughness:1,side:we}),2500);let s=new zt,r=5,o=()=>(r=r*16807%2147483647,r/2147483647);this.leafSpots=[];for(let d=0;d<this.leaves.count;d++)this.leafSpots.push([ms.x0+o()*(ms.x1-ms.x0),ms.z0+Math.pow(o(),.7)*(-ms.z0-6),o()*6.3,.6+o()*.8]),this.leaves.setColorAt(d,s.set(["#8a6a3a","#b08a52","#c9a64a","#7a5a34","#d0b070"][d%5]));t.add(this.leaves),this.shapeGround();let a=new Tt(new ze(300,24,12),new me({map:ps("sky"),side:Pe,fog:!1,depthWrite:!1}));t.add(a),t.fog=new Zr(14147042,70,260),t.add(new lo(14674162,5925690,1.5));let l=new co(16774368,2);l.position.set(-25,40,-15),l.target.position.set(0,0,-18),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:120}),l.shadow.bias=-5e-4,l.shadow.camera.layers.enableAll(),t.add(l,l.target),this.sun=l;let c=new dt,h=ft(5917244),u=["#9a8a3a","#7d8a3a","#a07a30","#6d7b45","#b49a40"].map(d=>ft(d,{rough:1,flatShading:!0}));for(let d=0;d<70;d++){let f=d/70*Math.PI*2+o()*.05,g=85+o()*40,x=Math.cos(f)*g,m=-18+Math.sin(f)*g,p=12+o()*10,v=new Tt(new Se(.3,.45,p*.5,6),h);v.position.set(x,p*.25,m),c.add(v);let _=new Tt(new ii(p*.33,0),u[d%u.length]);_.position.set(x,p*.65,m),_.scale.y=1.2,c.add(_)}t.add(c),this.far=c}shapeGround(){let t=this.lawn.geometry.attributes.position;for(let r=0;r<t.count;r++)t.setY(r,this.ground(t.getX(r),t.getZ(r)));t.needsUpdate=!0,this.lawn.geometry.computeVertexNormals();let e=new Zt,n=new Ie,s=new C(0,1,0);this.leafSpots.forEach(([r,o,a,l],c)=>{n.setFromAxisAngle(s,a),e.compose(new C(r,this.ground(r,o)+.012,o),n,new C(l,l,l)),this.leaves.setMatrixAt(c,e)}),this.leaves.instanceMatrix.needsUpdate=!0}regrade(t){var e;this.slope=t&&!t.gone?{from:-t.o.z,rise:t.o.h}:{from:0,rise:0},this.shapeGround();for(let n of this.things)n.kind!=="grade"&&(n.K.drape?this.build(n):this.place(n));(e=this.onRegrade)==null||e.call(this)}add(t,{added:e=!1}={}){let n=_o[t.kind];if(!n)return console.warn("unknown kind",t.kind),null;let s={w:n.w,d:n.d,h:n.h,y:n.y??0,rot:0,...n.color?{color:n.color}:{},...t},r={id:s.id,name:s.name||n.label,kind:s.kind,o:s,start:e?null:{...s},at:null,cols:[],gone:!!s.gone,K:n};return this.things.push(r),this.build(r),r}place(t){let e=t.at;e.position.set(t.o.x,this.ground(t.o.x,t.o.z)+(t.o.y||0),t.o.z),e.rotation.y=(t.o.rot||0)*Rl,e.visible=!t.gone,e.updateMatrixWorld(!0),t.inv=new Zt().copy(e.matrixWorld).invert(),t.sphere=new vn,new ke().setFromObject(e).getBoundingSphere(t.sphere)}build(t){var n;t.at&&((n=t.at.parent)==null||n.remove(t.at));let e=t.K.build(t.o);e.userData.thing=t,(t.K.editorOnly?this.labels:this.root).add(e),t.at=e,this.place(t),t.K.ghost||t.K.editorOnly?t.cols=[]:e.userData.colliders?t.cols=e.userData.colliders:(t.cols=[],e.traverse(s=>{s.isMesh&&!s.userData.ghost&&(s.geometry.computeBoundingBox(),t.cols.push(s.geometry.boundingBox.clone().applyMatrix4(new Zt().copy(e.matrixWorld).invert().multiply(s.matrixWorld))))})),t.K.drape&&this.drape(t)}drape(t){let e=t.at,n=this.ground(t.o.x,t.o.z),s=new C,r=new Zt;e.traverse(a=>{if(!a.isMesh)return;a.geometry=a.geometry.clone(),r.copy(a.matrixWorld).invert();let l=a.geometry.attributes.position;for(let c=0;c<l.count;c++)s.fromBufferAttribute(l,c).applyMatrix4(a.matrixWorld),s.y+=this.ground(s.x,s.z)-n,s.applyMatrix4(r),l.setXYZ(c,s.x,s.y,s.z);l.needsUpdate=!0,a.geometry.computeBoundingBox(),a.geometry.computeBoundingSphere()});let o=[];for(let a of t.cols){let l=Math.max(1,Math.ceil((a.max.x-a.min.x)/2));for(let c=0;c<l;c++){let h=a.min.x+(a.max.x-a.min.x)*c/l,u=a.min.x+(a.max.x-a.min.x)*(c+1)/l;s.set((h+u)/2,0,(a.min.z+a.max.z)/2).applyMatrix4(e.matrixWorld);let d=this.ground(s.x,s.z)-n;o.push(new ke(new C(h,a.min.y+d,a.min.z),new C(u,a.max.y+d,a.max.z)))}}t.cols=o,new ke().setFromObject(e).getBoundingSphere(t.sphere)}set(t,e){let n=["w","d","h","color"].some(s=>s in e&&e[s]!==t.o[s])||t.K.drape&&["x","z","rot"].some(s=>s in e&&e[s]!==t.o[s]);Object.assign(t.o,e),"gone"in e&&(t.gone=!!e.gone),n?this.build(t):this.place(t),t.kind==="grade"&&this.regrade(t)}remove(t){var e;(e=t.at.parent)==null||e.remove(t.at),this.things.splice(this.things.indexOf(t),1),t.kind==="grade"&&this.regrade(null)}spawn(){let t=this.things.find(e=>e.kind==="spawn"&&!e.gone);return t?{...t.o,y:(t.o.y||0)+this.ground(t.o.x,t.o.z)}:{x:0,z:-9,h:4,rot:180,y:0}}walls(){let t=[];for(let n of this.things){if(n.gone)continue;let s=(n.o.rot||0)*Rl,r=Math.cos(s),o=Math.sin(s),a=(l,c)=>[n.o.x+l*r+c*o,n.o.z-l*o+c*r];if(n.kind==="fence"||n.kind==="woodfence"){let[l,c]=a(-n.o.w/2-.4,0),[h,u]=a(n.o.w/2+.4,0);t.push([l,c,h,u,!0])}else if(n.kind==="home"||n.kind==="house"){let l=n.o.w/2,c=n.o.d/2,h=[a(-l-.4,-c-.4),a(l+.4,-c-.4),a(l+.4,c+.4),a(-l-.4,c+.4)];for(let u=0;u<4;u++)t.push([...h[u],...h[(u+1)%4],!1])}}return t}wallCrossed(t,e,n,s,r=!0){let o=null,a=1/0,l=n-t,c=s-e;for(let[h,u,d,f,g]of this.walls()){if(g&&!r)continue;let x=d-h,m=f-u,p=l*m-c*x;if(Math.abs(p)<1e-9)continue;let v=((h-t)*m-(u-e)*x)/p,_=((h-t)*c-(u-e)*l)/p;if(v<0||v>1||_<0||_>1||v>=a)continue;let y=Math.hypot(x,m),P=-m/y,R=x/y;P*l+R*c>0&&(P=-P,R=-R),a=v,o=[P,R]}return o}fenceLines(){let t=[];for(let n of this.things){if(n.gone||!(n.kind==="fence"&&n.o.edge!==!1||n.kind==="bound"))continue;let s=(n.o.rot||0)*Rl,r=Math.cos(s),o=Math.sin(s),a=n.o.w/2;t.push([n.o.x-a*r,n.o.z+a*o,n.o.x+a*r,n.o.z-a*o])}let e=t.flatMap(n=>[[n,0],[n,2]]);for(let[n,s]of e)for(let[r,o]of e){if(r===n||Math.hypot(n[s]-r[o],n[s+1]-r[o+1])>.5)continue;let a=(n[s]+r[o])/2,l=(n[s+1]+r[o+1])/2;n[s]=r[o]=a,n[s+1]=r[o+1]=l}return t}inYard(t,e){let n=0;for(let[s,r,o,a]of this.fenceLines())s>t==o>t||Math.abs(o-s)<1e-6||r+(t-s)/(o-s)*(a-r)<e&&n++;return n%2===1}fenceNear(t,e){let n={d:1/0,nx:0,nz:0};for(let[s,r,o,a]of this.fenceLines()){let l=o-s,c=a-r,h=Math.max(0,Math.min(1,((t-s)*l+(e-r)*c)/(l*l+c*c||1))),u=s+l*h-t,d=r+c*h-e,f=Math.hypot(u,d);f<n.d&&(n={d:f,nx:u/(f||1),nz:d/(f||1)})}return n}hit(t,e){let n=this.ground(e.x,e.z);if(e.y<=n+.01){let a=this.ground(t.x,t.z),l=t.y-a>e.y-n?(t.y-a-.01)/(t.y-a-(e.y-n)):1;return{point:t.clone().lerp(e,Math.max(0,Math.min(1,l))),thing:null}}if(t.distanceTo(e)<1e-6)return null;let r=null,o=1/0;for(let a of this.things){if(a.gone||!a.cols.length||hx(a.sphere.center,t,e)>a.sphere.radius)continue;gs.copy(t).applyMatrix4(a.inv),Cl.copy(e).applyMatrix4(a.inv),Pl.origin.copy(gs),Pl.direction.copy(Cl).sub(gs).normalize();let l=gs.distanceTo(Cl);for(let c of a.cols){if(c.containsPoint(gs)){0<o&&(o=0,r={point:t.clone(),thing:a});continue}let h=Pl.intersectBox(c,Il);if(h){let u=h.distanceTo(gs);u<=l&&u<o&&(o=u,r={point:t.clone().lerp(e,u/l),thing:a})}}}return r}},gs=new C,Cl=new C,Il=new C,Pl=new Mi,yo=new C;function hx(i,t,e){yo.copy(e).sub(t);let n=yo.lengthSq(),s=n?Math.max(0,Math.min(1,Il.copy(i).sub(t).dot(yo)/n)):0;return Il.copy(t).addScaledVector(yo,s).distanceTo(i)}var eu=[{id:1,name:"House",kind:"home",x:0,z:5.5,rot:180,w:13,d:11,h:7},{id:2,name:"Garage",kind:"house",x:-10.3,z:12.85,rot:180,w:7.6,d:7.5,h:4.8,color:"#e6dd9c"},{id:3,name:"Side door",kind:"door",x:-13.3,z:9.06,rot:180},{id:4,name:"Side window",kind:"window",x:-6.54,z:4.5,rot:-90,w:.9,y:1.2},{id:86,name:"Garage window",kind:"window",x:-9.2,z:9.06,rot:180,w:.9,y:1.2},{id:5,name:"Green trash can",kind:"trash",x:-11.4,z:8.55,rot:180,color:"#2f5b3a"},{id:6,name:"Brown trash can",kind:"trash",x:-12.2,z:8.55,rot:180,color:"#5a3424"},{id:7,name:"Concrete pad",kind:"pad",x:-12.4,z:8.2,rot:0,w:3.6,d:1.8},{id:8,name:"Stepping stone 1",kind:"stone",x:-8.1,z:.5,rot:30},{id:9,name:"Stepping stone 2",kind:"stone",x:-9.1,z:2.4,rot:30},{id:10,name:"Stepping stone 3",kind:"stone",x:-10.1,z:4.3,rot:30},{id:11,name:"Stepping stone 4",kind:"stone",x:-11,z:6.1,rot:30},{id:12,name:"Glass door",kind:"slider",x:-2.2,z:-.04,rot:180,w:.85},{id:13,name:"Small window",kind:"window",x:-1.3,z:-.04,rot:180,w:.65,h:1,y:1.1},{id:14,name:"Double window",kind:"window",x:1.3,z:-.04,rot:180,w:1.35,h:1,y:1.1},{id:15,name:"Back door (sunroom)",kind:"door",x:3.9,z:-.04,rot:180},{id:16,name:"Hose reel",kind:"hosereel",x:-.6,z:-.3,rot:180},{id:17,name:"Window (by the gazebo)",kind:"window",x:-5,z:-.04,rot:180,w:.65,h:1,y:1.1},{id:18,name:"Sunroom windows",kind:"window",x:5.4,z:-.04,rot:180,w:1.8,h:1.4,y:.7},{id:19,name:"Upstairs window",kind:"window",x:-1.3,z:-.04,rot:180,w:.65,h:.9,y:4},{id:80,name:"Upstairs window",kind:"window",x:-3.5,z:-.04,rot:180,w:1,h:.9,y:4},{id:20,name:"Patio",kind:"patio",x:-.5,z:-3,rot:0,w:13.6,d:6},{id:21,name:"Gazebo",kind:"gazebo",x:-5.3,z:-3,rot:0},{id:22,name:"Wicker sofa",kind:"sofa",x:-5.3,z:-4.3,rot:0},{id:23,name:"Wicker chair",kind:"chair",x:-4.1,z:-2.6,rot:90},{id:24,name:"Wicker chair",kind:"chair",x:-6.5,z:-2.6,rot:-90},{id:25,name:"Ottoman",kind:"ottoman",x:-5.3,z:-2.8,rot:0},{id:26,name:"Grill",kind:"grill",x:-2.4,z:-5.4,rot:0},{id:27,name:"Rug",kind:"rug",x:-2.2,z:-1.3,rot:0,y:.06},{id:28,name:"Patio table + chairs",kind:"dining",x:3.6,z:-2.3,rot:0},{id:29,name:"Umbrella",kind:"umbrella",x:3.6,z:-2.3,rot:0},{id:81,name:"Kids' picnic table",kind:"picnic",x:.8,z:-3.6,rot:0},{id:33,name:"Gate (to the driveway)",kind:"fence",x:-16,z:9.1,rot:-180,w:3.8},{id:30,name:"Left fence (by the garage)",kind:"fence",x:-18,z:4.8,rot:91.3,w:8.6},{id:35,name:"Left fence",kind:"fence",x:-18.5,z:-4.1,rot:95,w:9.23},{id:36,name:"Left fence (in toward the tree)",kind:"fence",x:-17.3,z:-12.75,rot:68.4,w:8.71},{id:37,name:"Left fence (round the big tree)",kind:"fence",x:-12.5,z:-17.95,rot:19.8,w:6.8,edge:!1},{id:38,name:"Left fence (back out)",kind:"fence",x:-11.7,z:-22.55,rot:124.8,w:8.41,edge:!1},{id:39,name:"Left fence (in to the playhouse)",kind:"fence",x:-12.1,z:-33,rot:74.1,w:14.56},{id:31,name:"Back fence",kind:"fence",x:-.55,z:-40,rot:0,w:19.1},{id:32,name:"Right fence",kind:"fence",x:9,z:-19.7,rot:-90,w:40.6},{id:34,name:"Fence by the sunroom",kind:"fence",x:7.75,z:.6,rot:-180,w:2.5},{id:40,name:"Arborvitae 1",kind:"arbor",x:8.3,z:-2,rot:0},{id:41,name:"Arborvitae 2",kind:"arbor",x:8.3,z:-4,rot:0},{id:42,name:"Arborvitae 3",kind:"arbor",x:8.3,z:-6,rot:0},{id:43,name:"Arborvitae 4",kind:"arbor",x:8.3,z:-8,rot:0},{id:44,name:"Arborvitae 5",kind:"arbor",x:8.3,z:-10,rot:0},{id:45,name:"Arborvitae 6",kind:"arbor",x:8.3,z:-12,rot:0},{id:46,name:"Burning bush",kind:"bush",x:7.6,z:2,rot:0},{id:82,name:"Pine",kind:"pine",x:-16,z:2.5,rot:0},{id:83,name:"Blue spruce",kind:"spruce",x:-16.2,z:6.2,rot:0},{id:50,name:"Fire pit",kind:"firepit",x:-2.5,z:-20,rot:0},{id:51,name:"Shed",kind:"shed",x:6.2,z:-37.6,rot:0},{id:52,name:"Playhouse",kind:"playhouse",x:-9,z:-37.6,rot:0},{id:53,name:"Big tree (by the fence)",kind:"tree",x:-14.1,z:-21.6,rot:0,w:8,d:8,h:16},{id:54,name:"Orange ball",kind:"ball",x:-10.5,z:-20.5,rot:0},{id:55,name:"Utility pole",kind:"pole",x:6.5,z:-41.5,rot:0},{id:85,name:"Slope starts",kind:"grade",x:-5,z:-20,rot:0,w:28,h:1.2},{id:60,name:"Tree",kind:"tree",x:-8,z:-46,rot:0,w:9,d:9,h:16,color:"#b9a12e"},{id:61,name:"Tree",kind:"tree",x:1,z:-47,rot:0,w:8,d:8,h:17,color:"#a8862a"},{id:62,name:"Tree",kind:"tree",x:10,z:-45.5,rot:0,w:8,d:8,h:15},{id:63,name:"Tree",kind:"tree",x:18,z:-47,rot:0,w:9,d:9,h:16,color:"#9a7a33"},{id:64,name:"Tree",kind:"tree",x:-25,z:-12,rot:0,w:9,d:9,h:15,color:"#c8b23a"},{id:65,name:"Tree",kind:"tree",x:-21,z:-32,rot:0,w:9,d:9,h:17,color:"#a8862a"},{id:66,name:"Tree",kind:"tree",x:-16,z:-40,rot:0,w:7,d:7,h:14},{id:67,name:"Neighbour's house (right)",kind:"house",x:20,z:0,rot:90,w:13,d:9,h:5.2,color:"#b8ab92"},{id:84,name:"Neighbour's house (left, past the driveway)",kind:"house",x:-28,z:6,rot:-90,w:10,d:9,h:7.5,color:"#eceeea"},{id:68,name:"Neighbour's barn",kind:"house",x:-4,z:-58,rot:0,w:8,d:6,h:7,color:"#9aa0a8"},{id:69,name:"Wood fence (neighbour)",kind:"woodfence",x:-24,z:-22,rot:90,w:26},{id:91,name:"Boundary (behind the big tree)",kind:"bound",x:-17.15,z:-19.2,rot:121.1,w:5.61},{id:92,name:"Boundary (behind the big tree)",kind:"bound",x:-16.35,z:-23.8,rot:44.4,w:6.29},{id:93,name:"Boundary (past the garage, side)",kind:"bound",x:-14.1,z:12.85,rot:-90,w:7.5},{id:94,name:"Boundary (past the garage)",kind:"bound",x:-10.3,z:16.6,rot:0,w:7.6},{id:95,name:"Boundary (garage to house)",kind:"bound",x:-6.5,z:13.98,rot:90,w:5.24},{id:96,name:"Boundary (past the house)",kind:"bound",x:0,z:11.36,rot:0,w:13},{id:97,name:"Boundary (past the sunroom)",kind:"bound",x:6.5,z:5.98,rot:90,w:10.76},{id:90,name:"Plane start",kind:"spawn",x:-1.5,z:-9,rot:180,h:4}],nu={1:{x:-.37,z:5.86,rot:-180},4:{x:-6.91,z:4.86},12:{x:-2.57,z:.32},13:{x:-1.67,z:.32},14:{x:.93,z:.32},15:{x:3.53,z:.32},16:{x:0,z:.12,rot:-180},17:{x:-5.37,z:.32},18:{x:5.03,z:.32},19:{x:-1.67,z:.32},20:{z:-2.82,d:6.36},21:{x:-5.54,z:-4.22},22:{x:-6.75,z:-4.48,rot:88},23:{x:-4.49,z:-5.23,rot:-71},24:{x:-4.56,z:-3.19,rot:-122,w:.8},25:{x:-5.32,z:-4.33},26:{x:-1.36,z:-5.58},27:{x:-2.29,z:-.76},28:{x:4.75,z:-3.8,rot:93},29:{x:4.21,z:-6.65,gone:!0},43:{x:8.26,z:-9.54},44:{x:8.31,z:-7.64},45:{x:8.2,z:-11.2},50:{x:-3.87,z:-15.02},52:{x:-7.56,z:-38.19},80:{x:-3.87,z:.32},81:{x:1.42,z:-5.2},82:{x:-21.12,z:-.64},83:{x:-20.71,z:1.82},90:{x:-15.51,z:2.94,rot:160}};function si(){let i=new Map,t=(e,n)=>(i.has(e)||i.set(e,n()),i.get(e));return{mat:(e,n=.8,s)=>t(`m${e}|${n}|${s?JSON.stringify(s):""}`,()=>new ye({color:e,roughness:n,...s})),basic:(e,n)=>t(`mb${e}|${n?JSON.stringify(n):""}`,()=>new me({color:e,...n})),box:(e,n,s)=>t(`b${e},${n},${s}`,()=>new fn(e,n,s)),cyl:(e,n,s,r=12,o=!1)=>t(`c${e},${n},${s},${r},${o}`,()=>new Se(e,n,s,r,1,o)),sphere:(e,n=12,s=8)=>t(`s${e},${n},${s}`,()=>new ze(e,n,s)),cone:(e,n,s=10)=>t(`k${e},${n},${s}`,()=>new Mn(e,n,s)),torus:(e,n,s=8,r=24,o=Math.PI*2)=>t(`t${e},${n},${s},${r},${o}`,()=>new so(e,n,s,r,o)),geo:(e,n)=>t(`g${e}`,n)}}function xt(i,t,e,n=0,s=0,r=0,o={}){let a=new Tt(t,e);return a.position.set(n,s,r),a.rotation.set(o.rx||0,o.ry||0,o.rz||0),(o.sx||o.sy||o.sz)&&a.scale.set(o.sx||1,o.sy||1,o.sz||1),a.castShadow=o.shadow!==!1,a.receiveShadow=!!o.receive,i.add(a),a}var s_=new Zt,r_=new Ie,o_=new ei,a_=new C,l_=new C;function Ll(i,t,e,n,{h:s=1/180,tMax:r=6,every:o=6}={}){let a=i[0],l=i[1],c=i[2],h=t[0],u=t[1],d=t[2],f=0,g=0,x=[[a,l,c]];for(;f<r;){u-=e*s;let m=a+h*s,p=l+u*s,v=c+d*s;f+=s;let _=n?n([a,l,c],[m,p,v]):null;if(_)return x.push(_),{pts:x,end:_,t:f};a=m,l=p,c=v,++g%o===0&&x.push([a,l,c])}return{pts:x,end:null,t:f}}var iu=48,Mo=class{constructor(t){this.dots=new Hn(new ze(1,8,6),new me({color:16765503,transparent:!0,opacity:.95,depthWrite:!1,fog:!1}),iu),this.dots.frustumCulled=!1,this.dots.count=0,this.dots.renderOrder=15,this.ring=new Tt(new hs(.8,1,32).rotateX(-Math.PI/2),new me({color:16765503,transparent:!0,opacity:.85,depthWrite:!1,side:we,fog:!1})),this.ring.renderOrder=15,this.ring.visible=!1,t.add(this.dots,this.ring),this.m=new Zt,this.q=new Ie,this.s=new C,this.v=new C}show(t,e,n,s=16765503){let r=Math.min(iu,t.pts.length),o=t.pts.length/r;for(let a=0;a<r;a++){let l=t.pts[Math.floor(a*o)],c=a/r;this.m.compose(this.v.set(l[0],l[1],l[2]),this.q,this.s.setScalar(e*(1-c*.5))),this.dots.setMatrixAt(a,this.m)}this.dots.count=r,this.dots.instanceMatrix.needsUpdate=!0,this.dots.material.color.set(s),this.ring.visible=!!t.end,this.end=t.end||t.pts[t.pts.length-1],t.end&&(this.ring.position.set(t.end[0],t.end[1]+.01,t.end[2]),this.ring.scale.setScalar(n),this.ring.material.color.set(s))}hide(){this.dots.count=0,this.ring.visible=!1,this.end=null}};var ri=[{name:"\u2600\uFE0F Clear",rate:0,n:0,fall:1,wind:0,fog:[70,260]},{name:"\u{1F328}\uFE0F Light snow",rate:.6,n:1300,fall:1,wind:.05,fog:[40,200]},{name:"\u2744\uFE0F Heavy snow",rate:1.8,n:2600,fall:1.35,wind:.25,fog:[18,110]},{name:"\u{1F32C}\uFE0F Blizzard",rate:4.8,n:4e3,fall:2.2,wind:1.6,fog:[4,40]}],Dl=.035,su=.16,ru={x0:-21,x1:11,z0:-42,z1:11,cell:.08},ou=["home","house","shed","playhouse","gazebo"],$s={low:{name:"\u{1F50B} Low",ratio:1,aa:!1,shadow:1024,reach:16,mesh:.25,detail:!1,env:!1,powder:.5,breath:!1},medium:{name:"\u{1F4F1} Medium",ratio:1.5,aa:!1,shadow:1024,reach:13,mesh:.25,detail:!0,env:!0,powder:.8,breath:!0},high:{name:"\u{1F5A5}\uFE0F High",ratio:2,aa:!0,shadow:2048,reach:16,mesh:.125,detail:!0,env:!0,powder:1,breath:!0}},Ul=i=>i?"medium":"high",zl=[{sun:2.6,hemi:.55,env:.55,zenith:7315414,horizon:14674418,fog:14411246,hdri:"clear"},{sun:1.25,hemi:.7,env:.75,zenith:10465990,horizon:14804973,fog:14541801,hdri:"overcast"},{sun:.55,hemi:.85,env:.85,zenith:11187648,horizon:14344164,fog:14081250,hdri:"overcast"},{sun:.2,hemi:1,env:.9,zenith:12831183,horizon:14672871,fog:14870250,hdri:"overcast"}],an={win:3,touch:.55,home:2.2,grace:2.5,back:15,slow:.92,fort:3.4},xs={v:1.55,min:.25,lift:.36,pull:1},Ne={lift:.82,vMin:9,vMax:26,load:1.1,cool:2.5,ball:4.5,splash:3.2,reach:1.1};var yt=si(),au=.35,ai=9.81,Ri=.08,Pi={daddy:{name:"Daddy",emoji:"\u{1F468}",H:1.8,head:.135,leg:.47,sh:.48,run:4.6,arm:13,err:.45,wait:[2.2,4],voice:150,coat:2834275,pants:2763568,hat:12071471,pom:15921128,hair:5913382,beard:!0,grown:!0},mommy:{name:"Mommy",emoji:"\u{1F469}",H:1.65,head:.14,leg:.48,sh:.41,run:4.4,arm:12,err:.45,wait:[2.2,4],voice:260,coat:3116938,pants:2763568,hat:15921128,pom:14241658,hair:4861728,long:!0,scarf:14241658,grown:!0},sister:{name:"Sister",emoji:"\u{1F467}",H:1.12,head:.175,leg:.42,sh:.3,run:3.9,arm:8.5,err:.9,wait:[2.5,4.2],voice:480,coat:15231654,pants:6967203,hat:11901920,pom:16777215,hair:9067060,pigtails:!0},brother:{name:"Brother",emoji:"\u{1F466}",H:.92,head:.205,leg:.37,sh:.28,run:2.8,arm:6.5,err:1.3,wait:[3,5],voice:560,coat:5025616,pants:5025616,hat:15764004,pom:16765503,hair:11565637,mitt:16765503},nbdad:{name:"Neighbor Dad",emoji:"\u{1F9D4}",H:1.85,head:.13,leg:.47,sh:.5,run:4.5,arm:12.5,err:.55,wait:[2.4,4.2],voice:135,coat:8007210,pants:3813926,hat:2829099,pom:13214247,hair:2825492,beard:!0,grown:!0,mitt:2829099},nbmom:{name:"Neighbor Mom",emoji:"\u{1F469}\u200D\u{1F9B0}",H:1.68,head:.14,leg:.48,sh:.41,run:4.3,arm:11.5,err:.55,wait:[2.4,4.2],voice:240,coat:13214247,pants:2763568,hat:8007210,pom:16777215,hair:10766111,long:!0,scarf:8007210,grown:!0},nbgirl:{name:"Neighbor Girl",emoji:"\u{1F467}\u{1F3FC}",H:1.2,head:.17,leg:.42,sh:.31,run:4,arm:8.8,err:1,wait:[2.6,4.4],voice:460,coat:9323693,pants:2763568,hat:16765503,pom:9323693,hair:14725216,pigtails:!0},nbboy:{name:"Neighbor Boy",emoji:"\u{1F466}\u{1F3FC}",H:1.3,head:.165,leg:.43,sh:.33,run:4.1,arm:9.5,err:.9,wait:[2.5,4.3],voice:420,coat:15105570,pants:3426654,hat:3426654,pom:15105570,hair:7029795}},ln=["daddy","mommy","sister","brother"],Eo=["nbdad","nbmom","nbgirl","nbboy"],Ks=i=>{var t;return!!((t=Pi[i])!=null&&t.grown)},Me=(i,t)=>i+Math.random()*(t-i);function ux(i){let t=new dt,e=i.H,n=e*i.head,s=e*i.leg,r=e*.03,o=e-s-n-r,a=i.sh,l=yt.mat(i.coat,.85),c=yt.mat(i.pants,.85),h=yt.mat(15845797,.7),u=yt.mat(1776415,.4),d=yt.mat(3811872,.8),f=yt.mat(i.mitt??i.hat,.9),g=yt.mat(i.hat,.95),x=yt.mat(i.pom,1),m=yt.mat(i.hair,.9),p=new dt;p.position.y=s,t.add(p);let v=[-1,1].map(L=>{let M=new dt;return M.position.set(L*a*.22,0,0),p.add(M),xt(M,yt.cyl(a*.2,a*.16,s-e*.05,8),c,0,-(s-e*.05)/2,0),xt(M,yt.box(a*.26,e*.07,a*.42),d,0,-s+e*.035,-a*.06),M}),_=new dt;p.add(_),xt(_,yt.cyl(a*.48,a*.47,o+e*.08,12),l,0,(o-e*.08)/2,0,{sz:.72}),xt(_,yt.sphere(a*.48,12,8),l,0,o*.97,0,{sy:.45,sz:.72}),i.scarf&&xt(_,yt.torus(a*.24,a*.08,6,14),yt.mat(i.scarf,1),0,o+r*.3,0,{rx:Math.PI/2,sz:1});let y=e*(Ks(i.key)?.34:.31),P=[-1,1].map(L=>{let M=new dt;return M.position.set(L*a*.56,o*.9,0),_.add(M),xt(M,yt.cyl(a*.12,a*.11,y,8),l,0,-y/2,0),xt(M,yt.sphere(a*.13,8,6),f,0,-y,0),M.rotation.z=L*.12,M});xt(_,yt.cyl(a*.12,a*.13,r*1.6,8),h,0,o+r/2,0);let R=new dt;R.position.y=o+r,_.add(R);let T=n/2;xt(R,yt.sphere(T,14,10),h,0,T,0);for(let L of[-1,1])xt(R,yt.sphere(T*.11,8,6),u,L*T*.36,T*1.08,-T*.88,{shadow:!1}),Ks(i.key)||xt(R,yt.sphere(T*.18,8,6),yt.mat(15766415,.8),L*T*.55,T*.78,-T*.72,{shadow:!1});if(xt(R,yt.sphere(T*.13,8,6),yt.mat(15250322,.7),0,T*.88,-T*1,{shadow:!1}),xt(R,yt.box(T*.5,T*.07,T*.1),yt.mat(11028554,.6),0,T*.58,-T*.9,{shadow:!1}),i.beard&&(xt(R,yt.sphere(T*.82,12,8),m,0,T*.45,-T*.42,{sx:1,sy:.72,sz:.68}),xt(R,yt.box(T*.62,T*.12,T*.14),m,0,T*.74,-T*.92,{shadow:!1})),i.long&&xt(R,yt.cyl(T*.9,T*1,n*1.15,12),m,0,T*.25,T*.32,{sz:.6}),i.pigtails)for(let L of[-1,1])xt(R,yt.sphere(T*.34,8,6),m,L*T*1.05,T*.7,T*.2,{sy:1.4});return xt(R,yt.geo(`dome${T}`,()=>new ze(T*1.06,14,8,0,Math.PI*2,0,Math.PI/2)),g,0,T*1.15,0),xt(R,yt.cyl(T*1.08,T*1.08,T*.32,14),g,0,T*1.18,0),xt(R,yt.sphere(T*.3,8,6),x,0,T*2.25,0),t.userData.parts={hips:p,torso:_,head:R,legs:v,arms:P},t.userData.dims={legL:s,torsoL:o,armL:y,hd:n},t.traverse(L=>{L.isMesh&&(L.castShadow=!0)}),t}function lu(i,t,e,n){let s=t.x-i.x,r=t.z-i.z,o=Math.hypot(s,r)||1e-6,a=t.y-i.y,l=e*e,c=l*l-n*(n*o*o+2*a*l),h=c<0?.7:Math.atan((l-Math.sqrt(c))/(n*o));return{v:[s/o*e*Math.cos(h),e*Math.sin(h),r/o*e*Math.cos(h)],t:o/(e*Math.cos(h))}}var cu=3,Nl=[2,3.6],wo=5,dx=10,li=["#3d7bd9","#e0483c"],Ol=class{constructor(t,e){this.key=t,this.F={...Pi[t],key:t},this.fight=e,this.yard=e.yard,this.model=ux(this.F),e.group.add(this.model),this.band=xt(this.model.userData.parts.arms[0],yt.cyl(this.F.sh*.14,this.F.sh*.14,this.F.H*.05,10),new ye({color:16777215,roughness:.8}),0,-this.model.userData.dims.armL*.35,0),this.mound=xt(this.model,yt.sphere(1,12,8),yt.mat(16185595,1),0,this.F.sh*.35,this.F.H*.32,{sx:this.F.sh*1.1,sy:this.F.sh*.75,sz:this.F.H*.55}),this.mound.visible=!1,this.team=null,this.balls=wo,this.x=0,this.z=0,this.yaw=0,this.speed=0,this.vx=0,this.vz=0,this.phase=0,this.lastFoot=0,this.hop=0,this.hopV=0,this.cool=Me(1,3),this.throwT=-1,this.scoopT=-1,this.hitT=-1,this.cheerT=-1,this.charge=null,this.down=null,this.hug=0,this.weapon="hand",this.lift=xs.lift,this.aimOff=0,this.mount=null,this.carrying=null,this.breathT=Me(.5,3),this.ai={target:null,retarget:0,strafe:1,flip:0,stuck:0,detour:0,dx:0,dz:0,goal:null},this.blobs=[]}get K(){return this.fight.K}get P(){let t=this.K,e=this.F.H;return{cam:{dist:(1.4+e)*t,height:(.55+e*.75)*t,look:e*.55*t}}}get r(){return this.F.sh*.55*this.K}get busy(){return this.scoopT>=0||this.down!=null||this.throwT>=0&&this.throwT<.18}head(){return new C(this.x,this.yard.ground(this.x,this.z)+this.F.H*.85*this.K,this.z)}hand(){let t=this.K,e=-Math.sin(this.yaw),n=-Math.cos(this.yaw);return new C(this.x+e*.15*t+n*this.F.sh*.5*t,this.yard.ground(this.x,this.z)+this.F.H*.95*t,this.z-e*this.F.sh*.5*t+n*.15*t)}foes(){let t=this.fight;return t.people.filter(e=>e!==this&&(t.mode==="free"||e.team!==this.team))}drive(t,e,n){let s=this.F.run*this.K*(this.hitT>=0?.4:1)*(this.busy?0:1)*(this.charge!=null?this.weapon==="sling"?0:.55:1)*(this.carrying?this.fight.carrySlow:1)*(this.mount?0:1);this.speed+=(e*s-this.speed)*(1-Math.exp(-t*(Math.abs(e)>.05?5:8))),Math.abs(this.speed)<.005*this.K&&(this.speed=0),this.yaw+=n;let r=this.x,o=this.z;if(this.speed){let a=-Math.sin(this.yaw)*this.speed*t,l=-Math.cos(this.yaw)*this.speed*t;this.free(this.x+a,this.z+l)?(this.x+=a,this.z+=l):this.free(this.x+a,this.z)?this.x+=a:this.free(this.x,this.z+l)?this.z+=l:this.speed=0}this.vx=(this.x-r)/(t||1),this.vz=(this.z-o)/(t||1)}steer(t,e,n,s,r=null){let o=Math.atan2(-e,-n),a=r??o,l=Math.atan2(Math.sin(a-this.yaw),Math.cos(a-this.yaw)),c=Math.cos(o-this.yaw),h=this.x,u=this.z,d=this.ai;if(this.drive(t,s*Math.max(0,c)**.5*(s>.15?1:0),Math.max(-1,Math.min(1,l*3))*3.2*t),s>.3&&!this.busy&&Math.hypot(this.x-h,this.z-u)<this.F.run*this.K*t*.15?d.stuck+=t:d.stuck=0,d.stuck>.4){let f=Math.random()*Math.PI*2;d.dx=Math.cos(f),d.dz=Math.sin(f),d.detour=Me(.6,1.2),d.stuck=0}}walkTo(t,e,n,s=.9,r=null){let o=this.ai;if(o.detour>0)return o.detour-=t,this.steer(t,o.dx,o.dz,.8),!1;let a=e-this.x,l=n-this.z,c=Math.hypot(a,l);return c<this.r*.6?(this.steer(t,a||1e-6,l,0,r),!0):(this.steer(t,a,l,Math.min(s,c/(this.r*3)),r),!1)}free(t,e){let n=this.yard;if(n.wallCrossed(this.x,this.z,t,e)||this.fight.propAt(t,e,this.r))return!1;let s=n.ground(t,e),r=new C,o=this.r;for(let a of n.things)if(!(a.gone||!a.cols.length)&&!(Math.hypot(a.sphere.center.x-t,a.sphere.center.z-e)>a.sphere.radius+o))for(let l of[.12,this.F.H*.6*this.K]){r.set(t,s+l,e).applyMatrix4(a.inv);for(let c of a.cols)if(r.y>=c.min.y&&r.y<=c.max.y&&r.x>c.min.x-o&&r.x<c.max.x+o&&r.z>c.min.z-o&&r.z<c.max.z+o)return!1}return!0}control(t,e){if(this.mount)return this.drive(t,0,0),this.mount.control(this,t,e);let n=this.weapon==="sling",s=n&&this.charge!=null,r=s?0:Math.max(-.4,Math.min(1,-e.pitch)),o=-e.steer*(s?1.1:2.6)*t*(1-.35*Math.min(1,Math.abs(this.speed)/(this.F.run*this.K)));if(this.drive(t,r,o),e.fireNew&&!this.balls&&this.scoopT<0&&!this.endless()&&this.fight.say(this.fight.mode==="ctf"?"\u2744\uFE0F Out! Stand still a moment to scoop more":"\u2744\uFE0F Out! Get more at a snowball pile",1600),n)return this.slingshot(t,e);if(this.charge==null){e.fire&&this.ready()&&(this.charge=0);return}if(e.fire){this.charge=Math.min(1,this.charge+t/1.1);return}let a=.4+.75*this.charge;this.charge=null;let l=this.pick();this.throwAt(l,l?this.F.err*.35:0,a,!0)}slingshot(t,e){if(this.charge==null){e.fire&&this.ready()&&(this.charge=0,this.aimOff=0);return}this.lift=Math.max(.08,Math.min(.95,this.lift-e.pitch*t*.7));let n=e.drag,s=n?Math.hypot(n.x,n.y):0;if(s>.08?(this.charge=Math.min(1,Math.max(this.charge,s/.9)),this.aimOff=Math.max(-.6,Math.min(.6,n.x*.6))):this.charge=Math.min(1,this.charge+t/xs.pull),e.fire)return;let r=this.charge;if(this.charge=null,this.yaw+=this.aimOff,this.aimOff=0,r<.06)return;let{from:o,vel:a}=this.slingShot(r);this.endless()||this.balls--,this.throwT=.4,this.fight.launch(this,o,a),An("twang")}slingShot(t=this.charge??0){let e=this.K,n=this.F.arm*e*xs.v*(xs.min+(1-xs.min)*t),s=this.yaw+this.aimOff,r=this.lift,o=this.hand();return o.y-=this.F.H*.1*e,{from:o,vel:[-Math.sin(s)*n*Math.cos(r),n*Math.sin(r),-Math.cos(s)*n*Math.cos(r)]}}pick(){let t=-Math.sin(this.yaw),e=-Math.cos(this.yaw),n=this.range()*1.4,s=null,r=1/0;for(let o of this.foes()){if(o.down!=null)continue;let a=o.x-this.x,l=o.z-this.z,c=Math.hypot(a,l),h=(a*t+l*e)/(c||1);if(c>n||h<Math.cos(.7))continue;let u=c*(2-h);u<r&&(r=u,s=o)}return s}range(){return this.F.arm**2/ai*this.K*.9}endless(){return this===this.fight.you&&!this.fight.limited}ready(){return this.throwT<0&&this.scoopT<0&&this.down==null&&(this.balls>0||this.endless())}throwAt(t,e,n=1,s=!1){this.pending={who:t,err:e,power:n},t&&(this.yaw=Math.atan2(-(t.x-this.x),-(t.z-this.z))),s?(this.throwT=.18,this.release()):this.throwT=0}release(){let{who:t,err:e,power:n}=this.pending,s=this.K,r=ai*s,o=this.hand(),a=this.F.arm*s*n;t&&Ks(this.key)&&!Ks(t.key)&&(a*=.85);let l;if(t){let c=t.head();c.y-=this.F.H*.3*s*(t.F.H/this.F.H);let h=lu(o,c,a,r).t;c.x+=t.vx*h,c.z+=t.vz*h;let u=Math.random()*Math.PI*2,d=Math.abs(fx())*e*s;c.x+=Math.cos(u)*d,c.z+=Math.sin(u)*d,l=lu(o,c,a,r).v}else l=[-Math.sin(this.yaw)*a*Math.cos(.32),a*Math.sin(.32),-Math.cos(this.yaw)*a*Math.cos(.32)];this.endless()||this.balls--,this.fight.launch(this,o,l),An("whoosh")}hitBy(t){this.hitT=0,this.speed*=.3,(t.team!==this.team||this.fight.mode==="free")&&(this.ai.retarget=Math.min(this.ai.retarget,.3),this.ai.target=t)}nearestPile(){let t=null,e=1/0;for(let n of this.fight.piles){let s=Math.hypot(n.x-this.x,n.z-this.z);s<e&&(e=s,t=n)}return{pile:t,d:e}}think(t){let e=this.ai,n=this.fight;if(this.cool-=t,n.mode==="free")return this.roam(t);if(n.mode==="ctf"&&n.ctf)return n.ctf.think(this,t);let s=this.foes();if(!s.length)return;if(e.retarget-=t,!e.target||e.retarget<=0||!s.includes(e.target)){let g=n.you,x=s.map(v=>(v===g?1.6:1)*(v.key==="brother"&&Ks(this.key)?.6:1)/(1+Math.hypot(v.x-this.x,v.z-this.z)/(6*this.K))),m=Math.random()*x.reduce((v,_)=>v+_,0),p=0;for(;p<x.length-1&&(m-=x[p])>0;)p++;e.target=s[p],e.retarget=Me(4,8)}let r=e.target,o=r.x-this.x,a=r.z-this.z,l=Math.hypot(o,a)||1e-6,c=this.range(),h=c*(this.key==="brother"?.75:.55),{pile:u,d}=this.nearestPile();if(u&&(!this.balls||this.balls<=1&&d<l*.7)){this.scoopT<0&&this.walkTo(t,u.x,u.z,1);return}e.flip-=t,e.flip<=0&&(e.strafe=Math.random()<.5?-1:1,e.flip=Me(1.2,3));let f=this.throwT>=0||this.cool<.5&&l<c;if(e.detour>0)e.detour-=t,this.steer(t,e.dx,e.dz,.8);else{let g=(l-h)/h,x=Math.max(-1,Math.min(1,g*2)),m=1-Math.min(1,Math.abs(g)*1.5),p=o/l*x+-a/l*e.strafe*m*.8,v=a/l*x+o/l*e.strafe*m*.8;this.steer(t,p,v,Math.min(1,Math.hypot(p,v))*.85,f?Math.atan2(-o,-a):null)}if(this.cool<=0&&this.ready()&&l<c*1.05&&n.sees(this,r)){let g=Math.sqrt(ai*this.K*l/Math.sin(1.1))*1.08/(this.F.arm*this.K);this.throwAt(r,this.F.err,Math.max(.45,Math.min(1,g))),this.cool=Me(...this.F.wait)}}roam(t){let e=this.ai,n=this.fight;if(!this.balls){let{pile:s}=this.nearestPile();s&&this.scoopT<0&&this.walkTo(t,s.x,s.z,.8);return}if((!e.goal||e.wait<=0)&&(e.goal=n.randomSpot(this.x,this.z,6),e.wait=Me(5,10)),e.wait-=t,this.walkTo(t,e.goal.x,e.goal.z,.55)&&(e.wait-=t*3),this.cool<=0&&this.ready()){this.cool=Me(3,6);let s=this.foes().filter(r=>Math.hypot(r.x-this.x,r.z-this.z)<this.range()*.8&&n.sees(this,r));s.length&&Math.random()<.6?this.throwAt(s[Math.floor(Math.random()*s.length)],this.F.err*1.5,.75):this.throwAt(null,0,Me(.5,.9))}}step(t,e){let n=this.fight;if(n.state==="play"?e?(this.control(t,e),this.cool-=t):this.think(t):n.direct(this,t),this.throwT>=0){let s=this.throwT;this.throwT+=t,s<.18&&this.throwT>=.18&&this.release(),this.throwT>.6&&(this.throwT=-1)}if(this.scoopT<0&&this.balls<wo&&!this.endless()&&this.charge==null&&this.throwT<0&&this.down==null){let{pile:s,d:r}=this.nearestPile();s&&r<s.R*this.K*(s.grow??1)+this.r+.15*this.K&&(this.scoopT=0,this.speed=0)}n.mode==="ctf"&&!this.balls&&!this.endless()&&this.scoopT<0&&Math.abs(this.speed)<.01*this.K&&this.charge==null&&this.throwT<0&&!this.carrying&&!this.mount&&this.down==null&&(this.scoopT=0,this.speed=0),this.scoopT>=0&&(this.scoopT+=t,this.scoopT>.7&&(this.scoopT=-1,this.balls=wo)),this.hitT>=0&&(this.hitT+=t,this.hitT>.7&&(this.hitT=-1)),this.cheerT>=0&&(this.cheerT+=t,this.cheerT>.9&&(this.cheerT=-1)),this.down!=null&&(this.down+=t),(this.hop>0||this.hopV>0)&&(this.hopV-=ai*this.K*t,this.hop=Math.max(0,this.hop+this.hopV*t),this.hop||(this.hopV=0));for(let s of this.blobs)s.t+=t,s.m.material.opacity=Math.max(0,1-s.t/4);for(;this.blobs.length&&this.blobs[0].t>4;)this.blobs.shift().m.removeFromParent();this.animate(t)}cheer(){this.cheerT=0,this.hop||(this.hopV=1.6*Math.sqrt(this.K))}knock(){this.down=0,this.mound.visible=!0,this.speed=0,this.charge=null}getUp(){this.down=null,this.mound.visible=!1}splat(t){let{torso:e}=this.model.userData.parts,n=e.worldToLocal(t.clone()),s=new Tt(yt.sphere(this.F.sh*.16,8,6),new ye({color:16777215,roughness:1,transparent:!0}));s.position.copy(n).multiplyScalar(.85),s.scale.set(1,.8,.6),e.add(s),this.blobs.push({m:s,t:0}),this.blobs.length>3&&this.blobs.shift().m.removeFromParent()}animate(t){let{hips:e,torso:n,head:s,legs:r,arms:o}=this.model.userData.parts,{legL:a}=this.model.userData.dims,l=Math.min(1,Math.abs(this.speed)/(this.F.run*this.K)),c=this.key==="brother"?1.25:1,h=this.phase;this.phase+=t*(6+5*l)*c/Math.sqrt(this.F.H/1.8)*(l>.02?1:0),Math.floor(this.phase/Math.PI)!==Math.floor(h/Math.PI)&&l>.05&&this.fight.footprint(this,Math.floor(this.phase/Math.PI)%2?1:-1);let u=Math.sin(this.phase)*.7*l;r[0].rotation.x=u,r[1].rotation.x=-u;let d=-u*.8,f=u*.8,g=0,x=0,m=l*.12,p=-.12,v=.12,_=0;if(this.charge!=null&&this.weapon==="sling"?(d=1.45,f=1.45-.5*this.charge,p=.25,v=-.35*this.charge):this.charge!=null&&(f=-2.8*Math.min(1,this.charge*6),m-=.1+this.charge*.1),this.mount&&(d=f=.9,m+=.2),this.throwT>=0){let y=this.throwT;f=y<.18?-2.8*y/.18:y<.4?-2.8+4.1*(y-.18)/.22:1.3*(1-(y-.4)/.2),m+=y<.18?-.1:.15}if(this.scoopT>=0){let y=Math.sin(Math.min(1,this.scoopT/.7)*Math.PI);g=-1*y,x=a*.32*y,d=f=1*y,r[0].rotation.x=r[1].rotation.x=-.6*y}if(this.hitT>=0){let y=Math.sin(Math.min(1,this.hitT/.7)*Math.PI);m-=.45*y,d-=1.2*y,f=Math.min(f,-1.2*y+f*(1-y))}if(this.cheerT>=0){let y=Math.sin(Math.min(1,this.cheerT/.9)*Math.PI);d=d*(1-y)+2.8*y,this.throwT<0&&(f=f*(1-y)+2.8*y)}if(this.hug>0){let y=this.hug;d=d*(1-y)+1.45*y,f=f*(1-y)+1.45*y,p=-.12+.55*y,v=.12-.55*y,m+=.15*y*(1+Math.sin(performance.now()/300)*.4)}this.down!=null&&(_=Math.min(1,this.down/.35),d=f=-.6),o[0].rotation.set(d,0,p),o[1].rotation.set(f,0,v),n.rotation.x=g-m,s.rotation.x=-g*.4,e.rotation.x=1.45*_,e.position.y=(a-x+Math.abs(Math.sin(this.phase))*.025*this.F.H*l)*(1-_)+this.F.sh*.3*_,this.place(),(this.weapon==="sling"||this.fork)&&this.showFork()}showFork(){if(!this.fork){let o=this.model.userData.parts.arms[0],a=this.model.userData.dims.armL,l=this.F.sh,c=yt.mat(7031339,.85),h=this.fork=new dt;h.position.y=-a-l*.1,o.add(h),xt(h,yt.cyl(l*.035,l*.04,l*.32,6),c,0,-l*.12,0);for(let u of[-1,1])xt(h,yt.cyl(l*.03,l*.035,l*.28,6),c,u*l*.08,-l*.38,0,{rz:u*.45});this.forkTips=[-1,1].map(u=>{let d=new _e;return d.position.set(u*l*.15,-l*.5,0),h.add(d),d}),this.band=new jr(new he().setFromPoints([new C,new C,new C]),new Os({color:9054746})),this.band.frustumCulled=!1,this.fight.group.add(this.band)}let t=this.weapon==="sling"&&this.model.parent!=null;if(this.fork.visible=t,this.band.visible=t,!t)return;this.model.updateMatrixWorld(!0);let e=this.band.geometry.attributes.position,n=new C,s=new C,r=new C;this.forkTips[0].getWorldPosition(n),this.forkTips[1].getWorldPosition(s),this.charge!=null?this.model.userData.parts.arms[1].children[1].getWorldPosition(r):r.lerpVectors(n,s,.5),e.setXYZ(0,n.x,n.y,n.z),e.setXYZ(1,r.x,r.y,r.z),e.setXYZ(2,s.x,s.y,s.z),e.needsUpdate=!0}place(){this.model.scale.setScalar(this.K),this.model.position.set(this.x,this.yard.ground(this.x,this.z)+this.hop,this.z),this.model.rotation.y=this.yaw}};function fx(){return(Math.random()+Math.random()+Math.random()-1.5)*1.4}function hu(i){let t=new dt,e=yt.mat(16251388,1),n=yt.mat(1710618,.6),s=yt.mat(5913378,.9),r=yt.mat(i,.9);xt(t,yt.sphere(.34,14,10),e,0,.3,0),xt(t,yt.sphere(.25,14,10),e,0,.78,0),xt(t,yt.sphere(.18,14,10),e,0,1.13,0);for(let l of[.68,.8,.92])xt(t,yt.sphere(.025,6,5),n,0,l,-.24+Math.abs(l-.8)*.3);for(let l of[-1,1])xt(t,yt.sphere(.022,6,5),n,l*.06,1.18,-.16);xt(t,yt.cone(.03,.16,8),yt.mat(15764004,.7),0,1.12,-.24,{rx:-Math.PI/2}),xt(t,yt.torus(.16,.04,6,16),r,0,.98,0,{rx:Math.PI/2}),xt(t,yt.box(.08,.22,.03),r,.08,.88,-.17,{rz:.2}),xt(t,yt.cyl(.15,.17,.16,14),r,0,1.3,0),xt(t,yt.sphere(.06,8,6),yt.mat(16777215,1),0,1.4,0);let o=new dt;o.position.set(-.22,.85,0),o.rotation.z=.9,t.add(o),xt(o,yt.cyl(.015,.02,.42,5),s,0,.21,0);let a=new dt;return a.position.set(.22,.85,0),a.rotation.z=-.9,t.add(a),xt(a,yt.cyl(.015,.02,.42,5),s,0,.21,0),t.userData.arm=a,t.traverse(l=>{l.isMesh&&(l.castShadow=!0)}),t}function uu(){let i=new dt,t=yt.mat(15660024,.95),e=yt.mat(13227490,1),n=yt.mat(2765888,1);xt(i,yt.geo("igloo",()=>new ze(1,20,10,0,Math.PI*2,0,Math.PI/2)),t,0,0,0,{sy:.85,receive:!0});for(let[s,r]of[[.25,.97],[.5,.86],[.68,.68]])xt(i,yt.torus(r,.018,4,28),e,0,s*.85/.85,0,{rx:Math.PI/2,shadow:!1});return xt(i,yt.geo("tunnel",()=>new Se(.38,.38,.6,12,1,!1,-Math.PI/2,Math.PI)),t,0,0,-.95,{rx:Math.PI/2}),xt(i,yt.geo("door",()=>new ls(.3,12,0,Math.PI)),n,0,0,-1.255,{ry:Math.PI,shadow:!1}),i.traverse(s=>{s.isMesh&&s.castShadow!==!1&&(s.castShadow=!0)}),i}function du(){let i=new dt,t=yt.mat(16777215,.9),e=.055;for(let n=4,s=e;n>0;n--,s+=e*1.55)for(let r=0;r<n;r++)for(let o=0;o<n;o++)xt(i,yt.sphere(e,8,6),t,(r-(n-1)/2)*e*2,s,(o-(n-1)/2)*e*2);return i}var bo=class{constructor(t,e,{say:n}={}){this.scene=t,this.yard=e,this.say=n||(()=>{}),this.group=new dt,this.group.visible=!1,t.add(this.group),this.size=1,this.on=!1,this.you=null,this.started=!1,this.mode="match",this.round=0,this.state="play",this.stateT=0,this.all=[...ln,...Eo].map(r=>new Ol(r,this)),this.by=Object.fromEntries(this.all.map(r=>[r.key,r])),this.people=[],this.setRoster(ln),this.carrySlow=1,this.ctf=null,this.powder=null,this.arc=null,this.breath=!1,this.limited=!1,this.balls=[],this.puffs=[],this.marks=[],this.props=[],this.piles=[],this.teams=[0,1].map(r=>({i:r,color:li[r],members:[],fill:0})),this.ballGeo=new ze(.5,10,8),this.ballMat=new ye({color:16777215,roughness:.9,emissive:3359829,emissiveIntensity:.25}),this.flakes=bx(),this.flakes.visible=!1,t.add(this.flakes),this.prints=Mx(),this.group.add(this.prints),this.printN=0,this.hud=document.getElementById("snowhud"),this.chargeEl=document.getElementById("charge"),this.cross=new dt,this.cross.visible=!1,this.group.add(this.cross),this.crossMat=new me({color:16723245,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1,fog:!1});let s=[xt(this.cross,yt.torus(1,.07,6,40),this.crossMat,0,0,0,{shadow:!1})];for(let r=0;r<4;r++){let o=r*Math.PI/2;s.push(xt(this.cross,yt.box(.09,.45,.04),this.crossMat,Math.sin(o)*1.2,Math.cos(o)*1.2,0,{shadow:!1,rz:-o}))}for(let r of s)r.renderOrder=20;this.locked=null,this.pulse=0}showLock(t){let e=this.you,n=e&&this.state==="play"&&(e.balls>0||e.endless())&&e.down==null&&e.weapon!=="sling"&&!e.mount?e.pick():null,s=n&&n!==this.locked;if(this.locked=n,this.cross.visible=!!n,!n)return;s&&(this.pulse=1,Sx()),this.pulse=Math.max(0,this.pulse-t/.35);let r=this.K,o=n.F.H*.42*r;this.cross.position.set(n.x,this.yard.ground(n.x,n.z)+n.F.H*.55*r+n.hop,n.z),this.camera&&this.cross.quaternion.copy(this.camera.quaternion),this.cross.scale.setScalar(o*(1+this.pulse*.6)),this.crossMat.color.set(16723245).lerp(gx,this.pulse)}get K(){return au*this.size}setSize(t){var e;this.size=t;for(let n of this.all)n.place();for(let n of this.props)n.model.scale.setScalar(this.K*(n.grow??1));(e=this.ctf)==null||e.resize()}setRoster(t){this.people=t.map(e=>this.by[e]);for(let e of this.all){let n=this.people.includes(e);n&&!e.model.parent&&this.group.add(e.model),n||(e.model.removeFromParent(),e.carrying=null,e.mount=null,e.band&&(e.band.visible=!1))}}setOn(t){var n;if(t===this.on)return;this.on=t,this.group.visible=t,this.flakes.visible=t;let e=this.yard;t&&!this.snowy&&(this.snowy=!0,Ex([e.root,e.lawn,e.far].filter(Boolean))),Bl.value=t?1:0,e.leaves.visible=!t;for(let s of e.things)s.kind==="tree"&&s.at.traverse(r=>{r.isMesh&&r.layers.mask===2&&(r.visible=!t)});(n=e.far)==null||n.traverse(s=>{s.isMesh&&s.geometry.type==="IcosahedronGeometry"&&(s.visible=!t)}),t?(this.fog=this.scene.fog.color.getHex(),this.scene.fog.color.set(15331059),this.started||(this.build(),this.newRound())):this.fog!=null&&this.scene.fog.color.set(this.fog),this.hud&&this.hud.classList.toggle("show",t),this.drawHud()}setMode(t){t!==this.mode&&(this.mode=t,this.round=0,this.started&&this.newRound())}clearAt(t,e,n,s=0){let r=this.yard;if(!r.inYard(t,e))return!1;for(let a=0;a<8;a++){let l=a/8*Math.PI*2;if(r.wallCrossed(t,e,t+Math.cos(l)*n,e+Math.sin(l)*n))return!1}if(this.propAt(t,e,n))return!1;let o=new C;for(let a of r.things)if(!(a.gone||!["patio","pad","rug","stone"].includes(a.kind))&&(o.set(t,0,e).applyMatrix4(a.inv),Math.abs(o.x)<a.o.w/2+n+s&&Math.abs(o.z)<a.o.d/2+n+s))return!1;for(let a of r.things)if(!(a.gone||!a.cols.length||a.K.ghost)&&!(Math.hypot(a.sphere.center.x-t,a.sphere.center.z-e)>a.sphere.radius+n))for(let l of[.1,.5]){o.set(t,r.ground(t,e)+l,e).applyMatrix4(a.inv);for(let c of a.cols)if(o.y>=c.min.y&&o.y<=c.max.y&&o.x>c.min.x-n&&o.x<c.max.x+n&&o.z>c.min.z-n&&o.z<c.max.z+n)return!1}return!0}spot(t,e,n,s=0){for(let r=0;r<400;r++){let o=r*2.4,a=.25*Math.sqrt(r),l=t+Math.cos(o)*a,c=e+Math.sin(o)*a;if(this.clearAt(l,c,n,s))return{x:l,z:c}}return{x:t,z:e}}randomSpot(t,e,n){for(let s=0;s<30;s++){let r=t+Me(-n,n),o=e+Me(-n,n);if(this.clearAt(r,o,.3))return{x:r,z:o}}return{x:t,z:e}}propAt(t,e,n){for(let s of this.props)if(!s.held&&!s.off&&Math.hypot(s.x-t,s.z-e)<s.R*this.K*(s.grow??1)+n)return s;return null}build(){this.started=!0;let t=this.yard,e=a=>{var l;return(l=t.things.find(c=>c.kind===a&&!c.gone))==null?void 0:l.o},n=e("shed")||{x:6.2,z:-37.6},s=e("gazebo")||{x:-5.3,z:-3},r=e("firepit")||{x:-2.5,z:-20};this.pit=r;let o=(a,l,c,h,u,d,f={})=>{let g=this.spot(u.x,u.z,c*this.K*(f.grow??1)+.1,a==="pile"?0:1.5),x={kind:a,model:l,R:c,H:h,x:g.x,z:g.z,...f};return l.position.set(g.x,t.ground(g.x,g.z),g.z),l.scale.setScalar(this.K*(x.grow??1)),l.rotation.y=Math.atan2(-(d.x-g.x),-(d.z-g.z)),this.group.add(l),this.props.push(x),x};this.piles=[o("pile",du(),.25,.35,{x:n.x-1.4,z:n.z+2.6},r,{grow:1.6}),o("pile",du(),.25,.35,{x:s.x+.6,z:s.z-3.2},r,{grow:1.6})],o("igloo",uu(),1.05,.85,{x:r.x-4.5,z:r.z-9},r,{dome:!0,grow:cu}),o("igloo",uu(),1.05,.85,{x:r.x+5,z:r.z+8},r,{dome:!0,grow:cu}),this.teams[0].snowman=o("snowman",hu(li[0]),.34,1.45,{x:r.x+3.5,z:r.z-10},r,{grow:Nl[1]}),this.teams[1].snowman=o("snowman",hu(li[1]),.34,1.45,{x:r.x-2.5,z:r.z+8.5},r,{grow:Nl[1]})}growSnowman(t){let e=t.snowman,[n,s]=Nl;e.grow=this.mode==="free"?s*.75:n+(s-n)*t.fill/100,e.model.scale.setScalar(this.K*e.grow)}newRound(){var s,r;this.round++,this.state="play",this.stateT=0,(s=this.giant)==null||s.m.removeFromParent(),this.giant=null,this.watch=null;for(let o of this.all)o.carrying=null,o.mount=null;if(this.mode==="ctf"&&this.ctf){this.ctf.newRound(),this.drawHud();return}this.setRoster(ln),(r=this.ctf)==null||r.show(!1);let t=this.round%2===1,e=this.by;this.teams[0].members=[e.daddy,t?e.sister:e.brother],this.teams[1].members=[e.mommy,t?e.brother:e.sister];for(let o of this.teams){o.fill=0;for(let a of o.members)a.team=o.i,a.band.material.color.set(o.color),a.band.visible=this.mode==="match";this.growSnowman(o)}let n=this.pit;if(this.people.forEach(o=>{let a=o.team===0?-1:1,l=this.teams[o.team].members.indexOf(o);o.x=n.x,o.z=n.z;let c=this.spot(n.x+(l?1.2:-1.2),n.z+a*3.5,o.r+.05);o.x=c.x,o.z=c.z,o.yaw=Math.atan2(-(n.x-o.x),-(n.z-o.z)),o.balls=wo,o.cool=Me(1.5,3.5),o.getUp(),o.hug=0,o.charge=null,o.speed=0,o.ai.target=null,o.ai.goal=null,o.place()}),this.mode==="match"&&this.on){let o=this.teams.map(a=>a.members.map(l=>l.F.emoji).join(""));this.say(`Round ${this.round}: ${o[0]} vs ${o[1]}`,2400)}this.mode==="free"&&this.on&&this.say(this.limited?"\u{1F328}\uFE0F Free play: get snowballs at the piles":"\u{1F328}\uFE0F Free play: throw all you like",2400),this.drawHud()}setYou(t){this.you=t?this.by[t]:null,this.drawHud()}launch(t,e,n,{size:s=0,splash:r=0}={}){let o=new Tt(this.ballGeo,this.ballMat);o.scale.setScalar(Ri*this.K*(s||1)),o.castShadow=!0,o.position.copy(e),this.group.add(o);let a={m:o,p:e.clone(),v:new C(...n),from:t,age:0,size:s,big:r>0,splash:r};this.balls.push(a),t===this.you&&(this.watch={ball:a,end:null,hold:0,t:0})}sees(t,e){let n=t.head(),s=e.head(),r=this.yard.hit(n,s);if(r&&!(r.thing&&r.thing.K.ghost))return!1;for(let o=.1;o<1;o+=.1){let a=n.x+(s.x-n.x)*o,l=n.z+(s.z-n.z)*o,c=n.y+(s.y-n.y)*o;if(this.propHit(a,c,l))return!1}return!0}propHit(t,e,n){for(let s of this.props){if(s.off)continue;let r=s.R*this.K*(s.grow??1),o=Math.hypot(t-s.x,n-s.z);if(o>r)continue;let a=this.yard.ground(s.x,s.z)+s.H*this.K*(s.grow??1)*(s.dome?Math.sqrt(1-(o/r)**2):1);if(e<a)return s}return null}footprint(t,e){var h;let n=this.K,s=-Math.sin(t.yaw),r=-Math.cos(t.yaw),o=t.F.sh*.22*n*e,a=t.x+r*o,l=t.z-s*o,c=t.F.H/1.8;fu.compose(xx.set(a,this.yard.ground(a,l)+.003,l),_x.setFromAxisAngle(vx,t.yaw),yx.set(.11*c*n,1,.27*c*n)),this.prints.setMatrixAt(this.printN%this.prints.instanceMatrix.count,fu),this.printN++,this.prints.count=Math.min(this.printN,this.prints.instanceMatrix.count),this.prints.instanceMatrix.needsUpdate=!0,(h=this.onFoot)==null||h.call(this,a,l,t)}step(t,e){var o,a;if(!this.on)return;this.stateT+=t;for(let l of this.people)l.step(t,l===this.you?e:null);let n=this.people.length;if(this.state!=="hug"&&this.state!=="five")for(let l=0;l<n;l++)for(let c=l+1;c<n;c++){let h=this.people[l],u=this.people[c],d=u.x-h.x,f=u.z-h.z,g=Math.hypot(d,f),x=h.r+u.r;if(g<x&&g>1e-6){let m=(x-g)/2/g;h.free(h.x-d*m,h.z-f*m)&&(h.x-=d*m,h.z-=f*m),u.free(u.x+d*m,u.z+f*m)&&(u.x+=d*m,u.z+=f*m)}}let s=ai*this.K,r=new C;for(let l of[...this.balls]){l.age+=t;let c=3,h=!1;for(let u=0;u<c&&!h;u++){let d=t/c,f=l.p.clone();l.v.y-=s*d,l.p.addScaledVector(l.v,d);for(let x of this.people){if(x===l.from&&l.age<.3||x.down!=null||l.big&&this.mode!=="free"&&x.team===l.from.team)continue;let m=this.yard.ground(x.x,x.z),p=m+x.F.H*this.K*1.02,v=x.r*.9+Ri*this.K*(l.size||1)/2;r.copy(l.p).sub(f);let _=r.x*r.x+r.z*r.z,y=_?Math.max(0,Math.min(1,((x.x-f.x)*r.x+(x.z-f.z)*r.z)/_)):0,P=f.x+r.x*y,R=f.y+r.y*y,T=f.z+r.z*y;if(Math.hypot(P-x.x,T-x.z)<v&&R>m&&R<p){this.hit(l,x,new C(P,R,T)),h=!0;break}}if(h)break;if(this.propHit(l.p.x,l.p.y,l.p.z)){this.puff(l.p.clone(),!1,l.size?3:1),l.big&&this.splash(l,l.p.clone()),this.remove(l),h=!0;break}let g=this.yard.hit(f,l.p);g&&!(g.thing&&g.thing.K.ghost)&&(this.puff(g.point,!g.thing,l.size?3:1),l.big&&this.splash(l,g.point),this.remove(l),h=!0)}h||(l.m.position.copy(l.p),l.big&&(l.m.rotation.x+=t*4),l.age>6&&this.remove(l))}(o=this.ctf)==null||o.step(t),this.aimPreview(),this.breathe(t);for(let l of[...this.puffs])l.t+=t,l.v.y-=s*t,l.m.position.addScaledVector(l.v,t),l.m.material.opacity=Math.max(0,1-l.t/l.life),l.t>l.life&&(l.m.removeFromParent(),this.puffs.splice(this.puffs.indexOf(l),1));for(let l of this.marks)l.t+=t,l.m.material.opacity=Math.max(0,.9*(1-l.t/8));for(;this.marks.length&&this.marks[0].t>8;)this.marks.shift().m.removeFromParent();if(this.ending(t),this.showLock(t),this.moveFlakes(t),this.chargeEl){let l=(a=this.you)==null?void 0:a.charge;this.chargeEl.classList.toggle("show",l!=null),l!=null&&(this.chargeEl.firstChild.style.width=`${Math.round(l*100)}%`)}this.drawHud()}remove(t){var e;t.m.removeFromParent(),this.balls.splice(this.balls.indexOf(t),1),((e=this.watch)==null?void 0:e.ball)===t&&(this.watch.end=t.p.clone())}splash(t,e){var s;let n=t.splash*this.K;for(let r of this.people)r.down!=null||this.mode!=="free"&&r.team===t.from.team||r===t.from||Math.hypot(r.x-e.x,r.z-e.z)<n+r.r&&this.strike(t.from,r,r.head().lerp(e,.3),!0);(s=this.powder)==null||s.burst(e,this.K,2.5,ai*this.K),An("thump")}hit(t,e,n){if(this.remove(t),this.puff(n,!1,t.size?2:1),t.big)return this.splash(t,n);this.strike(t.from,e,n)}strike(t,e,n,s=!1){var a;if(e.splat(n),e.hitBy(t),e.hitT=0,An("splat"),pu(e.F.voice),this.mode==="ctf")return(a=this.ctf)==null?void 0:a.hit(t,e,s);let r=this.you;if(this.mode==="match"&&t.team===e.team){Fl(t.F.voice,.15),(t===r||e===r)&&this.say(`Oops! ${t.F.emoji} got ${e.F.emoji} (same team)`,1200);return}if(t.cheer(),Fl(t.F.voice,.15),this.mode==="match"&&this.state==="play"){let l=this.teams[t.team];if(l.fill=Math.min(100,l.fill+dx),this.growSnowman(l),l.fill>=100){this.startGiant(l);return}}t===r?this.say(`\u2744\uFE0F You got ${e.F.emoji} ${e.F.name}!`,1300):e===r?this.say(`${t.F.emoji} ${t.F.name} got you!`,1300):this.say(`${t.F.emoji} got ${e.F.emoji}`,900)}puff(t,e,n=1){var r;let s=this.K;if(this.powder)this.powder.burst(t,s,n,ai*s);else for(let o=0;o<9*n;o++){let a=new Tt(this.ballGeo,new me({color:16777215,transparent:!0}));a.scale.setScalar(Ri*s*Me(.25,.5)*Math.sqrt(n)),a.position.copy(t),this.group.add(a),this.puffs.push({m:a,t:0,life:.6*Math.sqrt(n),v:new C(Me(-1,1),Me(.5,1.6),Me(-1,1)).multiplyScalar(1.4*s*Math.sqrt(n))})}if(e&&((r=this.onSplat)==null||r.call(this,t,n)),e){let o=new Tt(this.markGeo||(this.markGeo=new ls(.5,12).rotateX(-Math.PI/2)),new me({color:16777215,transparent:!0,opacity:.9,depthWrite:!1}));o.scale.setScalar(Ri*s*2.2),o.position.set(t.x,this.yard.ground(t.x,t.z)+.004,t.z),this.group.add(o),this.marks.push({m:o,t:0}),this.marks.length>40&&this.marks.shift().m.removeFromParent()}}collide(t,e){if(this.propHit(e[0],e[1],e[2]))return e;let n=this.yard.hit(px.set(...t),mx.set(...e));return n&&!(n.thing&&n.thing.K.ghost)?[n.point.x,n.point.y,n.point.z]:null}aimPreview(){if(!this.arc)return;let t=this.you,e=this.K,n=ai*e,s=(r,o)=>this.collide(r,o);if(t&&t.weapon==="sling"&&t.charge!=null&&!t.mount){let{from:r,vel:o}=t.slingShot();this.arc.show(Ll([r.x,r.y,r.z],o,n,s),Ri*e*.9,Ri*e*6,16756768)}else if(t!=null&&t.mount){let r=t.mount.shot();this.arc.show(Ll([r.from.x,r.from.y,r.from.z],r.vel,n,s,{tMax:8}),Ri*e*1.1,r.splash*e,t.mount.loaded?16756768:7311280)}else this.arc.hide()}breathe(t){var n;if(!this.powder||!this.breath)return;let e=(n=this.camera)==null?void 0:n.position;for(let s of this.people){if(s.breathT-=t,s.breathT>0)continue;let r=Math.min(1,Math.abs(s.speed)/(s.F.run*this.K));if(s.breathT=Me(2.2,3.4)*(1-.45*r),s.down!=null||e&&Math.hypot(e.x-s.x,e.z-s.z)>14)continue;let o=this.K,a=-Math.sin(s.yaw),l=-Math.cos(s.yaw),c=s.F.H*(1-s.F.head*.55)*o;this.powder.breath(new C(s.x+a*s.F.sh*.32*o,this.yard.ground(s.x,s.z)+c+s.hop,s.z+l*s.F.sh*.32*o),a,l,o,r)}}startGiant(t){this.state="chuck",this.stateT=0,this.winner=t,this.watch=null;for(let n of this.people)n.charge=null;let e=t.members.map(n=>n.F.emoji).join("");this.say(`\u26C4 ${e}'s snowman is full!`,1800),An("splat")}direct(t,e){let n=this.state;if(n==="chuck"||n==="giant"||n==="laugh"){let s=this.giant?this.giant.p:this.lookAt||this.winner.snowman;t.down==null&&t.steer(e,s.x-t.x||1e-6,s.z-t.z,0,Math.atan2(-(s.x-t.x),-(s.z-t.z))),t.speed=0}else if(n==="hug"||n==="five"){let s=this.people.length,r=this.people.indexOf(t),o=r/s*Math.PI*2,a=.42*this.K*Math.max(1,s/4*.8),l=this.hugAt,c=t.walkTo(e,l.x+Math.cos(o)*a,l.z+Math.sin(o)*a,.7,Math.atan2(-(l.x-t.x),-(l.z-t.z)));t.arrived=c||t.arrived,n==="hug"?t.hug=Math.min(1,Math.max(0,t.hug+(t.arrived?e*3:-e*3))):t.hug=Math.max(0,t.hug-e*4)}}ending(t){let e=this.state,n=this.stateT,s=this.winner;if(e!=="play"){if(e==="chuck"){let r=s.snowman.model.userData.arm;if(r.rotation.z=n<.5?-.9-n*3:-2.4+Math.min(1,(n-.5)/.15)*3.5,n>.65){let o=s.snowman,a=.5,l=new Tt(new ze(1,20,14),new ye({color:16317181,roughness:.95}));l.castShadow=!0,this.group.add(l);let c=this.people.filter(h=>h.team!==s.i).sort((h,u)=>Math.hypot(h.x-o.x,h.z-o.z)-Math.hypot(u.x-o.x,u.z-o.z));this.giant={m:l,p:new C(o.x,0,o.z),R:a,foes:c,i:0,after:0},this.state="giant",this.stateT=0,this.say("\u{1F4A5} GIANT SNOWBALL!",1600),An("whoosh"),r.rotation.z=-.9}}else if(e==="giant"){let r=this.giant,o=this.K,a=2.6*Math.sqrt(o/au),l=r.foes[r.i],c;if(l){c=new C(l.x-r.p.x,0,l.z-r.p.z);let h=c.length();c.normalize(),h<r.R*o+l.r&&(l.knock(),this.puff(l.head(),!1,3),An("splat"),pu(l.F.voice),r.i++)}else c=r.dir,r.after+=t;if(c){r.dir=c.clone();let h=a*t;r.p.addScaledVector(c,h),r.R=Math.min(.75,r.R+t*.06);let u=r.R*o;r.m.scale.setScalar(u),r.m.position.set(r.p.x,this.yard.ground(r.p.x,r.p.z)+u,r.p.z),r.m.rotateOnWorldAxis(new C(c.z,0,-c.x).normalize(),-h/u)}if(r.after>.7||n>14){this.puff(r.m.position.clone(),!0,4),r.m.removeFromParent(),this.state="laugh",this.stateT=0,this.say("\u{1F602}\u{1F602}\u{1F602}",1500);for(let[h,u]of this.people.entries())Fl(u.F.voice,h*.25)}}else if(e==="laugh"){if(n>1.6&&this.people.some(r=>r.down!=null))for(let r of this.people)r.down!=null&&(r.getUp(),this.puff(r.head(),!1,2));if(n>2.4){this.state="hug",this.stateT=0,this.say("\u{1F917} Group hug!",2200);let r=this.people.length;this.hugAt=this.spot(this.people.reduce((o,a)=>o+a.x,0)/r,this.people.reduce((o,a)=>o+a.z,0)/r,.6*this.K);for(let o of this.people)o.arrived=!1}}else if(e==="hug")(this.people.every(r=>r.arrived)&&n>3.5||n>9)&&(this.state="five",this.stateT=0,this.say("\u{1F64C} High fives!",1800)),this.people.every(r=>r.arrived)&&!this.awwed&&(this.awwed=!0,Ax());else if(e==="five"){for(let[r,o]of this.people.entries())Math.floor((n-r*.15)/.6)!==Math.floor((n-t-r*.15)/.6)&&n>r*.15&&n<1.6&&(o.cheer(),Tx());if(n>2.4){this.awwed=!1,this.lookAt=null;for(let r of this.people)r.hug=0;this.newRound()}}}}cinema(){var n;let t=this.state,e=this.K;if(t==="giant"&&((n=this.giant)!=null&&n.dir)){let s=this.giant,r=s.m.position;return{pos:r.clone().addScaledVector(s.dir,-s.R*e*6).add(new C(0,s.R*e*3,0)),look:r.clone().addScaledVector(s.dir,s.R*e*2),quick:!0}}if(t==="chuck"){let s=this.winner.snowman;return{look:new C(s.x,this.yard.ground(s.x,s.z)+.9*e*s.grow,s.z)}}if(t==="laugh"){let s=this.people.filter(a=>a.down!=null||!0),r=s.reduce((a,l)=>a+l.x,0)/s.length,o=s.reduce((a,l)=>a+l.z,0)/s.length;return{look:new C(r,this.yard.ground(r,o)+.3*e,o)}}if(t==="hug"||t==="five"){let s=this.hugAt,r=this.stateT*.35+(t==="five"?1.2:0),o=this.yard.ground(s.x,s.z);return{pos:new C(s.x+Math.cos(r)*2.6*e,o+1.5*e,s.z+Math.sin(r)*2.6*e),look:new C(s.x,o+.8*e,s.z)}}return null}watching(t){let e=this.watch;if(!e)return null;if(e.t+=t,e.end)return e.hold+=t,e.hold>.8?(this.watch=null,null):{look:e.end};let n=e.ball,s=new C(n.v.x,0,n.v.z).normalize(),r=this.K,o=1+(n.size||0)*.7;return{pos:n.p.clone().addScaledVector(s,-.9*r*o).add(new C(0,.35*r*o,0)),look:n.p.clone().addScaledVector(s,.6*r*o),quick:e.t<.35}}moveFlakes(t){var l;let e=this.flakes,n=e.geometry.attributes.position,s=(l=this.camera)==null?void 0:l.position;if(!s)return;let r=Ci,o=performance.now()/1e3,a=this.weather||{n:n.count,fall:1,wind:0};e.geometry.setDrawRange(0,a.n),e.visible=this.on&&a.n>0;for(let c=0;c<a.n;c++){let h=n.getX(c)+(Math.sin(o*.7+c)*.15+a.wind)*t,u=n.getY(c)-(.5+c%7*.06)*a.fall*t,d=n.getZ(c)+a.wind*.4*t,f=(g,x,m)=>((g-x+m/2)%m+m)%m+x-m/2;n.setXYZ(c,f(h,s.x,r.w),f(u,s.y,r.h),f(d,s.z,r.w))}n.needsUpdate=!0}drawHud(){if(!this.hud)return;let t="";this.mode==="ctf"&&this.ctf?t=this.ctf.hud():this.mode==="match"?t=this.teams.map(s=>`<div class="team${this.you&&this.you.team===s.i?" me":""}" style="--c:${s.color}"><span>\u26C4${s.members.map(r=>r.F.emoji).join("")}</span><em><i style="width:${s.fill}%"></i></em><b>${s.fill}%</b></div>`).join(""):t='<div class="free">\u{1F328}\uFE0F Free play</div>';let e=this.you,n=e?e.endless()?"\u26AA <b>\u221E</b>":e.scoopT>=0?"<i>scooping\u2026</i>":e.balls?"\u26AA".repeat(e.balls):"<i>out: go to a \u2744\uFE0F pile (shed or gazebo)</i>":"";t+=`<div class="ammo">${n}</div>`,t!==this.hudWas&&(this.hud.innerHTML=t,this.hudWas=t)}},px=new C,mx=new C,gx=new zt(16777215),fu=new Zt,xx=new C,_x=new Ie,yx=new C,vx=new C(0,1,0);function Mx(){let i=new ls(.5,10).rotateX(-Math.PI/2),t=new Hn(i,new me({color:8360875,transparent:!0,opacity:.09,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),1200);return t.count=0,t.frustumCulled=!1,t}var Ci={w:14,h:7},wx=4e3;function bx(){let i=wx,t=new Float32Array(i*3);for(let r=0;r<i;r++)t[r*3]=Me(-Ci.w/2,Ci.w/2),t[r*3+1]=Me(-Ci.h/2,Ci.h/2),t[r*3+2]=Me(-Ci.w/2,Ci.w/2);let e=new he;e.setAttribute("position",new pe(t,3));let n=null;if(typeof document<"u"){let r=document.createElement("canvas");r.width=r.height=32;let o=r.getContext("2d"),a=o.createRadialGradient(16,16,0,16,16,16);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.45,"rgba(255,255,255,0.85)"),a.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=a,o.fillRect(0,0,32,32),n=new ni(r)}let s=new as(e,new Bs({color:16777215,size:.045,map:n,transparent:!0,opacity:.95,depthWrite:!1}));return s.frustumCulled=!1,s}var Bl={value:0};function mu(i){Bl.value=Math.max(0,Math.min(1,i))}function Ex(i){let t=new Set;for(let e of i)e.traverse(n=>{if(n.isMesh)for(let s of[].concat(n.material))s!=null&&s.isMeshStandardMaterial&&t.add(s)});for(let e of t){let n=e.onBeforeCompile;e.onBeforeCompile=(s,r)=>{n==null||n.call(e,s,r),s.uniforms.uSnow=Bl,s.fragmentShader=`uniform float uSnow;
`+s.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        { vec3 wn = inverseTransformDirection(normal, viewMatrix); float k = uSnow * smoothstep(0.35, 0.7, wn.y);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.95, 0.98), k); roughnessFactor = mix(roughnessFactor, 0.9, k); }`)},e.customProgramCacheKey=()=>"snow",e.needsUpdate=!0}}var Jt=null;function gu(){try{Jt=Jt||new(window.AudioContext||window.webkitAudioContext),Jt.state==="suspended"&&Jt.resume()}catch{}}function oi(i,t,e,n,s="bandpass",r){let o=Jt.createBuffer(1,Math.ceil(Jt.sampleRate*i),Jt.sampleRate),a=o.getChannelData(0);for(let u=0;u<a.length;u++)a[u]=Math.random()*2-1;let l=Jt.createBufferSource(),c=Jt.createBiquadFilter(),h=Jt.createGain();l.buffer=o,c.type=s,c.frequency.setValueAtTime(t,n),r&&c.frequency.exponentialRampToValueAtTime(r,n+i),c.Q.value=1,h.gain.setValueAtTime(e,n),h.gain.exponentialRampToValueAtTime(1e-4,n+i),l.connect(c).connect(h).connect(Jt.destination),l.start(n)}function Vn(i,t,e,n,s,r){let o=Jt.createOscillator(),a=Jt.createGain();o.type=i,o.frequency.setValueAtTime(t,r),o.frequency.exponentialRampToValueAtTime(e,r+n),a.gain.setValueAtTime(1e-4,r),a.gain.exponentialRampToValueAtTime(s,r+.02),a.gain.exponentialRampToValueAtTime(1e-4,r+n),o.connect(a).connect(Jt.destination),o.start(r),o.stop(r+n+.05)}function An(i){if(!Jt)return;let t=Jt.currentTime+.01;i==="whoosh"?oi(.22,600,.18,t,"bandpass",2400):i==="twang"?(Vn("triangle",180,90,.18,.12,t),oi(.15,1500,.12,t,"bandpass",3e3)):i==="thump"?(Vn("sine",110,45,.35,.3,t),oi(.3,500,.4,t,"lowpass",120)):i==="creak"?oi(.3,300,.12,t,"bandpass",700):oi(.18,900,.5,t,"lowpass",200)}function xu(i=1){Jt&&oi(.09,500+700*(1-i),.05+.1*i,Jt.currentTime+.005,"bandpass",180)}function _u(){Jt&&oi(.12,1400,.04,Jt.currentTime+.005,"bandpass",700)}function yu(){if(!Jt)return;let i=Jt.currentTime+.01;[523,659,784,1047].forEach((t,e)=>Vn("triangle",t,t,.22,.09,i+e*.11))}function Fl(i,t=0){if(!Jt)return;let e=Jt.currentTime+.01+t;for(let n=0;n<4;n++)Vn("triangle",i*(1.25-n*.05),i,.1,.16,e+n*.12)}function Sx(){if(!Jt)return;let i=Jt.currentTime+.01;Vn("square",1320,1320,.06,.05,i),Vn("square",1760,1760,.08,.05,i+.07)}function Tx(){Jt&&oi(.07,1800,.4,Jt.currentTime+.01)}function Ax(){if(!Jt)return;let i=Jt.currentTime+.01;for(let t of[262,330,392])Vn("triangle",t,t*.94,1.3,.06,i)}function pu(i){if(!Jt)return;let t=Jt.currentTime+.02;Vn("sawtooth",i*.9,i*1.3,.12,.07,t),Vn("triangle",i*1.3,i*.8,.22,.14,t+.1)}var Rx=.23076923076923084,So=class{constructor({x0:t,x1:e,z0:n,z1:s,cell:r=.1,depth:o=0,cap:a=.2}){this.x0=t,this.z0=n,this.cell=r,this.cap=a,this.nx=Math.ceil((e-t)/r)+1,this.nz=Math.ceil((s-n)/r)+1,this.x1=t+(this.nx-1)*r,this.z1=n+(this.nz-1)*r;let l=this.nx*this.nz;this.depth=new Float32Array(l).fill(o),this.packed=new Float32Array(l),this.roof=new Uint8Array(l),this.dirty=!0,this.edits=0}index(t,e){let n=Math.round((t-this.x0)/this.cell),s=Math.round((e-this.z0)/this.cell);return n<0||s<0||n>=this.nx||s>=this.nz?-1:s*this.nx+n}at(t,e){let n=(t-this.x0)/this.cell,s=(e-this.z0)/this.cell,r=Math.floor(n),o=Math.floor(s);if(r<0||o<0||r>=this.nx-1||o>=this.nz-1)return 0;let a=n-r,l=s-o,c=o*this.nx+r,h=this.depth;return(h[c]*(1-a)+h[c+1]*a)*(1-l)+(h[c+this.nx]*(1-a)+h[c+this.nx+1]*a)*l}packedAt(t,e){let n=this.index(t,e);return n<0?0:this.packed[n]}shelter(t){for(let e=0;e<this.nz;e++)for(let n=0;n<this.nx;n++){let s=e*this.nx+n;t(this.x0+n*this.cell,this.z0+e*this.cell)&&(this.roof[s]=1,this.depth[s]=0,this.packed[s]=0)}this.dirty=!0}reset(t){for(let e=0;e<this.depth.length;e++)this.depth[e]=this.roof[e]?0:t,this.packed[e]=0;this.dirty=!0,this.edits++}fall(t,e){if(!(e>0)||!(t>0))return;let n=e*t/3600,s=this.cap,r=this.depth,o=this.packed,a=this.roof,l=n/(s*.08);for(let c=0;c<r.length;c++)a[c]||(r[c]<s&&(r[c]=Math.min(s,r[c]+n)),o[c]>0&&(o[c]=Math.max(0,o[c]-l)));this.dirty=!0}each(t,e,n,s){let r=this.cell,o=Math.max(0,Math.floor((t-n-this.x0)/r)),a=Math.min(this.nx-1,Math.ceil((t+n-this.x0)/r)),l=Math.max(0,Math.floor((e-n-this.z0)/r)),c=Math.min(this.nz-1,Math.ceil((e+n-this.z0)/r));for(let h=l;h<=c;h++)for(let u=o;u<=a;u++){let d=this.x0+u*r-t,f=this.z0+h*r-e,g=Math.hypot(d,f);g<=n&&s(h*this.nx+u,1-g/(n||1))}}pack(t,e,n){let s=0,r=0;return this.each(t,e,Math.max(n,this.cell*.75),o=>{let a=1-this.packed[o];s+=a,r++,this.depth[o]*=1-(1-.45)*a,this.packed[o]=1}),r&&(this.dirty=!0,this.edits++),r?s/r:0}take(t,e,n){let s=0,r=this.cell*this.cell;return this.each(t,e,n*1.3,(o,a)=>{let l=this.depth[o];if(l<=.002+1e-6)return;let c=.002+(l-.002)*(1-Math.min(1,a/Rx));s+=(l-c)*r*(1+this.packed[o]*(1/.45-1)),this.depth[o]=c,c<=.002&&(this.packed[o]=1)}),s&&(this.dirty=!0,this.edits++),s}heap(t,e,n,s){this.each(t,e,n,(r,o)=>{this.roof[r]||(this.depth[r]=Math.min(this.cap*1.5,this.depth[r]+s*o*o))}),this.dirty=!0,this.edits++}total(){let t=0;for(let e=0;e<this.depth.length;e++)t+=this.depth[e];return t*this.cell*this.cell}mean(){let t=0,e=0;for(let n=0;n<this.depth.length;n++)this.roof[n]||(t+=this.depth[n],e++);return e?t/e:0}},Cx=.55,Px=i=>Math.cbrt(3*i/(4*Math.PI)),Ix=i=>4/3*Math.PI*i**3,vu=(i,t)=>Px(Ix(i)+t*Cx),kl=3,Mu=(i,t,e)=>i<t*.97&&e<kl;var Lx=6,To=class{constructor(t,e,n,{mesh:s=.25,detail:r=!1}={}){this.field=e;let o=s,a=e,l=a.x1-a.x0,c=a.z1-a.z0;this.data=new Uint8Array(a.nx*a.nz*4),this.tex=new Ns(this.data,a.nx,a.nz,sn),this.tex.magFilter=xe,this.tex.minFilter=xe,this.tex.needsUpdate=!0;let h=new $e(l,c,Math.ceil(l/o),Math.ceil(c/o));h.rotateX(-Math.PI/2),h.translate(a.x0+l/2,0,a.z0+c/2);let u=h.attributes.position;for(let g=0;g<u.count;g++)u.setY(g,n(u.getX(g),u.getZ(g))+.003);h.computeVertexNormals(),h.computeBoundingSphere(),h.boundingSphere.radius+=2;let d=this.uniforms={uField:{value:this.tex},uMin:{value:new at(a.x0,a.z0)},uSize:{value:new at(l,c)},uCap:{value:a.cap*1.5},uTexel:{value:new at(1/a.nx,1/a.nz)}},f=new ye({color:16054267,roughness:r?.78:.92,metalness:0});if(f.userData.envMul=1.15,r){let g=new Ti().load("tex/snow_nor.jpg");g.wrapS=g.wrapT=Sn,g.anisotropy=4;let x=new Ti().load("tex/snow_rough.jpg");x.wrapS=x.wrapT=Sn,Object.assign(d,{uNor:{value:g},uGrain:{value:x}})}f.onBeforeCompile=g=>{Object.assign(g.uniforms,d);let x=(r?`#define SNOW_DETAIL
uniform sampler2D uNor, uGrain; varying vec3 vW;
`:"")+`uniform sampler2D uField; uniform vec2 uMin, uSize, uTexel; uniform float uCap; varying vec2 vF;
`;g.vertexShader=x+g.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
          vF = (position.xz - uMin) / uSize;
          { float hx = (texture2D(uField, vF + vec2(uTexel.x * 2.5, 0.0)).r - texture2D(uField, vF - vec2(uTexel.x * 2.5, 0.0)).r) * uCap;
            float hz = (texture2D(uField, vF + vec2(0.0, uTexel.y * 2.5)).r - texture2D(uField, vF - vec2(0.0, uTexel.y * 2.5)).r) * uCap;
            objectNormal = normalize(objectNormal + vec3(-hx, 0.0, -hz) / (uSize.x * uTexel.x * 5.0)); }`).replace("#include <begin_vertex>",`#include <begin_vertex>
          { vec2 e = min(vF, 1.0 - vF) * uSize; float edge = clamp(min(e.x, e.y) / 3.0, 0.0, 1.0); // (thins to nothing at the field's edge)
            transformed.y += texture2D(uField, vF).r * uCap * edge; }`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
          #ifdef SNOW_DETAIL
          vW = (modelMatrix * vec4(transformed, 1.0)).xyz;
          #endif`),g.fragmentShader=x+g.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        { vec4 f = texture2D(uField, vF); float dep = f.r * uCap;
          float around = (texture2D(uField, vF + vec2(uTexel.x * 4.0, 0.0)).r + texture2D(uField, vF - vec2(uTexel.x * 4.0, 0.0)).r
                        + texture2D(uField, vF + vec2(0.0, uTexel.y * 4.0)).r + texture2D(uField, vF - vec2(0.0, uTexel.y * 4.0)).r) * 0.25 * uCap;
          float hollow = clamp((around - dep) / (uCap * 0.12), 0.0, 1.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.86, 0.94), f.g * 0.45);
          diffuseColor.rgb *= 1.0 - hollow * 0.18;
          diffuseColor.rgb = mix(vec3(0.36, 0.42, 0.27), diffuseColor.rgb, smoothstep(0.0025, 0.014, dep));
          #ifdef SNOW_DETAIL
          diffuseColor.rgb *= 0.95 + 0.07 * texture2D(uGrain, vW.xz * 0.6).r;
          #endif
        }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        #ifdef SNOW_DETAIL
        { // the dents (footprints, the tracks) per pixel, from the depth texture; then the grain of the snow
          float e = 1.0; vec4 f0 = texture2D(uField, vF);
          float hx = (texture2D(uField, vF + vec2(uTexel.x * e, 0.0)).r - texture2D(uField, vF - vec2(uTexel.x * e, 0.0)).r) * uCap;
          float hz = (texture2D(uField, vF + vec2(0.0, uTexel.y * e)).r - texture2D(uField, vF - vec2(0.0, uTexel.y * e)).r) * uCap;
          float cell = uSize.x * uTexel.x * 2.0 * e;
          vec3 wn = inverseTransformDirection(normal, viewMatrix);
          wn = normalize(wn + vec3(-hx, 0.0, -hz) / cell * 0.8);
          float fresh = 1.0 - f0.g, snowy = smoothstep(0.0025, 0.012, f0.r * uCap);
          vec3 n1 = texture2D(uNor, vW.xz * 0.9).xyz * 2.0 - 1.0, n2 = texture2D(uNor, vW.xz * 0.23 + 0.37).xyz * 2.0 - 1.0;
          vec2 g = (n1.xy * 0.55 + n2.xy * 0.45) * mix(0.35, 0.8, fresh) * snowy; // (packed snow is smoother)
          wn = normalize(wn + vec3(g.x, 0.0, -g.y));
          normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);
          roughnessFactor = mix(0.62, 0.84, fresh);
        }
        #endif`).replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
        #if defined(SNOW_DETAIL) && NUM_DIR_LIGHTS > 0
        { // \u2728 sparkle: a few cells in each patch hold an ice crystal facing some way; it glints when the sun bounces off it to you
          vec2 cellId = floor(vW.xz * 160.0); vec3 h3 = fract(sin(vec3(dot(cellId, vec2(127.1, 311.7)), dot(cellId, vec2(269.5, 183.3)), dot(cellId, vec2(419.2, 371.9)))) * 43758.5453);
          vec3 rn = normalize(vec3(h3.x - 0.5, 0.55, h3.y - 0.5)); vec3 rv = normalize((viewMatrix * vec4(rn, 0.0)).xyz);
          vec3 hv = normalize(directLight.direction + geometryViewDir);
          float dist = length(vViewPosition), fade = 1.0 - smoothstep(1.5, 9.0, dist);
          float glint = pow(max(dot(rv, hv), 0.0), 300.0) * step(0.8, h3.z) * fade * smoothstep(0.4, 1.4, dist) * (1.0 - texture2D(uField, vF).g * 0.7);
          reflectedLight.directSpecular += directLight.color * glint * 5.0;
          // the soft look: light through the snow comes out bluish where the sun's not straight on
          float ndl = dot(normal, directLight.direction);
          reflectedLight.directDiffuse += diffuseColor.rgb * directLight.color * vec3(0.30, 0.48, 0.70) * 0.10 * (1.0 - abs(ndl));
        }
        #endif`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        #ifdef SNOW_DETAIL
        { vec4 f = texture2D(uField, vF); float dep = f.r * uCap;
          float around = (texture2D(uField, vF + vec2(uTexel.x * 3.0, 0.0)).r + texture2D(uField, vF - vec2(uTexel.x * 3.0, 0.0)).r
                        + texture2D(uField, vF + vec2(0.0, uTexel.y * 3.0)).r + texture2D(uField, vF - vec2(0.0, uTexel.y * 3.0)).r) * 0.25 * uCap;
          float hollow = clamp((around - dep) / (uCap * 0.1), 0.0, 1.0);
          reflectedLight.indirectDiffuse *= mix(vec3(1.0), vec3(0.72, 0.84, 1.0), hollow * 0.7); }
        #endif`)},f.customProgramCacheKey=()=>`snowcover${r}`,this.mesh=new Tt(h,f),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),this.wait=0,this.upload(!0)}upload(t=!1){let e=this.field;if(!e.dirty||!t&&this.wait>0)return;let n=e.cap*1.5,s=this.data,r=e.depth,o=e.packed;for(let a=0,l=0;a<r.length;a++,l+=4)s[l]=Math.min(255,Math.round(r[a]/n*255)),s[l+1]=o[a]*255;this.tex.needsUpdate=!0,e.dirty=!1,this.wait=1/Lx}step(t){this.wait-=t,this.upload()}};var Je=si(),Hl=.1,Gl=.75,Dx=new ye({color:16185596,roughness:.95}),Ux=new ii(1,3),Ao=class{constructor(t,e,{say:n=()=>{},onBuilt:s=()=>{},squeak:r=()=>{}}={}){this.fight=t,this.field=e,this.say=n,this.onBuilt=s,this.squeak=r,this.balls=[],this.built=0,this.pushing=null,this.rollT=0}get K(){return this.fight.K}make(t,e,n){let s=new dt,r=new Tt(Ux,Dx);r.castShadow=!0,r.receiveShadow=!0,s.add(r);let o={kind:"boulder",model:s,mesh:r,x:t,z:e,r:n,R:n,H:2*n,grow:1,stack:[],top:null,under:null,done:!1,held:!1};return o.stack=[o],this.fight.group.add(s),this.fight.props.push(o),this.balls.push(o),this.place(o),o}place(t){let e=this.K,n=t.model,s=t.under?null:t;if(n.scale.setScalar(e),s){let r=this.fight.yard.ground(t.x,t.z);n.position.set(t.x,r-t.r*.12*e,t.z),t.mesh.scale.setScalar(t.r),t.mesh.position.y=t.r;let o=2*t.r-t.r*.12;for(let a of t.stack.slice(1))a.mesh.scale.setScalar(a.r),a.model.position.set(0,(o+a.r*.8)*1,0),o+=a.r*1.8;t.H=o,t.R=t.r}}near(t){let e=-Math.sin(t.yaw),n=-Math.cos(t.yaw),s=this.K,r=null,o=1/0;for(let a of this.balls){if(a.under||a.stack.length>1||a.done)continue;let l=a.x-t.x,c=a.z-t.z,h=Math.hypot(l,c),u=t.r+a.r*s+.12*s;h<u&&l*e+c*n>.2*h&&h<o&&(o=h,r=a)}return r}free(t,e,n,s){let r=this.fight,o=r.yard,a=n*this.K;if(!o.inYard(t,e))return!1;for(let c of r.props)if(c!==s&&!c.held&&!c.off&&Math.hypot(c.x-t,c.z-e)<c.R*r.K*(c.grow??1)+a*.9)return!1;let l=new C;for(let c of o.things)if(!(c.gone||!c.cols.length||c.K.ghost)&&!(Math.hypot(c.sphere.center.x-t,c.sphere.center.z-e)>c.sphere.radius+a)){l.set(t,o.ground(t,e)+a,e).applyMatrix4(c.inv);for(let h of c.cols)if(l.y>=h.min.y-a&&l.y<=h.max.y&&l.x>h.min.x-a&&l.x<h.max.x+a&&l.z>h.min.z-a&&l.z<h.max.z+a)return!1}return!0}step(t,e,n,s=null){let r=this.K;if((!e||e.down!=null||this.fight.state!=="play")&&(n=!1),!n){this.pushing&&this.release();return}let o=this.pushing;if(!o){if(o=this.near(e),!o){let m=-Math.sin(e.yaw),p=-Math.cos(e.yaw),v=e.r+Hl*r*1.2,_=e.x+m*v,y=e.z+p*v;if(this.field.at(_,y)<.004*r){this.toldBare||this.say("\u{1F7EB} No snow here: try fresh snow",1400),this.toldBare=!0;return}if(!this.free(_,y,Hl))return;o=this.make(_,y,Hl),this.say("\u26C4 Rolling! Push it round the snow",1500)}this.pushing=o,o.held=!0,this.toldBare=!1}let a=-Math.sin(e.yaw),l=-Math.cos(e.yaw),c=e.r+o.r*r*.95,h=e.x+a*c,u=e.z+l*c,d=Math.hypot(h-o.x,u-o.z);if(d<1e-5)return;let f=this.bump(o,h,u);if(f){this.stackOn(o,f);return}if(d>.6*r){o.x=h,o.z=u,this.place(o);return}if(!this.free(h,u,o.r,o)){s&&(e.x=s.x,e.z=s.z,e.place()),e.speed=0;return}let g=new C(u-o.z,0,-(h-o.x)).normalize();o.mesh.rotateOnWorldAxis(g,d/(o.r*r));let x=this.field.take(h,u,o.r*r*.75);x>0&&o.r<Gl&&(o.r=Math.min(Gl,vu(o.r*r,x)/r)),o.x=h,o.z=u,this.place(o),this.rollT+=d,this.rollT>.25*r&&(this.rollT=0,x>0&&this.squeak()),o.r>=Gl&&!o.toldMax&&(o.toldMax=!0,this.say("\u{1F4AA} As big as it gets!",1400))}bump(t,e,n){let s=this.K;for(let r of this.balls)if(!(r===t||r.under)&&Math.hypot(r.x-e,r.z-n)<(r.r+t.r)*s*.95)return r;return null}stackOn(t,e){let n=e.stack[e.stack.length-1];if(!Mu(t.r,n.r,e.stack.length)||e.done){this.toldBig||this.say(t.r>=n.r?"\u2B06\uFE0F Too big to lift: make it smaller than that one":"\u26C4 That one's done!",1500),this.toldBig=!0,this.release();return}this.release(),t.under=e,e.stack.push(t),t.stack=[t],this.fight.props.splice(this.fight.props.indexOf(t),1),t.model.removeFromParent(),e.model.add(t.model),t.model.scale.setScalar(1),t.mesh.rotation.set(0,0,0),t.mesh.position.set(0,0,0),this.place(e),e.stack.length>=kl?this.finish(e):this.say("\u2B06\uFE0F Up it goes! One more on top makes a snowman",1800)}release(){let t=this.pushing;t&&(t.held=!1),this.pushing=null,this.toldBig=!1}finish(t){var d;t.done=!0,this.built++;let[,e,n]=t.stack,s=((d=this.fight.you)==null?void 0:d.F)||{hat:12071471,pom:16777215,coat:2834275},r=Je.mat(1710618,.6),o=Je.mat(5913378,.9),a=new dt,l=this.fight.you,c=l?Math.atan2(-(l.x-t.x),-(l.z-t.z)):0;a.rotation.y=c,n.model.add(a);let h=n.r;for(let f of[-1,1])xt(a,Je.sphere(.12,6,5),r,f*h*.35,h*.25,-h*.88,{sx:h,sy:h,sz:h});xt(a,Je.cone(.14*h,.6*h,8),Je.mat(15764004,.7),0,0,-h*1.2,{rx:-Math.PI/2});for(let f=0;f<5;f++){let g=(f-2)*.28;xt(a,Je.sphere(.06,6,5),r,Math.sin(g)*h*.6,-h*.35-Math.cos(g)*h*.08+Math.abs(f-2)*h*.06,-Math.cos(g)*h*.82,{sx:h,sy:h,sz:h})}xt(a,Je.cyl(h*.75,h*.85,h*.8,14),Je.mat(s.hat,.95),0,h*1.05,0),xt(a,Je.cyl(h*1.15,h*1.15,h*.08,16),Je.mat(s.hat,.95),0,h*.68,0);let u=new dt;u.rotation.y=c,e.model.add(u);for(let f=0;f<3;f++)xt(u,Je.sphere(.07,6,5),r,0,e.r*(.45-f*.4),-e.r*Math.sqrt(1-(.45-f*.4)**2)*.98,{sx:e.r,sy:e.r,sz:e.r});xt(u,Je.torus(e.r*.55,e.r*.12,6,16),Je.mat(s.coat,.9),0,e.r*.9,0,{rx:Math.PI/2});for(let f of[-1,1]){let g=new dt;g.position.set(f*e.r*.85,e.r*.25,0),g.rotation.z=-f*1,u.add(g),xt(g,Je.cyl(.015,.02,e.r*1.6,5),o,0,e.r*.8,0)}t.model.traverse(f=>{f.isMesh&&(f.castShadow=!0)}),this.say(`\u26C4 You built a snowman! (${this.built})`,2400),this.onBuilt(t)}clear(){this.release();for(let t of this.balls)if(!t.under){t.model.removeFromParent();let e=this.fight.props.indexOf(t);e>=0&&this.fight.props.splice(e,1)}this.balls=[]}resize(){for(let t of this.balls)t.under||this.place(t)}};var zx=(i,t,e,n=.12)=>{let s=Math.hypot(i,t)/e;if(s<n)return[0,0];let r=Math.min(1,(s-n)/(1-n))/s;return[i/e*r,t/e*r]},Nx=`
.tc { position: fixed; z-index: 6; touch-action: none; -webkit-user-select: none; user-select: none; }
#tc-stick { left: calc(env(safe-area-inset-left) + 4vmin); bottom: calc(env(safe-area-inset-bottom) + 4vmin); width: 34vmin; height: 34vmin;
  border-radius: 50%; background: rgba(29,53,87,0.28); border: 0.7vmin solid rgba(255,255,255,0.6); }
#tc-knob { position: absolute; left: 50%; top: 50%; width: 14vmin; height: 14vmin; margin: -7vmin 0 0 -7vmin; border-radius: 50%;
  background: #f3f8ff; border: 0.6vmin solid #1d3557; box-shadow: 0 1vmin 2vmin rgba(29,53,87,0.4); pointer-events: none; }
.tc.btn { border-radius: 50%; text-align: center; border: 0.7vmin solid rgba(255,255,255,0.8); }
#tc-fire { right: calc(env(safe-area-inset-right) + 5vmin); bottom: calc(env(safe-area-inset-bottom) + 5vmin); width: 25vmin; height: 25vmin;
  background: rgba(29,53,87,0.5); font: 12vmin/25vmin system-ui; }
#tc-roll { right: calc(env(safe-area-inset-right) + 31vmin); bottom: calc(env(safe-area-inset-bottom) + 4vmin); width: 18vmin; height: 18vmin;
  background: rgba(47,143,138,0.6); font: 9vmin/18vmin system-ui; }
#tc-weapon { right: calc(env(safe-area-inset-right) + 31vmin); bottom: calc(env(safe-area-inset-bottom) + 25vmin); width: 14vmin; height: 14vmin;
  background: rgba(29,53,87,0.6); font: 7vmin/14vmin system-ui; }
#tc-cat { right: calc(env(safe-area-inset-right) + 25vmin); bottom: calc(env(safe-area-inset-bottom) + 42vmin); width: 16vmin; height: 16vmin;
  background: rgba(224,72,60,0.8); font: 8vmin/16vmin system-ui; display: none; }
#tc-cat.show { display: block; }
#tc-view { right: calc(env(safe-area-inset-right) + 9vmin); bottom: calc(env(safe-area-inset-bottom) + 33vmin); width: 14vmin; height: 14vmin;
  background: rgba(245,194,66,0.85); font: 7vmin/14vmin system-ui; }
.tc.btn.down { background: rgba(245,194,66,0.9); }
`,Ro=class{constructor({touch:t=!1}={}){this.keys=new Set,this.was={fire:!1,next:!1,view:!1,pad:[]},this.t={x:0,y:0,fire:!1,roll:!1,drag:null},addEventListener("keydown",e=>{var n;((n=e.target)==null?void 0:n.tagName)!=="INPUT"&&(this.keys.add(e.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(e.code)&&e.preventDefault())}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>this.keys.clear()),t&&this.makeTouch()}makeTouch(){let t=document.createElement("style");t.textContent=Nx,document.head.appendChild(t);let e=(u,d,f="")=>{let g=document.createElement("div");return g.id=u,g.className=`tc ${f}`,g.innerHTML=d,document.body.appendChild(g),g},n=e("tc-stick",'<div id="tc-knob"></div>'),s=n.firstChild,r=(u,d,f,g=()=>{})=>{u.addEventListener("pointerdown",x=>{x.preventDefault(),u.setPointerCapture(x.pointerId),d(x)}),u.addEventListener("pointermove",x=>{u.hasPointerCapture(x.pointerId)&&g(x)});for(let x of["pointerup","pointercancel","lostpointercapture"])u.addEventListener(x,f)},o=u=>{let d=n.getBoundingClientRect();[this.t.x,this.t.y]=zx(u.clientX-(d.left+d.width/2),u.clientY-(d.top+d.height/2),d.width/2),s.style.transform=`translate(${this.t.x*d.width/2}px, ${this.t.y*d.width/2}px)`};r(n,o,()=>{this.t.x=this.t.y=0,s.style.transform=""},o);let a=(u,d,f)=>{let g=e(u,d,"btn");return r(g,()=>{this.t[f]=!0,g.classList.add("down")},()=>{this.t[f]=!1,g.classList.remove("down")}),g},l=e("tc-fire","\u2744\uFE0F","btn"),c=null;r(l,u=>{this.t.fire=!0,l.classList.add("down"),c=[u.clientX,u.clientY],this.t.drag=null},()=>{this.t.fire=!1,l.classList.remove("down"),c=null,this.t.drag=null},u=>{if(!c)return;let d=Math.min(innerWidth,innerHeight)*.3;this.t.drag={x:(u.clientX-c[0])/d,y:(u.clientY-c[1])/d}}),this.fireEl=l,a("tc-roll","\u26C4","roll");let h=(u,d,f)=>{let g=e(u,d,"btn");return g.addEventListener("pointerdown",x=>{x.preventDefault(),this.t[f]=!0}),g};this.weaponEl=h("tc-weapon","\u{1F3AF}","weaponTap"),this.catEl=h("tc-cat","\u{1F3F0}","catTap"),this.viewEl=e("tc-view","\u{1F441}\uFE0F","btn"),this.viewEl.addEventListener("pointerdown",u=>{u.preventDefault(),this.t.viewTap=!0}),document.body.classList.add("touch")}setView(t){this.viewEl&&(this.viewEl.textContent=t)}setWeapon(t){this.fireEl&&(this.fireEl.textContent=t?"\u{1F3AF}":"\u2744\uFE0F"),this.weaponEl&&(this.weaponEl.textContent=t?"\u2744\uFE0F":"\u{1F3AF}")}setCat(t,e){this.catEl&&(this.catEl.classList.toggle("show",t),this.catEl.textContent=e?"\u2716\uFE0F":"\u{1F3F0}")}read(){let t=(...d)=>d.some(f=>this.keys.has(f)),e=navigator.getGamepads?[...navigator.getGamepads()].filter(Boolean):[],n=this.t.x+(t("ArrowRight","KeyD")?1:0)-(t("ArrowLeft","KeyA")?1:0),s=this.t.y+(t("ArrowDown","KeyS")?1:0)-(t("ArrowUp","KeyW")?1:0),r=this.t.fire||t("Space"),o=this.t.roll||t("KeyR","KeyE"),a=t("Tab"),l=t("KeyV")||!!this.t.viewTap,c=t("KeyQ")||!!this.t.weaponTap,h=t("KeyF")||!!this.t.catTap;this.t.viewTap=!1,this.t.weaponTap=!1,this.t.catTap=!1;for(let d of e){let f=d.axes[0]||0,g=d.axes[1]||0;Math.abs(f)>.15&&(n+=f),Math.abs(g)>.15&&(s+=g);let x=m=>{var p;return!!((p=d.buttons[m])!=null&&p.pressed)};r||=x(0)||x(7),o||=x(1)||x(2)||x(6),a||=x(3),l||=x(11),c||=x(4),h||=x(5),x(12)&&(s-=1),x(13)&&(s+=1),x(14)&&(n-=1),x(15)&&(n+=1)}let u={steer:Math.max(-1,Math.min(1,n)),pitch:Math.max(-1,Math.min(1,s)),fire:r,roll:o,fireNew:r&&!this.was.fire,next:a&&!this.was.next,view:l&&!this.was.view,weapon:c&&!this.was.weapon,cat:h&&!this.was.cat,drag:this.t.drag};return this.was={fire:r,next:a,view:l,weapon:c,cat:h},u}active(t){return Math.abs(t.steer)>.05||Math.abs(t.pitch)>.05||t.fire||t.roll}};var Co=class extends oo{constructor(t){super(t),this.type=Tn}parse(t){let o=function(L,M){switch(L){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(M||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(M||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(M||""))}},h=`
`,u=function(L,M,b){M=M||1024;let H=L.pos,K=-1,I=0,z="",B=String.fromCharCode.apply(null,new Uint16Array(L.subarray(H,H+128)));for(;0>(K=B.indexOf(h))&&I<M&&H<L.byteLength;)z+=B,I+=B.length,H+=128,B+=String.fromCharCode.apply(null,new Uint16Array(L.subarray(H,H+128)));return-1<K?(b!==!1&&(L.pos+=I+K+1),z+B.slice(0,K)):!1},d=function(L){let M=/^#\?(\S+)/,b=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,H=/^\s*FORMAT=(\S+)\s*$/,K=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,I={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},z,B;for((L.pos>=L.byteLength||!(z=u(L)))&&o(1,"no header found"),(B=z.match(M))||o(3,"bad initial token"),I.valid|=1,I.programtype=B[1],I.string+=z+`
`;z=u(L),z!==!1;){if(I.string+=z+`
`,z.charAt(0)==="#"){I.comments+=z+`
`;continue}if((B=z.match(b))&&(I.gamma=parseFloat(B[1])),(B=z.match(U))&&(I.exposure=parseFloat(B[1])),(B=z.match(H))&&(I.valid|=2,I.format=B[1]),(B=z.match(K))&&(I.valid|=4,I.height=parseInt(B[1],10),I.width=parseInt(B[2],10)),I.valid&2&&I.valid&4)break}return I.valid&2||o(3,"missing format specifier"),I.valid&4||o(3,"missing image size specifier"),I},f=function(L,M,b){let U=M;if(U<8||U>32767||L[0]!==2||L[1]!==2||L[2]&128)return new Uint8Array(L);U!==(L[2]<<8|L[3])&&o(3,"wrong scanline width");let H=new Uint8Array(4*M*b);H.length||o(4,"unable to allocate buffer space");let K=0,I=0,z=4*U,B=new Uint8Array(4),J=new Uint8Array(z),Z=b;for(;Z>0&&I<L.byteLength;){I+4>L.byteLength&&o(1),B[0]=L[I++],B[1]=L[I++],B[2]=L[I++],B[3]=L[I++],(B[0]!=2||B[1]!=2||(B[2]<<8|B[3])!=U)&&o(3,"bad rgbe scanline format");let Y=0,j;for(;Y<z&&I<L.byteLength;){j=L[I++];let ot=j>128;if(ot&&(j-=128),(j===0||Y+j>z)&&o(3,"bad scanline data"),ot){let V=L[I++];for(let tt=0;tt<j;tt++)J[Y++]=V}else J.set(L.subarray(I,I+j),Y),Y+=j,I+=j}let nt=U;for(let ot=0;ot<nt;ot++){let V=0;H[K]=J[ot+V],V+=U,H[K+1]=J[ot+V],V+=U,H[K+2]=J[ot+V],V+=U,H[K+3]=J[ot+V],K+=4}Z--}return H},g=function(L,M,b,U){let H=L[M+3],K=Math.pow(2,H-128)/255;b[U+0]=L[M+0]*K,b[U+1]=L[M+1]*K,b[U+2]=L[M+2]*K,b[U+3]=1},x=function(L,M,b,U){let H=L[M+3],K=Math.pow(2,H-128)/255;b[U+0]=Ys.toHalfFloat(Math.min(L[M+0]*K,65504)),b[U+1]=Ys.toHalfFloat(Math.min(L[M+1]*K,65504)),b[U+2]=Ys.toHalfFloat(Math.min(L[M+2]*K,65504)),b[U+3]=Ys.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;let p=d(m),v=p.width,_=p.height,y=f(m.subarray(m.pos),v,_),P,R,T;switch(this.type){case dn:T=y.length/4;let L=new Float32Array(T*4);for(let b=0;b<T;b++)g(y,b*4,L,b*4);P=L,R=dn;break;case Tn:T=y.length/4;let M=new Uint16Array(T*4);for(let b=0;b<T;b++)x(y,b*4,M,b*4);P=M,R=Tn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:v,height:_,data:P,header:p.string,gamma:p.gamma,exposure:p.exposure,type:R}}setDataType(t){return this.type=t,this}load(t,e,n,s){function r(o,a){switch(o.type){case dn:case Tn:o.colorSpace=yn,o.minFilter=xe,o.magFilter=xe,o.generateMipmaps=!1,o.flipY=!0;break}e&&e(o,a)}return super.load(t,r,n,s)}};var Fx="varying vec3 vDir; void main() { vDir = normalize((modelMatrix * vec4(position, 0.0)).xyz); gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0); gl_Position.z = gl_Position.w; }",Ox=`varying vec3 vDir; uniform vec3 uZenith, uHorizon, uSunDir, uSunCol; uniform float uSun, uHaze;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
  void main() {
    vec3 d = normalize(vDir); float h = max(d.y, 0.0);
    vec3 col = mix(uHorizon, uZenith, pow(h, 0.55));
    col = mix(col, uHorizon * 0.96, smoothstep(0.02, -0.08, d.y)); // (below the horizon: the far haze)
    // high thin cloud, drifting a little (fainter when it's already grey)
    vec2 q = d.xz / max(0.12, d.y) * 0.9; float c = noise(q) * 0.55 + noise(q * 2.3) * 0.3 + noise(q * 5.1) * 0.15;
    col = mix(col, uHorizon * 1.04, smoothstep(0.45, 0.85, c) * (1.0 - uHaze) * 0.55 * smoothstep(0.0, 0.25, d.y));
    float s = max(dot(d, uSunDir), 0.0);
    col += uSunCol * (pow(s, 900.0) * 6.0 * uSun + pow(s, 24.0) * 0.28 * uSun + pow(s, 4.0) * 0.08 * uSun);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,Po=class{constructor({renderer:t,scene:e,yard:n,Q:s}){var a;this.renderer=t,this.scene=e,this.yard=n,this.Q=s;let r=e.children.find(l=>{var c,h;return l.isMesh&&((h=(c=l.geometry)==null?void 0:c.parameters)==null?void 0:h.radius)===300});r&&(r.visible=!1),this.U={uZenith:{value:new zt},uHorizon:{value:new zt},uSunDir:{value:new C},uSunCol:{value:new zt(1,.93,.82)},uSun:{value:1},uHaze:{value:0}},this.sky=new Tt(new ze(100,32,16),new rn({uniforms:this.U,vertexShader:Fx,fragmentShader:Ox,side:Pe,depthWrite:!1,fog:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,e.add(this.sky),this.hemi=e.children.find(l=>l.isHemisphereLight),this.sun=n.sun,this.sunAt=new C(-22,26,-12).normalize(),this.sun.shadow.mapSize.set(s.shadow,s.shadow),(a=this.sun.shadow.map)==null||a.dispose(),this.sun.shadow.map=null;let o=s.reach;Object.assign(this.sun.shadow.camera,{left:-o,right:o,top:o,bottom:-o,near:1,far:90}),this.sun.shadow.camera.updateProjectionMatrix(),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.02,this.U.uSunDir.value.copy(this.sunAt),this.pmrem=s.env?new os(t):null,this.envs={},this.envWant=null}weather(t){let e=zl[t]||zl[1];this.U.uZenith.value.set(e.zenith),this.U.uHorizon.value.set(e.horizon),this.U.uSun.value=Math.min(1,e.sun/2.6),this.U.uHaze.value=1-Math.min(1,e.sun/2.6),this.sun.intensity=e.sun,this.sun.color.set(t===0?16773340:16052974),this.hemi&&(this.hemi.color.set(t===0?12374766:14213354),this.hemi.groundColor.set(15265266),this.hemi.intensity=e.hemi*(this.Q.env?1:1.9)),this.scene.fog.color.set(e.fog),this.envLevel=e.env,this.pmrem&&this.loadEnv(e.hdri)}loadEnv(t){this.envWant=t;let e=n=>{this.envWant===t&&(this.scene.environment=n,this.setEnvLevel())};if(this.envs[t])return e(this.envs[t]);this.envs[t]!==null&&(this.envs[t]=null,new Co().load(`tex/sky_${t}.hdr`,n=>{n.mapping=Ls;let s=this.pmrem.fromEquirectangular(n).texture;n.dispose(),this.envs[t]=s,e(s)},void 0,()=>{this.envs[t]=void 0}))}setEnvLevel(){let t=this.envLevel??.7;this.scene.traverse(e=>{if(e.isMesh)for(let n of[].concat(e.material))n!=null&&n.isMeshStandardMaterial&&n.userData.envK!==t&&(n.envMapIntensity=t*(n.userData.envMul??1),n.userData.envK=t)})}step(t){let e=this.sun,n=this.Q.reach,s=2*n/this.Q.shadow,r=Math.round(t.x/s)*s,o=Math.round(t.z/s)*s;e.target.position.set(r,0,o),e.position.set(r+this.sunAt.x*50,this.sunAt.y*50,o+this.sunAt.z*50),e.target.updateMatrixWorld(),this.envT=(this.envT||0)+1,this.envT%120===0&&this.scene.environment&&this.setEnvLevel()}};function wu(){let i=document.createElement("canvas");i.width=64,i.height=128;let t=i.getContext("2d");t.fillStyle="rgba(0,0,0,0)",t.fillRect(0,0,64,128);let e=o=>{t.beginPath(),o(),t.closePath()},n=()=>e(()=>{t.ellipse(32,40,22,34,0,0,Math.PI*2)}),s=()=>e(()=>{t.ellipse(32,100,17,22,0,0,Math.PI*2)});t.filter="blur(2px)",t.fillStyle="rgba(255,255,255,0.85)",n(),t.fill(),s(),t.fill(),t.filter="none",t.strokeStyle="rgba(255,255,255,0.35)",t.lineWidth=3;for(let o=14;o<72;o+=9)t.beginPath(),t.moveTo(14,o),t.lineTo(50,o+3),t.stroke();for(let o=86;o<118;o+=8)t.beginPath(),t.moveTo(19,o),t.lineTo(45,o),t.stroke();let r=new ni(i);return r.colorSpace=le,r}var je=1600,Io=class{constructor(t,{amount:e=1}={}){this.amount=e,this.p=new Float32Array(je*3),this.v=new Float32Array(je*3),this.size=new Float32Array(je),this.a=new Float32Array(je),this.life=new Float32Array(je),this.t=new Float32Array(je).fill(1e9),this.grow=new Float32Array(je),this.drag=new Float32Array(je),this.fall=new Float32Array(je),this.alpha0=new Float32Array(je),this.size0=new Float32Array(je),this.tint=new Float32Array(je),this.next=0;let n=new he;n.setAttribute("position",new pe(this.p,3).setUsage(qs)),n.setAttribute("size",new pe(this.size,1).setUsage(qs)),n.setAttribute("alpha",new pe(this.a,1).setUsage(qs)),n.setAttribute("tint",new pe(this.tint,1).setUsage(qs)),this.mat=new rn({transparent:!0,depthWrite:!1,fog:!0,uniforms:vl.merge([lt.fog,{uScale:{value:400},uLight:{value:new zt(1,1,1)}}]),vertexShader:`attribute float size; attribute float alpha; attribute float tint; varying float vA; varying float vT; uniform float uScale;
        #include <fog_pars_vertex>
        void main() { vA = alpha; vT = tint; vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * uScale / max(0.05, -mvPosition.z); gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,fragmentShader:`varying float vA; varying float vT; uniform vec3 uLight;
        #include <fog_pars_fragment>
        void main() { vec2 c = gl_PointCoord - 0.5; float r = dot(c, c) * 4.0; if (r > 1.0) discard;
          float soft = (1.0 - r) * (1.0 - r);
          gl_FragColor = vec4(uLight * mix(vec3(1.0), vec3(0.8, 0.85, 0.92), vT) * (0.92 + 0.08 * (1.0 - c.y)), vA * soft);
          #include <fog_fragment>
        }`}),this.points=new as(n,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points)}resize(t,e){this.mat.uniforms.uScale.value=t/(2*Math.tan(e*Math.PI/360))}emit(t,e,n,s,r,o,a,l,{grow:c=1,drag:h=2,fall:u=1,alpha:d=.85,tint:f=0}={}){let g=this.next;this.next=(this.next+1)%je,this.p[g*3]=t,this.p[g*3+1]=e,this.p[g*3+2]=n,this.v[g*3]=s,this.v[g*3+1]=r,this.v[g*3+2]=o,this.size0[g]=a,this.size[g]=a,this.life[g]=l,this.t[g]=0,this.grow[g]=c,this.drag[g]=h,this.fall[g]=u,this.alpha0[g]=d,this.a[g]=d,this.tint[g]=f}burst(t,e,n=1,s=3.4){let r=Math.round(26*n*this.amount),o=1.6*e*Math.sqrt(n);for(let a=0;a<r;a++){let l=Math.random()*Math.PI*2,c=Math.random(),h=.3+Math.random()*1.1;this.emit(t.x,t.y,t.z,Math.cos(l)*o*c*1.5,o*h,Math.sin(l)*o*c*1.5,(.025+Math.random()*.05)*e*Math.sqrt(n)*3,.7+Math.random()*.9*Math.sqrt(n),{grow:2.2,drag:3.2,fall:s*.25,alpha:.75,tint:Math.random()*.5})}for(let a=0;a<r/3;a++){let l=Math.random()*Math.PI*2;this.emit(t.x,t.y,t.z,Math.cos(l)*o*1.4,o*(.6+Math.random()),Math.sin(l)*o*1.4,.012*e*3*Math.sqrt(n),.6+Math.random()*.4,{grow:1,drag:.4,fall:s,alpha:1,tint:.2})}}kick(t,e,n,s,r){if(!(Math.random()>.7*this.amount))for(let o=0;o<2;o++)this.emit(t,e+.01,n,(Math.random()-.5)*.3*s,(.3+Math.random()*.4)*s,(Math.random()-.5)*.3*s,.02*s*3,.5+Math.random()*.3,{grow:1.8,drag:3,fall:.6,alpha:.5*r,tint:.4})}breath(t,e,n,s,r=0){for(let o=0;o<4;o++){let a=(.5+.35*o)*s*(1+r*.5);this.emit(t.x+(Math.random()-.5)*.02*s,t.y,t.z+(Math.random()-.5)*.02*s,e*a+(Math.random()-.5)*.1*s,.12*s,n*a,.08*s,1.3+Math.random()*.5,{grow:4,drag:2.2,fall:-.04,alpha:.38+r*.1,tint:1})}}step(t,e=0){let n=this.p,s=this.v;for(let o=0;o<je;o++){if(this.t[o]>=this.life[o]){this.a[o]&&(this.a[o]=0,this.size[o]=0);continue}let a=this.t[o]+=t,l=a/this.life[o],c=Math.exp(-this.drag[o]*t);s[o*3]=s[o*3]*c+e*.3*t,s[o*3+1]=s[o*3+1]*c-this.fall[o]*t,s[o*3+2]=s[o*3+2]*c,n[o*3]+=s[o*3]*t,n[o*3+1]+=s[o*3+1]*t,n[o*3+2]+=s[o*3+2]*t,this.size[o]=this.size0[o]*(1+(this.grow[o]-1)*Math.sqrt(l)),this.a[o]=l>=1?0:this.alpha0[o]*(1-l)*Math.min(1,a*12)}let r=this.points.geometry.attributes;r.position.needsUpdate=!0,r.size.needsUpdate=!0,r.alpha.needsUpdate=!0,r.tint.needsUpdate=!0}};function Eu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new he,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=bu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=bu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function bu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new t(r),a=0;for(let c=0;c<i.length;++c)o.set(i[c].array,a),a+=i[c].array.length;let l=new pe(o,e,n);return s!==void 0&&(l.gpuType=s),l}var Le=si(),Bx=9.81,kx=.08,_s=new C(0,.38,.25),Js=1.6,Zs=.2,Hx=-1.75,Gx=new C(0,_s.y+Js*.98,_s.z-Js*.1);function Vx(i){let t=new dt,e=Le.mat(8017202,.85),n=Le.mat(4863008,.9),s=Le.mat(12098410,1),r=Le.mat(i,.8);for(let c of[-1,1]){xt(t,Le.box(.12,.12,1.9),e,c*.45,.12,.2),xt(t,Le.box(.1,1.3,.1),e,c*.38,.72,-.28,{rx:.12}),xt(t,Le.box(.08,.7,.08),e,c*.38,.45,.12,{rx:-.75});for(let h of[-.6,.95])xt(t,Le.cyl(.17,.17,.07,12),n,c*.53,.17,h,{rz:Math.PI/2})}for(let c of[-.65,1.05])xt(t,Le.box(1,.1,.12),e,0,.12,c);xt(t,Le.box(.9,.14,.14),e,0,1.33,-.36),xt(t,Le.box(.92,.06,.18),r,0,1.42,-.36),xt(t,Le.cyl(.05,.05,.9,8),n,_s.x,_s.y,_s.z,{rz:Math.PI/2});let o=new dt;o.position.copy(_s),t.add(o),xt(o,Le.box(.11,.11,Js+.4),e,0,0,Js/2-.2),xt(o,Le.box(.34,.3,.3),n,0,-.12,-.32);let a=new dt;a.position.set(0,.06,Js),o.add(a),xt(a,Le.geo("catbucket",()=>new ze(.24,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2)),e,0,.12,0),xt(a,Le.torus(.24,.025,6,18),s,0,.12,0,{rx:Math.PI/2});let l=xt(a,Le.sphere(1,16,12),Le.mat(16185596,.9),0,.12,0);return l.visible=!1,t.userData={arm:o,bucket:a,ball:l},t.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),t}var Lo=class{constructor(t,e,n,s,r,o){this.fight=t,this.team=e,this.x=n,this.z=s,this.yaw=r,this.power=.6,this.model=Vx(o),t.group.add(this.model),this.prop={kind:"catapult",model:this.model,R:.75,H:1,x:n,z:s,grow:1},t.props.push(this.prop),this.state="empty",this.t=0,this.cool=0,this.user=null,this.target=null,this.angle=Zs,this.place()}get K(){return this.fight.K}get loaded(){return this.state==="loaded"}place(){let t=this.fight.yard,e=this.K;this.model.position.set(this.x,t.ground(this.x,this.z),this.z),this.model.rotation.y=this.yaw,this.model.scale.setScalar(e),this.model.userData.arm.rotation.x=this.angle}remove(){this.model.removeFromParent();let t=this.fight.props.indexOf(this.prop);t>=0&&this.fight.props.splice(t,1),this.release()}spot(){let t=this.K,e=Math.cos(this.yaw),n=Math.sin(this.yaw),s=-.9,r=1;return{x:this.x+(s*e+r*n)*t,z:this.z+(-s*n+r*e)*t}}near(t){let e=this.spot();return Math.hypot(t.x-e.x,t.z-e.z)<(Ne.reach+.4)*this.K+t.r}shot(){let t=this.K,e=(Ne.vMin+(Ne.vMax-Ne.vMin)*this.power)*t,n=Ne.lift;return{from:Gx.clone().applyAxisAngle(new C(0,1,0),this.yaw).multiplyScalar(t).add(new C(this.x,this.fight.yard.ground(this.x,this.z),this.z)),vel:[-Math.sin(this.yaw)*e*Math.cos(n),e*Math.sin(n),-Math.cos(this.yaw)*e*Math.cos(n)],splash:Ne.splash}}use(t){return this.user&&this.user!==t?!1:(this.user=t,t.mount=this,t.charge=null,t.speed=0,this.stand(t),!0)}release(){this.user&&(this.user.mount=null),this.user=null,this.target=null}stand(t){let e=this.spot();t.x=e.x,t.z=e.z,t.yaw=this.yaw}control(t,e,n){this.yaw-=n.steer*.9*e,this.power=Math.max(0,Math.min(1,this.power-n.pitch*e*.45)),this.stand(t),this.place(),n.fireNew&&this.press(t)}press(t){this.state==="empty"&&this.cool<=0?(this.state="loading",this.t=0,t.scoopT=0,An("creak")):this.state==="loaded"?this.fire():this.state==="empty"&&t===this.fight.you&&this.fight.say("\u{1F3F0} Winding back\u2026",700)}fire(){this.state="firing",this.t=0,An("whoosh")}aimAt(t){this.target=t}step(t){this.cool-=t,this.t+=t;let e=this.model.userData,n=this.K;this.user&&(this.user.down!=null||!this.fight.people.includes(this.user))&&this.release();let s=this.user&&this.user!==this.fight.you;if(s&&this.target){let r=this.target,o=r.x-this.x,a=r.z-this.z,l=Math.atan2(-o,-a),c=Math.hypot(o,a),h=Math.atan2(Math.sin(l-this.yaw),Math.cos(l-this.yaw));this.yaw+=Math.max(-1.2*t,Math.min(1.2*t,h));let u=Bx*n,d=Math.sqrt(u*c/Math.sin(2*Ne.lift))/n;this.power+=((d-Ne.vMin)/(Ne.vMax-Ne.vMin)-this.power)*Math.min(1,t*3),this.stand(this.user),this.state==="empty"&&this.cool<=0&&this.press(this.user),this.state==="loaded"&&Math.abs(h)<.06&&(this.power+=(Math.random()-.5)*.06,this.fire())}if(this.state==="loading")e.ball.visible=!0,e.ball.scale.setScalar(kx*Ne.ball/2*Math.min(1,this.t/Ne.load)),this.t>Ne.load&&(this.state="loaded",this.t=0,this.user===this.fight.you&&this.fight.say("\u{1F3F0} Loaded! \u2744\uFE0F to fire",900));else if(this.state==="firing"){let r=Math.min(1,this.t/.28);if(this.angle=Zs+(Hx-Zs)*r*r,r>=.85&&e.ball.visible){e.ball.visible=!1;let o=this.shot();this.fight.launch(this.user||{team:this.team,x:this.x,z:this.z,F:{emoji:"\u{1F3F0}",name:"Catapult",voice:200},cheer(){}},o.from,o.vel,{size:Ne.ball,splash:Ne.splash})}r>=1&&(this.state="back",this.t=0,this.cool=Ne.cool,s&&this.release())}else this.state==="back"&&(this.angle+=(Zs-this.angle)*Math.min(1,t*2.5),this.t>1.2&&(this.angle=Zs,this.state="empty"));this.place()}};var js=(i,t)=>i+Math.random()*(t-i),Uo=class{constructor({homes:t,touch:e,home:n,back:s=an.back,win:r=an.win,grace:o=an.grace}){this.touch=e,this.home=n,this.back=s,this.win=r,this.grace=o,this.flags=t.map((a,l)=>({team:l,home:{...a},x:a.x,z:a.z,carrier:null,dropT:-1,noPick:null})),this.score=[0,0],this.winner=null}atHome(t){return!t.carrier&&t.dropT<0}reset(t){t.carrier=null,t.dropT=-1,t.x=t.home.x,t.z=t.home.z,t.noPick=null}carried(t){return this.flags.find(e=>e.carrier===t)||null}drop(t,e=!1){let n=this.carried(t);return!n||n.safe>0&&!e?null:(n.carrier=null,n.x=t.x,n.z=t.z,n.dropT=0,n.noPick={who:t,t:1},{kind:"drop",flag:n,who:t})}step(t,e){let n=[];if(this.winner!=null)return n;for(let s of this.flags){if(s.noPick&&(s.noPick.t-=t,s.noPick.t<=0&&(s.noPick=null)),s.safe>0&&(s.safe-=t),s.carrier){let r=s.carrier;if(s.x=r.x,s.z=r.z,r.down!=null||!e.includes(r)){n.push(this.drop(r,!0));continue}let o=this.flags[r.team].home;if(Math.hypot(r.x-o.x,r.z-o.z)<this.home&&(this.score[r.team]++,this.reset(s),n.push({kind:"score",flag:s,who:r,team:r.team}),this.score[r.team]>=this.win))return this.winner=r.team,n.push({kind:"win",team:r.team}),n;continue}if(s.dropT>=0&&(s.dropT+=t,s.dropT>this.back)){this.reset(s),n.push({kind:"back",flag:s});continue}for(let r of e)if(!(r.down!=null||s.noPick&&s.noPick.who===r||this.carried(r))&&!(Math.hypot(r.x-s.x,r.z-s.z)>this.touch+r.r)){if(r.team!==s.team){s.carrier=r,s.dropT=-1,s.safe=this.grace,n.push({kind:"take",flag:s,who:r});break}if(s.dropT>=0){this.reset(s),n.push({kind:"return",flag:s,who:r});break}}}return n}},Do=si();function Wx(i){let t=[],e=[],n=new fn(1,1,1,2,2,2),s=new Zt,r=new Ie,o=new ei,a=n.attributes.position;for(let h=0;h<a.count;h++){let u=a.getX(h),d=a.getY(h),f=a.getZ(h),g=1-.12*(Math.abs(u)*Math.abs(d)+Math.abs(d)*Math.abs(f)+Math.abs(u)*Math.abs(f));a.setXYZ(h,u*g,d*g,f*g)}n.computeVertexNormals();let l=22,c=.42;for(let h=0;h<l;h++){let u=h/l*Math.PI*2,d=Math.abs(Math.atan2(Math.sin(u),Math.cos(u))),f=Math.PI-d;if(d<c||f<c*.7)continue;let g=Math.sin(u)*i,x=-Math.cos(u)*i;for(let m=0;m<2;m++){let p=2*Math.PI*i/l*1.04,v=.4,_=.55-m*.08,y=u+(m?Math.PI/l:0);r.setFromEuler(o.set(js(-.04,.04),-y,js(-.03,.03))),s.compose(new C(Math.sin(y)*i,v/2+m*v*.96,-Math.cos(y)*i),r,new C(p*(m?.92:1),v,_));let P=n.clone();P.applyMatrix4(s),t.push(P)}e.push([g,x])}return{geo:Eu(t),blocks:e}}function Xx(i){let t=new dt;xt(t,Do.cyl(.03,.035,2.4,8),Do.mat(14277081,.4,{metalness:.6}),0,1.2,0),xt(t,Do.sphere(.06,10,8),Do.mat(16106050,.35,{metalness:.7}),0,2.43,0);let e=new $e(.95,.6,10,4);e.translate(.475,0,0);let n=new Tt(e,new ye({color:i,roughness:.85,side:we}));return n.position.set(.03,2.05,0),n.castShadow=!0,t.add(n),t.userData={cloth:n,rest:Float32Array.from(e.attributes.position.array)},t.traverse(s=>{s.isMesh&&(s.castShadow=!0)}),t}function qx(i,t,e){let{cloth:n,rest:s}=i.userData,r=n.geometry.attributes.position;for(let o=0;o<r.count;o++){let a=s[o*3],l=s[o*3+1],c=a/.95;r.setZ(o,Math.sin(a*7-t*(5+e*4)+l*2)*.09*c*(1+e)),r.setY(o,l-c*c*.12*(1-e*.6))}r.needsUpdate=!0,n.geometry.computeVertexNormals()}function Yx(i){let t=new Tt(new Se(.025,.06,9,8,1,!0),new me({color:i,transparent:!0,opacity:.28,depthWrite:!1,blending:Lr,fog:!1,side:we}));return t.geometry.translate(0,4.5,0),t.renderOrder=4,t}var zo=class{constructor(t,{say:e=()=>{}}={}){this.fight=t,this.say=e,this.teams="family",this.group=new dt,t.group.add(this.group),this.group.visible=!1,this.flagModels=li.map(s=>{let r=Xx(s);return this.group.add(r),r}),this.beacons=li.map(s=>{let r=Yx(s);return this.group.add(r),r}),this.forts=[],this.cats=[],this.rules=null,this.roles=new Map,this.t=0,this.built=!1,this.snowMat=new ye({color:15002611,roughness:.88});let n=new Ti().load("tex/snow_nor.jpg");n.wrapS=n.wrapT=Sn,n.repeat.set(.6,.6),this.snowMat.normalMap=n,this.snowMat.normalScale.set(.7,.7)}get K(){return this.fight.K}homes(){let t=this.fight,e=t.yard,n=c=>{var h;return(h=e.things.find(u=>u.kind===c&&!u.gone))==null?void 0:h.o},s=t.pit||n("firepit")||{x:-2.5,z:-20},r=(an.fort+.8)*this.K,o=t.props.filter(c=>c.kind==="snowman");for(let c of o)c.off=!0;let a=t.spot(s.x+1.5,s.z-12.5,r,.6),l=t.spot(s.x-1,s.z+11.5,r,.6);return[a,l]}build(){this.clear();let t=this.fight,e=this.K,n=this.homes();n.forEach((s,r)=>{let o=n[1-r],a=Math.atan2(-(o.x-s.x),-(o.z-s.z)),{geo:l,blocks:c}=Wx(an.fort),h=new Tt(l,this.snowMat);h.castShadow=!0,h.receiveShadow=!0,h.position.set(s.x,t.yard.ground(s.x,s.z)-.02*e,s.z),h.rotation.y=a,h.scale.setScalar(e),this.group.add(h);let u=Math.cos(a),d=Math.sin(a),f=c.map(([p,v])=>{let _={kind:"wall",model:new _e,R:.48,H:.78,x:s.x+(p*u+v*d)*e,z:s.z+(-p*d+v*u)*e,grow:1};return t.props.push(_),_}),g=1.6,x=.9,m=new Lo(t,r,s.x+(g*u+x*d)*e,s.z+(-g*d+x*u)*e,a,li[r]);this.forts.push({team:r,home:s,yaw:a,mesh:h,props:f}),this.cats.push(m)}),this.rules=new Uo({homes:n,touch:an.touch*e,home:an.home*e}),this.built=!0}clear(){let t=this.fight;for(let e of this.forts){e.mesh.removeFromParent(),e.mesh.geometry.dispose();for(let n of e.props){let s=t.props.indexOf(n);s>=0&&t.props.splice(s,1)}}for(let e of this.cats)e.remove();this.forts=[],this.cats=[]}resize(){this.built&&this.fight.mode==="ctf"&&(this.build(),this.newRound())}show(t){this.group.visible=t;for(let e of this.fight.props)e.kind==="snowman"&&(e.off=t,e.model.visible=!t);t||(this.clear(),this.built=!1,this.fight.carrySlow=1)}newRound(){let t=this.fight;this.show(!0),this.built||this.build(),t.carrySlow=an.slow;let e=t.by,n=t.round%2===1,s;this.teams==="family"?(t.setRoster([...ln,...Eo]),s=[ln.map(l=>e[l]),Eo.map(l=>e[l])]):(t.setRoster(ln),s=[[e.daddy,n?e.sister:e.brother],[e.mommy,n?e.brother:e.sister]]);let r=this.forts.map(l=>l.home);this.rules=new Uo({homes:r,touch:an.touch*this.K,home:an.home*this.K}),this.roles.clear(),s.forEach((l,c)=>{t.teams[c].members=l,t.teams[c].fill=0;let h=l.length>=4?["attack","hunt","attack","defend"]:["attack","defend"];[...l].sort((d,f)=>f.F.run-d.F.run).forEach((d,f)=>this.roles.set(d,h[f]||"attack")),l.forEach((d,f)=>{d.team=c,d.band.material.color.set(li[c]),d.band.visible=!0;let g=this.forts[c],x=g.yaw+Math.PI+(f-(l.length-1)/2)*.5,m=(an.fort+1.2)*this.K;d.x=g.home.x,d.z=g.home.z;let p=t.spot(g.home.x-Math.sin(x)*m*.4,g.home.z-Math.cos(x)*m*.4,d.r+.05);d.x=p.x,d.z=p.z,d.yaw=g.yaw,d.balls=5,d.cool=js(1,2.5),d.getUp(),d.hug=0,d.charge=null,d.speed=0,d.ai.target=null,d.ai.goal=null,d.carrying=null,d.mount=null,d.place()})});for(let l of this.cats)l.release(),l.state="empty",l.angle=.2,l.model.userData.ball.visible=!1;t.lookAt=null;let o=t.you,a=o?s.findIndex(l=>l.includes(o)):0;this.say(this.teams==="family"?`\u{1F6A9} Round ${t.round}: the family vs. the neighbors!`:`\u{1F6A9} Round ${t.round}: ${s[0].map(l=>l.F.emoji).join("")} vs ${s[1].map(l=>l.F.emoji).join("")}`,2400),a>=0&&setTimeout(()=>t.mode==="ctf"&&this.say("\u{1F6A9} Grab their flag, bring it to yours",2200),2600)}hit(t,e,n){var a,l;let s=this.fight,r=s.you;if(t.team===e.team)return;(a=t.cheer)==null||a.call(t),((l=this.rules)==null?void 0:l.drop(e))?(e.carrying=null,s.puff(e.head(),!1,1.5),this.say(e===r?"\u2744\uFE0F Hit! You dropped the flag":t===r?`\u2744\uFE0F You got ${e.F.emoji}: the flag's down!`:`${t.F.emoji} got ${e.F.emoji}: the flag's down!`,1500)):t===r?this.say(`\u2744\uFE0F You got ${e.F.emoji} ${e.F.name}!`,1e3):e===r&&this.say(`${t.F.emoji} ${t.F.name} got you!`,1e3)}step(t){let e=this.fight;if(!(!this.rules||e.mode!=="ctf")){this.t+=t;for(let n of this.cats)n.step(t);if(e.state==="play")for(let n of this.rules.step(t,e.people))this.event(n);this.rules.flags.forEach((n,s)=>{var u;let r=this.flagModels[s],o=this.beacons[s],a=this.K,l=n.carrier;if(l){let d=Math.sin(l.yaw)*l.r*.8,f=Math.cos(l.yaw)*l.r*.8;r.position.set(l.x+d,e.yard.ground(l.x,l.z)+l.F.H*.35*a+l.hop,l.z+f),r.rotation.set(0,l.yaw+Math.PI/2,.15),r.scale.setScalar(a*.55)}else n.dropT>=0?(r.position.set(n.x,e.yard.ground(n.x,n.z)+.02*a,n.z),r.rotation.set(0,.6,Math.PI/2-.08),r.scale.setScalar(a*.75)):(r.position.set(n.x,e.yard.ground(n.x,n.z),n.z),r.rotation.set(0,this.forts[s].yaw,0),r.scale.setScalar(a));qx(r,this.t+s,l?Math.min(1,Math.abs(l.speed)/(l.F.run*a)):.2),o.position.set(n.x,e.yard.ground(n.x,n.z),n.z),o.scale.setScalar(a/.35);let c=(u=e.camera)==null?void 0:u.position,h=c?Math.hypot(c.x-n.x,c.z-n.z):99;o.material.opacity=(n.dropT>=0?.3+.18*Math.sin(this.t*8):.22)*Math.min(1,Math.max(0,(h-1.5)/4))})}}event(t){let e=this.fight,n=e.you,s=n==null?void 0:n.team;if(t.kind==="take"){t.who.carrying=t.flag;let r=t.flag.team===s;this.say(t.who===n?"\u{1F6A9} You've got it! Run it home!":r?`\u2757 ${t.who.F.emoji} took our flag! Get them!`:`\u{1F6A9} ${t.who.F.emoji} has their flag!`,1800)}if(t.kind==="return"&&this.say(`\u{1F3E0} ${t.who.F.emoji} brought ${t.flag.team===s?"our":"their"} flag home`,1300),t.kind==="back"&&this.say(`\u{1F3E0} ${t.flag.team===s?"Our":"Their"} flag went home`,1200),t.kind==="drop"&&(t.who.carrying=null),t.kind==="score"){t.who.carrying=null,t.who.cheer();for(let r of e.teams[t.team].members)r.cheer();this.say(`${t.team===s?"\u{1F389}":"\u{1F62C}"} ${t.who.F.emoji} scored! ${this.rules.score[0]} \u2013 ${this.rules.score[1]}`,2e3)}if(t.kind==="win"){let r=e.teams[t.team];e.winner=r,e.state="laugh",e.stateT=0,e.lookAt=this.forts[t.team].home;for(let a of this.cats)a.release();for(let a of e.people)a.charge=null,a.team===t.team&&a.cheer();let o=this.teams==="family"?t.team===0?"The family":"The neighbors":r.members.map(a=>a.F.emoji).join("");this.say(`\u{1F3C6} ${o} win${this.teams==="family"?"":"s"} the flags!`,2400)}}think(t,e){let n=this.fight,s=this.rules;if(!s||t.mount)return;let r=t.ai,o=s.flags[t.team],a=s.flags[1-t.team],l=this.K,c=this.roles.get(t)||"attack",h=t.foes().filter(p=>p.down==null),u=n.people.filter(p=>p.team===t.team&&p!==t),d=(p,v)=>Math.hypot(p.x-v.x,p.z-v.z);if(!t.balls&&!t.carrying&&t.scoopT<0&&t.throwT<0){t.scoopT=0,t.speed=0;return}let f=null,g=null,x=1;if(t.carrying)f=o.home;else if(o.carrier&&(c==="defend"?d(o.carrier,o.home)<7*l/.35:[t,...u].filter(p=>!p.carrying&&this.roles.get(p)!=="defend").sort((p,v)=>d(p,o.carrier)-d(v,o.carrier)).indexOf(t)<2))f=o.carrier,g=o.carrier;else if(o.dropT>=0&&[t,...u].sort((p,v)=>d(p,o)-d(v,o))[0]===t)f=o;else if(c==="attack")if(a.carrier&&a.carrier!==t){let p=a.carrier;f={x:p.x+Math.sin(p.yaw)*.6*l+r.strafe*.4*l,z:p.z+Math.cos(p.yaw)*.6*l}}else f=a;else if(c==="defend"){let p=this.forts[t.team],v={x:-Math.sin(p.yaw),z:-Math.cos(p.yaw)},_=h.filter(R=>d(R,o.home)<an.fort*3.2*l);f=_.length?{x:(o.home.x*2+_[0].x)/3,z:(o.home.z*2+_[0].z)/3}:{x:o.home.x+v.x*1.2*l+r.strafe*.5*l,z:o.home.z+v.z*1.2*l},x=_.length?1:.5;let y=this.cats[t.team],P=h.filter(R=>{let T=d(R,y);return T>5*l/.35&&T<22*l/.35});if(y&&!y.user&&y.state==="empty"&&y.cool<=0&&P.length&&!_.length&&Math.random()<e*.6&&(r.cat=P[0]),r.cat)if(!h.includes(r.cat)||_.length)r.cat=null;else{let R=y.spot();t.walkTo(e,R.x,R.z,1)&&(y.use(t)&&y.aimAt(r.cat),r.cat=null);return}}else{let p=h.sort((v,_)=>d(v,o)-d(_,o))[0];if(g=p,p){let v=d(t,p),_=t.range()*.6,y=(v-_)/(v||1);f={x:t.x+(p.x-t.x)*y,z:t.z+(p.z-t.z)*y}}}(!g||d(t,g)>t.range()*1.05)&&(g=h.filter(p=>d(t,p)<t.range()*1.05).sort((p,v)=>(v===o.carrier)-(p===o.carrier)||d(t,p)-d(t,v))[0]||null),r.flip-=e,r.flip<=0&&(r.strafe=Math.random()<.5?-1:1,r.flip=js(1.2,3));let m=g&&t.throwT>=0;if(f&&t.walkTo(e,f.x,f.z,x,m?Math.atan2(-(g.x-t.x),-(g.z-t.z)):null),g&&t.cool<=0&&t.ready()&&n.sees(t,g)){let p=d(t,g),v=Math.sqrt(9.81*l*p/Math.sin(1.1))*1.08/(t.F.arm*l);t.throwAt(g,t.F.err*(t.carrying?1.5:1)*(g.carrying?2.2:1),Math.max(.45,Math.min(1,v))),t.cool=js(...t.F.wait)*(t.carrying?1.6:1)}}catFor(t){let e=this.cats[t.team];return e&&(e.user===t||!e.user&&e.near(t))?e:null}toggleCat(t){let e=this.catFor(t);return e?(t.mount?(e.release(),this.say("\u{1F3F0} Off the catapult",800)):e.use(t)&&this.say("\u{1F3F0} Stick: aim \xB7 \u2744\uFE0F load, \u2744\uFE0F fire \xB7 \u{1F3F0} off",2200),!0):!1}hud(){let t=this.fight,e=this.rules;if(!e)return"";let n=o=>o.carrier?`\u{1F3C3}${o.carrier.F.emoji}`:o.dropT>=0?"\u2744\uFE0F down":"\u{1F3E0}",s=t.teams.map((o,a)=>`<div class="team${t.you&&t.you.team===a?" me":""}" style="--c:${o.color}"><span>\u{1F6A9}${this.teams==="family"?a?"\u{1F3D8}\uFE0F":"\u{1F3E1}":o.members.map(l=>l.F.emoji).join("")}</span><span>${"\u25CF".repeat(e.score[a])}${"\u25CB".repeat(Math.max(0,e.win-e.score[a]))}</span><b>${n(e.flags[a])}</b></div>`).join(""),r=t.you;if(r&&t.state==="play"){let o=e.flags[r.team],a=e.flags[1-r.team],l=r.carrying?"\u{1F3C3} Run it home!":o.carrier?"\u2757 Get our flag back!":o.dropT>=0?"\u{1F3E0} Touch our flag to send it home":a.carrier?"\u{1F6E1}\uFE0F Cover your teammate":"\u{1F6A9} Go get their flag";s+=`<div class="free">${l}</div>`}return s}};var He=new URLSearchParams(location.search),Qs=!!(matchMedia!=null&&matchMedia("(pointer: coarse)").matches)||He.has("touch"),Su="snowball-settings";function $x(){var At;(At=document.getElementById("loading"))==null||At.remove();let i={who:"daddy",mode:"free",weather:1,people:100,limited:!1,first:!1,quality:Ul(Qs),sling:!1,ctfTeams:"family"};try{Object.assign(i,JSON.parse(localStorage.getItem(Su)||"{}"))}catch{}$s[He.get("q")]&&(i.quality=He.get("q")),$s[i.quality]||(i.quality=Ul(Qs));let t=$s[i.quality],e=new zs({antialias:t.aa});e.setPixelRatio(Math.min(devicePixelRatio||1,t.ratio)),e.setSize(innerWidth,innerHeight),e.outputColorSpace=le,e.toneMapping=xl,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=gl,document.body.prepend(e.domElement);let n=new Jr,s=new Xe(66,innerWidth/innerHeight,.03,600);s.layers.enable(1);let r=new vo(n,eu);for(let[N,A]of Object.entries(nu)){let $=r.things.find(k=>k.id===+N);A.added?$?r.set($,A):r.add({...A,id:+N},{added:!0}):$&&r.set($,A)}r.labels.visible=!1;let o=new Po({renderer:e,scene:n,yard:r,Q:t}),a=new So({...ru,depth:Dl,cap:su}),l=new C;a.shelter((N,A)=>r.things.some($=>!$.gone&&ou.includes($.kind)&&(l.set(N,0,A).applyMatrix4($.inv),Math.abs(l.x)<$.o.w/2&&Math.abs(l.z)<$.o.d/2)));let c=r.ground.bind(r),h=new To(n,a,c,{mesh:t.mesh,detail:t.detail});r.ground=(N,A)=>c(N,A)+a.at(N,A);let u=document.getElementById("banner"),d=document.getElementById("hint"),f=document.getElementById("stats"),g=(N,A=2e3)=>{u.textContent=N,u.classList.remove("show"),u.offsetWidth,u.style.animationDuration=`${A}ms`,u.classList.add("show")};ln.includes(He.get("who"))&&(i.who=He.get("who")),He.has("match")&&(i.mode="match"),He.has("ctf")&&(i.mode="ctf"),(He.get("teams")==="split"||He.get("teams")==="family")&&(i.ctfTeams=He.get("teams")),He.has("free")&&(i.mode="free"),He.get("view")&&(i.first=He.get("view")==="first"),He.get("weather")!=null&&ri[+He.get("weather")]&&(i.weather=+He.get("weather")),ri[i.weather]||(i.weather=1);let x=()=>{try{localStorage.setItem(Su,JSON.stringify(i))}catch{}},m=new bo(n,r,{say:g});m.camera=s;let p=new Io(n,{amount:t.powder});m.powder=p,m.breath=t.breath,m.arc=new Mo(n);let v=new zo(m,{say:g});if(v.teams=i.ctfTeams,m.ctf=v,t.detail){let N=m.prints.material;N.map=wu(),N.color.set(8688813),N.opacity=.42,N.needsUpdate=!0}m.limited=!!i.limited,m.setMode(i.mode),m.setOn(!0),m.onFoot=(N,A,$)=>{let k=a.pack(N,A,$.F.sh*.2*m.K);$===m.you&&k>.05&&xu(k),k>.3&&a.at(N,A)>.01&&p.kick(N,r.ground(N,A),A,m.K,k)},m.onSplat=(N,A)=>a.heap(N.x,N.z,.09*Math.sqrt(A),.006*A);let _=new Ao(m,a,{say:g,squeak:_u,onBuilt:()=>{var N;yu(),(N=m.you)==null||N.cheer()}}),y={pos:new C,look:new C,ready:!1},P=()=>{s.position.copy(y.pos),s.up.set(0,1,0),s.lookAt(y.look)};function R(N,A){let $=!!N.mount||N.weapon==="sling"&&N.charge!=null;y.aim=(y.aim||0)+(($?1:0)-(y.aim||0))*Math.min(1,A*4);let k=N.mount?N.mount.yaw:N.yaw+(N.aimOff||0),et=y.aim,q=N.P.cam,wt=-Math.sin(k),ut=-Math.cos(k),E=r.ground(N.x,N.z),w=q.dist*(1+et*.5),O=q.height*(1+et*.9),st=(1.2+et*5)*m.K,it=et*w*.45,Q=new C(N.x-wt*w-ut*it,E+O,N.z-ut*w+wt*it),Et=new C(N.x+wt*st,E+q.look*(1-et*.4),N.z+ut*st),ct=$&&m.arc.end;ct&&Et.lerp(new C(ct[0],ct[1],ct[2]),et*.55),Q.y=Math.max(Q.y,r.ground(Q.x,Q.z)+.15);let _t=new C(N.x,E+q.height*.6,N.z),Rt=r.hit(_t,Q);Rt&&Rt.thing&&Q.lerpVectors(_t,Rt.point,Math.max(0,(_t.distanceTo(Rt.point)-.12)/_t.distanceTo(Rt.point)));let Bt=y.ready?1-Math.exp(-A*6):1;y.ready=!0,y.pos.lerp(Q,Bt),y.look.lerp(Et,Bt),P()}function T(N,A){let $=r.ground(N.x,N.z),k=-Math.sin(N.yaw),et=-Math.cos(N.yaw),q=new C(N.x+k*N.r*.6,$+N.F.H*.9*m.K+N.hop,N.z+et*N.r*.6),wt=y.ready?1-Math.exp(-A*20):1;y.ready=!0,y.pos.lerp(q,wt),y.look.copy(y.pos).add(new C(k,-.12,et)),P()}let L=new Ro({touch:Qs}),M=()=>gu();addEventListener("pointerdown",M),addEventListener("keydown",M);let b=document.getElementById("bar"),U=document.getElementById("panel");b.innerHTML=ln.map(N=>`<button data-who="${N}" title="${Pi[N].name}">${Pi[N].emoji}</button>`).join("")+'<button data-b="mode"></button><button data-b="weather"></button><button data-b="view"></button><button data-b="gear" title="Settings">\u2699\uFE0F</button>';let H=N=>b.querySelector(`[data-b="${N}"]`);function K(N){i.who=N,x(),y.ready=!1;let A=m.you;A&&(A.weapon="hand",A.charge=null,A.mount&&A.mount.release()),m.setYou(N),_.release(),m.you.weapon=i.sling?"sling":"hand",L.setWeapon(i.sling);for(let $ of b.querySelectorAll("[data-who]"))$.classList.toggle("on",$.dataset.who===N);g(`${Pi[N].emoji} ${Pi[N].name}`,1300)}let I={free:["\u{1F328}\uFE0F","Free play (tap: team match)"],match:["\u2694\uFE0F","Team match (tap: capture the flag)"],ctf:["\u{1F6A9}","Capture the flag (tap: free play)"]};function z(N){i.mode=N,x(),m.setMode(N),[H("mode").textContent,H("mode").title]=I[N]||I.free}function B(N){i.weather=N,x();let A=ri[N];m.weather=A,[n.fog.near,n.fog.far]=A.fog,o.weather(N),H("weather").textContent=A.name.split(" ")[0],H("weather").title=A.name}function J(N){i.first=N,x(),y.ready=!1,H("view").textContent=N?"\u{1F3A5}":"\u{1F441}\uFE0F",H("view").title=N?"Back to 3rd person (V)":"1st person (V)",L.setView(N?"\u{1F3A5}":"\u{1F441}\uFE0F")}b.addEventListener("click",N=>{let A=N.target.closest("button");if(!A)return;if(A.blur(),M(),A.dataset.who)return K(A.dataset.who);let $=A.dataset.b;if($==="mode"){let k={free:"match",match:"ctf",ctf:"free"}[i.mode]||"free";z(k),k!=="ctf"&&g(k==="match"?"\u2694\uFE0F Team match: fill your snowman!":"\u{1F328}\uFE0F Free play",1600)}$==="weather"&&(B((i.weather+1)%ri.length),g(ri[i.weather].name,1300)),$==="view"&&J(!i.first),$==="gear"&&U.classList.toggle("open")}),U.innerHTML=`<div class="title">\u2699\uFE0F Settings <button data-p="close">\u2715</button></div>
    <label><span>\u{1F9D1} People</span><input type="range" min="40" max="250" step="5" data-p="people"><b></b></label>
    <button data-p="ammo"></button>
    <button data-p="fresh">\u{1F9F9} Fresh snow (and no snowmen)</button>
    <button data-p="teams"></button>
    <div class="row">\u2728 Quality ${Object.entries($s).map(([N,A])=>`<button data-q="${N}" class="${N===i.quality?"on":""}">${A.name}</button>`).join("")}</div>
    <div class="hint">${Qs?"Stick: run \xB7 \u2744\uFE0F hold to wind up, let go to throw \xB7 \u{1F3AF} swap to the slingshot (hold \u2744\uFE0F, drag to pull and aim) \xB7 \u26C4 hold to roll a snowball \xB7 \u{1F3F0} at your fort's catapult":"Arrows / WASD run \xB7 Space throw (hold: harder) \xB7 Q slingshot (hold Space to pull, \u2191 \u2193 tip it) \xB7 F catapult \xB7 R roll a snowball \xB7 V view \xB7 Tab next one"}</div>`;let Z=U.querySelector('[data-p="people"]');function Y(N){i.people=N,x(),m.setSize(N/100),_.resize(),Z.value=N,Z.nextElementSibling.textContent=`${N}%`,y.ready=!1}Z.addEventListener("input",N=>Y(+N.target.value)),Z.addEventListener("change",N=>N.target.blur());function j(N){i.limited=N,x(),m.limited=N,U.querySelector('[data-p="ammo"]').textContent=N?"\u2744\uFE0F Snowballs: 5 at a time (get more at a pile)":"\u2744\uFE0F Snowballs: unlimited \u221E"}U.addEventListener("click",N=>{let A=N.target.closest("button");if(!A)return;A.blur();let $=A.dataset.p;$==="close"&&U.classList.remove("open"),$==="ammo"&&j(!m.limited),$==="fresh"&&(_.clear(),a.reset(Dl),h.upload(!0),g("\u{1F9F9} Fresh snow",1300)),$==="teams"&&nt(i.ctfTeams==="family"?"split":"family"),A.dataset.q&&A.dataset.q!==i.quality&&(i.quality=A.dataset.q,x(),location.reload())});function nt(N){i.ctfTeams=N,x(),v.teams=N,U.querySelector('[data-p="teams"]').textContent=N==="family"?"\u{1F6A9} Teams: the family vs. the neighbors (4 on 4)":"\u{1F6A9} Teams: the family, 2 on 2",m.mode==="ctf"&&(m.round=0,m.newRound())}function ot(N){i.sling=N,x(),m.you&&(m.you.weapon=N?"sling":"hand",m.you.charge=null),L.setWeapon(N),g(N?"\u{1F3AF} Slingshot: hold to pull back, let go to shoot":"\u2744\uFE0F Throwing",1300)}let V=()=>{e.setSize(innerWidth,innerHeight),s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),p.resize(e.getDrawingBufferSize(new at).y,s.fov)};addEventListener("resize",V),V(),z(i.mode),B(i.weather),J(i.first),j(!!i.limited),Y(i.people),K(i.who),nt(i.ctfTeams);let tt=0,pt=performance.now(),bt=0,vt=0;function Lt(N){var q,wt;let A=L.read();L.active(A)?tt=0:tt+=N,d.classList.toggle("show",tt>8&&!Qs),A.next&&K(ln[(ln.indexOf(i.who)+1)%ln.length]),A.view&&J(!i.first),A.weapon&&!((q=m.you)!=null&&q.mount)&&ot(!i.sling),A.cat&&m.you&&(m.mode!=="ctf"?g("\u{1F3F0} The catapults are in the forts: \u{1F6A9} capture the flag",1500):v.toggleCat(m.you)||g("\u{1F3F0} Go to your fort's catapult",1200));let $=m.mode==="ctf"&&m.you?v.catFor(m.you):null;L.setCat(!!$,!!((wt=m.you)!=null&&wt.mount));let k=m.you,et=k?{x:k.x,z:k.z}:null;if(_.pushing&&(A.fire=!1,A.fireNew=!1),k!=null&&k.mount&&(A.roll=!1),m.step(N,A),_.step(N,k,A.roll,et),bt+=N,bt>.25&&(a.fall(bt,ri[i.weather].rate),bt=0),h.step(N),p.step(N,ri[i.weather].wind),o.step(k||s.position),mu(a.mean()/.02),vt-=N,vt<=0&&k){vt=.3;let ut=Math.round(a.at(k.x,k.z)/m.K*100),E=_.pushing;f.textContent=`\u2744\uFE0F ${ut} cm deep${E?` \xB7 \u26C4 ${Math.round(E.r*200)} cm across`:""}${_.built?` \xB7 \u26C4 ${_.built} built`:""}`}}function Ft(N){let A=Math.min(.05,(N-pt)/1e3);pt=N,Lt(A);let $=m.you,k=m.cinema()||m.watching(A);if(k){let q=1-Math.exp(-A*(k.quick?30:8));k.pos&&(k.pos.y=Math.max(k.pos.y,r.ground(k.pos.x,k.pos.z)+.05),y.pos.lerp(k.pos,q)),y.look.lerp(k.look,q),P()}else $&&(i.first?T:R)($,A);$&&($.model.visible=!!k||!i.first);let et=globalThis.camShot;et&&(s.position.set(...et.pos),s.lookAt(...et.look)),e.render(n,s),requestAnimationFrame(Ft)}requestAnimationFrame(Ft),Object.assign(globalThis,{game:{yard:r,snow:m,field:a,cover:h,rollers:_,become:K,setWeather:B,setMode:z,setSling:ot,renderer:e,step:Lt,ctf:v,look:o,powder:p,controls:L,S:i,camera:s,scene:n}})}$x();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
