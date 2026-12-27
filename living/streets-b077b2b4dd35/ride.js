(()=>{var Nu=0,zh=1,Fu=2;var Vh=1,Ll=2,Oi=3,es=0,Pn=1,jt=2,rs=0,Hs=1,ra=2,Gh=3,Hh=4,Bu=5,vs=100,Ou=101,ku=102,zu=103,Vu=104,Gu=200,Hu=201,Wu=202,Xu=203,al=204,ll=205,qu=206,Yu=207,Zu=208,Ju=209,$u=210,Ku=211,Qu=212,ju=213,ed=214,Dl=0,Ul=1,Nl=2,Ws=3,Fl=4,Bl=5,Ol=6,kl=7,oa=0,zl=1,td=2,os=0,nd=1,id=2,sd=3,rd=4,od=5,ad=6,ld=7;var Wh=300,nr=301,ir=302,Vl=303,Gl=304,aa=306,Ri=1e3,ys=1001,cl=1002,ri=1003,cd=1004;var la=1005;var fi=1006,Hl=1007;var Pi=1008;var ki=1009,Xh=1010,qh=1011,ro=1012,Wl=1013,Es=1014,Ii=1015,oo=1016,Xl=1017,ql=1018,sr=1020,Yh=35902,Zh=1021,Jh=1022,Si=1023,$h=1024,Kh=1025,Gs=1026,Xs=1027,Yl=1028,Zl=1029,Qh=1030,Jl=1031;var $l=1033,ca=33776,ha=33777,fa=33778,ua=33779,Kl=35840,Ql=35841,jl=35842,ec=35843,tc=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,lc=37812,cc=37813,hc=37814,fc=37815,uc=37816,dc=37817,pc=37818,mc=37819,gc=37820,_c=37821,da=36492,xc=36494,yc=36495,jh=36283,vc=36284,Mc=36285,bc=36286;var Fo=2300,hl=2301,ol=2302,Eh=2400,Ah=2401,Ch=2402;var hd=3200,fd=3201;var Sc=0,ud=1,as="",Kt="srgb",qs="srgb-linear",Bo="linear",Ht="srgb";var Vs=7680;var Rh=519,dd=512,pd=513,md=514,ef=515,gd=516,_d=517,xd=518,yd=519,Ph=35044,tf=35048;var nf="300 es",Fi=2e3,Oo=2001;var ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ou=1234567,Lo=Math.PI/180,Hr=180/Math.PI;function rr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]).toLowerCase()}function Tt(n,e,t){return Math.max(e,Math.min(t,n))}function sf(n,e){return(n%e+e)%e}function tm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function nm(n,e,t){return n!==e?(t-n)/(e-n):0}function Do(n,e,t){return(1-t)*n+t*e}function im(n,e,t,i){return Do(n,e,1-Math.exp(-t*i))}function sm(n,e=1){return e-Math.abs(sf(n,e*2)-e)}function rm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function om(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function am(n,e){return n+Math.floor(Math.random()*(e-n+1))}function lm(n,e){return n+Math.random()*(e-n)}function cm(n){return n*(.5-Math.random())}function hm(n){n!==void 0&&(ou=n);let e=ou+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fm(n){return n*Lo}function um(n){return n*Hr}function dm(n){return(n&n-1)===0&&n!==0}function pm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gm(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),f=o((e+i)/2),h=r((e-i)/2),u=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*f,l*h,l*u,a*c);break;case"YZY":n.set(l*u,a*f,l*h,a*c);break;case"ZXZ":n.set(l*h,l*u,a*f,a*c);break;case"XZX":n.set(a*f,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*f,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Kn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var kn={DEG2RAD:Lo,RAD2DEG:Hr,generateUUID:rr,clamp:Tt,euclideanModulo:sf,mapLinear:tm,inverseLerp:nm,lerp:Do,damp:im,pingpong:sm,smoothstep:rm,smootherstep:om,randInt:am,randFloat:lm,randFloatSpread:cm,seededRandom:hm,degToRad:fm,radToDeg:um,isPowerOfTwo:dm,ceilPowerOfTwo:pm,floorPowerOfTwo:mm,setQuaternionFromProperEuler:gm,normalize:Kn,denormalize:kr},Ye=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mt=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],d=i[5],m=i[8],y=s[0],g=s[3],p=s[6],w=s[1],x=s[4],_=s[7],I=s[2],M=s[5],C=s[8];return r[0]=o*y+a*w+l*I,r[3]=o*g+a*x+l*M,r[6]=o*p+a*_+l*C,r[1]=c*y+f*w+h*I,r[4]=c*g+f*x+h*M,r[7]=c*p+f*_+h*C,r[2]=u*y+d*w+m*I,r[5]=u*g+d*x+m*M,r[8]=u*p+d*_+m*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=f*o-a*c,u=a*l-f*r,d=c*r-o*l,m=t*h+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=h*y,e[1]=(s*c-f*i)*y,e[2]=(a*i-s*o)*y,e[3]=u*y,e[4]=(f*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(th.makeScale(e,t)),this}rotate(e){return this.premultiply(th.makeRotation(-e)),this}translate(e,t){return this.premultiply(th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},th=new Mt;function rf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vd(){let n=Wr("canvas");return n.style.display="block",n}var au={};function As(n){n in au||(au[n]=!0,console.warn(n))}function Md(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function bd(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Sd(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var lu=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cu=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _m(){let n={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ht&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ht&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?Bo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qs]:{primaries:e,whitePoint:i,transfer:Bo,toXYZ:lu,fromXYZ:cu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:i,transfer:Ht,toXYZ:lu,fromXYZ:cu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),n}var Nt=_m();function ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Er,fl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Er===void 0&&(Er=Wr("canvas")),Er.width=e.width,Er.height=e.height;let i=Er.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Er}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ji(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ji(t[i]/255)*255):t[i]=ji(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xm=0,Xr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nh(s[o].image)):r.push(nh(s[o]))}else r=nh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function nh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ym=0,Rn=class n extends ts{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ys,s=ys,r=fi,o=Pi,a=Si,l=ki,c=n.DEFAULT_ANISOTROPY,f=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=rr(),this.name="",this.source=new Xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ri:e.x=e.x-Math.floor(e.x);break;case ys:e.x=e.x<0?0:1;break;case cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ri:e.y=e.y-Math.floor(e.y);break;case ys:e.y=e.y<0?0:1;break;case cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Wh;Rn.DEFAULT_ANISOTROPY=1;var Gt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,_=(d+1)/2,I=(p+1)/2,M=(f+u)/4,C=(h+y)/4,F=(m+g)/4;return x>_&&x>I?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=M/i,r=C/i):_>I?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=M/s,r=F/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=C/r,s=F/r),this.set(i,s,r,t),this}let w=Math.sqrt((g-m)*(g-m)+(h-y)*(h-y)+(u-f)*(u-f));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(h-y)/w,this.z=(u-f)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends ts{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Rn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bi=class extends ul{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ko=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ri,this.minFilter=ri,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ri,this.minFilter=ri,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3],u=r[o+0],d=r[o+1],m=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=y;return}if(h!==y||l!==u||c!==d||f!==m){let g=1-a,p=l*u+c*d+f*m+h*y,w=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let I=Math.sqrt(x),M=Math.atan2(I,p*w);g=Math.sin(g*M)/I,a=Math.sin(a*M)/I}let _=a*w;if(l=l*g+u*_,c=c*g+d*_,f=f*g+m*_,h=h*g+y*_,g===1-a){let I=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=I,c*=I,f*=I,h*=I}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],h=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+f*h+l*d-c*u,e[t+1]=l*m+f*u+c*h-a*d,e[t+2]=c*m+f*d+a*u-l*h,e[t+3]=f*m-a*h-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),h=a(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"YXZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"ZXY":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"ZYX":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"YZX":this._x=u*f*h+c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h-u*d*m;break;case"XZY":this._x=u*f*h-c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],h=t[10],u=i+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-t)*f)/c,u=Math.sin(t*f)/c;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),f=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*f,this.y=i+l*f+a*c-r*h,this.z=s+l*h+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ih.copy(this).projectOnVector(e),this.sub(ih)}reflect(e){return this.sub(ih.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ih=new H,hu=new jn,Mi=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oa.copy(i.boundingBox)),Oa.applyMatrix4(e.matrixWorld),this.union(Oa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(To),ka.subVectors(this.max,To),Ar.subVectors(e.a,To),Cr.subVectors(e.b,To),Rr.subVectors(e.c,To),us.subVectors(Cr,Ar),ds.subVectors(Rr,Cr),Bs.subVectors(Ar,Rr);let t=[0,-us.z,us.y,0,-ds.z,ds.y,0,-Bs.z,Bs.y,us.z,0,-us.x,ds.z,0,-ds.x,Bs.z,0,-Bs.x,-us.y,us.x,0,-ds.y,ds.x,0,-Bs.y,Bs.x,0];return!sh(t,Ar,Cr,Rr,ka)||(t=[1,0,0,0,1,0,0,0,1],!sh(t,Ar,Cr,Rr,ka))?!1:(za.crossVectors(us,ds),t=[za.x,za.y,za.z],sh(t,Ar,Cr,Rr,ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Zi=[new H,new H,new H,new H,new H,new H,new H,new H],Ei=new H,Oa=new Mi,Ar=new H,Cr=new H,Rr=new H,us=new H,ds=new H,Bs=new H,To=new H,ka=new H,za=new H,Os=new H;function sh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Os.fromArray(n,r);let a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),l=e.dot(Os),c=t.dot(Os),f=i.dot(Os);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var vm=new Mi,Eo=new H,rh=new H,Ms=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):vm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eo.subVectors(e,this.center);let t=Eo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Eo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eo.copy(e.center).add(rh)),this.expandByPoint(Eo.copy(e.center).sub(rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ji=new H,oh=new H,Va=new H,ps=new H,ah=new H,Ga=new H,lh=new H,zo=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){oh.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),ps.copy(this.origin).sub(oh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Va),a=ps.dot(this.direction),l=-ps.dot(Va),c=ps.lengthSq(),f=Math.abs(1-o*o),h,u,d,m;if(f>0)if(h=o*l-a,u=o*a-l,m=r*f,h>=0)if(u>=-m)if(u<=m){let y=1/f;h*=y,u*=y,d=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(oh).addScaledVector(Va,u),d}intersectSphere(e,t){Ji.subVectors(e.center,this.origin);let i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,i,s,r){ah.subVectors(t,e),Ga.subVectors(i,e),lh.crossVectors(ah,Ga);let o=this.direction.dot(lh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ps.subVectors(this.origin,e);let l=a*this.direction.dot(Ga.crossVectors(ps,Ga));if(l<0)return null;let c=a*this.direction.dot(ah.cross(ps));if(c<0||l+c>o)return null;let f=-a*ps.dot(lh);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class n{constructor(e,t,i,s,r,o,a,l,c,f,h,u,d,m,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,f,h,u,d,m,y,g)}set(e,t,i,s,r,o,a,l,c,f,h,u,d,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Pr.setFromMatrixColumn(e,0).length(),r=1/Pr.setFromMatrixColumn(e,1).length(),o=1/Pr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=o*f,d=o*h,m=a*f,y=a*h;t[0]=l*f,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*f,d=l*h,m=c*f,y=c*h;t[0]=u+y*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=d*a-m,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*f,d=l*h,m=c*f,y=c*h;t[0]=u-y*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*f,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*f,d=o*h,m=a*f,y=a*h;t[0]=l*f,t[4]=m*c-d,t[8]=u*c+y,t[1]=l*h,t[5]=y*c+u,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*f,t[4]=y-u*h,t[8]=m*h+d,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=d*h+m,t[10]=u-y*h}else if(e.order==="XZY"){let u=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*f,t[4]=-h,t[8]=c*f,t[1]=u*h+y,t[5]=o*f,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*f,t[10]=y*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mm,e,bm)}lookAt(e,t,i){let s=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),ms.crossVectors(i,ci),ms.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),ms.crossVectors(i,ci)),ms.normalize(),Ha.crossVectors(ci,ms),s[0]=ms.x,s[4]=Ha.x,s[8]=ci.x,s[1]=ms.y,s[5]=Ha.y,s[9]=ci.y,s[2]=ms.z,s[6]=Ha.z,s[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],d=i[13],m=i[2],y=i[6],g=i[10],p=i[14],w=i[3],x=i[7],_=i[11],I=i[15],M=s[0],C=s[4],F=s[8],R=s[12],S=s[1],k=s[5],ee=s[9],j=s[13],Z=s[2],he=s[6],re=s[10],ve=s[14],le=s[3],fe=s[7],Se=s[11],He=s[15];return r[0]=o*M+a*S+l*Z+c*le,r[4]=o*C+a*k+l*he+c*fe,r[8]=o*F+a*ee+l*re+c*Se,r[12]=o*R+a*j+l*ve+c*He,r[1]=f*M+h*S+u*Z+d*le,r[5]=f*C+h*k+u*he+d*fe,r[9]=f*F+h*ee+u*re+d*Se,r[13]=f*R+h*j+u*ve+d*He,r[2]=m*M+y*S+g*Z+p*le,r[6]=m*C+y*k+g*he+p*fe,r[10]=m*F+y*ee+g*re+p*Se,r[14]=m*R+y*j+g*ve+p*He,r[3]=w*M+x*S+_*Z+I*le,r[7]=w*C+x*k+_*he+I*fe,r[11]=w*F+x*ee+_*re+I*Se,r[15]=w*R+x*j+_*ve+I*He,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],d=e[14],m=e[3],y=e[7],g=e[11],p=e[15];return m*(+r*l*h-s*c*h-r*a*u+i*c*u+s*a*d-i*l*d)+y*(+t*l*d-t*c*u+r*o*u-s*o*d+s*c*f-r*l*f)+g*(+t*c*h-t*a*d-r*o*h+i*o*d+r*a*f-i*c*f)+p*(-s*a*f-t*l*h+t*a*u+s*o*h-i*o*u+i*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],d=e[11],m=e[12],y=e[13],g=e[14],p=e[15],w=h*g*c-y*u*c+y*l*d-a*g*d-h*l*p+a*u*p,x=m*u*c-f*g*c-m*l*d+o*g*d+f*l*p-o*u*p,_=f*y*c-m*h*c+m*a*d-o*y*d-f*a*p+o*h*p,I=m*h*l-f*y*l-m*a*u+o*y*u+f*a*g-o*h*g,M=t*w+i*x+s*_+r*I;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/M;return e[0]=w*C,e[1]=(y*u*r-h*g*r-y*s*d+i*g*d+h*s*p-i*u*p)*C,e[2]=(a*g*r-y*l*r+y*s*c-i*g*c-a*s*p+i*l*p)*C,e[3]=(h*l*r-a*u*r-h*s*c+i*u*c+a*s*d-i*l*d)*C,e[4]=x*C,e[5]=(f*g*r-m*u*r+m*s*d-t*g*d-f*s*p+t*u*p)*C,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*C,e[7]=(o*u*r-f*l*r+f*s*c-t*u*c-o*s*d+t*l*d)*C,e[8]=_*C,e[9]=(m*h*r-f*y*r-m*i*d+t*y*d+f*i*p-t*h*p)*C,e[10]=(o*y*r-m*a*r+m*i*c-t*y*c-o*i*p+t*a*p)*C,e[11]=(f*a*r-o*h*r-f*i*c+t*h*c+o*i*d-t*a*d)*C,e[12]=I*C,e[13]=(f*y*s-m*h*s+m*i*u-t*y*u-f*i*g+t*h*g)*C,e[14]=(m*a*s-o*y*s-m*i*l+t*y*l+o*i*g-t*a*g)*C,e[15]=(o*h*s-f*a*s+f*i*l-t*h*l-o*i*u+t*a*u)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,h=a+a,u=r*c,d=r*f,m=r*h,y=o*f,g=o*h,p=a*h,w=l*c,x=l*f,_=l*h,I=i.x,M=i.y,C=i.z;return s[0]=(1-(y+p))*I,s[1]=(d+_)*I,s[2]=(m-x)*I,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(u+p))*M,s[6]=(g+w)*M,s[7]=0,s[8]=(m+x)*C,s[9]=(g-w)*C,s[10]=(1-(u+y))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Pr.set(s[0],s[1],s[2]).length(),o=Pr.set(s[4],s[5],s[6]).length(),a=Pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ai.copy(this);let c=1/r,f=1/o,h=1/a;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=f,Ai.elements[5]*=f,Ai.elements[6]*=f,Ai.elements[8]*=h,Ai.elements[9]*=h,Ai.elements[10]*=h,t.setFromRotationMatrix(Ai),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Fi){let l=this.elements,c=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),u=(i+s)/(i-s),d,m;if(a===Fi)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Oo)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Fi){let l=this.elements,c=1/(t-e),f=1/(i-s),h=1/(o-r),u=(t+e)*c,d=(i+s)*f,m,y;if(a===Fi)m=(o+r)*h,y=-2*h;else if(a===Oo)m=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Pr=new H,Ai=new kt,Mm=new H(0,0,0),bm=new H(1,1,1),ms=new H,Ha=new H,ci=new H,fu=new kt,uu=new jn,Hn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uu.setFromEuler(this),this.setFromQuaternion(uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sm=0,du=new H,Ir=new jn,$i=new kt,Wa=new H,Ao=new H,wm=new H,Tm=new jn,pu=new H(1,0,0),mu=new H(0,1,0),gu=new H(0,0,1),_u={type:"added"},Em={type:"removed"},Lr={type:"childadded",child:null},ch={type:"childremoved",child:null},_n=class n extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Hn,i=new jn,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new Mt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(pu,e)}rotateY(e){return this.rotateOnAxis(mu,e)}rotateZ(e){return this.rotateOnAxis(gu,e)}translateOnAxis(e,t){return du.copy(e).applyQuaternion(this.quaternion),this.position.add(du.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pu,e)}translateY(e){return this.translateOnAxis(mu,e)}translateZ(e){return this.translateOnAxis(gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Wa.copy(e):Wa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Ao,Wa,this.up):$i.lookAt(Wa,Ao,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix($i),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_u),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Em),ch.child=e,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_u),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,e,wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,Tm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};_n.DEFAULT_UP=new H(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new H,Ki=new H,hh=new H,Qi=new H,Dr=new H,Ur=new H,xu=new H,fh=new H,uh=new H,dh=new H,ph=new Gt,mh=new Gt,gh=new Gt,xs=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ci.subVectors(e,t),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ci.subVectors(s,t),Ki.subVectors(i,t),hh.subVectors(e,t);let o=Ci.dot(Ci),a=Ci.dot(Ki),l=Ci.dot(hh),c=Ki.dot(Ki),f=Ki.dot(hh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-a*f)*u,m=(o*f-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(e,t),mh.fromBufferAttribute(e,i),gh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ph,r.x),o.addScaledVector(mh,r.y),o.addScaledVector(gh,r.z),o}static isFrontFacing(e,t,i,s){return Ci.subVectors(i,t),Ki.subVectors(e,t),Ci.cross(Ki).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Ci.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Dr.subVectors(s,i),Ur.subVectors(r,i),fh.subVectors(e,i);let l=Dr.dot(fh),c=Ur.dot(fh);if(l<=0&&c<=0)return t.copy(i);uh.subVectors(e,s);let f=Dr.dot(uh),h=Ur.dot(uh);if(f>=0&&h<=f)return t.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(Dr,o);dh.subVectors(e,r);let d=Dr.dot(dh),m=Ur.dot(dh);if(m>=0&&d<=m)return t.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Ur,a);let g=f*m-d*h;if(g<=0&&h-f>=0&&d-m>=0)return xu.subVectors(r,s),a=(h-f)/(h-f+(d-m)),t.copy(s).addScaledVector(xu,a);let p=1/(g+y+u);return o=y*p,a=u*p,t.copy(i).addScaledVector(Dr,o).addScaledVector(Ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function _h(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var pt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Nt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Nt.workingColorSpace){if(e=sf(e,1),t=Tt(t,0,1),i=Tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=_h(o,r,e+1/3),this.g=_h(o,r,e),this.b=_h(o,r,e-1/3)}return Nt.toWorkingColorSpace(this,s),this}setStyle(e,t=Kt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let i=wd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=Vr(e.r),this.g=Vr(e.g),this.b=Vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return Nt.fromWorkingColorSpace(Gn.copy(this),e),Math.round(Tt(Gn.r*255,0,255))*65536+Math.round(Tt(Gn.g*255,0,255))*256+Math.round(Tt(Gn.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.fromWorkingColorSpace(Gn.copy(this),t);let i=Gn.r,s=Gn.g,r=Gn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Nt.workingColorSpace){return Nt.fromWorkingColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Kt){Nt.fromWorkingColorSpace(Gn.copy(this),e);let t=Gn.r,i=Gn.g,s=Gn.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(Xa);let i=Do(gs.h,Xa.h,t),s=Do(gs.s,Xa.s,t),r=Do(gs.l,Xa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new pt;pt.NAMES=wd;var Am=0,ns=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=Hs,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=ll,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(i.blending=this.blending),this.side!==es&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==al&&(i.blendSrc=this.blendSrc),this.blendDst!==ll&&(i.blendDst=this.blendDst),this.blendEquation!==vs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},vn=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var gn=new H,qa=new Ye,Cm=0,Cn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ph,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)qa.fromBufferAttribute(this,t),qa.applyMatrix3(e),this.setXY(t,qa.x,qa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=kr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Kn(t,this.array),i=Kn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Kn(t,this.array),i=Kn(i,this.array),s=Kn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Kn(t,this.array),i=Kn(i,this.array),s=Kn(s,this.array),r=Kn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ph&&(e.usage=this.usage),e}};var Vo=class extends Cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Go=class extends Cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Lt=class extends Cn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Rm=0,yi=new kt,xh=new _n,Nr=new H,hi=new Mi,Co=new Mi,An=new H,Mn=class n extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rf(e)?Go:Vo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Mt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,i){return yi.makeTranslation(e,t,i),this.applyMatrix4(yi),this}scale(e,t,i){return yi.makeScale(e,t,i),this.applyMatrix4(yi),this}lookAt(e){return xh.lookAt(e),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Lt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Co.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(hi.min,Co.min),hi.expandByPoint(An),An.addVectors(hi.max,Co.max),hi.expandByPoint(An)):(hi.expandByPoint(Co.min),hi.expandByPoint(Co.max))}hi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)An.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(An));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)An.fromBufferAttribute(a,c),l&&(Nr.fromBufferAttribute(e,c),An.add(Nr)),s=Math.max(s,i.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Cn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<i.count;F++)a[F]=new H,l[F]=new H;let c=new H,f=new H,h=new H,u=new Ye,d=new Ye,m=new Ye,y=new H,g=new H;function p(F,R,S){c.fromBufferAttribute(i,F),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),u.fromBufferAttribute(r,F),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,S),f.sub(c),h.sub(c),d.sub(u),m.sub(u);let k=1/(d.x*m.y-m.x*d.y);isFinite(k)&&(y.copy(f).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(k),g.copy(h).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(k),a[F].add(y),a[R].add(y),a[S].add(y),l[F].add(g),l[R].add(g),l[S].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let F=0,R=w.length;F<R;++F){let S=w[F],k=S.start,ee=S.count;for(let j=k,Z=k+ee;j<Z;j+=3)p(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let x=new H,_=new H,I=new H,M=new H;function C(F){I.fromBufferAttribute(s,F),M.copy(I);let R=a[F];x.copy(R),x.sub(I.multiplyScalar(I.dot(R))).normalize(),_.crossVectors(M,R);let k=_.dot(l[F])<0?-1:1;o.setXYZW(F,x.x,x.y,x.z,k)}for(let F=0,R=w.length;F<R;++F){let S=w[F],k=S.start,ee=S.count;for(let j=k,Z=k+ee;j<Z;j+=3)C(e.getX(j+0)),C(e.getX(j+1)),C(e.getX(j+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,f=new H,h=new H;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),y=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(f),l.add(f),c.add(f),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(a,l){let c=a.array,f=a.itemSize,h=a.normalized,u=new c.constructor(l.length*f),d=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*f;for(let p=0;p<f;p++)u[m++]=c[d++]}return new Cn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=e(u,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yu=new kt,ks=new zo,Ya=new Ms,vu=new H,Za=new H,Ja=new H,$a=new H,yh=new H,Ka=new H,Mu=new H,Qa=new H,yt=class extends _n{constructor(e=new Mn,t=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ka.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],h=r[l];f!==0&&(yh.fromBufferAttribute(h,e),o?Ka.addScaledVector(yh,f):Ka.addScaledVector(yh.sub(t),f))}t.add(Ka)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ya.copy(i.boundingSphere),Ya.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(Ya.containsPoint(ks.origin)===!1&&(ks.intersectSphere(Ya,vu)===null||ks.origin.distanceToSquared(vu)>(e.far-e.near)**2))&&(yu.copy(r).invert(),ks.copy(e.ray).applyMatrix4(yu),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],p=o[g.materialIndex],w=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=w,I=x;_<I;_+=3){let M=a.getX(_),C=a.getX(_+1),F=a.getX(_+2);s=ja(this,p,e,i,c,f,h,M,C,F),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let w=a.getX(g),x=a.getX(g+1),_=a.getX(g+2);s=ja(this,o,e,i,c,f,h,w,x,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],p=o[g.materialIndex],w=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=w,I=x;_<I;_+=3){let M=_,C=_+1,F=_+2;s=ja(this,p,e,i,c,f,h,M,C,F),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let w=g,x=g+1,_=g+2;s=ja(this,o,e,i,c,f,h,w,x,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Pm(n,e,t,i,s,r,o,a){let l;if(e.side===Pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===es,a),l===null)return null;Qa.copy(a),Qa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Qa);return c<t.near||c>t.far?null:{distance:c,point:Qa.clone(),object:n}}function ja(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Za),n.getVertexPosition(l,Ja),n.getVertexPosition(c,$a);let f=Pm(n,e,t,i,Za,Ja,$a,Mu);if(f){let h=new H;xs.getBarycoord(Mu,Za,Ja,$a,h),s&&(f.uv=xs.getInterpolatedAttribute(s,a,l,c,h,new Ye)),r&&(f.uv1=xs.getInterpolatedAttribute(r,a,l,c,h,new Ye)),o&&(f.normal=xs.getInterpolatedAttribute(o,a,l,c,h,new H),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new H,materialIndex:0};xs.getNormal(Za,Ja,$a,u.normal),f.face=u,f.barycoord=h}return f}var bs=class n extends Mn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],h=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(h,2));function m(y,g,p,w,x,_,I,M,C,F,R){let S=_/C,k=I/F,ee=_/2,j=I/2,Z=M/2,he=C+1,re=F+1,ve=0,le=0,fe=new H;for(let Se=0;Se<re;Se++){let He=Se*k-j;for(let Ke=0;Ke<he;Ke++){let Re=Ke*S-ee;fe[y]=Re*w,fe[g]=He*x,fe[p]=Z,c.push(fe.x,fe.y,fe.z),fe[y]=0,fe[g]=0,fe[p]=M>0?1:-1,f.push(fe.x,fe.y,fe.z),h.push(Ke/C),h.push(1-Se/F),ve+=1}}for(let Se=0;Se<F;Se++)for(let He=0;He<C;He++){let Ke=u+He+he*Se,Re=u+He+he*(Se+1),ce=u+(He+1)+he*(Se+1),Pe=u+(He+1)+he*Se;l.push(Ke,Re,Pe),l.push(Re,ce,Pe),le+=6}a.addGroup(d,le,R),d+=le,u+=ve}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function or(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Wn(n){let e={};for(let t=0;t<n.length;t++){let i=or(n[t]);for(let s in i)e[s]=i[s]}return e}function Im(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function of(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var Td={clone:or,merge:Wn},Lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lm,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=Im(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ho=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_s=new H,bu=new Ye,Su=new Ye,yn=class extends Ho{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,bu,Su),t.subVectors(Su,bu)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fr=-90,Br=1,Yr=class extends _n{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Fr,Br,e,t);s.layers=this.layers,this.add(s);let r=new yn(Fr,Br,e,t);r.layers=this.layers,this.add(r);let o=new yn(Fr,Br,e,t);o.layers=this.layers,this.add(o);let a=new yn(Fr,Br,e,t);a.layers=this.layers,this.add(a);let l=new yn(Fr,Br,e,t);l.layers=this.layers,this.add(l);let c=new yn(Fr,Br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,f),e.setRenderTarget(h,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Wo=class extends Rn{constructor(e,t,i,s,r,o,a,l,c,f){e=e!==void 0?e:[],t=t!==void 0?t:nr,super(e,t,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zr=class extends Bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Wo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bs(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:rs});r.uniforms.tEquirect.value=t;let o=new yt(s,r),a=t.minFilter;return t.minFilter===Pi&&(t.minFilter=fi),new Yr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},vi=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Um={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new vi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Xo=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ys=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var $r=class extends Rn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=ri,f=ri,h,u){super(null,o,a,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kr=class extends Cn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Or=new kt,wu=new kt,el=[],Tu=new Mi,Nm=new kt,Ro=new yt,Po=new Ms,is=class extends yt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Nm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Or),Tu.copy(e.boundingBox).applyMatrix4(Or),this.boundingBox.union(Tu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Or),Po.copy(e.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(Po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(i),e.ray.intersectsSphere(Po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Or),wu.multiplyMatrices(i,Or),Ro.matrixWorld=wu,Ro.raycast(e,el);for(let o=0,a=el.length;o<a;o++){let l=el[o];l.instanceId=r,l.object=this,t.push(l)}el.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new $r(new Float32Array(s*this.count),s,this.count,Yl,Ii));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vh=new H,Fm=new H,Bm=new Mt,Qn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=vh.subVectors(i,t).cross(Fm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(vh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Bm.getNormalMatrix(e),s=this.coplanarPoint(vh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zs=new Ms,tl=new H,Qr=class{constructor(e=new Qn,t=new Qn,i=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fi){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],f=s[5],h=s[6],u=s[7],d=s[8],m=s[9],y=s[10],g=s[11],p=s[12],w=s[13],x=s[14],_=s[15];if(i[0].setComponents(l-r,u-c,g-d,_-p).normalize(),i[1].setComponents(l+r,u+c,g+d,_+p).normalize(),i[2].setComponents(l+o,u+f,g+m,_+w).normalize(),i[3].setComponents(l-o,u-f,g-m,_-w).normalize(),i[4].setComponents(l-a,u-h,g-y,_-x).normalize(),t===Fi)i[5].setComponents(l+a,u+h,g+y,_+x).normalize();else if(t===Oo)i[5].setComponents(a,h,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){return zs.center.set(0,0,0),zs.radius=.7071067811865476,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(tl.x=s.normal.x>0?e.max.x:e.min.x,tl.y=s.normal.y>0?e.max.y:e.min.y,tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var On=class extends Rn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qo=class extends Rn{constructor(e,t,i,s,r,o,a,l,c,f=Gs){if(f!==Gs&&f!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Gs&&(i=Es),i===void 0&&f===Xs&&(i=sr),super(null,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ri,this.minFilter=l!==void 0?l:ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let f=i[s],u=i[s+1]-f,d=(o-f)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ye:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new H,s=[],r=[],o=[],a=new H,l=new kt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Tt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Tt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},jr=class extends di{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ye){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*f-d*h+this.aX,c=u*h+d*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pl=class extends jr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function af(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,h){let u=(o-r)/c-(a-r)/(c+f)+(a-o)/f,d=(a-o)/f-(l-o)/(f+h)+(l-a)/h;u*=f,d*=f,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var nl=new H,Mh=new af,bh=new af,Sh=new af,Zs=class extends di{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new H){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(nl.subVectors(s[0],s[1]).add(s[0]),c=nl);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(nl.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=nl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Mh.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,m,y,g),bh.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,m,y,g),Sh.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,m,y,g)}else this.curveType==="catmullrom"&&(Mh.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),bh.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),Sh.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return i.set(Mh.calc(l),bh.calc(l),Sh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Eu(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Om(n,e){let t=1-n;return t*t*e}function km(n,e){return 2*(1-n)*n*e}function zm(n,e){return n*n*e}function Uo(n,e,t,i){return Om(n,e)+km(n,t)+zm(n,i)}function Vm(n,e){let t=1-n;return t*t*t*e}function Gm(n,e){let t=1-n;return 3*t*t*n*e}function Hm(n,e){return 3*(1-n)*n*n*e}function Wm(n,e){return n*n*n*e}function No(n,e,t,i,s){return Vm(n,e)+Gm(n,t)+Hm(n,i)+Wm(n,s)}var Yo=class extends di{constructor(e=new Ye,t=new Ye,i=new Ye,s=new Ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ye){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eo=class extends di{constructor(e=new H,t=new H,i=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new H){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y),No(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zo=class extends di{constructor(e=new Ye,t=new Ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends di{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends di{constructor(e=new Ye,t=new Ye,i=new Ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ye){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Uo(e,s.x,r.x,o.x),Uo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends di{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Uo(e,s.x,r.x,o.x),Uo(e,s.y,r.y,o.y),Uo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ye){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Eu(a,l.x,c.x,f.x,h.x),Eu(a,l.y,c.y,f.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ye().fromArray(s))}return this}},Ih=Object.freeze({__proto__:null,ArcCurve:pl,CatmullRomCurve3:Zs,CubicBezierCurve:Yo,CubicBezierCurve3:eo,EllipseCurve:jr,LineCurve:Zo,LineCurve3:ml,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:gl,SplineCurve:$o}),_l=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ih[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ih[s.type]().fromJSON(s))}return this}},Ko=class extends _l{constructor(e){super(),this.type="Path",this.currentPoint=new Ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Zo(this.currentPoint.clone(),new Ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Jo(this.currentPoint.clone(),new Ye(e,t),new Ye(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Yo(this.currentPoint.clone(),new Ye(e,t),new Ye(i,s),new Ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new $o(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new jr(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qo=class n extends Mn{constructor(e=[new Ye(0,-.5),new Ye(.5,0),new Ye(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Tt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],f=1/t,h=new H,u=new Ye,d=new H,m=new H,y=new H,g=0,p=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:g=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,d.x=p*1,d.y=-g,d.z=p*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:g=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(m)}for(let w=0;w<=t;w++){let x=i+w*f*s,_=Math.sin(x),I=Math.cos(x);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*_,h.y=e[M].y,h.z=e[M].x*I,o.push(h.x,h.y,h.z),u.x=w/t,u.y=M/(e.length-1),a.push(u.x,u.y);let C=l[3*M+0]*_,F=l[3*M+1],R=l[3*M+0]*I;c.push(C,F,R)}}for(let w=0;w<t;w++)for(let x=0;x<e.length-1;x++){let _=x+w*e.length,I=_,M=_+e.length,C=_+e.length+1,F=_+1;r.push(I,M,F),r.push(C,F,M)}this.setIndex(r),this.setAttribute("position",new Lt(o,3)),this.setAttribute("uv",new Lt(a,2)),this.setAttribute("normal",new Lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Ut=class n extends Mn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],m=0,y=[],g=i/2,p=0;w(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new Lt(h,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(d,2));function w(){let _=new H,I=new H,M=0,C=(t-e)/i;for(let F=0;F<=r;F++){let R=[],S=F/r,k=S*(t-e)+e;for(let ee=0;ee<=s;ee++){let j=ee/s,Z=j*l+a,he=Math.sin(Z),re=Math.cos(Z);I.x=k*he,I.y=-S*i+g,I.z=k*re,h.push(I.x,I.y,I.z),_.set(he,C,re).normalize(),u.push(_.x,_.y,_.z),d.push(j,1-S),R.push(m++)}y.push(R)}for(let F=0;F<s;F++)for(let R=0;R<r;R++){let S=y[R][F],k=y[R+1][F],ee=y[R+1][F+1],j=y[R][F+1];(e>0||R!==0)&&(f.push(S,k,j),M+=3),(t>0||R!==r-1)&&(f.push(k,ee,j),M+=3)}c.addGroup(p,M,0),p+=M}function x(_){let I=m,M=new Ye,C=new H,F=0,R=_===!0?e:t,S=_===!0?1:-1;for(let ee=1;ee<=s;ee++)h.push(0,g*S,0),u.push(0,S,0),d.push(.5,.5),m++;let k=m;for(let ee=0;ee<=s;ee++){let Z=ee/s*l+a,he=Math.cos(Z),re=Math.sin(Z);C.x=R*re,C.y=g*S,C.z=R*he,h.push(C.x,C.y,C.z),u.push(0,S,0),M.x=he*.5+.5,M.y=re*.5*S+.5,d.push(M.x,M.y),m++}for(let ee=0;ee<s;ee++){let j=I+ee,Z=k+ee;_===!0?f.push(Z,Z+1,j):f.push(Z+1,Z,j),F+=3}c.addGroup(p,F,_===!0?1:2),p+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Js=class n extends Ut{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xl=class n extends Mn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),f(),this.setAttribute("position",new Lt(r,3)),this.setAttribute("normal",new Lt(r.slice(),3)),this.setAttribute("uv",new Lt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let x=new H,_=new H,I=new H;for(let M=0;M<t.length;M+=3)d(t[M+0],x),d(t[M+1],_),d(t[M+2],I),l(x,_,I,w)}function l(w,x,_,I){let M=I+1,C=[];for(let F=0;F<=M;F++){C[F]=[];let R=w.clone().lerp(_,F/M),S=x.clone().lerp(_,F/M),k=M-F;for(let ee=0;ee<=k;ee++)ee===0&&F===M?C[F][ee]=R:C[F][ee]=R.clone().lerp(S,ee/k)}for(let F=0;F<M;F++)for(let R=0;R<2*(M-F)-1;R++){let S=Math.floor(R/2);R%2===0?(u(C[F][S+1]),u(C[F+1][S]),u(C[F][S])):(u(C[F][S+1]),u(C[F+1][S+1]),u(C[F+1][S]))}}function c(w){let x=new H;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(w),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function f(){let w=new H;for(let x=0;x<r.length;x+=3){w.x=r[x+0],w.y=r[x+1],w.z=r[x+2];let _=g(w)/2/Math.PI+.5,I=p(w)/Math.PI+.5;o.push(_,1-I)}m(),h()}function h(){for(let w=0;w<o.length;w+=6){let x=o[w+0],_=o[w+2],I=o[w+4],M=Math.max(x,_,I),C=Math.min(x,_,I);M>.9&&C<.1&&(x<.2&&(o[w+0]+=1),_<.2&&(o[w+2]+=1),I<.2&&(o[w+4]+=1))}}function u(w){r.push(w.x,w.y,w.z)}function d(w,x){let _=w*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function m(){let w=new H,x=new H,_=new H,I=new H,M=new Ye,C=new Ye,F=new Ye;for(let R=0,S=0;R<r.length;R+=9,S+=6){w.set(r[R+0],r[R+1],r[R+2]),x.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),M.set(o[S+0],o[S+1]),C.set(o[S+2],o[S+3]),F.set(o[S+4],o[S+5]),I.copy(w).add(x).add(_).divideScalar(3);let k=g(I);y(M,S+0,w,k),y(C,S+2,x,k),y(F,S+4,_,k)}}function y(w,x,_,I){I<0&&w.x===1&&(o[x]=w.x-1),_.x===0&&_.z===0&&(o[x]=I/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var $s=class extends Ko{constructor(e){super(e),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ko().fromJSON(s))}return this}},Lh=class{static triangulate(e,t,i=2){let s=t&&t.length,r=s?t[0]*i:e.length,o=Ed(e,0,r,i,!0),a=[];if(!o||o.next===o.prev)return a;let l,c,f,h,u,d,m;if(s&&(o=Jm(e,t,o,i)),e.length>80*i){l=f=e[0],c=h=e[1];for(let y=i;y<r;y+=i)u=e[y],d=e[y+1],u<l&&(l=u),d<c&&(c=d),u>f&&(f=u),d>h&&(h=d);m=Math.max(f-l,h-c),m=m!==0?32767/m:0}return jo(o,a,i,l,c,m,0),a}};function Ed(n,e,t,i,s){let r,o;if(s===o0(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Au(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Au(r,n[r],n[r+1],o);return o&&wc(o,o.next)&&(ta(o),o=o.next),o}function Ks(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(wc(t,t.next)||on(t.prev,t,t.next)===0)){if(ta(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function jo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&e0(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?qm(n,i,s,r):Xm(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),ta(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Ym(Ks(n),e,t),jo(n,e,t,i,s,r,2)):o===2&&Zm(n,e,t,i,s,r):jo(Ks(n),e,t,i,s,r,1);break}}}function Xm(n){let e=n.prev,t=n,i=n.next;if(on(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,f=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=f&&m.x<=u&&m.y>=h&&m.y<=d&&zr(s,a,r,l,o,c,m.x,m.y)&&on(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qm(n,e,t,i){let s=n.prev,r=n,o=n.next;if(on(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,h=r.y,u=o.y,d=a<l?a<c?a:c:l<c?l:c,m=f<h?f<u?f:u:h<u?h:u,y=a>l?a>c?a:c:l>c?l:c,g=f>h?f>u?f:u:h>u?h:u,p=Dh(d,m,e,t,i),w=Dh(y,g,e,t,i),x=n.prevZ,_=n.nextZ;for(;x&&x.z>=p&&_&&_.z<=w;){if(x.x>=d&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&zr(a,f,l,h,c,u,x.x,x.y)&&on(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&zr(a,f,l,h,c,u,_.x,_.y)&&on(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&zr(a,f,l,h,c,u,x.x,x.y)&&on(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=w;){if(_.x>=d&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&zr(a,f,l,h,c,u,_.x,_.y)&&on(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ym(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!wc(s,r)&&Ad(s,i,i.next,r)&&ea(s,r)&&ea(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),ta(i),ta(i.next),i=n=r),i=i.next}while(i!==n);return Ks(i)}function Zm(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&i0(o,a)){let l=Cd(o,a);o=Ks(o,o.next),l=Ks(l,l.next),jo(o,e,t,i,s,r,0),jo(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Jm(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Ed(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(n0(c));for(s.sort($m),r=0;r<s.length;r++)t=Km(s[r],t);return t}function $m(n,e){return n.x-e.x}function Km(n,e){let t=Qm(n,e);if(!t)return e;let i=Cd(t,n);return Ks(i,i.next),Ks(t,t.next)}function Qm(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let u=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>i&&(i=u,s=t.x<t.next.x?t:t.next,u===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,f=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&zr(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),ea(t,n)&&(h<f||h===f&&(t.x>s.x||t.x===s.x&&jm(s,t)))&&(s=t,f=h)),t=t.next;while(t!==a);return s}function jm(n,e){return on(n.prev,n,e.prev)<0&&on(e.next,n,n.next)<0}function e0(n,e,t,i){let s=n;do s.z===0&&(s.z=Dh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,t0(s)}function t0(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function Dh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function n0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function zr(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function i0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!s0(n,e)&&(ea(n,e)&&ea(e,n)&&r0(n,e)&&(on(n.prev,n,e.prev)||on(n,e.prev,e))||wc(n,e)&&on(n.prev,n,n.next)>0&&on(e.prev,e,e.next)>0)}function on(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function wc(n,e){return n.x===e.x&&n.y===e.y}function Ad(n,e,t,i){let s=sl(on(n,e,t)),r=sl(on(n,e,i)),o=sl(on(t,i,n)),a=sl(on(t,i,e));return!!(s!==r&&o!==a||s===0&&il(n,t,e)||r===0&&il(n,i,e)||o===0&&il(t,n,i)||a===0&&il(t,e,i))}function il(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function sl(n){return n>0?1:n<0?-1:0}function s0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ad(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ea(n,e){return on(n.prev,n,n.next)<0?on(n,e,n.next)>=0&&on(n,n.prev,e)>=0:on(n,e,n.prev)<0||on(n,n.next,e)<0}function r0(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Cd(n,e){let t=new Uh(n.i,n.x,n.y),i=new Uh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Au(n,e,t,i){let s=new Uh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ta(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Uh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function o0(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Gr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Cu(e),Ru(i,e);let o=e.length;t.forEach(Cu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Ru(i,t[l]);let a=Lh.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Cu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ru(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var to=class n extends Mn{constructor(e=new $s([new Ye(.5,.5),new Ye(-.5,.5),new Ye(-.5,-.5),new Ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Lt(s,3)),this.setAttribute("uv",new Lt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:a0,x,_=!1,I,M,C,F;p&&(x=p.getSpacedPoints(f),_=!0,u=!1,I=p.computeFrenetFrames(f,!1),M=new H,C=new H,F=new H),u||(g=0,d=0,m=0,y=0);let R=a.extractPoints(c),S=R.shape,k=R.holes;if(!Gr.isClockWise(S)){S=S.reverse();for(let Ee=0,we=k.length;Ee<we;Ee++){let N=k[Ee];Gr.isClockWise(N)&&(k[Ee]=N.reverse())}}let j=Gr.triangulateShape(S,k),Z=S;for(let Ee=0,we=k.length;Ee<we;Ee++){let N=k[Ee];S=S.concat(N)}function he(Ee,we,N){return we||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ee.clone().addScaledVector(we,N)}let re=S.length,ve=j.length;function le(Ee,we,N){let Ne,A,O,z=Ee.x-we.x,Q=Ee.y-we.y,X=N.x-Ee.x,E=N.y-Ee.y,T=z*z+Q*Q,v=z*E-Q*X;if(Math.abs(v)>Number.EPSILON){let D=Math.sqrt(T),V=Math.sqrt(X*X+E*E),U=we.x-Q/D,J=we.y+z/D,te=N.x-E/V,K=N.y+X/V,me=((te-U)*E-(K-J)*X)/(z*E-Q*X);Ne=U+z*me-Ee.x,A=J+Q*me-Ee.y;let ne=Ne*Ne+A*A;if(ne<=2)return new Ye(Ne,A);O=Math.sqrt(ne/2)}else{let D=!1;z>Number.EPSILON?X>Number.EPSILON&&(D=!0):z<-Number.EPSILON?X<-Number.EPSILON&&(D=!0):Math.sign(Q)===Math.sign(E)&&(D=!0),D?(Ne=-Q,A=z,O=Math.sqrt(T)):(Ne=z,A=Q,O=Math.sqrt(T/2))}return new Ye(Ne/O,A/O)}let fe=[];for(let Ee=0,we=Z.length,N=we-1,Ne=Ee+1;Ee<we;Ee++,N++,Ne++)N===we&&(N=0),Ne===we&&(Ne=0),fe[Ee]=le(Z[Ee],Z[N],Z[Ne]);let Se=[],He,Ke=fe.concat();for(let Ee=0,we=k.length;Ee<we;Ee++){let N=k[Ee];He=[];for(let Ne=0,A=N.length,O=A-1,z=Ne+1;Ne<A;Ne++,O++,z++)O===A&&(O=0),z===A&&(z=0),He[Ne]=le(N[Ne],N[O],N[z]);Se.push(He),Ke=Ke.concat(He)}for(let Ee=0;Ee<g;Ee++){let we=Ee/g,N=d*Math.cos(we*Math.PI/2),Ne=m*Math.sin(we*Math.PI/2)+y;for(let A=0,O=Z.length;A<O;A++){let z=he(Z[A],fe[A],Ne);Oe(z.x,z.y,-N)}for(let A=0,O=k.length;A<O;A++){let z=k[A];He=Se[A];for(let Q=0,X=z.length;Q<X;Q++){let E=he(z[Q],He[Q],Ne);Oe(E.x,E.y,-N)}}}let Re=m+y;for(let Ee=0;Ee<re;Ee++){let we=u?he(S[Ee],Ke[Ee],Re):S[Ee];_?(C.copy(I.normals[0]).multiplyScalar(we.x),M.copy(I.binormals[0]).multiplyScalar(we.y),F.copy(x[0]).add(C).add(M),Oe(F.x,F.y,F.z)):Oe(we.x,we.y,0)}for(let Ee=1;Ee<=f;Ee++)for(let we=0;we<re;we++){let N=u?he(S[we],Ke[we],Re):S[we];_?(C.copy(I.normals[Ee]).multiplyScalar(N.x),M.copy(I.binormals[Ee]).multiplyScalar(N.y),F.copy(x[Ee]).add(C).add(M),Oe(F.x,F.y,F.z)):Oe(N.x,N.y,h/f*Ee)}for(let Ee=g-1;Ee>=0;Ee--){let we=Ee/g,N=d*Math.cos(we*Math.PI/2),Ne=m*Math.sin(we*Math.PI/2)+y;for(let A=0,O=Z.length;A<O;A++){let z=he(Z[A],fe[A],Ne);Oe(z.x,z.y,h+N)}for(let A=0,O=k.length;A<O;A++){let z=k[A];He=Se[A];for(let Q=0,X=z.length;Q<X;Q++){let E=he(z[Q],He[Q],Ne);_?Oe(E.x,E.y+x[f-1].y,x[f-1].x+N):Oe(E.x,E.y,h+N)}}}ce(),Pe();function ce(){let Ee=s.length/3;if(u){let we=0,N=re*we;for(let Ne=0;Ne<ve;Ne++){let A=j[Ne];$e(A[2]+N,A[1]+N,A[0]+N)}we=f+g*2,N=re*we;for(let Ne=0;Ne<ve;Ne++){let A=j[Ne];$e(A[0]+N,A[1]+N,A[2]+N)}}else{for(let we=0;we<ve;we++){let N=j[we];$e(N[2],N[1],N[0])}for(let we=0;we<ve;we++){let N=j[we];$e(N[0]+re*f,N[1]+re*f,N[2]+re*f)}}i.addGroup(Ee,s.length/3-Ee,0)}function Pe(){let Ee=s.length/3,we=0;Qe(Z,we),we+=Z.length;for(let N=0,Ne=k.length;N<Ne;N++){let A=k[N];Qe(A,we),we+=A.length}i.addGroup(Ee,s.length/3-Ee,1)}function Qe(Ee,we){let N=Ee.length;for(;--N>=0;){let Ne=N,A=N-1;A<0&&(A=Ee.length-1);for(let O=0,z=f+g*2;O<z;O++){let Q=re*O,X=re*(O+1),E=we+Ne+Q,T=we+A+Q,v=we+A+X,D=we+Ne+X;rt(E,T,v,D)}}}function Oe(Ee,we,N){l.push(Ee),l.push(we),l.push(N)}function $e(Ee,we,N){nt(Ee),nt(we),nt(N);let Ne=s.length/3,A=w.generateTopUV(i,s,Ne-3,Ne-2,Ne-1);Xe(A[0]),Xe(A[1]),Xe(A[2])}function rt(Ee,we,N,Ne){nt(Ee),nt(we),nt(Ne),nt(we),nt(N),nt(Ne);let A=s.length/3,O=w.generateSideWallUV(i,s,A-6,A-3,A-2,A-1);Xe(O[0]),Xe(O[1]),Xe(O[3]),Xe(O[1]),Xe(O[2]),Xe(O[3])}function nt(Ee){s.push(l[Ee*3+0]),s.push(l[Ee*3+1]),s.push(l[Ee*3+2])}function Xe(Ee){r.push(Ee.x),r.push(Ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return l0(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ih[s.type]().fromJSON(s)),new n(i,e.options)}},a0={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new Ye(r,o),new Ye(a,l),new Ye(c,f)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],h=e[i*3+2],u=e[s*3],d=e[s*3+1],m=e[s*3+2],y=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new Ye(o,1-l),new Ye(c,1-h),new Ye(u,1-m),new Ye(y,1-p)]:[new Ye(a,1-l),new Ye(f,1-h),new Ye(d,1-m),new Ye(g,1-p)]}};function l0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var no=class n extends xl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Qt=class n extends Mn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,h=e/a,u=t/l,d=[],m=[],y=[],g=[];for(let p=0;p<f;p++){let w=p*u-o;for(let x=0;x<c;x++){let _=x*h-r;m.push(_,-w,0),y.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let x=w+c*p,_=w+c*(p+1),I=w+1+c*(p+1),M=w+1+c*p;d.push(x,_,M),d.push(_,I,M)}this.setIndex(d),this.setAttribute("position",new Lt(m,3)),this.setAttribute("normal",new Lt(y,3)),this.setAttribute("uv",new Lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var bn=class n extends Mn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,f=[],h=new H,u=new H,d=[],m=[],y=[],g=[];for(let p=0;p<=i;p++){let w=[],x=p/i,_=0;p===0&&o===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let I=0;I<=t;I++){let M=I/t;h.x=-e*Math.cos(s+M*r)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(s+M*r)*Math.sin(o+x*a),m.push(h.x,h.y,h.z),u.copy(h).normalize(),y.push(u.x,u.y,u.z),g.push(M+_,1-x),w.push(c++)}f.push(w)}for(let p=0;p<i;p++)for(let w=0;w<t;w++){let x=f[p][w+1],_=f[p][w],I=f[p+1][w],M=f[p+1][w+1];(p!==0||o>0)&&d.push(x,_,M),(p!==i-1||l<Math.PI)&&d.push(_,I,M)}this.setIndex(d),this.setAttribute("position",new Lt(m,3)),this.setAttribute("normal",new Lt(y,3)),this.setAttribute("uv",new Lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pi=class n extends Mn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],f=new H,h=new H,u=new H;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let y=m/s*r,g=d/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(y),h.y=(e+t*Math.cos(g))*Math.sin(y),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),u.subVectors(h,f).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let y=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,w=(s+1)*d+m;o.push(y,g,w),o.push(g,p,w)}this.setIndex(o),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(l,3)),this.setAttribute("uv",new Lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ss=class extends ns{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new pt(16777215),this.specular=new pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sc,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Zt=class extends ns{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sc,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yl=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function c0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Qs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ml=class extends Qs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ah:r=e,a=2*t-i;break;case Ch:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ah:o=e,l=2*i-t;break;case Ch:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),y=m*m,g=y*m,p=-u*g+2*u*y-u*m,w=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,x=(-1-d)*g+(1.5+d)*y+.5*m,_=d*g-d*y;for(let I=0;I!==a;++I)r[I]=p*o[f+I]+w*o[c+I]+x*o[l+I]+_*o[h+I];return r}},bl=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=(i-t)/(s-t),h=1-f;for(let u=0;u!==a;++u)r[u]=o[c+u]*h+o[l+u]*f;return r}},Sl=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rl(t,this.TimeBufferType),this.values=rl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:rl(e.times,Array),values:rl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ml(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fo:t=this.InterpolantFactoryMethodDiscrete;break;case hl:t=this.InterpolantFactoryMethodLinear;break;case ol:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fo;case this.InterpolantFactoryMethodLinear:return hl;case this.InterpolantFactoryMethodSmooth:return ol}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&c0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ol,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],f=e[a+1];if(c!==f&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,u=h-i,d=h+i;for(let m=0;m!==i;++m){let y=t[h+m];if(y!==t[u+m]||y!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,u=o*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=hl;var ws=class extends bi{constructor(e,t,i){super(e,t,i)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Fo;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends bi{};wl.prototype.ValueTypeName="color";var Tl=class extends bi{};Tl.prototype.ValueTypeName="number";var El=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let f=c+a;c!==f;c+=4)jn.slerpFlat(r,0,o,c-a,o,c,l);return r}},na=class extends bi{InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends bi{constructor(e,t,i){super(e,t,i)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Fo;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends bi{};Al.prototype.ValueTypeName="vector";var Nh={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Cl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null}}},Rd=new Cl,io=class{constructor(e){this.manager=e!==void 0?e:Rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};io.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rl=class extends io{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Nh.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Wr("img");function l(){f(),Nh.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){f(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var ia=class extends io{constructor(e){super(e)}load(e,t,i,s){let r=new Rn,o=new Rl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},so=class extends _n{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},js=class extends so{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},wh=new kt,Pu=new H,Iu=new H,Pl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Pu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pu),Iu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Iu),t.updateMatrixWorld(),wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Lu=new kt,Io=new H,Th=new H,Fh=class extends Pl{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ye(4,2),this._viewportCount=6,this._viewports=[new Gt(2,1,1,1),new Gt(0,1,1,1),new Gt(3,1,1,1),new Gt(1,1,1,1),new Gt(3,0,1,1),new Gt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Io.setFromMatrixPosition(e.matrixWorld),i.position.copy(Io),Th.copy(i.position),Th.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Th),i.updateMatrixWorld(),s.makeTranslation(-Io.x,-Io.y,-Io.z),Lu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lu)}},er=class extends so{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},sa=class extends Ho{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bh=class extends Pl{constructor(){super(new sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tr=class extends so{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Il=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var lf="\\[\\]\\.:\\/",h0=new RegExp("["+lf+"]","g"),cf="[^"+lf+"]",f0="[^"+lf.replace("\\.","")+"]",u0=/((?:WC+[\/:])*)/.source.replace("WC",cf),d0=/(WCOD+)?/.source.replace("WCOD",f0),p0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cf),m0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cf),g0=new RegExp("^"+u0+d0+p0+m0+"$"),_0=["material","materials","bones","map"],Oh=class{constructor(e,t,i){let s=i||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},$t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(h0,"")}static parseTrackName(e){let t=g0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);_0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=Oh;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l3=new Float32Array(1);var Du=new kt,ss=class{constructor(e,t,i=0,s=1/0){this.ray=new zo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Du.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Du),this}intersectObject(e,t=!0,i=[]){return kh(e,this,i,t),i.sort(Uu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)kh(e[s],this,i,t);return i.sort(Uu),i}};function Uu(n,e){return n.distance-e.distance}function kh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)kh(r[o],e,t,!0)}}function hf(n,e,t,i){let s=x0(i);switch(t){case Zh:return n*e;case $h:return n*e;case Kh:return n*e*2;case Yl:return n*e/s.components*s.byteLength;case Zl:return n*e/s.components*s.byteLength;case Qh:return n*e*2/s.components*s.byteLength;case Jl:return n*e*2/s.components*s.byteLength;case Jh:return n*e*3/s.components*s.byteLength;case Si:return n*e*4/s.components*s.byteLength;case $l:return n*e*4/s.components*s.byteLength;case ca:case ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fa:case ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ql:case ec:return Math.max(n,16)*Math.max(e,8)/4;case Kl:case jl:return Math.max(n,8)*Math.max(e,8)/2;case tc:case nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case fc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case da:case xc:case yc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jh:case vc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Mc:case bc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function x0(n){switch(n){case ki:case Xh:return{byteLength:1,components:1};case ro:case qh:case oo:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case Es:case Wl:case Ii:return{byteLength:4,components:1};case Yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function jd(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function T0(n){let e=new WeakMap;function t(a,l){let c=a.array,f=a.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let f=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,f);else{h.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<h.length;d++){let m=h[u],y=h[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++u,h[u]=y)}h.length=u+1;for(let d=0,m=h.length;d<m;d++){let y=h[d];n.bufferSubData(c,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var E0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A0=`#ifdef USE_ALPHAHASH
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
#endif`,C0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L0=`#ifdef USE_AOMAP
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
#endif`,D0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U0=`#ifdef USE_BATCHING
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
#endif`,N0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k0=`#ifdef USE_IRIDESCENCE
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
#endif`,z0=`#ifdef USE_BUMPMAP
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
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,J0=`#define PI 3.141592653589793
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
} // validated`,$0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,K0=`vec3 transformedNormal = objectNormal;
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
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n1="gl_FragColor = linearToOutputTexel( gl_FragColor );",i1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d1=`#ifdef USE_GRADIENTMAP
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
}`,p1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_1=`uniform bool receiveShadow;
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
#endif`,x1=`#ifdef USE_ENVMAP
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
#endif`,y1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S1=`PhysicalMaterial material;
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
#endif`,w1=`struct PhysicalMaterial {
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
}`,T1=`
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
#endif`,E1=`#if defined( RE_IndirectDiffuse )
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
#endif`,A1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N1=`#if defined( USE_POINTS_UV )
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
#endif`,F1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V1=`#ifdef USE_MORPHTARGETS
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
#endif`,G1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Z1=`#ifdef USE_NORMALMAP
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
#endif`,J1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hg=`float getShadowMask() {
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
}`,fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`#include <common>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
}`,Dg=`#define DISTANCE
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
}`,Ug=`#define DISTANCE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`uniform float scale;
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
}`,Og=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,Vg=`#define LAMBERT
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
}`,Gg=`#define LAMBERT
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
}`,Hg=`#define MATCAP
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define NORMAL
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
}`,qg=`#define NORMAL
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
}`,Yg=`#define PHONG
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
}`,Zg=`#define PHONG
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
}`,Jg=`#define STANDARD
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
}`,$g=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,Qg=`#define TOON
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
}`,jg=`uniform float size;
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
}`,e2=`uniform vec3 diffuse;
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
}`,t2=`#include <common>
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
}`,n2=`uniform vec3 color;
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
}`,i2=`uniform float rotation;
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
}`,s2=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:E0,alphahash_pars_fragment:A0,alphamap_fragment:C0,alphamap_pars_fragment:R0,alphatest_fragment:P0,alphatest_pars_fragment:I0,aomap_fragment:L0,aomap_pars_fragment:D0,batching_pars_vertex:U0,batching_vertex:N0,begin_vertex:F0,beginnormal_vertex:B0,bsdfs:O0,iridescence_fragment:k0,bumpmap_pars_fragment:z0,clipping_planes_fragment:V0,clipping_planes_pars_fragment:G0,clipping_planes_pars_vertex:H0,clipping_planes_vertex:W0,color_fragment:X0,color_pars_fragment:q0,color_pars_vertex:Y0,color_vertex:Z0,common:J0,cube_uv_reflection_fragment:$0,defaultnormal_vertex:K0,displacementmap_pars_vertex:Q0,displacementmap_vertex:j0,emissivemap_fragment:e1,emissivemap_pars_fragment:t1,colorspace_fragment:n1,colorspace_pars_fragment:i1,envmap_fragment:s1,envmap_common_pars_fragment:r1,envmap_pars_fragment:o1,envmap_pars_vertex:a1,envmap_physical_pars_fragment:x1,envmap_vertex:l1,fog_vertex:c1,fog_pars_vertex:h1,fog_fragment:f1,fog_pars_fragment:u1,gradientmap_pars_fragment:d1,lightmap_pars_fragment:p1,lights_lambert_fragment:m1,lights_lambert_pars_fragment:g1,lights_pars_begin:_1,lights_toon_fragment:y1,lights_toon_pars_fragment:v1,lights_phong_fragment:M1,lights_phong_pars_fragment:b1,lights_physical_fragment:S1,lights_physical_pars_fragment:w1,lights_fragment_begin:T1,lights_fragment_maps:E1,lights_fragment_end:A1,logdepthbuf_fragment:C1,logdepthbuf_pars_fragment:R1,logdepthbuf_pars_vertex:P1,logdepthbuf_vertex:I1,map_fragment:L1,map_pars_fragment:D1,map_particle_fragment:U1,map_particle_pars_fragment:N1,metalnessmap_fragment:F1,metalnessmap_pars_fragment:B1,morphinstance_vertex:O1,morphcolor_vertex:k1,morphnormal_vertex:z1,morphtarget_pars_vertex:V1,morphtarget_vertex:G1,normal_fragment_begin:H1,normal_fragment_maps:W1,normal_pars_fragment:X1,normal_pars_vertex:q1,normal_vertex:Y1,normalmap_pars_fragment:Z1,clearcoat_normal_fragment_begin:J1,clearcoat_normal_fragment_maps:$1,clearcoat_pars_fragment:K1,iridescence_pars_fragment:Q1,opaque_fragment:j1,packing:eg,premultiplied_alpha_fragment:tg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:ag,shadowmap_pars_vertex:lg,shadowmap_vertex:cg,shadowmask_pars_fragment:hg,skinbase_vertex:fg,skinning_pars_vertex:ug,skinning_vertex:dg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:_g,tonemapping_pars_fragment:xg,transmission_fragment:yg,transmission_pars_fragment:vg,uv_pars_fragment:Mg,uv_pars_vertex:bg,uv_vertex:Sg,worldpos_vertex:wg,background_vert:Tg,background_frag:Eg,backgroundCube_vert:Ag,backgroundCube_frag:Cg,cube_vert:Rg,cube_frag:Pg,depth_vert:Ig,depth_frag:Lg,distanceRGBA_vert:Dg,distanceRGBA_frag:Ug,equirect_vert:Ng,equirect_frag:Fg,linedashed_vert:Bg,linedashed_frag:Og,meshbasic_vert:kg,meshbasic_frag:zg,meshlambert_vert:Vg,meshlambert_frag:Gg,meshmatcap_vert:Hg,meshmatcap_frag:Wg,meshnormal_vert:Xg,meshnormal_frag:qg,meshphong_vert:Yg,meshphong_frag:Zg,meshphysical_vert:Jg,meshphysical_frag:$g,meshtoon_vert:Kg,meshtoon_frag:Qg,points_vert:jg,points_frag:e2,shadow_vert:t2,shadow_frag:n2,sprite_vert:i2,sprite_frag:s2},et={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},zi={basic:{uniforms:Wn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Wn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new pt(0)}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Wn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Wn([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Wn([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new pt(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Wn([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Wn([et.points,et.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Wn([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Wn([et.common,et.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Wn([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Wn([et.sprite,et.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distanceRGBA:{uniforms:Wn([et.common,et.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distanceRGBA_vert,fragmentShader:wt.distanceRGBA_frag},shadow:{uniforms:Wn([et.lights,et.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};zi.physical={uniforms:Wn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var Tc={r:0,b:0,g:0},ar=new Hn,r2=new kt;function o2(n,e,t,i,s,r,o){let a=new pt(0),l=r===!0?0:1,c,f,h=null,u=0,d=null;function m(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function y(x){let _=!1,I=m(x);I===null?p(a,l):I&&I.isColor&&(p(I,1),_=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,_){let I=m(_);I&&(I.isCubeTexture||I.mapping===aa)?(f===void 0&&(f=new yt(new bs(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:or(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(M,C,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),ar.copy(_.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),f.material.uniforms.envMap.value=I,f.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(r2.makeRotationFromEuler(ar)),f.material.toneMapped=Nt.getTransfer(I.colorSpace)!==Ht,(h!==I||u!==I.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,h=I,u=I.version,d=n.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new yt(new Qt(2,2),new ui({name:"BackgroundMaterial",uniforms:or(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Nt.getTransfer(I.colorSpace)!==Ht,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(h!==I||u!==I.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=I,u=I.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,_){x.getRGB(Tc,of(n)),i.buffers.color.setClear(Tc.r,Tc.g,Tc.b,_,o)}function w(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:y,addToRenderList:g,dispose:w}}function a2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(S,k,ee,j,Z){let he=!1,re=h(j,ee,k);r!==re&&(r=re,c(r.object)),he=d(S,j,ee,Z),he&&m(S,j,ee,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(he||o)&&(o=!1,_(S,k,ee,j),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function f(S){return n.deleteVertexArray(S)}function h(S,k,ee){let j=ee.wireframe===!0,Z=i[S.id];Z===void 0&&(Z={},i[S.id]=Z);let he=Z[k.id];he===void 0&&(he={},Z[k.id]=he);let re=he[j];return re===void 0&&(re=u(l()),he[j]=re),re}function u(S){let k=[],ee=[],j=[];for(let Z=0;Z<t;Z++)k[Z]=0,ee[Z]=0,j[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:ee,attributeDivisors:j,object:S,attributes:{},index:null}}function d(S,k,ee,j){let Z=r.attributes,he=k.attributes,re=0,ve=ee.getAttributes();for(let le in ve)if(ve[le].location>=0){let Se=Z[le],He=he[le];if(He===void 0&&(le==="instanceMatrix"&&S.instanceMatrix&&(He=S.instanceMatrix),le==="instanceColor"&&S.instanceColor&&(He=S.instanceColor)),Se===void 0||Se.attribute!==He||He&&Se.data!==He.data)return!0;re++}return r.attributesNum!==re||r.index!==j}function m(S,k,ee,j){let Z={},he=k.attributes,re=0,ve=ee.getAttributes();for(let le in ve)if(ve[le].location>=0){let Se=he[le];Se===void 0&&(le==="instanceMatrix"&&S.instanceMatrix&&(Se=S.instanceMatrix),le==="instanceColor"&&S.instanceColor&&(Se=S.instanceColor));let He={};He.attribute=Se,Se&&Se.data&&(He.data=Se.data),Z[le]=He,re++}r.attributes=Z,r.attributesNum=re,r.index=j}function y(){let S=r.newAttributes;for(let k=0,ee=S.length;k<ee;k++)S[k]=0}function g(S){p(S,0)}function p(S,k){let ee=r.newAttributes,j=r.enabledAttributes,Z=r.attributeDivisors;ee[S]=1,j[S]===0&&(n.enableVertexAttribArray(S),j[S]=1),Z[S]!==k&&(n.vertexAttribDivisor(S,k),Z[S]=k)}function w(){let S=r.newAttributes,k=r.enabledAttributes;for(let ee=0,j=k.length;ee<j;ee++)k[ee]!==S[ee]&&(n.disableVertexAttribArray(ee),k[ee]=0)}function x(S,k,ee,j,Z,he,re){re===!0?n.vertexAttribIPointer(S,k,ee,Z,he):n.vertexAttribPointer(S,k,ee,j,Z,he)}function _(S,k,ee,j){y();let Z=j.attributes,he=ee.getAttributes(),re=k.defaultAttributeValues;for(let ve in he){let le=he[ve];if(le.location>=0){let fe=Z[ve];if(fe===void 0&&(ve==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),ve==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor)),fe!==void 0){let Se=fe.normalized,He=fe.itemSize,Ke=e.get(fe);if(Ke===void 0)continue;let Re=Ke.buffer,ce=Ke.type,Pe=Ke.bytesPerElement,Qe=ce===n.INT||ce===n.UNSIGNED_INT||fe.gpuType===Wl;if(fe.isInterleavedBufferAttribute){let Oe=fe.data,$e=Oe.stride,rt=fe.offset;if(Oe.isInstancedInterleavedBuffer){for(let nt=0;nt<le.locationSize;nt++)p(le.location+nt,Oe.meshPerAttribute);S.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Oe.meshPerAttribute*Oe.count)}else for(let nt=0;nt<le.locationSize;nt++)g(le.location+nt);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let nt=0;nt<le.locationSize;nt++)x(le.location+nt,He/le.locationSize,ce,Se,$e*Pe,(rt+He/le.locationSize*nt)*Pe,Qe)}else{if(fe.isInstancedBufferAttribute){for(let Oe=0;Oe<le.locationSize;Oe++)p(le.location+Oe,fe.meshPerAttribute);S.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Oe=0;Oe<le.locationSize;Oe++)g(le.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let Oe=0;Oe<le.locationSize;Oe++)x(le.location+Oe,He/le.locationSize,ce,Se,He*Pe,He/le.locationSize*Oe*Pe,Qe)}}else if(re!==void 0){let Se=re[ve];if(Se!==void 0)switch(Se.length){case 2:n.vertexAttrib2fv(le.location,Se);break;case 3:n.vertexAttrib3fv(le.location,Se);break;case 4:n.vertexAttrib4fv(le.location,Se);break;default:n.vertexAttrib1fv(le.location,Se)}}}}w()}function I(){F();for(let S in i){let k=i[S];for(let ee in k){let j=k[ee];for(let Z in j)f(j[Z].object),delete j[Z];delete k[ee]}delete i[S]}}function M(S){if(i[S.id]===void 0)return;let k=i[S.id];for(let ee in k){let j=k[ee];for(let Z in j)f(j[Z].object),delete j[Z];delete k[ee]}delete i[S.id]}function C(S){for(let k in i){let ee=i[k];if(ee[S.id]===void 0)continue;let j=ee[S.id];for(let Z in j)f(j[Z].object),delete j[Z];delete ee[S.id]}}function F(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:R,dispose:I,releaseStatesOfGeometry:M,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:g,disableUnusedAttributes:w}}function l2(n,e,t){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function o(c,f,h){h!==0&&(n.drawArraysInstanced(i,c,f,h),t.update(f,i,h))}function a(c,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let d=0;for(let m=0;m<h;m++)d+=f[m];t.update(d,i,1)}function l(c,f,h,u){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],f[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,h);let m=0;for(let y=0;y<h;y++)m+=f[y]*u[y];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function c2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Si&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let F=C===oo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ki&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ii&&!F)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:I,maxSamples:M}}function h2(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Qn,a=new Mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,d){let m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?f(null):c();else{let w=r?0:i,x=w*4,_=p.clippingState||null;l.value=_,_=f(m,u,x,d);for(let I=0;I!==x;++I)_[I]=t[I];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,d,m){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let p=d+y*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,_=d;x!==y;++x,_+=4)o.copy(h[x]).applyMatrix4(w,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function f2(n){let e=new WeakMap;function t(o,a){return a===Vl?o.mapping=nr:a===Gl&&(o.mapping=ir),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Vl||a===Gl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Zr(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var lo=4,Pd=[.125,.215,.35,.446,.526,.582],hr=20,ff=new sa,Id=new pt,uf=null,df=0,pf=0,mf=!1,cr=(1+Math.sqrt(5))/2,ao=1/cr,Ld=[new H(-cr,ao,0),new H(cr,ao,0),new H(-ao,0,cr),new H(ao,0,cr),new H(0,cr,-ao),new H(0,cr,ao),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],u2=new H,Cc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=u2}=r;uf=this._renderer.getRenderTarget(),df=this._renderer.getActiveCubeFace(),pf=this._renderer.getActiveMipmapLevel(),mf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uf,df,pf),this._renderer.xr.enabled=mf,e.scissorTest=!1,Ec(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===nr||e.mapping===ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uf=this._renderer.getRenderTarget(),df=this._renderer.getActiveCubeFace(),pf=this._renderer.getActiveMipmapLevel(),mf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:oo,format:Si,colorSpace:qs,depthBuffer:!1},s=Dd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d2(r)),this._blurMaterial=p2(r,e,t)}return s}_compileMaterial(e){let t=new yt(this._lodPlanes[0],e);this._renderer.compile(t,ff)}_sceneToCubeUV(e,t,i,s,r){let l=new yn(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Id),h.toneMapping=os,h.autoClear=!1;let m=new vn({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),y=new yt(new bs,m),g=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,g=!0):(m.color.copy(Id),g=!0);for(let w=0;w<6;w++){let x=w%3;x===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[w],r.y,r.z)):x===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[w]));let _=this._cubeSize;Ec(s,x*_,w>2?_:0,_,_),h.setRenderTarget(s),g&&h.render(y,l),h.render(e,l)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===nr||e.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ud());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ec(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ff)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ld[(s-r-1)%Ld.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new yt(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*hr-1),y=r/m,g=isFinite(r)?1+Math.floor(f*y):hr;g>hr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hr}`);let p=[],w=0;for(let C=0;C<hr;++C){let F=C/y,R=Math.exp(-F*F/2);p.push(R),C===0?w+=R:C<g&&(w+=2*R)}for(let C=0;C<p.length;C++)p[C]=p[C]/w;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-i;let _=this._sizeLods[s],I=3*_*(s>x-lo?s-x+lo:0),M=4*(this._cubeSize-_);Ec(t,I,M,3*_,2*_),l.setRenderTarget(t),l.render(h,ff)}};function d2(n){let e=[],t=[],i=[],s=n,r=n-lo+1+Pd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-lo?l=Pd[o-n+lo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,m=6,y=3,g=2,p=1,w=new Float32Array(y*m*d),x=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let M=0;M<d;M++){let C=M%3*2/3-1,F=M>2?0:-1,R=[C,F,0,C+2/3,F,0,C+2/3,F+1,0,C,F,0,C+2/3,F+1,0,C,F+1,0];w.set(R,y*m*M),x.set(u,g*m*M);let S=[M,M,M,M,M,M];_.set(S,p*m*M)}let I=new Mn;I.setAttribute("position",new Cn(w,y)),I.setAttribute("uv",new Cn(x,g)),I.setAttribute("faceIndex",new Cn(_,p)),e.push(I),s>lo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Dd(n,e,t){let i=new Bi(n,e,t);return i.texture.mapping=aa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ec(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function p2(n,e,t){let i=new Float32Array(hr),s=new H(0,1,0);return new ui({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tf(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Ud(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tf(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Nd(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Tf(){return`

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
	`}function m2(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Vl||l===Gl,f=l===nr||l===ir;if(c||f){let h=e.get(a),u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Cc(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||f&&d&&s(d)?(t===null&&(t=new Cc(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function g2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&As("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function _2(n,e,t,i){let s={},r=new WeakMap;function o(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(h){let u=h.attributes;for(let d in u)e.update(u[d],n.ARRAY_BUFFER)}function c(h){let u=[],d=h.index,m=h.attributes.position,y=0;if(d!==null){let w=d.array;y=d.version;for(let x=0,_=w.length;x<_;x+=3){let I=w[x+0],M=w[x+1],C=w[x+2];u.push(I,M,M,C,C,I)}}else if(m!==void 0){let w=m.array;y=m.version;for(let x=0,_=w.length/3-1;x<_;x+=3){let I=x+0,M=x+1,C=x+2;u.push(I,M,M,C,C,I)}}else return;let g=new(rf(u)?Go:Vo)(u,1);g.version=y;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function f(h){let u=r.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function x2(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function c(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*o,m),t.update(d,i,m))}function f(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function h(u,d,m,y){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,y,0,m);let p=0;for(let w=0;w<m;w++)p+=d[w]*y[w];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function y2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function v2(n,e,t){let i=new WeakMap,s=new Gt;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(a);if(u===void 0||u.count!==h){let R=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],x=0;d===!0&&(x=1),m===!0&&(x=2),y===!0&&(x=3);let _=a.attributes.position.count*x,I=1;_>e.maxTextureSize&&(I=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*I*4*h),C=new ko(M,_,I,h);C.type=Ii,C.needsUpdate=!0;let F=x*4;for(let S=0;S<h;S++){let k=g[S],ee=p[S],j=w[S],Z=_*I*4*S;for(let he=0;he<k.count;he++){let re=he*F;d===!0&&(s.fromBufferAttribute(k,he),M[Z+re+0]=s.x,M[Z+re+1]=s.y,M[Z+re+2]=s.z,M[Z+re+3]=0),m===!0&&(s.fromBufferAttribute(ee,he),M[Z+re+4]=s.x,M[Z+re+5]=s.y,M[Z+re+6]=s.z,M[Z+re+7]=0),y===!0&&(s.fromBufferAttribute(j,he),M[Z+re+8]=s.x,M[Z+re+9]=s.y,M[Z+re+10]=s.z,M[Z+re+11]=j.itemSize===4?s.w:1)}}u={count:h,texture:C,size:new Ye(_,I)},i.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function M2(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var ep=new Rn,Fd=new qo(1,1),tp=new ko,np=new dl,ip=new Wo,Bd=[],Od=[],kd=new Float32Array(16),zd=new Float32Array(9),Vd=new Float32Array(4);function ho(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Bd[s];if(r===void 0&&(r=new Float32Array(s),Bd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Pc(n,e){let t=Od[e];t===void 0&&(t=new Int32Array(e),Od[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function b2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function S2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2fv(this.addr,e),wn(t,e)}}function w2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;n.uniform3fv(this.addr,e),wn(t,e)}}function T2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4fv(this.addr,e),wn(t,e)}}function E2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;Vd.set(i),n.uniformMatrix2fv(this.addr,!1,Vd),wn(t,i)}}function A2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;zd.set(i),n.uniformMatrix3fv(this.addr,!1,zd),wn(t,i)}}function C2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;kd.set(i),n.uniformMatrix4fv(this.addr,!1,kd),wn(t,i)}}function R2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function P2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2iv(this.addr,e),wn(t,e)}}function I2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3iv(this.addr,e),wn(t,e)}}function L2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4iv(this.addr,e),wn(t,e)}}function D2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function U2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2uiv(this.addr,e),wn(t,e)}}function N2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3uiv(this.addr,e),wn(t,e)}}function F2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4uiv(this.addr,e),wn(t,e)}}function B2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Fd.compareFunction=ef,r=Fd):r=ep,t.setTexture2D(e||r,s)}function O2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||np,s)}function k2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ip,s)}function z2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||tp,s)}function V2(n){switch(n){case 5126:return b2;case 35664:return S2;case 35665:return w2;case 35666:return T2;case 35674:return E2;case 35675:return A2;case 35676:return C2;case 5124:case 35670:return R2;case 35667:case 35671:return P2;case 35668:case 35672:return I2;case 35669:case 35673:return L2;case 5125:return D2;case 36294:return U2;case 36295:return N2;case 36296:return F2;case 35678:case 36198:case 36298:case 36306:case 35682:return B2;case 35679:case 36299:case 36307:return O2;case 35680:case 36300:case 36308:case 36293:return k2;case 36289:case 36303:case 36311:case 36292:return z2}}function G2(n,e){n.uniform1fv(this.addr,e)}function H2(n,e){let t=ho(e,this.size,2);n.uniform2fv(this.addr,t)}function W2(n,e){let t=ho(e,this.size,3);n.uniform3fv(this.addr,t)}function X2(n,e){let t=ho(e,this.size,4);n.uniform4fv(this.addr,t)}function q2(n,e){let t=ho(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Y2(n,e){let t=ho(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Z2(n,e){let t=ho(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function J2(n,e){n.uniform1iv(this.addr,e)}function $2(n,e){n.uniform2iv(this.addr,e)}function K2(n,e){n.uniform3iv(this.addr,e)}function Q2(n,e){n.uniform4iv(this.addr,e)}function j2(n,e){n.uniform1uiv(this.addr,e)}function e_(n,e){n.uniform2uiv(this.addr,e)}function t_(n,e){n.uniform3uiv(this.addr,e)}function n_(n,e){n.uniform4uiv(this.addr,e)}function i_(n,e,t){let i=this.cache,s=e.length,r=Pc(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ep,r[o])}function s_(n,e,t){let i=this.cache,s=e.length,r=Pc(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||np,r[o])}function r_(n,e,t){let i=this.cache,s=e.length,r=Pc(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ip,r[o])}function o_(n,e,t){let i=this.cache,s=e.length,r=Pc(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||tp,r[o])}function a_(n){switch(n){case 5126:return G2;case 35664:return H2;case 35665:return W2;case 35666:return X2;case 35674:return q2;case 35675:return Y2;case 35676:return Z2;case 5124:case 35670:return J2;case 35667:case 35671:return $2;case 35668:case 35672:return K2;case 35669:case 35673:return Q2;case 5125:return j2;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return o_}}var _f=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=V2(t.type)}},xf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a_(t.type)}},yf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},gf=/(\w+)(\])?(\[|\.)?/g;function Gd(n,e){n.seq.push(e),n.map[e.id]=e}function l_(n,e,t){let i=n.name,s=i.length;for(gf.lastIndex=0;;){let r=gf.exec(i),o=gf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Gd(t,c===void 0?new _f(a,n,e):new xf(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new yf(a),Gd(t,h)),t=h}}}var co=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);l_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Hd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var c_=37297,h_=0;function f_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Wd=new Mt;function u_(n){Nt._getMatrix(Wd,Nt.workingColorSpace,n);let e=`mat3( ${Wd.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(n)){case Bo:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Xd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+f_(n.getShaderSource(e),o)}else return s}function d_(n,e){let t=u_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function p_(n,e){let t;switch(e){case nd:t="Linear";break;case id:t="Reinhard";break;case sd:t="Cineon";break;case rd:t="ACESFilmic";break;case ad:t="AgX";break;case ld:t="Neutral";break;case od:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ac=new H;function m_(){Nt.getLuminanceCoefficients(Ac);let n=Ac.x.toFixed(4),e=Ac.y.toFixed(4),t=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function __(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function x_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function pa(n){return n!==""}function qd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function vf(n){return n.replace(y_,M_)}var v_=new Map;function M_(n,e){let t=wt[e];if(t===void 0){let i=v_.get(e);if(i!==void 0)t=wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vf(t)}var b_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zd(n){return n.replace(b_,S_)}function S_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function w_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ll?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Oi&&(e="SHADOWMAP_TYPE_VSM"),e}function T_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case nr:case ir:e="ENVMAP_TYPE_CUBE";break;case aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function E_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ir&&(e="ENVMAP_MODE_REFRACTION"),e}function A_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case oa:e="ENVMAP_BLENDING_MULTIPLY";break;case zl:e="ENVMAP_BLENDING_MIX";break;case td:e="ENVMAP_BLENDING_ADD";break}return e}function C_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function R_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=w_(t),c=T_(t),f=E_(t),h=A_(t),u=C_(t),d=g_(t),m=__(r),y=s.createProgram(),g,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(pa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(pa).join(`
`),p.length>0&&(p+=`
`)):(g=[Jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),p=[Jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==os?"#define TONE_MAPPING":"",t.toneMapping!==os?wt.tonemapping_pars_fragment:"",t.toneMapping!==os?p_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,d_("linearToOutputTexel",t.outputColorSpace),m_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pa).join(`
`)),o=vf(o),o=qd(o,t),o=Yd(o,t),a=vf(a),a=qd(a,t),a=Yd(a,t),o=Zd(o),a=Zd(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=w+g+o,_=w+p+a,I=Hd(s,s.VERTEX_SHADER,x),M=Hd(s,s.FRAGMENT_SHADER,_);s.attachShader(y,I),s.attachShader(y,M),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(k){if(n.debug.checkShaderErrors){let ee=s.getProgramInfoLog(y).trim(),j=s.getShaderInfoLog(I).trim(),Z=s.getShaderInfoLog(M).trim(),he=!0,re=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(he=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,I,M);else{let ve=Xd(s,I,"vertex"),le=Xd(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+ee+`
`+ve+`
`+le)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(j===""||Z==="")&&(re=!1);re&&(k.diagnostics={runnable:he,programLog:ee,vertexShader:{log:j,prefix:g},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(I),s.deleteShader(M),F=new co(s,y),R=x_(s,y)}let F;this.getUniforms=function(){return F===void 0&&C(this),F};let R;this.getAttributes=function(){return R===void 0&&C(this),R};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(y,c_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=h_++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=M,this}var P_=0,Mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new bf(e),t.set(e,i)),i}},bf=class{constructor(e){this.id=P_++,this.code=e,this.usedTimes=0}};function I_(n,e,t,i,s,r,o){let a=new qr,l=new Mf,c=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(R){return c.add(R),R===0?"uv":`uv${R}`}function g(R,S,k,ee,j){let Z=ee.fog,he=j.geometry,re=R.isMeshStandardMaterial?ee.environment:null,ve=(R.isMeshStandardMaterial?t:e).get(R.envMap||re),le=ve&&ve.mapping===aa?ve.image.height:null,fe=m[R.type];R.precision!==null&&(d=s.getMaxPrecision(R.precision),d!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",d,"instead."));let Se=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,He=Se!==void 0?Se.length:0,Ke=0;he.morphAttributes.position!==void 0&&(Ke=1),he.morphAttributes.normal!==void 0&&(Ke=2),he.morphAttributes.color!==void 0&&(Ke=3);let Re,ce,Pe,Qe;if(fe){let G=zi[fe];Re=G.vertexShader,ce=G.fragmentShader}else Re=R.vertexShader,ce=R.fragmentShader,l.update(R),Pe=l.getVertexShaderID(R),Qe=l.getFragmentShaderID(R);let Oe=n.getRenderTarget(),$e=n.state.buffers.depth.getReversed(),rt=j.isInstancedMesh===!0,nt=j.isBatchedMesh===!0,Xe=!!R.map,Ee=!!R.matcap,we=!!ve,N=!!R.aoMap,Ne=!!R.lightMap,A=!!R.bumpMap,O=!!R.normalMap,z=!!R.displacementMap,Q=!!R.emissiveMap,X=!!R.metalnessMap,E=!!R.roughnessMap,T=R.anisotropy>0,v=R.clearcoat>0,D=R.dispersion>0,V=R.iridescence>0,U=R.sheen>0,J=R.transmission>0,te=T&&!!R.anisotropyMap,K=v&&!!R.clearcoatMap,me=v&&!!R.clearcoatNormalMap,ne=v&&!!R.clearcoatRoughnessMap,Ae=V&&!!R.iridescenceMap,be=V&&!!R.iridescenceThicknessMap,ke=U&&!!R.sheenColorMap,Le=U&&!!R.sheenRoughnessMap,st=!!R.specularMap,Je=!!R.specularColorMap,tt=!!R.specularIntensityMap,$=J&&!!R.transmissionMap,Ie=J&&!!R.thicknessMap,ie=!!R.gradientMap,P=!!R.alphaMap,q=R.alphaTest>0,b=!!R.alphaHash,B=!!R.extensions,W=os;R.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(W=n.toneMapping);let ae={shaderID:fe,shaderType:R.type,shaderName:R.name,vertexShader:Re,fragmentShader:ce,defines:R.defines,customVertexShaderID:Pe,customFragmentShaderID:Qe,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:d,batching:nt,batchingColor:nt&&j._colorsTexture!==null,instancing:rt,instancingColor:rt&&j.instanceColor!==null,instancingMorph:rt&&j.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Oe===null?n.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:qs,alphaToCoverage:!!R.alphaToCoverage,map:Xe,matcap:Ee,envMap:we,envMapMode:we&&ve.mapping,envMapCubeUVHeight:le,aoMap:N,lightMap:Ne,bumpMap:A,normalMap:O,displacementMap:u&&z,emissiveMap:Q,normalMapObjectSpace:O&&R.normalMapType===ud,normalMapTangentSpace:O&&R.normalMapType===Sc,metalnessMap:X,roughnessMap:E,anisotropy:T,anisotropyMap:te,clearcoat:v,clearcoatMap:K,clearcoatNormalMap:me,clearcoatRoughnessMap:ne,dispersion:D,iridescence:V,iridescenceMap:Ae,iridescenceThicknessMap:be,sheen:U,sheenColorMap:ke,sheenRoughnessMap:Le,specularMap:st,specularColorMap:Je,specularIntensityMap:tt,transmission:J,transmissionMap:$,thicknessMap:Ie,gradientMap:ie,opaque:R.transparent===!1&&R.blending===Hs&&R.alphaToCoverage===!1,alphaMap:P,alphaTest:q,alphaHash:b,combine:R.combine,mapUv:Xe&&y(R.map.channel),aoMapUv:N&&y(R.aoMap.channel),lightMapUv:Ne&&y(R.lightMap.channel),bumpMapUv:A&&y(R.bumpMap.channel),normalMapUv:O&&y(R.normalMap.channel),displacementMapUv:z&&y(R.displacementMap.channel),emissiveMapUv:Q&&y(R.emissiveMap.channel),metalnessMapUv:X&&y(R.metalnessMap.channel),roughnessMapUv:E&&y(R.roughnessMap.channel),anisotropyMapUv:te&&y(R.anisotropyMap.channel),clearcoatMapUv:K&&y(R.clearcoatMap.channel),clearcoatNormalMapUv:me&&y(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&y(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&y(R.iridescenceMap.channel),iridescenceThicknessMapUv:be&&y(R.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&y(R.sheenColorMap.channel),sheenRoughnessMapUv:Le&&y(R.sheenRoughnessMap.channel),specularMapUv:st&&y(R.specularMap.channel),specularColorMapUv:Je&&y(R.specularColorMap.channel),specularIntensityMapUv:tt&&y(R.specularIntensityMap.channel),transmissionMapUv:$&&y(R.transmissionMap.channel),thicknessMapUv:Ie&&y(R.thicknessMap.channel),alphaMapUv:P&&y(R.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(O||T),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!he.attributes.uv&&(Xe||P),fog:!!Z,useFog:R.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:$e,skinning:j.isSkinnedMesh===!0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:He,morphTextureStride:Ke,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:R.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:W,decodeVideoTexture:Xe&&R.map.isVideoTexture===!0&&Nt.getTransfer(R.map.colorSpace)===Ht,decodeVideoTextureEmissive:Q&&R.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(R.emissiveMap.colorSpace)===Ht,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===jt,flipSided:R.side===Pn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:B&&R.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(B&&R.extensions.multiDraw===!0||nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return ae.vertexUv1s=c.has(1),ae.vertexUv2s=c.has(2),ae.vertexUv3s=c.has(3),c.clear(),ae}function p(R){let S=[];if(R.shaderID?S.push(R.shaderID):(S.push(R.customVertexShaderID),S.push(R.customFragmentShaderID)),R.defines!==void 0)for(let k in R.defines)S.push(k),S.push(R.defines[k]);return R.isRawShaderMaterial===!1&&(w(S,R),x(S,R),S.push(n.outputColorSpace)),S.push(R.customProgramCacheKey),S.join()}function w(R,S){R.push(S.precision),R.push(S.outputColorSpace),R.push(S.envMapMode),R.push(S.envMapCubeUVHeight),R.push(S.mapUv),R.push(S.alphaMapUv),R.push(S.lightMapUv),R.push(S.aoMapUv),R.push(S.bumpMapUv),R.push(S.normalMapUv),R.push(S.displacementMapUv),R.push(S.emissiveMapUv),R.push(S.metalnessMapUv),R.push(S.roughnessMapUv),R.push(S.anisotropyMapUv),R.push(S.clearcoatMapUv),R.push(S.clearcoatNormalMapUv),R.push(S.clearcoatRoughnessMapUv),R.push(S.iridescenceMapUv),R.push(S.iridescenceThicknessMapUv),R.push(S.sheenColorMapUv),R.push(S.sheenRoughnessMapUv),R.push(S.specularMapUv),R.push(S.specularColorMapUv),R.push(S.specularIntensityMapUv),R.push(S.transmissionMapUv),R.push(S.thicknessMapUv),R.push(S.combine),R.push(S.fogExp2),R.push(S.sizeAttenuation),R.push(S.morphTargetsCount),R.push(S.morphAttributeCount),R.push(S.numDirLights),R.push(S.numPointLights),R.push(S.numSpotLights),R.push(S.numSpotLightMaps),R.push(S.numHemiLights),R.push(S.numRectAreaLights),R.push(S.numDirLightShadows),R.push(S.numPointLightShadows),R.push(S.numSpotLightShadows),R.push(S.numSpotLightShadowsWithMaps),R.push(S.numLightProbes),R.push(S.shadowMapType),R.push(S.toneMapping),R.push(S.numClippingPlanes),R.push(S.numClipIntersection),R.push(S.depthPacking)}function x(R,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),R.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),R.push(a.mask)}function _(R){let S=m[R.type],k;if(S){let ee=zi[S];k=Td.clone(ee.uniforms)}else k=R.uniforms;return k}function I(R,S){let k;for(let ee=0,j=f.length;ee<j;ee++){let Z=f[ee];if(Z.cacheKey===S){k=Z,++k.usedTimes;break}}return k===void 0&&(k=new R_(n,S,R,r),f.push(k)),k}function M(R){if(--R.usedTimes===0){let S=f.indexOf(R);f[S]=f[f.length-1],f.pop(),R.destroy()}}function C(R){l.remove(R)}function F(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:I,releaseProgram:M,releaseShaderCache:C,programs:f,dispose:F}}function L_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function D_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function $d(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Kd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,u,d,m,y,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:d,groupOrder:m,renderOrder:h.renderOrder,z:y,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=y,p.group=g),e++,p}function a(h,u,d,m,y,g){let p=o(h,u,d,m,y,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(h,u,d,m,y,g){let p=o(h,u,d,m,y,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,u){t.length>1&&t.sort(h||D_),i.length>1&&i.sort(u||$d),s.length>1&&s.sort(u||$d)}function f(){for(let h=e,u=n.length;h<u;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function U_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Kd,n.set(i,[o])):s>=r.length?(o=new Kd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function N_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new pt};break;case"SpotLight":t={position:new H,direction:new H,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function F_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var B_=0;function O_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function k_(n){let e=new N_,t=F_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,r=new kt,o=new kt;function a(c){let f=0,h=0,u=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let d=0,m=0,y=0,g=0,p=0,w=0,x=0,_=0,I=0,M=0,C=0;c.sort(O_);for(let R=0,S=c.length;R<S;R++){let k=c[R],ee=k.color,j=k.intensity,Z=k.distance,he=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)f+=ee.r*j,h+=ee.g*j,u+=ee.b*j;else if(k.isLightProbe){for(let re=0;re<9;re++)i.probe[re].addScaledVector(k.sh.coefficients[re],j);C++}else if(k.isDirectionalLight){let re=e.get(k);if(re.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let ve=k.shadow,le=t.get(k);le.shadowIntensity=ve.intensity,le.shadowBias=ve.bias,le.shadowNormalBias=ve.normalBias,le.shadowRadius=ve.radius,le.shadowMapSize=ve.mapSize,i.directionalShadow[d]=le,i.directionalShadowMap[d]=he,i.directionalShadowMatrix[d]=k.shadow.matrix,w++}i.directional[d]=re,d++}else if(k.isSpotLight){let re=e.get(k);re.position.setFromMatrixPosition(k.matrixWorld),re.color.copy(ee).multiplyScalar(j),re.distance=Z,re.coneCos=Math.cos(k.angle),re.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),re.decay=k.decay,i.spot[y]=re;let ve=k.shadow;if(k.map&&(i.spotLightMap[I]=k.map,I++,ve.updateMatrices(k),k.castShadow&&M++),i.spotLightMatrix[y]=ve.matrix,k.castShadow){let le=t.get(k);le.shadowIntensity=ve.intensity,le.shadowBias=ve.bias,le.shadowNormalBias=ve.normalBias,le.shadowRadius=ve.radius,le.shadowMapSize=ve.mapSize,i.spotShadow[y]=le,i.spotShadowMap[y]=he,_++}y++}else if(k.isRectAreaLight){let re=e.get(k);re.color.copy(ee).multiplyScalar(j),re.halfWidth.set(k.width*.5,0,0),re.halfHeight.set(0,k.height*.5,0),i.rectArea[g]=re,g++}else if(k.isPointLight){let re=e.get(k);if(re.color.copy(k.color).multiplyScalar(k.intensity),re.distance=k.distance,re.decay=k.decay,k.castShadow){let ve=k.shadow,le=t.get(k);le.shadowIntensity=ve.intensity,le.shadowBias=ve.bias,le.shadowNormalBias=ve.normalBias,le.shadowRadius=ve.radius,le.shadowMapSize=ve.mapSize,le.shadowCameraNear=ve.camera.near,le.shadowCameraFar=ve.camera.far,i.pointShadow[m]=le,i.pointShadowMap[m]=he,i.pointShadowMatrix[m]=k.shadow.matrix,x++}i.point[m]=re,m++}else if(k.isHemisphereLight){let re=e.get(k);re.skyColor.copy(k.color).multiplyScalar(j),re.groundColor.copy(k.groundColor).multiplyScalar(j),i.hemi[p]=re,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=et.LTC_FLOAT_1,i.rectAreaLTC2=et.LTC_FLOAT_2):(i.rectAreaLTC1=et.LTC_HALF_1,i.rectAreaLTC2=et.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let F=i.hash;(F.directionalLength!==d||F.pointLength!==m||F.spotLength!==y||F.rectAreaLength!==g||F.hemiLength!==p||F.numDirectionalShadows!==w||F.numPointShadows!==x||F.numSpotShadows!==_||F.numSpotMaps!==I||F.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=_+I-M,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=C,F.directionalLength=d,F.pointLength=m,F.spotLength=y,F.rectAreaLength=g,F.hemiLength=p,F.numDirectionalShadows=w,F.numPointShadows=x,F.numSpotShadows=_,F.numSpotMaps=I,F.numLightProbes=C,i.version=B_++)}function l(c,f){let h=0,u=0,d=0,m=0,y=0,g=f.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let x=c[p];if(x.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(x.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){let _=i.hemi[y];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:i}}function Qd(n){let e=new k_(n),t=[],i=[];function s(f){c.camera=f,t.length=0,i.length=0}function r(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function z_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Qd(n),e.set(s,[a])):r>=o.length?(a=new Qd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var V_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G_=`uniform sampler2D shadow_pass;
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
}`;function H_(n,e,t){let i=new Qr,s=new Ye,r=new Ye,o=new Gt,a=new yl({depthPacking:fd}),l=new vl,c={},f=t.maxTextureSize,h={[es]:Pn,[Pn]:es,[jt]:jt},u=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:V_,fragmentShader:G_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Mn;m.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new yt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vh;let p=this.type;this.render=function(M,C,F){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let R=n.getRenderTarget(),S=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),ee=n.state;ee.setBlending(rs),ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);let j=p!==Oi&&this.type===Oi,Z=p===Oi&&this.type!==Oi;for(let he=0,re=M.length;he<re;he++){let ve=M[he],le=ve.shadow;if(le===void 0){console.warn("THREE.WebGLShadowMap:",ve,"has no shadow.");continue}if(le.autoUpdate===!1&&le.needsUpdate===!1)continue;s.copy(le.mapSize);let fe=le.getFrameExtents();if(s.multiply(fe),r.copy(le.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/fe.x),s.x=r.x*fe.x,le.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/fe.y),s.y=r.y*fe.y,le.mapSize.y=r.y)),le.map===null||j===!0||Z===!0){let He=this.type!==Oi?{minFilter:ri,magFilter:ri}:{};le.map!==null&&le.map.dispose(),le.map=new Bi(s.x,s.y,He),le.map.texture.name=ve.name+".shadowMap",le.camera.updateProjectionMatrix()}n.setRenderTarget(le.map),n.clear();let Se=le.getViewportCount();for(let He=0;He<Se;He++){let Ke=le.getViewport(He);o.set(r.x*Ke.x,r.y*Ke.y,r.x*Ke.z,r.y*Ke.w),ee.viewport(o),le.updateMatrices(ve,He),i=le.getFrustum(),_(C,F,le.camera,ve,this.type)}le.isPointLightShadow!==!0&&this.type===Oi&&w(le,F),le.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(R,S,k)};function w(M,C){let F=e.update(y);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Bi(s.x,s.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(C,null,F,u,y,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(C,null,F,d,y,null)}function x(M,C,F,R){let S=null,k=F.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(k!==void 0)S=k;else if(S=F.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let ee=S.uuid,j=C.uuid,Z=c[ee];Z===void 0&&(Z={},c[ee]=Z);let he=Z[j];he===void 0&&(he=S.clone(),Z[j]=he,C.addEventListener("dispose",I)),S=he}if(S.visible=C.visible,S.wireframe=C.wireframe,R===Oi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:h[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,F.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let ee=n.properties.get(S);ee.light=F}return S}function _(M,C,F,R,S){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===Oi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,M.matrixWorld);let j=e.update(M),Z=M.material;if(Array.isArray(Z)){let he=j.groups;for(let re=0,ve=he.length;re<ve;re++){let le=he[re],fe=Z[le.materialIndex];if(fe&&fe.visible){let Se=x(M,fe,R,S);M.onBeforeShadow(n,M,C,F,j,Se,le),n.renderBufferDirect(F,null,j,Se,M,le),M.onAfterShadow(n,M,C,F,j,Se,le)}}}else if(Z.visible){let he=x(M,Z,R,S);M.onBeforeShadow(n,M,C,F,j,he,null),n.renderBufferDirect(F,null,j,he,M,null),M.onAfterShadow(n,M,C,F,j,he,null)}}let ee=M.children;for(let j=0,Z=ee.length;j<Z;j++)_(ee[j],C,F,R,S)}function I(M){M.target.removeEventListener("dispose",I);for(let F in c){let R=c[F],S=M.target.uuid;S in R&&(R[S].dispose(),delete R[S])}}}var W_={[Dl]:Ul,[Nl]:Ol,[Fl]:kl,[Ws]:Bl,[Ul]:Dl,[Ol]:Nl,[kl]:Fl,[Bl]:Ws};function X_(n,e){function t(){let $=!1,Ie=new Gt,ie=null,P=new Gt(0,0,0,0);return{setMask:function(q){ie!==q&&!$&&(n.colorMask(q,q,q,q),ie=q)},setLocked:function(q){$=q},setClear:function(q,b,B,W,ae){ae===!0&&(q*=W,b*=W,B*=W),Ie.set(q,b,B,W),P.equals(Ie)===!1&&(n.clearColor(q,b,B,W),P.copy(Ie))},reset:function(){$=!1,ie=null,P.set(-1,0,0,0)}}}function i(){let $=!1,Ie=!1,ie=null,P=null,q=null;return{setReversed:function(b){if(Ie!==b){let B=e.get("EXT_clip_control");Ie?B.clipControlEXT(B.LOWER_LEFT_EXT,B.ZERO_TO_ONE_EXT):B.clipControlEXT(B.LOWER_LEFT_EXT,B.NEGATIVE_ONE_TO_ONE_EXT);let W=q;q=null,this.setClear(W)}Ie=b},getReversed:function(){return Ie},setTest:function(b){b?Oe(n.DEPTH_TEST):$e(n.DEPTH_TEST)},setMask:function(b){ie!==b&&!$&&(n.depthMask(b),ie=b)},setFunc:function(b){if(Ie&&(b=W_[b]),P!==b){switch(b){case Dl:n.depthFunc(n.NEVER);break;case Ul:n.depthFunc(n.ALWAYS);break;case Nl:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case Fl:n.depthFunc(n.EQUAL);break;case Bl:n.depthFunc(n.GEQUAL);break;case Ol:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}P=b}},setLocked:function(b){$=b},setClear:function(b){q!==b&&(Ie&&(b=1-b),n.clearDepth(b),q=b)},reset:function(){$=!1,ie=null,P=null,q=null,Ie=!1}}}function s(){let $=!1,Ie=null,ie=null,P=null,q=null,b=null,B=null,W=null,ae=null;return{setTest:function(G){$||(G?Oe(n.STENCIL_TEST):$e(n.STENCIL_TEST))},setMask:function(G){Ie!==G&&!$&&(n.stencilMask(G),Ie=G)},setFunc:function(G,_e,ue){(ie!==G||P!==_e||q!==ue)&&(n.stencilFunc(G,_e,ue),ie=G,P=_e,q=ue)},setOp:function(G,_e,ue){(b!==G||B!==_e||W!==ue)&&(n.stencilOp(G,_e,ue),b=G,B=_e,W=ue)},setLocked:function(G){$=G},setClear:function(G){ae!==G&&(n.clearStencil(G),ae=G)},reset:function(){$=!1,Ie=null,ie=null,P=null,q=null,b=null,B=null,W=null,ae=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,f={},h={},u=new WeakMap,d=[],m=null,y=!1,g=null,p=null,w=null,x=null,_=null,I=null,M=null,C=new pt(0,0,0),F=0,R=!1,S=null,k=null,ee=null,j=null,Z=null,he=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,ve=0,le=n.getParameter(n.VERSION);le.indexOf("WebGL")!==-1?(ve=parseFloat(/^WebGL (\d)/.exec(le)[1]),re=ve>=1):le.indexOf("OpenGL ES")!==-1&&(ve=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),re=ve>=2);let fe=null,Se={},He=n.getParameter(n.SCISSOR_BOX),Ke=n.getParameter(n.VIEWPORT),Re=new Gt().fromArray(He),ce=new Gt().fromArray(Ke);function Pe($,Ie,ie,P){let q=new Uint8Array(4),b=n.createTexture();n.bindTexture($,b),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let B=0;B<ie;B++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(Ie,0,n.RGBA,1,1,P,0,n.RGBA,n.UNSIGNED_BYTE,q):n.texImage2D(Ie+B,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,q);return b}let Qe={};Qe[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),Qe[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qe[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Qe[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Oe(n.DEPTH_TEST),o.setFunc(Ws),A(!1),O(zh),Oe(n.CULL_FACE),N(rs);function Oe($){f[$]!==!0&&(n.enable($),f[$]=!0)}function $e($){f[$]!==!1&&(n.disable($),f[$]=!1)}function rt($,Ie){return h[$]!==Ie?(n.bindFramebuffer($,Ie),h[$]=Ie,$===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Ie),$===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Ie),!0):!1}function nt($,Ie){let ie=d,P=!1;if($){ie=u.get(Ie),ie===void 0&&(ie=[],u.set(Ie,ie));let q=$.textures;if(ie.length!==q.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let b=0,B=q.length;b<B;b++)ie[b]=n.COLOR_ATTACHMENT0+b;ie.length=q.length,P=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,P=!0);P&&n.drawBuffers(ie)}function Xe($){return m!==$?(n.useProgram($),m=$,!0):!1}let Ee={[vs]:n.FUNC_ADD,[Ou]:n.FUNC_SUBTRACT,[ku]:n.FUNC_REVERSE_SUBTRACT};Ee[zu]=n.MIN,Ee[Vu]=n.MAX;let we={[Gu]:n.ZERO,[Hu]:n.ONE,[Wu]:n.SRC_COLOR,[al]:n.SRC_ALPHA,[$u]:n.SRC_ALPHA_SATURATE,[Zu]:n.DST_COLOR,[qu]:n.DST_ALPHA,[Xu]:n.ONE_MINUS_SRC_COLOR,[ll]:n.ONE_MINUS_SRC_ALPHA,[Ju]:n.ONE_MINUS_DST_COLOR,[Yu]:n.ONE_MINUS_DST_ALPHA,[Ku]:n.CONSTANT_COLOR,[Qu]:n.ONE_MINUS_CONSTANT_COLOR,[ju]:n.CONSTANT_ALPHA,[ed]:n.ONE_MINUS_CONSTANT_ALPHA};function N($,Ie,ie,P,q,b,B,W,ae,G){if($===rs){y===!0&&($e(n.BLEND),y=!1);return}if(y===!1&&(Oe(n.BLEND),y=!0),$!==Bu){if($!==g||G!==R){if((p!==vs||_!==vs)&&(n.blendEquation(n.FUNC_ADD),p=vs,_=vs),G)switch($){case Hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ra:n.blendFunc(n.ONE,n.ONE);break;case Gh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ra:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Gh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}w=null,x=null,I=null,M=null,C.set(0,0,0),F=0,g=$,R=G}return}q=q||Ie,b=b||ie,B=B||P,(Ie!==p||q!==_)&&(n.blendEquationSeparate(Ee[Ie],Ee[q]),p=Ie,_=q),(ie!==w||P!==x||b!==I||B!==M)&&(n.blendFuncSeparate(we[ie],we[P],we[b],we[B]),w=ie,x=P,I=b,M=B),(W.equals(C)===!1||ae!==F)&&(n.blendColor(W.r,W.g,W.b,ae),C.copy(W),F=ae),g=$,R=!1}function Ne($,Ie){$.side===jt?$e(n.CULL_FACE):Oe(n.CULL_FACE);let ie=$.side===Pn;Ie&&(ie=!ie),A(ie),$.blending===Hs&&$.transparent===!1?N(rs):N($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let P=$.stencilWrite;a.setTest(P),P&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Q($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Oe(n.SAMPLE_ALPHA_TO_COVERAGE):$e(n.SAMPLE_ALPHA_TO_COVERAGE)}function A($){S!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),S=$)}function O($){$!==Nu?(Oe(n.CULL_FACE),$!==k&&($===zh?n.cullFace(n.BACK):$===Fu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$e(n.CULL_FACE),k=$}function z($){$!==ee&&(re&&n.lineWidth($),ee=$)}function Q($,Ie,ie){$?(Oe(n.POLYGON_OFFSET_FILL),(j!==Ie||Z!==ie)&&(n.polygonOffset(Ie,ie),j=Ie,Z=ie)):$e(n.POLYGON_OFFSET_FILL)}function X($){$?Oe(n.SCISSOR_TEST):$e(n.SCISSOR_TEST)}function E($){$===void 0&&($=n.TEXTURE0+he-1),fe!==$&&(n.activeTexture($),fe=$)}function T($,Ie,ie){ie===void 0&&(fe===null?ie=n.TEXTURE0+he-1:ie=fe);let P=Se[ie];P===void 0&&(P={type:void 0,texture:void 0},Se[ie]=P),(P.type!==$||P.texture!==Ie)&&(fe!==ie&&(n.activeTexture(ie),fe=ie),n.bindTexture($,Ie||Qe[$]),P.type=$,P.texture=Ie)}function v(){let $=Se[fe];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function D(){try{n.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function V(){try{n.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function U(){try{n.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function J(){try{n.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function K(){try{n.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function me(){try{n.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ne(){try{n.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ae(){try{n.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function be(){try{n.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ke($){Re.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),Re.copy($))}function Le($){ce.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),ce.copy($))}function st($,Ie){let ie=c.get(Ie);ie===void 0&&(ie=new WeakMap,c.set(Ie,ie));let P=ie.get($);P===void 0&&(P=n.getUniformBlockIndex(Ie,$.name),ie.set($,P))}function Je($,Ie){let P=c.get(Ie).get($);l.get(Ie)!==P&&(n.uniformBlockBinding(Ie,P,$.__bindingPointIndex),l.set(Ie,P))}function tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},fe=null,Se={},h={},u=new WeakMap,d=[],m=null,y=!1,g=null,p=null,w=null,x=null,_=null,I=null,M=null,C=new pt(0,0,0),F=0,R=!1,S=null,k=null,ee=null,j=null,Z=null,Re.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Oe,disable:$e,bindFramebuffer:rt,drawBuffers:nt,useProgram:Xe,setBlending:N,setMaterial:Ne,setFlipSided:A,setCullFace:O,setLineWidth:z,setPolygonOffset:Q,setScissorTest:X,activeTexture:E,bindTexture:T,unbindTexture:v,compressedTexImage2D:D,compressedTexImage3D:V,texImage2D:Ae,texImage3D:be,updateUBOMapping:st,uniformBlockBinding:Je,texStorage2D:me,texStorage3D:ne,texSubImage2D:U,texSubImage3D:J,compressedTexSubImage2D:te,compressedTexSubImage3D:K,scissor:ke,viewport:Le,reset:tt}}function q_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,f=new WeakMap,h,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,T){return d?new OffscreenCanvas(E,T):Wr("canvas")}function y(E,T,v){let D=1,V=X(E);if((V.width>v||V.height>v)&&(D=v/Math.max(V.width,V.height)),D<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let U=Math.floor(D*V.width),J=Math.floor(D*V.height);h===void 0&&(h=m(U,J));let te=T?m(U,J):h;return te.width=U,te.height=J,te.getContext("2d").drawImage(E,0,0,U,J),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+U+"x"+J+")."),te}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(E,T,v,D,V=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let U=T;if(T===n.RED&&(v===n.FLOAT&&(U=n.R32F),v===n.HALF_FLOAT&&(U=n.R16F),v===n.UNSIGNED_BYTE&&(U=n.R8)),T===n.RED_INTEGER&&(v===n.UNSIGNED_BYTE&&(U=n.R8UI),v===n.UNSIGNED_SHORT&&(U=n.R16UI),v===n.UNSIGNED_INT&&(U=n.R32UI),v===n.BYTE&&(U=n.R8I),v===n.SHORT&&(U=n.R16I),v===n.INT&&(U=n.R32I)),T===n.RG&&(v===n.FLOAT&&(U=n.RG32F),v===n.HALF_FLOAT&&(U=n.RG16F),v===n.UNSIGNED_BYTE&&(U=n.RG8)),T===n.RG_INTEGER&&(v===n.UNSIGNED_BYTE&&(U=n.RG8UI),v===n.UNSIGNED_SHORT&&(U=n.RG16UI),v===n.UNSIGNED_INT&&(U=n.RG32UI),v===n.BYTE&&(U=n.RG8I),v===n.SHORT&&(U=n.RG16I),v===n.INT&&(U=n.RG32I)),T===n.RGB_INTEGER&&(v===n.UNSIGNED_BYTE&&(U=n.RGB8UI),v===n.UNSIGNED_SHORT&&(U=n.RGB16UI),v===n.UNSIGNED_INT&&(U=n.RGB32UI),v===n.BYTE&&(U=n.RGB8I),v===n.SHORT&&(U=n.RGB16I),v===n.INT&&(U=n.RGB32I)),T===n.RGBA_INTEGER&&(v===n.UNSIGNED_BYTE&&(U=n.RGBA8UI),v===n.UNSIGNED_SHORT&&(U=n.RGBA16UI),v===n.UNSIGNED_INT&&(U=n.RGBA32UI),v===n.BYTE&&(U=n.RGBA8I),v===n.SHORT&&(U=n.RGBA16I),v===n.INT&&(U=n.RGBA32I)),T===n.RGB&&v===n.UNSIGNED_INT_5_9_9_9_REV&&(U=n.RGB9_E5),T===n.RGBA){let J=V?Bo:Nt.getTransfer(D);v===n.FLOAT&&(U=n.RGBA32F),v===n.HALF_FLOAT&&(U=n.RGBA16F),v===n.UNSIGNED_BYTE&&(U=J===Ht?n.SRGB8_ALPHA8:n.RGBA8),v===n.UNSIGNED_SHORT_4_4_4_4&&(U=n.RGBA4),v===n.UNSIGNED_SHORT_5_5_5_1&&(U=n.RGB5_A1)}return(U===n.R16F||U===n.R32F||U===n.RG16F||U===n.RG32F||U===n.RGBA16F||U===n.RGBA32F)&&e.get("EXT_color_buffer_float"),U}function _(E,T){let v;return E?T===null||T===Es||T===sr?v=n.DEPTH24_STENCIL8:T===Ii?v=n.DEPTH32F_STENCIL8:T===ro&&(v=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Es||T===sr?v=n.DEPTH_COMPONENT24:T===Ii?v=n.DEPTH_COMPONENT32F:T===ro&&(v=n.DEPTH_COMPONENT16),v}function I(E,T){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==ri&&E.minFilter!==fi?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function M(E){let T=E.target;T.removeEventListener("dispose",M),F(T),T.isVideoTexture&&f.delete(T)}function C(E){let T=E.target;T.removeEventListener("dispose",C),S(T)}function F(E){let T=i.get(E);if(T.__webglInit===void 0)return;let v=E.source,D=u.get(v);if(D){let V=D[T.__cacheKey];V.usedTimes--,V.usedTimes===0&&R(E),Object.keys(D).length===0&&u.delete(v)}i.remove(E)}function R(E){let T=i.get(E);n.deleteTexture(T.__webglTexture);let v=E.source,D=u.get(v);delete D[T.__cacheKey],o.memory.textures--}function S(E){let T=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(T.__webglFramebuffer[D]))for(let V=0;V<T.__webglFramebuffer[D].length;V++)n.deleteFramebuffer(T.__webglFramebuffer[D][V]);else n.deleteFramebuffer(T.__webglFramebuffer[D]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[D])}else{if(Array.isArray(T.__webglFramebuffer))for(let D=0;D<T.__webglFramebuffer.length;D++)n.deleteFramebuffer(T.__webglFramebuffer[D]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let D=0;D<T.__webglColorRenderbuffer.length;D++)T.__webglColorRenderbuffer[D]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[D]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let v=E.textures;for(let D=0,V=v.length;D<V;D++){let U=i.get(v[D]);U.__webglTexture&&(n.deleteTexture(U.__webglTexture),o.memory.textures--),i.remove(v[D])}i.remove(E)}let k=0;function ee(){k=0}function j(){let E=k;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),k+=1,E}function Z(E){let T=[];return T.push(E.wrapS),T.push(E.wrapT),T.push(E.wrapR||0),T.push(E.magFilter),T.push(E.minFilter),T.push(E.anisotropy),T.push(E.internalFormat),T.push(E.format),T.push(E.type),T.push(E.generateMipmaps),T.push(E.premultiplyAlpha),T.push(E.flipY),T.push(E.unpackAlignment),T.push(E.colorSpace),T.join()}function he(E,T){let v=i.get(E);if(E.isVideoTexture&&z(E),E.isRenderTargetTexture===!1&&E.version>0&&v.__version!==E.version){let D=E.image;if(D===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(D.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(v,E,T);return}}t.bindTexture(n.TEXTURE_2D,v.__webglTexture,n.TEXTURE0+T)}function re(E,T){let v=i.get(E);if(E.version>0&&v.__version!==E.version){ce(v,E,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,v.__webglTexture,n.TEXTURE0+T)}function ve(E,T){let v=i.get(E);if(E.version>0&&v.__version!==E.version){ce(v,E,T);return}t.bindTexture(n.TEXTURE_3D,v.__webglTexture,n.TEXTURE0+T)}function le(E,T){let v=i.get(E);if(E.version>0&&v.__version!==E.version){Pe(v,E,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,v.__webglTexture,n.TEXTURE0+T)}let fe={[Ri]:n.REPEAT,[ys]:n.CLAMP_TO_EDGE,[cl]:n.MIRRORED_REPEAT},Se={[ri]:n.NEAREST,[cd]:n.NEAREST_MIPMAP_NEAREST,[la]:n.NEAREST_MIPMAP_LINEAR,[fi]:n.LINEAR,[Hl]:n.LINEAR_MIPMAP_NEAREST,[Pi]:n.LINEAR_MIPMAP_LINEAR},He={[dd]:n.NEVER,[yd]:n.ALWAYS,[pd]:n.LESS,[ef]:n.LEQUAL,[md]:n.EQUAL,[xd]:n.GEQUAL,[gd]:n.GREATER,[_d]:n.NOTEQUAL};function Ke(E,T){if(T.type===Ii&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===fi||T.magFilter===Hl||T.magFilter===la||T.magFilter===Pi||T.minFilter===fi||T.minFilter===Hl||T.minFilter===la||T.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,fe[T.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,fe[T.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,fe[T.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Se[T.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Se[T.minFilter]),T.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,He[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ri||T.minFilter!==la&&T.minFilter!==Pi||T.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let v=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,v.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Re(E,T){let v=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",M));let D=T.source,V=u.get(D);V===void 0&&(V={},u.set(D,V));let U=Z(T);if(U!==E.__cacheKey){V[U]===void 0&&(V[U]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,v=!0),V[U].usedTimes++;let J=V[E.__cacheKey];J!==void 0&&(V[E.__cacheKey].usedTimes--,J.usedTimes===0&&R(T)),E.__cacheKey=U,E.__webglTexture=V[U].texture}return v}function ce(E,T,v){let D=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(D=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(D=n.TEXTURE_3D);let V=Re(E,T),U=T.source;t.bindTexture(D,E.__webglTexture,n.TEXTURE0+v);let J=i.get(U);if(U.version!==J.__version||V===!0){t.activeTexture(n.TEXTURE0+v);let te=Nt.getPrimaries(Nt.workingColorSpace),K=T.colorSpace===as?null:Nt.getPrimaries(T.colorSpace),me=T.colorSpace===as||te===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let ne=y(T.image,!1,s.maxTextureSize);ne=Q(T,ne);let Ae=r.convert(T.format,T.colorSpace),be=r.convert(T.type),ke=x(T.internalFormat,Ae,be,T.colorSpace,T.isVideoTexture);Ke(D,T);let Le,st=T.mipmaps,Je=T.isVideoTexture!==!0,tt=J.__version===void 0||V===!0,$=U.dataReady,Ie=I(T,ne);if(T.isDepthTexture)ke=_(T.format===Xs,T.type),tt&&(Je?t.texStorage2D(n.TEXTURE_2D,1,ke,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,ke,ne.width,ne.height,0,Ae,be,null));else if(T.isDataTexture)if(st.length>0){Je&&tt&&t.texStorage2D(n.TEXTURE_2D,Ie,ke,st[0].width,st[0].height);for(let ie=0,P=st.length;ie<P;ie++)Le=st[ie],Je?$&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Le.width,Le.height,Ae,be,Le.data):t.texImage2D(n.TEXTURE_2D,ie,ke,Le.width,Le.height,0,Ae,be,Le.data);T.generateMipmaps=!1}else Je?(tt&&t.texStorage2D(n.TEXTURE_2D,Ie,ke,ne.width,ne.height),$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne.width,ne.height,Ae,be,ne.data)):t.texImage2D(n.TEXTURE_2D,0,ke,ne.width,ne.height,0,Ae,be,ne.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Je&&tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,ke,st[0].width,st[0].height,ne.depth);for(let ie=0,P=st.length;ie<P;ie++)if(Le=st[ie],T.format!==Si)if(Ae!==null)if(Je){if($)if(T.layerUpdates.size>0){let q=hf(Le.width,Le.height,T.format,T.type);for(let b of T.layerUpdates){let B=Le.data.subarray(b*q/Le.data.BYTES_PER_ELEMENT,(b+1)*q/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,b,Le.width,Le.height,1,Ae,B)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Le.width,Le.height,ne.depth,Ae,Le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,ke,Le.width,Le.height,ne.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?$&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Le.width,Le.height,ne.depth,Ae,be,Le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,ke,Le.width,Le.height,ne.depth,0,Ae,be,Le.data)}else{Je&&tt&&t.texStorage2D(n.TEXTURE_2D,Ie,ke,st[0].width,st[0].height);for(let ie=0,P=st.length;ie<P;ie++)Le=st[ie],T.format!==Si?Ae!==null?Je?$&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,Le.width,Le.height,Ae,Le.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,ke,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?$&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Le.width,Le.height,Ae,be,Le.data):t.texImage2D(n.TEXTURE_2D,ie,ke,Le.width,Le.height,0,Ae,be,Le.data)}else if(T.isDataArrayTexture)if(Je){if(tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,ke,ne.width,ne.height,ne.depth),$)if(T.layerUpdates.size>0){let ie=hf(ne.width,ne.height,T.format,T.type);for(let P of T.layerUpdates){let q=ne.data.subarray(P*ie/ne.data.BYTES_PER_ELEMENT,(P+1)*ie/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,P,ne.width,ne.height,1,Ae,be,q)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,Ae,be,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,ne.width,ne.height,ne.depth,0,Ae,be,ne.data);else if(T.isData3DTexture)Je?(tt&&t.texStorage3D(n.TEXTURE_3D,Ie,ke,ne.width,ne.height,ne.depth),$&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,Ae,be,ne.data)):t.texImage3D(n.TEXTURE_3D,0,ke,ne.width,ne.height,ne.depth,0,Ae,be,ne.data);else if(T.isFramebufferTexture){if(tt)if(Je)t.texStorage2D(n.TEXTURE_2D,Ie,ke,ne.width,ne.height);else{let ie=ne.width,P=ne.height;for(let q=0;q<Ie;q++)t.texImage2D(n.TEXTURE_2D,q,ke,ie,P,0,Ae,be,null),ie>>=1,P>>=1}}else if(st.length>0){if(Je&&tt){let ie=X(st[0]);t.texStorage2D(n.TEXTURE_2D,Ie,ke,ie.width,ie.height)}for(let ie=0,P=st.length;ie<P;ie++)Le=st[ie],Je?$&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Ae,be,Le):t.texImage2D(n.TEXTURE_2D,ie,ke,Ae,be,Le);T.generateMipmaps=!1}else if(Je){if(tt){let ie=X(ne);t.texStorage2D(n.TEXTURE_2D,Ie,ke,ie.width,ie.height)}$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,be,ne)}else t.texImage2D(n.TEXTURE_2D,0,ke,Ae,be,ne);g(T)&&p(D),J.__version=U.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function Pe(E,T,v){if(T.image.length!==6)return;let D=Re(E,T),V=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+v);let U=i.get(V);if(V.version!==U.__version||D===!0){t.activeTexture(n.TEXTURE0+v);let J=Nt.getPrimaries(Nt.workingColorSpace),te=T.colorSpace===as?null:Nt.getPrimaries(T.colorSpace),K=T.colorSpace===as||J===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let me=T.isCompressedTexture||T.image[0].isCompressedTexture,ne=T.image[0]&&T.image[0].isDataTexture,Ae=[];for(let P=0;P<6;P++)!me&&!ne?Ae[P]=y(T.image[P],!0,s.maxCubemapSize):Ae[P]=ne?T.image[P].image:T.image[P],Ae[P]=Q(T,Ae[P]);let be=Ae[0],ke=r.convert(T.format,T.colorSpace),Le=r.convert(T.type),st=x(T.internalFormat,ke,Le,T.colorSpace),Je=T.isVideoTexture!==!0,tt=U.__version===void 0||D===!0,$=V.dataReady,Ie=I(T,be);Ke(n.TEXTURE_CUBE_MAP,T);let ie;if(me){Je&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,st,be.width,be.height);for(let P=0;P<6;P++){ie=Ae[P].mipmaps;for(let q=0;q<ie.length;q++){let b=ie[q];T.format!==Si?ke!==null?Je?$&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,q,0,0,b.width,b.height,ke,b.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,q,st,b.width,b.height,0,b.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,q,0,0,b.width,b.height,ke,Le,b.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,q,st,b.width,b.height,0,ke,Le,b.data)}}}else{if(ie=T.mipmaps,Je&&tt){ie.length>0&&Ie++;let P=X(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,st,P.width,P.height)}for(let P=0;P<6;P++)if(ne){Je?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,0,0,Ae[P].width,Ae[P].height,ke,Le,Ae[P].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,st,Ae[P].width,Ae[P].height,0,ke,Le,Ae[P].data);for(let q=0;q<ie.length;q++){let B=ie[q].image[P].image;Je?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,q+1,0,0,B.width,B.height,ke,Le,B.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,q+1,st,B.width,B.height,0,ke,Le,B.data)}}else{Je?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,0,0,ke,Le,Ae[P]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,st,ke,Le,Ae[P]);for(let q=0;q<ie.length;q++){let b=ie[q];Je?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,q+1,0,0,ke,Le,b.image[P]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,q+1,st,ke,Le,b.image[P])}}}g(T)&&p(n.TEXTURE_CUBE_MAP),U.__version=V.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function Qe(E,T,v,D,V,U){let J=r.convert(v.format,v.colorSpace),te=r.convert(v.type),K=x(v.internalFormat,J,te,v.colorSpace),me=i.get(T),ne=i.get(v);if(ne.__renderTarget=T,!me.__hasExternalTextures){let Ae=Math.max(1,T.width>>U),be=Math.max(1,T.height>>U);V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?t.texImage3D(V,U,K,Ae,be,T.depth,0,J,te,null):t.texImage2D(V,U,K,Ae,be,0,J,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),O(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,D,V,ne.__webglTexture,0,A(T)):(V===n.TEXTURE_2D||V>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,D,V,ne.__webglTexture,U),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(E,T,v){if(n.bindRenderbuffer(n.RENDERBUFFER,E),T.depthBuffer){let D=T.depthTexture,V=D&&D.isDepthTexture?D.type:null,U=_(T.stencilBuffer,V),J=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=A(T);O(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,U,T.width,T.height):v?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,U,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,U,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,E)}else{let D=T.textures;for(let V=0;V<D.length;V++){let U=D[V],J=r.convert(U.format,U.colorSpace),te=r.convert(U.type),K=x(U.internalFormat,J,te,U.colorSpace),me=A(T);v&&O(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,K,T.width,T.height):O(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,K,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,K,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $e(E,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=i.get(T.depthTexture);D.__renderTarget=T,(!D.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),he(T.depthTexture,0);let V=D.__webglTexture,U=A(T);if(T.depthTexture.format===Gs)O(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,V,0,U):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,V,0);else if(T.depthTexture.format===Xs)O(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,V,0,U):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function rt(E){let T=i.get(E),v=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let D=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),D){let V=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,D.removeEventListener("dispose",V)};D.addEventListener("dispose",V),T.__depthDisposeCallback=V}T.__boundDepthTexture=D}if(E.depthTexture&&!T.__autoAllocateDepthBuffer){if(v)throw new Error("target.depthTexture not supported in Cube render targets");$e(T.__webglFramebuffer,E)}else if(v){T.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[D]),T.__webglDepthbuffer[D]===void 0)T.__webglDepthbuffer[D]=n.createRenderbuffer(),Oe(T.__webglDepthbuffer[D],E,!1);else{let V=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=T.__webglDepthbuffer[D];n.bindRenderbuffer(n.RENDERBUFFER,U),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,U)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Oe(T.__webglDepthbuffer,E,!1);else{let D=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,V),n.framebufferRenderbuffer(n.FRAMEBUFFER,D,n.RENDERBUFFER,V)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(E,T,v){let D=i.get(E);T!==void 0&&Qe(D.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),v!==void 0&&rt(E)}function Xe(E){let T=E.texture,v=i.get(E),D=i.get(T);E.addEventListener("dispose",C);let V=E.textures,U=E.isWebGLCubeRenderTarget===!0,J=V.length>1;if(J||(D.__webglTexture===void 0&&(D.__webglTexture=n.createTexture()),D.__version=T.version,o.memory.textures++),U){v.__webglFramebuffer=[];for(let te=0;te<6;te++)if(T.mipmaps&&T.mipmaps.length>0){v.__webglFramebuffer[te]=[];for(let K=0;K<T.mipmaps.length;K++)v.__webglFramebuffer[te][K]=n.createFramebuffer()}else v.__webglFramebuffer[te]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){v.__webglFramebuffer=[];for(let te=0;te<T.mipmaps.length;te++)v.__webglFramebuffer[te]=n.createFramebuffer()}else v.__webglFramebuffer=n.createFramebuffer();if(J)for(let te=0,K=V.length;te<K;te++){let me=i.get(V[te]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&O(E)===!1){v.__webglMultisampledFramebuffer=n.createFramebuffer(),v.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,v.__webglMultisampledFramebuffer);for(let te=0;te<V.length;te++){let K=V[te];v.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,v.__webglColorRenderbuffer[te]);let me=r.convert(K.format,K.colorSpace),ne=r.convert(K.type),Ae=x(K.internalFormat,me,ne,K.colorSpace,E.isXRRenderTarget===!0),be=A(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,be,Ae,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,v.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(v.__webglDepthRenderbuffer=n.createRenderbuffer(),Oe(v.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(U){t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture),Ke(n.TEXTURE_CUBE_MAP,T);for(let te=0;te<6;te++)if(T.mipmaps&&T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)Qe(v.__webglFramebuffer[te][K],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,K);else Qe(v.__webglFramebuffer[te],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);g(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(J){for(let te=0,K=V.length;te<K;te++){let me=V[te],ne=i.get(me);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture),Ke(n.TEXTURE_2D,me),Qe(v.__webglFramebuffer,E,me,n.COLOR_ATTACHMENT0+te,n.TEXTURE_2D,0),g(me)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(te=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,D.__webglTexture),Ke(te,T),T.mipmaps&&T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)Qe(v.__webglFramebuffer[K],E,T,n.COLOR_ATTACHMENT0,te,K);else Qe(v.__webglFramebuffer,E,T,n.COLOR_ATTACHMENT0,te,0);g(T)&&p(te),t.unbindTexture()}E.depthBuffer&&rt(E)}function Ee(E){let T=E.textures;for(let v=0,D=T.length;v<D;v++){let V=T[v];if(g(V)){let U=w(E),J=i.get(V).__webglTexture;t.bindTexture(U,J),p(U),t.unbindTexture()}}}let we=[],N=[];function Ne(E){if(E.samples>0){if(O(E)===!1){let T=E.textures,v=E.width,D=E.height,V=n.COLOR_BUFFER_BIT,U=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=i.get(E),te=T.length>1;if(te)for(let K=0;K<T.length;K++)t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,J.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let K=0;K<T.length;K++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(V|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(V|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,J.__webglColorRenderbuffer[K]);let me=i.get(T[K]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0)}n.blitFramebuffer(0,0,v,D,0,0,v,D,V,n.NEAREST),l===!0&&(we.length=0,N.length=0,we.push(n.COLOR_ATTACHMENT0+K),E.depthBuffer&&E.resolveDepthBuffer===!1&&(we.push(U),N.push(U),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let K=0;K<T.length;K++){t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,J.__webglColorRenderbuffer[K]);let me=i.get(T[K]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,J.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.TEXTURE_2D,me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let T=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function A(E){return Math.min(s.maxSamples,E.samples)}function O(E){let T=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function z(E){let T=o.render.frame;f.get(E)!==T&&(f.set(E,T),E.update())}function Q(E,T){let v=E.colorSpace,D=E.format,V=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||v!==qs&&v!==as&&(Nt.getTransfer(v)===Ht?(D!==Si||V!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",v)),T}function X(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=ee,this.setTexture2D=he,this.setTexture2DArray=re,this.setTexture3D=ve,this.setTextureCube=le,this.rebindTextures=nt,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Qe,this.useMultisampledRTT=O}function Y_(n,e){function t(i,s=as){let r,o=Nt.getTransfer(s);if(i===ki)return n.UNSIGNED_BYTE;if(i===Xl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xh)return n.BYTE;if(i===qh)return n.SHORT;if(i===ro)return n.UNSIGNED_SHORT;if(i===Wl)return n.INT;if(i===Es)return n.UNSIGNED_INT;if(i===Ii)return n.FLOAT;if(i===oo)return n.HALF_FLOAT;if(i===Zh)return n.ALPHA;if(i===Jh)return n.RGB;if(i===Si)return n.RGBA;if(i===$h)return n.LUMINANCE;if(i===Kh)return n.LUMINANCE_ALPHA;if(i===Gs)return n.DEPTH_COMPONENT;if(i===Xs)return n.DEPTH_STENCIL;if(i===Yl)return n.RED;if(i===Zl)return n.RED_INTEGER;if(i===Qh)return n.RG;if(i===Jl)return n.RG_INTEGER;if(i===$l)return n.RGBA_INTEGER;if(i===ca||i===ha||i===fa||i===ua)if(o===Ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kl||i===Ql||i===jl||i===ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tc||i===nc||i===ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tc||i===nc)return o===Ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ic)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===fc||i===uc||i===dc||i===pc||i===mc||i===gc||i===_c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ac)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_c)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===da||i===xc||i===yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===da)return o===Ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jh||i===vc||i===Mc||i===bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===da)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J_=`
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

}`,Sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ui({vertexShader:Z_,fragmentShader:J_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new Qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wf=class extends ts{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,m=null,y=new Sf,g=t.getContextAttributes(),p=null,w=null,x=[],_=[],I=new Ye,M=null,C=new yn;C.viewport=new Gt;let F=new yn;F.viewport=new Gt;let R=[C,F],S=new Il,k=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let Pe=x[ce];return Pe===void 0&&(Pe=new Jr,x[ce]=Pe),Pe.getTargetRaySpace()},this.getControllerGrip=function(ce){let Pe=x[ce];return Pe===void 0&&(Pe=new Jr,x[ce]=Pe),Pe.getGripSpace()},this.getHand=function(ce){let Pe=x[ce];return Pe===void 0&&(Pe=new Jr,x[ce]=Pe),Pe.getHandSpace()};function j(ce){let Pe=_.indexOf(ce.inputSource);if(Pe===-1)return;let Qe=x[Pe];Qe!==void 0&&(Qe.update(ce.inputSource,ce.frame,c||o),Qe.dispatchEvent({type:ce.type,data:ce.inputSource}))}function Z(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",he);for(let ce=0;ce<x.length;ce++){let Pe=_[ce];Pe!==null&&(_[ce]=null,x[ce].disconnect(Pe))}k=null,ee=null,y.reset(),e.setRenderTarget(p),d=null,u=null,h=null,s=null,w=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){a=ce,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ce){c=ce},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",he),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(I),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Qe=null,Oe=null,$e=null;g.depth&&($e=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Qe=g.stencil?Xs:Gs,Oe=g.stencil?sr:Es);let rt={colorFormat:t.RGBA8,depthFormat:$e,scaleFactor:r};h=new XRWebGLBinding(s,t),u=h.createProjectionLayer(rt),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Bi(u.textureWidth,u.textureHeight,{format:Si,type:ki,depthTexture:new qo(u.textureWidth,u.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Qe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Qe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Qe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Bi(d.framebufferWidth,d.framebufferHeight,{format:Si,type:ki,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Re.setContext(s),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function he(ce){for(let Pe=0;Pe<ce.removed.length;Pe++){let Qe=ce.removed[Pe],Oe=_.indexOf(Qe);Oe>=0&&(_[Oe]=null,x[Oe].disconnect(Qe))}for(let Pe=0;Pe<ce.added.length;Pe++){let Qe=ce.added[Pe],Oe=_.indexOf(Qe);if(Oe===-1){for(let rt=0;rt<x.length;rt++)if(rt>=_.length){_.push(Qe),Oe=rt;break}else if(_[rt]===null){_[rt]=Qe,Oe=rt;break}if(Oe===-1)break}let $e=x[Oe];$e&&$e.connect(Qe)}}let re=new H,ve=new H;function le(ce,Pe,Qe){re.setFromMatrixPosition(Pe.matrixWorld),ve.setFromMatrixPosition(Qe.matrixWorld);let Oe=re.distanceTo(ve),$e=Pe.projectionMatrix.elements,rt=Qe.projectionMatrix.elements,nt=$e[14]/($e[10]-1),Xe=$e[14]/($e[10]+1),Ee=($e[9]+1)/$e[5],we=($e[9]-1)/$e[5],N=($e[8]-1)/$e[0],Ne=(rt[8]+1)/rt[0],A=nt*N,O=nt*Ne,z=Oe/(-N+Ne),Q=z*-N;if(Pe.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(Q),ce.translateZ(z),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),$e[10]===-1)ce.projectionMatrix.copy(Pe.projectionMatrix),ce.projectionMatrixInverse.copy(Pe.projectionMatrixInverse);else{let X=nt+z,E=Xe+z,T=A-Q,v=O+(Oe-Q),D=Ee*Xe/E*X,V=we*Xe/E*X;ce.projectionMatrix.makePerspective(T,v,D,V,X,E),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function fe(ce,Pe){Pe===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(Pe.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let Pe=ce.near,Qe=ce.far;y.texture!==null&&(y.depthNear>0&&(Pe=y.depthNear),y.depthFar>0&&(Qe=y.depthFar)),S.near=F.near=C.near=Pe,S.far=F.far=C.far=Qe,(k!==S.near||ee!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),k=S.near,ee=S.far),C.layers.mask=ce.layers.mask|2,F.layers.mask=ce.layers.mask|4,S.layers.mask=C.layers.mask|F.layers.mask;let Oe=ce.parent,$e=S.cameras;fe(S,Oe);for(let rt=0;rt<$e.length;rt++)fe($e[rt],Oe);$e.length===2?le(S,C,F):S.projectionMatrix.copy(C.projectionMatrix),Se(ce,S,Oe)};function Se(ce,Pe,Qe){Qe===null?ce.matrix.copy(Pe.matrixWorld):(ce.matrix.copy(Qe.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(Pe.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(Pe.projectionMatrix),ce.projectionMatrixInverse.copy(Pe.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=Hr*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(ce){l=ce,u!==null&&(u.fixedFoveation=ce),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ce)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(S)};let He=null;function Ke(ce,Pe){if(f=Pe.getViewerPose(c||o),m=Pe,f!==null){let Qe=f.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let Oe=!1;Qe.length!==S.cameras.length&&(S.cameras.length=0,Oe=!0);for(let nt=0;nt<Qe.length;nt++){let Xe=Qe[nt],Ee=null;if(d!==null)Ee=d.getViewport(Xe);else{let N=h.getViewSubImage(u,Xe);Ee=N.viewport,nt===0&&(e.setRenderTargetTextures(w,N.colorTexture,u.ignoreDepthValues?void 0:N.depthStencilTexture),e.setRenderTarget(w))}let we=R[nt];we===void 0&&(we=new yn,we.layers.enable(nt),we.viewport=new Gt,R[nt]=we),we.matrix.fromArray(Xe.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Xe.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),nt===0&&(S.matrix.copy(we.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Oe===!0&&S.cameras.push(we)}let $e=s.enabledFeatures;if($e&&$e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let nt=h.getDepthInformation(Qe[0]);nt&&nt.isValid&&nt.texture&&y.init(e,nt,s.renderState)}}for(let Qe=0;Qe<x.length;Qe++){let Oe=_[Qe],$e=x[Qe];Oe!==null&&$e!==void 0&&$e.update(Oe,Pe,c||o)}He&&He(ce,Pe),Pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Pe}),m=null}let Re=new jd;Re.setAnimationLoop(Ke),this.setAnimationLoop=function(ce){He=ce},this.dispose=function(){}}},lr=new Hn,$_=new kt;function K_(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,of(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,w,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,w,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let w=e.get(p),x=w.envMap,_=w.envMapRotation;x&&(g.envMap.value=x,lr.copy(_),lr.x*=-1,lr.y*=-1,lr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),g.envMapRotation.value.setFromMatrix4($_.makeRotationFromEuler(lr)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let w=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Q_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){let _=x.program;i.uniformBlockBinding(w,_)}function c(w,x){let _=s[w.id];_===void 0&&(m(w),_=f(w),s[w.id]=_,w.addEventListener("dispose",g));let I=x.program;i.updateUBOMapping(w,I);let M=e.render.frame;r[w.id]!==M&&(u(w),r[w.id]=M)}function f(w){let x=h();w.__bindingPointIndex=x;let _=n.createBuffer(),I=w.__size,M=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,I,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,_),_}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let x=s[w.id],_=w.uniforms,I=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let M=0,C=_.length;M<C;M++){let F=Array.isArray(_[M])?_[M]:[_[M]];for(let R=0,S=F.length;R<S;R++){let k=F[R];if(d(k,M,R,I)===!0){let ee=k.__offset,j=Array.isArray(k.value)?k.value:[k.value],Z=0;for(let he=0;he<j.length;he++){let re=j[he],ve=y(re);typeof re=="number"||typeof re=="boolean"?(k.__data[0]=re,n.bufferSubData(n.UNIFORM_BUFFER,ee+Z,k.__data)):re.isMatrix3?(k.__data[0]=re.elements[0],k.__data[1]=re.elements[1],k.__data[2]=re.elements[2],k.__data[3]=0,k.__data[4]=re.elements[3],k.__data[5]=re.elements[4],k.__data[6]=re.elements[5],k.__data[7]=0,k.__data[8]=re.elements[6],k.__data[9]=re.elements[7],k.__data[10]=re.elements[8],k.__data[11]=0):(re.toArray(k.__data,Z),Z+=ve.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,ee,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,x,_,I){let M=w.value,C=x+"_"+_;if(I[C]===void 0)return typeof M=="number"||typeof M=="boolean"?I[C]=M:I[C]=M.clone(),!0;{let F=I[C];if(typeof M=="number"||typeof M=="boolean"){if(F!==M)return I[C]=M,!0}else if(F.equals(M)===!1)return F.copy(M),!0}return!1}function m(w){let x=w.uniforms,_=0,I=16;for(let C=0,F=x.length;C<F;C++){let R=Array.isArray(x[C])?x[C]:[x[C]];for(let S=0,k=R.length;S<k;S++){let ee=R[S],j=Array.isArray(ee.value)?ee.value:[ee.value];for(let Z=0,he=j.length;Z<he;Z++){let re=j[Z],ve=y(re),le=_%I,fe=le%ve.boundary,Se=le+fe;_+=fe,Se!==0&&I-Se<ve.storage&&(_+=I-Se),ee.__data=new Float32Array(ve.storage/Float32Array.BYTES_PER_ELEMENT),ee.__offset=_,_+=ve.storage}}}let M=_%I;return M>0&&(_+=I-M),w.__size=_,w.__cache={},this}function y(w){let x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function g(w){let x=w.target;x.removeEventListener("dispose",g);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Rc=class{constructor(e={}){let{canvas:t=vd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,p=null,w=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Kt,this.toneMapping=os,this.toneMappingExposure=1;let _=this,I=!1,M=0,C=0,F=null,R=-1,S=null,k=new Gt,ee=new Gt,j=null,Z=new pt(0),he=0,re=t.width,ve=t.height,le=1,fe=null,Se=null,He=new Gt(0,0,re,ve),Ke=new Gt(0,0,re,ve),Re=!1,ce=new Qr,Pe=!1,Qe=!1;this.transmissionResolutionScale=1;let Oe=new kt,$e=new kt,rt=new H,nt=new Gt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function we(){return F===null?le:1}let N=i;function Ne(L,se){return t.getContext(L,se)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",P,!1),t.addEventListener("webglcontextrestored",q,!1),t.addEventListener("webglcontextcreationerror",b,!1),N===null){let se="webgl2";if(N=Ne(se,L),N===null)throw Ne(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let A,O,z,Q,X,E,T,v,D,V,U,J,te,K,me,ne,Ae,be,ke,Le,st,Je,tt,$;function Ie(){A=new g2(N),A.init(),Je=new Y_(N,A),O=new c2(N,A,e,Je),z=new X_(N,A),O.reverseDepthBuffer&&u&&z.buffers.depth.setReversed(!0),Q=new y2(N),X=new L_,E=new q_(N,A,z,X,O,Je,Q),T=new f2(_),v=new m2(_),D=new T0(N),tt=new a2(N,D),V=new _2(N,D,Q,tt),U=new M2(N,V,D,Q),ke=new v2(N,O,E),ne=new h2(X),J=new I_(_,T,v,A,O,tt,ne),te=new K_(_,X),K=new U_,me=new z_(A),be=new o2(_,T,v,z,U,d,l),Ae=new H_(_,U,O),$=new Q_(N,Q,O,z),Le=new l2(N,A,Q),st=new x2(N,A,Q),Q.programs=J.programs,_.capabilities=O,_.extensions=A,_.properties=X,_.renderLists=K,_.shadowMap=Ae,_.state=z,_.info=Q}Ie();let ie=new wf(_,N);this.xr=ie,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let L=A.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=A.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(L){L!==void 0&&(le=L,this.setSize(re,ve,!1))},this.getSize=function(L){return L.set(re,ve)},this.setSize=function(L,se,de=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}re=L,ve=se,t.width=Math.floor(L*le),t.height=Math.floor(se*le),de===!0&&(t.style.width=L+"px",t.style.height=se+"px"),this.setViewport(0,0,L,se)},this.getDrawingBufferSize=function(L){return L.set(re*le,ve*le).floor()},this.setDrawingBufferSize=function(L,se,de){re=L,ve=se,le=de,t.width=Math.floor(L*de),t.height=Math.floor(se*de),this.setViewport(0,0,L,se)},this.getCurrentViewport=function(L){return L.copy(k)},this.getViewport=function(L){return L.copy(He)},this.setViewport=function(L,se,de,ge){L.isVector4?He.set(L.x,L.y,L.z,L.w):He.set(L,se,de,ge),z.viewport(k.copy(He).multiplyScalar(le).round())},this.getScissor=function(L){return L.copy(Ke)},this.setScissor=function(L,se,de,ge){L.isVector4?Ke.set(L.x,L.y,L.z,L.w):Ke.set(L,se,de,ge),z.scissor(ee.copy(Ke).multiplyScalar(le).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(L){z.setScissorTest(Re=L)},this.setOpaqueSort=function(L){fe=L},this.setTransparentSort=function(L){Se=L},this.getClearColor=function(L){return L.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(L=!0,se=!0,de=!0){let ge=0;if(L){let oe=!1;if(F!==null){let Ve=F.texture.format;oe=Ve===$l||Ve===Jl||Ve===Zl}if(oe){let Ve=F.texture.type,pe=Ve===ki||Ve===Es||Ve===ro||Ve===sr||Ve===Xl||Ve===ql,xe=be.getClearColor(),Me=be.getClearAlpha(),De=xe.r,Ge=xe.g,qe=xe.b;pe?(m[0]=De,m[1]=Ge,m[2]=qe,m[3]=Me,N.clearBufferuiv(N.COLOR,0,m)):(y[0]=De,y[1]=Ge,y[2]=qe,y[3]=Me,N.clearBufferiv(N.COLOR,0,y))}else ge|=N.COLOR_BUFFER_BIT}se&&(ge|=N.DEPTH_BUFFER_BIT),de&&(ge|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ge)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",P,!1),t.removeEventListener("webglcontextrestored",q,!1),t.removeEventListener("webglcontextcreationerror",b,!1),be.dispose(),K.dispose(),me.dispose(),X.dispose(),T.dispose(),v.dispose(),U.dispose(),tt.dispose(),$.dispose(),J.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Y),ie.removeEventListener("sessionend",Ce),Be.stop()};function P(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function q(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let L=Q.autoReset,se=Ae.enabled,de=Ae.autoUpdate,ge=Ae.needsUpdate,oe=Ae.type;Ie(),Q.autoReset=L,Ae.enabled=se,Ae.autoUpdate=de,Ae.needsUpdate=ge,Ae.type=oe}function b(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function B(L){let se=L.target;se.removeEventListener("dispose",B),W(se)}function W(L){ae(L),X.remove(L)}function ae(L){let se=X.get(L).programs;se!==void 0&&(se.forEach(function(de){J.releaseProgram(de)}),L.isShaderMaterial&&J.releaseShaderCache(L))}this.renderBufferDirect=function(L,se,de,ge,oe,Ve){se===null&&(se=Xe);let pe=oe.isMesh&&oe.matrixWorld.determinant()<0,xe=ni(L,se,de,ge,oe);z.setMaterial(ge,pe);let Me=de.index,De=1;if(ge.wireframe===!0){if(Me=V.getWireframeAttribute(de),Me===void 0)return;De=2}let Ge=de.drawRange,qe=de.attributes.position,lt=Ge.start*De,ut=(Ge.start+Ge.count)*De;Ve!==null&&(lt=Math.max(lt,Ve.start*De),ut=Math.min(ut,(Ve.start+Ve.count)*De)),Me!==null?(lt=Math.max(lt,0),ut=Math.min(ut,Me.count)):qe!=null&&(lt=Math.max(lt,0),ut=Math.min(ut,qe.count));let dt=ut-lt;if(dt<0||dt===1/0)return;tt.setup(oe,ge,xe,de,Me);let ft,_t=Le;if(Me!==null&&(ft=D.get(Me),_t=st,_t.setIndex(ft)),oe.isMesh)ge.wireframe===!0?(z.setLineWidth(ge.wireframeLinewidth*we()),_t.setMode(N.LINES)):_t.setMode(N.TRIANGLES);else if(oe.isLine){let it=ge.linewidth;it===void 0&&(it=1),z.setLineWidth(it*we()),oe.isLineSegments?_t.setMode(N.LINES):oe.isLineLoop?_t.setMode(N.LINE_LOOP):_t.setMode(N.LINE_STRIP)}else oe.isPoints?_t.setMode(N.POINTS):oe.isSprite&&_t.setMode(N.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)As("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(A.get("WEBGL_multi_draw"))_t.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let it=oe._multiDrawStarts,nn=oe._multiDrawCounts,Bt=oe._multiDrawCount,ii=Me?D.get(Me).bytesPerElement:1,Ni=X.get(ge).currentProgram.getUniforms();for(let En=0;En<Bt;En++)Ni.setValue(N,"_gl_DrawID",En),_t.render(it[En]/ii,nn[En])}else if(oe.isInstancedMesh)_t.renderInstances(lt,dt,oe.count);else if(de.isInstancedBufferGeometry){let it=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,nn=Math.min(de.instanceCount,it);_t.renderInstances(lt,dt,nn)}else _t.render(lt,dt)};function G(L,se,de){L.transparent===!0&&L.side===jt&&L.forceSinglePass===!1?(L.side=Pn,L.needsUpdate=!0,vt(L,se,de),L.side=es,L.needsUpdate=!0,vt(L,se,de),L.side=jt):vt(L,se,de)}this.compile=function(L,se,de=null){de===null&&(de=L),p=me.get(de),p.init(se),x.push(p),de.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),L!==de&&L.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),p.setupLights();let ge=new Set;return L.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Ve=oe.material;if(Ve)if(Array.isArray(Ve))for(let pe=0;pe<Ve.length;pe++){let xe=Ve[pe];G(xe,de,oe),ge.add(xe)}else G(Ve,de,oe),ge.add(Ve)}),p=x.pop(),ge},this.compileAsync=function(L,se,de=null){let ge=this.compile(L,se,de);return new Promise(oe=>{function Ve(){if(ge.forEach(function(pe){X.get(pe).currentProgram.isReady()&&ge.delete(pe)}),ge.size===0){oe(L);return}setTimeout(Ve,10)}A.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let _e=null;function ue(L){_e&&_e(L)}function Y(){Be.stop()}function Ce(){Be.start()}let Be=new jd;Be.setAnimationLoop(ue),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(L){_e=L,ie.setAnimationLoop(L),L===null?Be.stop():Be.start()},ie.addEventListener("sessionstart",Y),ie.addEventListener("sessionend",Ce),this.render=function(L,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(se),se=ie.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,se,F),p=me.get(L,x.length),p.init(se),x.push(p),$e.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),ce.setFromProjectionMatrix($e),Qe=this.localClippingEnabled,Pe=ne.init(this.clippingPlanes,Qe),g=K.get(L,w.length),g.init(),w.push(g),ie.enabled===!0&&ie.isPresenting===!0){let Ve=_.xr.getDepthSensingMesh();Ve!==null&&Te(Ve,se,-1/0,_.sortObjects)}Te(L,se,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(fe,Se),Ee=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Ee&&be.addToRenderList(g,L),this.info.render.frame++,Pe===!0&&ne.beginShadows();let de=p.state.shadowsArray;Ae.render(de,L,se),Pe===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let ge=g.opaque,oe=g.transmissive;if(p.setupLights(),se.isArrayCamera){let Ve=se.cameras;if(oe.length>0)for(let pe=0,xe=Ve.length;pe<xe;pe++){let Me=Ve[pe];mt(ge,oe,L,Me)}Ee&&be.render(L);for(let pe=0,xe=Ve.length;pe<xe;pe++){let Me=Ve[pe];Fe(g,L,Me,Me.viewport)}}else oe.length>0&&mt(ge,oe,L,se),Ee&&be.render(L),Fe(g,L,se);F!==null&&C===0&&(E.updateMultisampleRenderTarget(F),E.updateRenderTargetMipmap(F)),L.isScene===!0&&L.onAfterRender(_,L,se),tt.resetDefaultState(),R=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],Pe===!0&&ne.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function Te(L,se,de,ge){if(L.visible===!1)return;if(L.layers.test(se.layers)){if(L.isGroup)de=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(se);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ce.intersectsSprite(L)){ge&&nt.setFromMatrixPosition(L.matrixWorld).applyMatrix4($e);let pe=U.update(L),xe=L.material;xe.visible&&g.push(L,pe,xe,de,nt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ce.intersectsObject(L))){let pe=U.update(L),xe=L.material;if(ge&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),nt.copy(L.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),nt.copy(pe.boundingSphere.center)),nt.applyMatrix4(L.matrixWorld).applyMatrix4($e)),Array.isArray(xe)){let Me=pe.groups;for(let De=0,Ge=Me.length;De<Ge;De++){let qe=Me[De],lt=xe[qe.materialIndex];lt&&lt.visible&&g.push(L,pe,lt,de,nt.z,qe)}}else xe.visible&&g.push(L,pe,xe,de,nt.z,null)}}let Ve=L.children;for(let pe=0,xe=Ve.length;pe<xe;pe++)Te(Ve[pe],se,de,ge)}function Fe(L,se,de,ge){let oe=L.opaque,Ve=L.transmissive,pe=L.transparent;p.setupLightsView(de),Pe===!0&&ne.setGlobalState(_.clippingPlanes,de),ge&&z.viewport(k.copy(ge)),oe.length>0&&xt(oe,se,de),Ve.length>0&&xt(Ve,se,de),pe.length>0&&xt(pe,se,de),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function mt(L,se,de,ge){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ge.id]===void 0&&(p.state.transmissionRenderTarget[ge.id]=new Bi(1,1,{generateMipmaps:!0,type:A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float")?oo:ki,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Nt.workingColorSpace}));let Ve=p.state.transmissionRenderTarget[ge.id],pe=ge.viewport||k;Ve.setSize(pe.z*_.transmissionResolutionScale,pe.w*_.transmissionResolutionScale);let xe=_.getRenderTarget();_.setRenderTarget(Ve),_.getClearColor(Z),he=_.getClearAlpha(),he<1&&_.setClearColor(16777215,.5),_.clear(),Ee&&be.render(de);let Me=_.toneMapping;_.toneMapping=os;let De=ge.viewport;if(ge.viewport!==void 0&&(ge.viewport=void 0),p.setupLightsView(ge),Pe===!0&&ne.setGlobalState(_.clippingPlanes,ge),xt(L,de,ge),E.updateMultisampleRenderTarget(Ve),E.updateRenderTargetMipmap(Ve),A.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let qe=0,lt=se.length;qe<lt;qe++){let ut=se[qe],dt=ut.object,ft=ut.geometry,_t=ut.material,it=ut.group;if(_t.side===jt&&dt.layers.test(ge.layers)){let nn=_t.side;_t.side=Pn,_t.needsUpdate=!0,at(dt,de,ge,ft,_t,it),_t.side=nn,_t.needsUpdate=!0,Ge=!0}}Ge===!0&&(E.updateMultisampleRenderTarget(Ve),E.updateRenderTargetMipmap(Ve))}_.setRenderTarget(xe),_.setClearColor(Z,he),De!==void 0&&(ge.viewport=De),_.toneMapping=Me}function xt(L,se,de){let ge=se.isScene===!0?se.overrideMaterial:null;for(let oe=0,Ve=L.length;oe<Ve;oe++){let pe=L[oe],xe=pe.object,Me=pe.geometry,De=ge===null?pe.material:ge,Ge=pe.group;xe.layers.test(de.layers)&&at(xe,se,de,Me,De,Ge)}}function at(L,se,de,ge,oe,Ve){L.onBeforeRender(_,se,de,ge,oe,Ve),L.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),oe.onBeforeRender(_,se,de,ge,L,Ve),oe.transparent===!0&&oe.side===jt&&oe.forceSinglePass===!1?(oe.side=Pn,oe.needsUpdate=!0,_.renderBufferDirect(de,se,ge,oe,L,Ve),oe.side=es,oe.needsUpdate=!0,_.renderBufferDirect(de,se,ge,oe,L,Ve),oe.side=jt):_.renderBufferDirect(de,se,ge,oe,L,Ve),L.onAfterRender(_,se,de,ge,oe,Ve)}function vt(L,se,de){se.isScene!==!0&&(se=Xe);let ge=X.get(L),oe=p.state.lights,Ve=p.state.shadowsArray,pe=oe.state.version,xe=J.getParameters(L,oe.state,Ve,se,de),Me=J.getProgramCacheKey(xe),De=ge.programs;ge.environment=L.isMeshStandardMaterial?se.environment:null,ge.fog=se.fog,ge.envMap=(L.isMeshStandardMaterial?v:T).get(L.envMap||ge.environment),ge.envMapRotation=ge.environment!==null&&L.envMap===null?se.environmentRotation:L.envMapRotation,De===void 0&&(L.addEventListener("dispose",B),De=new Map,ge.programs=De);let Ge=De.get(Me);if(Ge!==void 0){if(ge.currentProgram===Ge&&ge.lightsStateVersion===pe)return Vt(L,xe),Ge}else xe.uniforms=J.getUniforms(L),L.onBeforeCompile(xe,_),Ge=J.acquireProgram(xe,Me),De.set(Me,Ge),ge.uniforms=xe.uniforms;let qe=ge.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(qe.clippingPlanes=ne.uniform),Vt(L,xe),ge.needsLights=Ue(L),ge.lightsStateVersion=pe,ge.needsLights&&(qe.ambientLightColor.value=oe.state.ambient,qe.lightProbe.value=oe.state.probe,qe.directionalLights.value=oe.state.directional,qe.directionalLightShadows.value=oe.state.directionalShadow,qe.spotLights.value=oe.state.spot,qe.spotLightShadows.value=oe.state.spotShadow,qe.rectAreaLights.value=oe.state.rectArea,qe.ltc_1.value=oe.state.rectAreaLTC1,qe.ltc_2.value=oe.state.rectAreaLTC2,qe.pointLights.value=oe.state.point,qe.pointLightShadows.value=oe.state.pointShadow,qe.hemisphereLights.value=oe.state.hemi,qe.directionalShadowMap.value=oe.state.directionalShadowMap,qe.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,qe.spotShadowMap.value=oe.state.spotShadowMap,qe.spotLightMatrix.value=oe.state.spotLightMatrix,qe.spotLightMap.value=oe.state.spotLightMap,qe.pointShadowMap.value=oe.state.pointShadowMap,qe.pointShadowMatrix.value=oe.state.pointShadowMatrix),ge.currentProgram=Ge,ge.uniformsList=null,Ge}function It(L){if(L.uniformsList===null){let se=L.currentProgram.getUniforms();L.uniformsList=co.seqWithValue(se.seq,L.uniforms)}return L.uniformsList}function Vt(L,se){let de=X.get(L);de.outputColorSpace=se.outputColorSpace,de.batching=se.batching,de.batchingColor=se.batchingColor,de.instancing=se.instancing,de.instancingColor=se.instancingColor,de.instancingMorph=se.instancingMorph,de.skinning=se.skinning,de.morphTargets=se.morphTargets,de.morphNormals=se.morphNormals,de.morphColors=se.morphColors,de.morphTargetsCount=se.morphTargetsCount,de.numClippingPlanes=se.numClippingPlanes,de.numIntersection=se.numClipIntersection,de.vertexAlphas=se.vertexAlphas,de.vertexTangents=se.vertexTangents,de.toneMapping=se.toneMapping}function ni(L,se,de,ge,oe){se.isScene!==!0&&(se=Xe),E.resetTextureUnits();let Ve=se.fog,pe=ge.isMeshStandardMaterial?se.environment:null,xe=F===null?_.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:qs,Me=(ge.isMeshStandardMaterial?v:T).get(ge.envMap||pe),De=ge.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,Ge=!!de.attributes.tangent&&(!!ge.normalMap||ge.anisotropy>0),qe=!!de.morphAttributes.position,lt=!!de.morphAttributes.normal,ut=!!de.morphAttributes.color,dt=os;ge.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(dt=_.toneMapping);let ft=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,_t=ft!==void 0?ft.length:0,it=X.get(ge),nn=p.state.lights;if(Pe===!0&&(Qe===!0||L!==S)){let qt=L===S&&ge.id===R;ne.setState(ge,L,qt)}let Bt=!1;ge.version===it.__version?(it.needsLights&&it.lightsStateVersion!==nn.state.version||it.outputColorSpace!==xe||oe.isBatchedMesh&&it.batching===!1||!oe.isBatchedMesh&&it.batching===!0||oe.isBatchedMesh&&it.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&it.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&it.instancing===!1||!oe.isInstancedMesh&&it.instancing===!0||oe.isSkinnedMesh&&it.skinning===!1||!oe.isSkinnedMesh&&it.skinning===!0||oe.isInstancedMesh&&it.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&it.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&it.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&it.instancingMorph===!1&&oe.morphTexture!==null||it.envMap!==Me||ge.fog===!0&&it.fog!==Ve||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==ne.numPlanes||it.numIntersection!==ne.numIntersection)||it.vertexAlphas!==De||it.vertexTangents!==Ge||it.morphTargets!==qe||it.morphNormals!==lt||it.morphColors!==ut||it.toneMapping!==dt||it.morphTargetsCount!==_t)&&(Bt=!0):(Bt=!0,it.__version=ge.version);let ii=it.currentProgram;Bt===!0&&(ii=vt(ge,se,oe));let Ni=!1,En=!1,Fs=!1,Rt=ii.getUniforms(),si=it.uniforms;if(z.useProgram(ii.program)&&(Ni=!0,En=!0,Fs=!0),ge.id!==R&&(R=ge.id,En=!0),Ni||S!==L){z.buffers.depth.getReversed()?(Oe.copy(L.projectionMatrix),bd(Oe),Sd(Oe),Rt.setValue(N,"projectionMatrix",Oe)):Rt.setValue(N,"projectionMatrix",L.projectionMatrix),Rt.setValue(N,"viewMatrix",L.matrixWorldInverse);let Ot=Rt.map.cameraPosition;Ot!==void 0&&Ot.setValue(N,rt.setFromMatrixPosition(L.matrixWorld)),O.logarithmicDepthBuffer&&Rt.setValue(N,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ge.isMeshPhongMaterial||ge.isMeshToonMaterial||ge.isMeshLambertMaterial||ge.isMeshBasicMaterial||ge.isMeshStandardMaterial||ge.isShaderMaterial)&&Rt.setValue(N,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,En=!0,Fs=!0)}if(oe.isSkinnedMesh){Rt.setOptional(N,oe,"bindMatrix"),Rt.setOptional(N,oe,"bindMatrixInverse");let qt=oe.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Rt.setValue(N,"boneTexture",qt.boneTexture,E))}oe.isBatchedMesh&&(Rt.setOptional(N,oe,"batchingTexture"),Rt.setValue(N,"batchingTexture",oe._matricesTexture,E),Rt.setOptional(N,oe,"batchingIdTexture"),Rt.setValue(N,"batchingIdTexture",oe._indirectTexture,E),Rt.setOptional(N,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Rt.setValue(N,"batchingColorTexture",oe._colorsTexture,E));let Jt=de.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&ke.update(oe,de,ii),(En||it.receiveShadow!==oe.receiveShadow)&&(it.receiveShadow=oe.receiveShadow,Rt.setValue(N,"receiveShadow",oe.receiveShadow)),ge.isMeshGouraudMaterial&&ge.envMap!==null&&(si.envMap.value=Me,si.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),ge.isMeshStandardMaterial&&ge.envMap===null&&se.environment!==null&&(si.envMapIntensity.value=se.environmentIntensity),En&&(Rt.setValue(N,"toneMappingExposure",_.toneMappingExposure),it.needsLights&&bo(si,Fs),Ve&&ge.fog===!0&&te.refreshFogUniforms(si,Ve),te.refreshMaterialUniforms(si,ge,le,ve,p.state.transmissionRenderTarget[L.id]),co.upload(N,It(it),si,E)),ge.isShaderMaterial&&ge.uniformsNeedUpdate===!0&&(co.upload(N,It(it),si,E),ge.uniformsNeedUpdate=!1),ge.isSpriteMaterial&&Rt.setValue(N,"center",oe.center),Rt.setValue(N,"modelViewMatrix",oe.modelViewMatrix),Rt.setValue(N,"normalMatrix",oe.normalMatrix),Rt.setValue(N,"modelMatrix",oe.matrixWorld),ge.isShaderMaterial||ge.isRawShaderMaterial){let qt=ge.uniformsGroups;for(let Ot=0,pn=qt.length;Ot<pn;Ot++){let Bn=qt[Ot];$.update(Bn,ii),$.bind(Bn,ii)}}return ii}function bo(L,se){L.ambientLightColor.needsUpdate=se,L.lightProbe.needsUpdate=se,L.directionalLights.needsUpdate=se,L.directionalLightShadows.needsUpdate=se,L.pointLights.needsUpdate=se,L.pointLightShadows.needsUpdate=se,L.spotLights.needsUpdate=se,L.spotLightShadows.needsUpdate=se,L.rectAreaLights.needsUpdate=se,L.hemisphereLights.needsUpdate=se}function Ue(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(L,se,de){X.get(L.texture).__webglTexture=se,X.get(L.depthTexture).__webglTexture=de;let ge=X.get(L);ge.__hasExternalTextures=!0,ge.__autoAllocateDepthBuffer=de===void 0,ge.__autoAllocateDepthBuffer||A.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ge.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,se){let de=X.get(L);de.__webglFramebuffer=se,de.__useDefaultFramebuffer=se===void 0};let Wt=N.createFramebuffer();this.setRenderTarget=function(L,se=0,de=0){F=L,M=se,C=de;let ge=!0,oe=null,Ve=!1,pe=!1;if(L){let Me=X.get(L);if(Me.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(N.FRAMEBUFFER,null),ge=!1;else if(Me.__webglFramebuffer===void 0)E.setupRenderTarget(L);else if(Me.__hasExternalTextures)E.rebindTextures(L,X.get(L.texture).__webglTexture,X.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let qe=L.depthTexture;if(Me.__boundDepthTexture!==qe){if(qe!==null&&X.has(qe)&&(L.width!==qe.image.width||L.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(L)}}let De=L.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(pe=!0);let Ge=X.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ge[se])?oe=Ge[se][de]:oe=Ge[se],Ve=!0):L.samples>0&&E.useMultisampledRTT(L)===!1?oe=X.get(L).__webglMultisampledFramebuffer:Array.isArray(Ge)?oe=Ge[de]:oe=Ge,k.copy(L.viewport),ee.copy(L.scissor),j=L.scissorTest}else k.copy(He).multiplyScalar(le).floor(),ee.copy(Ke).multiplyScalar(le).floor(),j=Re;if(de!==0&&(oe=Wt),z.bindFramebuffer(N.FRAMEBUFFER,oe)&&ge&&z.drawBuffers(L,oe),z.viewport(k),z.scissor(ee),z.setScissorTest(j),Ve){let Me=X.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me.__webglTexture,de)}else if(pe){let Me=X.get(L.texture),De=se;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Me.__webglTexture,de,De)}else if(L!==null&&de!==0){let Me=X.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Me.__webglTexture,de)}R=-1},this.readRenderTargetPixels=function(L,se,de,ge,oe,Ve,pe){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=X.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&pe!==void 0&&(xe=xe[pe]),xe){z.bindFramebuffer(N.FRAMEBUFFER,xe);try{let Me=L.texture,De=Me.format,Ge=Me.type;if(!O.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=L.width-ge&&de>=0&&de<=L.height-oe&&N.readPixels(se,de,ge,oe,Je.convert(De),Je.convert(Ge),Ve)}finally{let Me=F!==null?X.get(F).__webglFramebuffer:null;z.bindFramebuffer(N.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(L,se,de,ge,oe,Ve,pe){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=X.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&pe!==void 0&&(xe=xe[pe]),xe){let Me=L.texture,De=Me.format,Ge=Me.type;if(!O.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=L.width-ge&&de>=0&&de<=L.height-oe){z.bindFramebuffer(N.FRAMEBUFFER,xe);let qe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,qe),N.bufferData(N.PIXEL_PACK_BUFFER,Ve.byteLength,N.STREAM_READ),N.readPixels(se,de,ge,oe,Je.convert(De),Je.convert(Ge),0);let lt=F!==null?X.get(F).__webglFramebuffer:null;z.bindFramebuffer(N.FRAMEBUFFER,lt);let ut=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Md(N,ut,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,qe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ve),N.deleteBuffer(qe),N.deleteSync(ut),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,se=null,de=0){L.isTexture!==!0&&(As("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,L=arguments[1]);let ge=Math.pow(2,-de),oe=Math.floor(L.image.width*ge),Ve=Math.floor(L.image.height*ge),pe=se!==null?se.x:0,xe=se!==null?se.y:0;E.setTexture2D(L,0),N.copyTexSubImage2D(N.TEXTURE_2D,de,0,0,pe,xe,oe,Ve),z.unbindTexture()};let tn=N.createFramebuffer(),mn=N.createFramebuffer();this.copyTextureToTexture=function(L,se,de=null,ge=null,oe=0,Ve=null){L.isTexture!==!0&&(As("WebGLRenderer: copyTextureToTexture function signature has changed."),ge=arguments[0]||null,L=arguments[1],se=arguments[2],Ve=arguments[3]||0,de=null),Ve===null&&(oe!==0?(As("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ve=oe,oe=0):Ve=0);let pe,xe,Me,De,Ge,qe,lt,ut,dt,ft=L.isCompressedTexture?L.mipmaps[Ve]:L.image;if(de!==null)pe=de.max.x-de.min.x,xe=de.max.y-de.min.y,Me=de.isBox3?de.max.z-de.min.z:1,De=de.min.x,Ge=de.min.y,qe=de.isBox3?de.min.z:0;else{let Jt=Math.pow(2,-oe);pe=Math.floor(ft.width*Jt),xe=Math.floor(ft.height*Jt),L.isDataArrayTexture?Me=ft.depth:L.isData3DTexture?Me=Math.floor(ft.depth*Jt):Me=1,De=0,Ge=0,qe=0}ge!==null?(lt=ge.x,ut=ge.y,dt=ge.z):(lt=0,ut=0,dt=0);let _t=Je.convert(se.format),it=Je.convert(se.type),nn;se.isData3DTexture?(E.setTexture3D(se,0),nn=N.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(E.setTexture2DArray(se,0),nn=N.TEXTURE_2D_ARRAY):(E.setTexture2D(se,0),nn=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,se.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,se.unpackAlignment);let Bt=N.getParameter(N.UNPACK_ROW_LENGTH),ii=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ni=N.getParameter(N.UNPACK_SKIP_PIXELS),En=N.getParameter(N.UNPACK_SKIP_ROWS),Fs=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ft.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ft.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,De),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ge),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qe);let Rt=L.isDataArrayTexture||L.isData3DTexture,si=se.isDataArrayTexture||se.isData3DTexture;if(L.isDepthTexture){let Jt=X.get(L),qt=X.get(se),Ot=X.get(Jt.__renderTarget),pn=X.get(qt.__renderTarget);z.bindFramebuffer(N.READ_FRAMEBUFFER,Ot.__webglFramebuffer),z.bindFramebuffer(N.DRAW_FRAMEBUFFER,pn.__webglFramebuffer);for(let Bn=0;Bn<Me;Bn++)Rt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,X.get(L).__webglTexture,oe,qe+Bn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,X.get(se).__webglTexture,Ve,dt+Bn)),N.blitFramebuffer(De,Ge,pe,xe,lt,ut,pe,xe,N.DEPTH_BUFFER_BIT,N.NEAREST);z.bindFramebuffer(N.READ_FRAMEBUFFER,null),z.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(oe!==0||L.isRenderTargetTexture||X.has(L)){let Jt=X.get(L),qt=X.get(se);z.bindFramebuffer(N.READ_FRAMEBUFFER,tn),z.bindFramebuffer(N.DRAW_FRAMEBUFFER,mn);for(let Ot=0;Ot<Me;Ot++)Rt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Jt.__webglTexture,oe,qe+Ot):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Jt.__webglTexture,oe),si?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qt.__webglTexture,Ve,dt+Ot):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qt.__webglTexture,Ve),oe!==0?N.blitFramebuffer(De,Ge,pe,xe,lt,ut,pe,xe,N.COLOR_BUFFER_BIT,N.NEAREST):si?N.copyTexSubImage3D(nn,Ve,lt,ut,dt+Ot,De,Ge,pe,xe):N.copyTexSubImage2D(nn,Ve,lt,ut,De,Ge,pe,xe);z.bindFramebuffer(N.READ_FRAMEBUFFER,null),z.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else si?L.isDataTexture||L.isData3DTexture?N.texSubImage3D(nn,Ve,lt,ut,dt,pe,xe,Me,_t,it,ft.data):se.isCompressedArrayTexture?N.compressedTexSubImage3D(nn,Ve,lt,ut,dt,pe,xe,Me,_t,ft.data):N.texSubImage3D(nn,Ve,lt,ut,dt,pe,xe,Me,_t,it,ft):L.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ve,lt,ut,pe,xe,_t,it,ft.data):L.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ve,lt,ut,ft.width,ft.height,_t,ft.data):N.texSubImage2D(N.TEXTURE_2D,Ve,lt,ut,pe,xe,_t,it,ft);N.pixelStorei(N.UNPACK_ROW_LENGTH,Bt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ii),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ni),N.pixelStorei(N.UNPACK_SKIP_ROWS,En),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Fs),Ve===0&&se.generateMipmaps&&N.generateMipmap(nn),z.unbindTexture()},this.copyTextureToTexture3D=function(L,se,de=null,ge=null,oe=0){return L.isTexture!==!0&&(As("WebGLRenderer: copyTextureToTexture3D function signature has changed."),de=arguments[0]||null,ge=arguments[1]||null,L=arguments[2],se=arguments[3],oe=arguments[4]||0),As('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,se,de,ge,oe)},this.initRenderTarget=function(L){X.get(L).__webglFramebuffer===void 0&&E.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?E.setTextureCube(L,0):L.isData3DTexture?E.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?E.setTexture2DArray(L,0):E.setTexture2D(L,0),z.unbindTexture()},this.resetState=function(){M=0,C=0,F=null,z.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};function oi(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Mn,c=0;for(let f=0;f<n.length;++f){let h=n[f],u=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,f),c+=d}}if(t){let f=0,h=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+f);f+=n[u].attributes.position.count}l.setIndex(h)}for(let f in r){let h=sp(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(let f in o){let h=o[f][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<h;++u){let d=[];for(let y=0;y<o[f].length;++y)d.push(o[f][y][u]);let m=sp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(m)}}return l}function sp(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let f=n[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}let o=new e(r),a=new Cn(o,t,i),l=0;for(let c=0;c<n.length;++c){let f=n[c];if(f.isInterleavedBufferAttribute){let h=l/t;for(let u=0,d=f.count;u<d;u++)for(let m=0;m<t;m++){let y=f.getComponent(u,m);a.setComponent(u+h,m,y)}}else o.set(f.array,l);l+=f.count*t}return s!==void 0&&(a.gpuType=s),a}var ze=n=>document.getElementById(n),fs=ze("game"),Ti=new Rc({canvas:fs,antialias:!0}),en=new Ys,ot=new yn(68,1,.155,495);Ti.setPixelRatio(Math.min(1.25,devicePixelRatio,Math.sqrt(11e5/(innerWidth*innerHeight))));en.fog=new Xo(16773080,.00242);function ex(){let n=1621;function e(){return n=n*16807%2147483647,n/2147483647}let t=512,i=new Uint8Array(t*t*4),s=o=>o*o*(3-2*o);for(let o=0;o<2;o++){let a=new Float32Array(t*t);for(let l=0;l<6;l++){let c=7<<l,f=Float32Array.from({length:c*c},e),h=.47*Math.pow(.55,l);for(let u=0;u<t;u++){let d=u*c/t,m=Math.floor(d),y=s(d-m),g=m*c,p=(m+1)%c*c;for(let w=0;w<t;w++){let x=w*c/t,_=Math.floor(x),I=s(x-_),M=(_+1)%c;a[u*t+w]+=h*((1-y)*(f[g+_]*(1-I)+f[g+M]*I)+y*(f[p+_]*(1-I)+f[p+M]*I))}}}for(let l=0;l<t*t;l++)i[4*l+o]=Math.min(255,a[l]*250),i[4*l+3]=255}let r=new $r(i,t,t);return r.wrapS=r.wrapT=Ri,r.generateMipmaps=!0,r.minFilter=Pi,r.magFilter=fi,r.needsUpdate=!0,r}var Cs=new yt(new bn(460,24,24),new ui({uniforms:{dusk:{value:0},seconds:{value:0},cloudNoise:{value:ex()}},side:Pn,depthWrite:!1,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
 uniform float seconds,dusk;uniform sampler2D cloudNoise;
 void main(){
 vec3 d=normalize(ray);
 float h=max(d.y,0.);
 vec3 sun=normalize(vec3(.73,mix(1.21,.45,dusk),.59));
 float l=max(0.,dot(d,sun));
 vec3 color=mix(mix(vec3(1.,.953,.85),vec3(.20,.54,.88),pow(h,.48)),mix(vec3(1.,.52,.27),vec3(.115,.116,.36),pow(h,.37)),dusk);
 vec2 uv=d.xz/(h+.085)*.142+vec2(.326,.858);
 vec2 wind=vec2(.00275,.00084)*seconds;
 vec2 a=texture2D(cloudNoise,uv-wind).rg;
 float wisps=texture2D(cloudNoise,uv*vec2(2.7,1.13)-wind*1.45).g;
 float mass=a.r*.75+a.g*.17+wisps*.08;
 float cover=smoothstep(.454,.59,mass)*smoothstep(.02,.22,h);
 float edge=texture2D(cloudNoise,uv-wind+vec2(.007,.004)).r-a.r;
 float shade=clamp(.86+edge*1.25-(mass-.51)*.81+.165*l,0.,1.);
 vec3 cloud=mix(vec3(.995,.997,1.),vec3(.96,.64,.52),dusk)*shade;
 color+=vec3(.19,.15,.085)*pow(l,12.);
 color=mix(color,cloud,cover*.94);
 color+=vec3(.91,.72,.43)*pow(l,140.)*(1.-cover*.87);
 gl_FragColor=vec4(color,1.);
 }`}));en.add(Cs);var Ef=43;function bt(){return Ef=Ef*16807%2147483647,Ef/2147483647}var ya=new Map,_p=[],Mr=new no(1,0),xp=new Ut(.84,1,1,6),Fc=new bn(1,9,6),vo=new H(0,1,0),Yc=[],Ui=new bs,Ff=new Zt({vertexColors:!0,emissive:16777215,emissiveIntensity:0});function ln(n,e,t,i,s,r=0,o=0,a=0){n.rotateX(r),n.rotateY(o),n.rotateZ(a),n.translate(t,i,-s);let l=new pt(e),c=n.attributes.normal,f=[];for(let u=0;u<c.count;u++){let d=1;f.push(l.r*d,l.g*d,l.b*d)}let h=new Float32Array(f.length);if(["#ffec93","#ffedae","#d4a46e"].includes(e))for(let u=0;u<h.length;u+=3)h[u]=1,h[u+1]=.56,h[u+2]=.21;n.setAttribute("glow",new Lt(h,3)),n.setAttribute("color",new Lt(f,3)),Yc.push(n)}function ye(n,e,t,i,s,r,o,a=0){ln(Ui.clone().scale(i,s,r),o,n,e,t,0,0,a)}function Wi(n,e,t,i,s,r,o,a=0){n.colorSpace=Kt,n.anisotropy=Math.min(8,Ti.capabilities.getMaxAnisotropy());let l=new yt(new Qt(s,r),new Zt({map:n,side:jt}));return l.position.set(e,t,-i),l.rotation.set(o,a,0),l.receiveShadow=!0,en.add(l),l}function Ps(n){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d");t.fillStyle=n?"#908779":"#5d534b",t.fillRect(0,0,1024,1024);let i=n?9:27,s=n?9:18,r=1024/s,o=1024/i;for(let c=0;c<i;c++)for(let f=-1;f<s;f++){let h=(f+c%2*.5)*r,u=c*o,d=(n?153:116)+bt()*(n?29:47);t.save(),t.translate(h+r/2,u+o/2),t.rotate((bt()-.5)*.042);let m=bt()*10;if(t.fillStyle="rgb("+(d+m)+","+(d-4)+","+(d-m-7)+")",t.beginPath(),t.roundRect(-r/2+.75,-o/2+.9,r-1.5,o-1.8,[1+bt()*5,2+bt()*2,1+bt()*3,1+bt()*4]),t.fill(),t.strokeStyle="#28252666",t.lineWidth=1,t.stroke(),t.fillStyle="#fff4d950",t.fillRect(-r/2+4,-o/2+1.8,r-8,1.4),bt()<.15&&(t.fillStyle="#59493591",t.beginPath(),t.moveTo(r/2-11,o/2),t.lineTo(r/2-6,o/2-6),t.lineTo(r/2,o/2-10),t.lineTo(r/2,o/2),t.fill()),bt()<.039){t.beginPath(),t.moveTo(-r/2,o*.12);for(let y=1;y<=7;y++)t.lineTo((y/7-.5)*r,(bt()-.6)*o*.45);t.lineWidth=1.1,t.strokeStyle="#4b403acc",t.stroke()}t.restore()}let a=t.getImageData(0,0,1024,1024);for(let c=0;c<a.data.length;c+=4){let f=bt()*28-14+Math.sin(c/4%1024*.04)*3;for(let h=0;h<3;h++)a.data[c+h]+=f}t.putImageData(a,0,0);let l=new On(e);return l.wrapS=l.wrapT=Ri,l.repeat.set(2,70),l}function tx(n){n.material.onBeforeCompile=e=>{e.vertexShader=`varying vec3 paving;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 paving=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=`varying vec3 paving;
 float patina(vec2 uv){vec2 i=floor(uv),f=fract(uv);f=f*f*(3.-2.*f);
 vec4 v=fract(sin(vec4(0.,12.31,74.73,87.04)+dot(i,vec2(12.31,74.73)))*4131.94);
 return mix(mix(v.x,v.y,f.x),mix(v.z,v.w,f.x),f.y);}
 `+e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 vec2 p=paving.xz;
 float wear=patina(p*.67)*.38+patina(p*2.7)*.14+patina(p*24.)*.12;
 float edge=smoothstep(2.27,3.18,abs(p.x));
 float wheels=1.-smoothstep(.02,.37,abs(abs(p.x)-.83-.07*sin(p.y*.65)));
 diffuseColor.rgb*=.69+wear-edge*.23+wheels*.083;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.041,.03),smoothstep(.68,.94,patina(p*1.43)+patina(p*23.)*.13)*.42);`)}}tx(Wi(Ps(!1),0,0,48,7,263,-Math.PI/2));var nx=Ps(!0),gt="#283437",yr="#fff2d4";function yp(n,e,t,i,s,r=.008,o=0){let a=document.createElement("canvas");a.width=512,a.height=512;let l=a.getContext("2d");s(l);let c=Wi(new On(a),n,r,e,t,i,-Math.PI/2);return c.rotateZ(o),Object.assign(c.material,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),c}function ix(n){function e(t,i,s,r,o){let a=[[t,i]];for(let l=0;l<r;l++)s+=(bt()-.5)*.92,t+=Math.cos(s)*(8+bt()*12),i+=Math.sin(s)*(8+bt()*12),a.push([t,i]),r>12&&bt()<.11&&e(t,i,s+.95,7,1.4);for(let[l,c,f]of[[2,o+1,"#f7d6aa95"],[0,o,"#302a24ce"]]){n.beginPath();for(let[h,u]of a)n.lineTo(h,u+l);n.lineWidth=c,n.strokeStyle=f,n.stroke()}}e(34,218,(bt()-.5)*.25,30,3.9)}for(let n of[118,101,83,78,66,39,12,-17,-44])yp((bt()-.5)*4,n,1.05+bt(),1.22,ix,.009,bt()*2.2);for(let[n,e]of[[-1.7,116],[1.48,62],[-.68,28],[1.28,-34]])yp(n,e,.85,.85,t=>{t.translate(256,256);for(let[i,s]of[[248,"#766c5c"],[221,"#292725"],[216,"#534c44"],[191,"#282624"],[187,"#635b52"],[77,"#383533"]])t.beginPath(),t.arc(0,0,i,0,7),t.fillStyle=s,t.fill(),t.strokeStyle="#b1a28d",t.lineWidth=3,t.stroke();t.fillStyle="#332e29";for(let i=0;i<32;i++)t.rotate(Math.PI/16),t.fillRect(87,-5,84,10);t.textAlign="center",t.fillStyle="#bfac8f",t.font="bold 32px serif",t.fillText("\u041C\u0406\u041D\u0421\u041A",0,11)});for(let n of[-1,1])for(let e=-57;e<125;e+=17){ye(n*2.78,.011,e,.38,.02,.65,"#655d54");for(let t=-5;t<=5;t++)ye(n*2.78,.023,e+t*.051,.303,.008,.029,"#25262a")}for(let n=0;n<6;n++){let e=(n%2?1:-1)*(1+bt()),t=4+n*21;for(let i=0;i<3;i++)for(let s=-1;s<2;s++)bt()>.22&&ye(e+.191*s+.095*(i%2),.006,t+i*.14,.184,.013,.131,["#837566","#a0988b","#736d63"][Math.floor(bt()*3)])}for(let n of[-1,1]){let e=Wi(nx,n*8,.055,48,9.5,263,-Math.PI/2);e.material.onBeforeCompile=t=>{t.vertexShader=`varying vec3 surfacePoint;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surfacePoint=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=`varying vec3 surfacePoint;
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 float s=-surfacePoint.z, x=surfacePoint.x;
 float wallLine=x>0.?(s<32.?5.2:(s<50.?5.55:6.)):(s>53.&&s<94.?10.:7.);
 float ao=1.-.42*exp(-max(0.,wallLine-abs(x))*2.7);
 if(x< -5.5&&s>54.&&s<91.)ao*=1.-.27*exp(-.65*pow(abs(x+7.54),2.));
 diffuseColor.rgb*=ao;`)},ye(n*3.21,.03,48,.18,.09,263,"#eadcc7"),ye(n*2.98,.005,48,.07,.01,263,"#645e55");for(let t=-64;t<125;t+=3){let i=3.46*n;if(At(i,.43,t,.078,.753,gt,.052),At(i,.158,t,.114,.191,gt,.092),At(i,.728,t,.094,.055,"#bfa477"),ti(i,.814,t,.083,gt),At(i,.278,t,.087,.05,gt),!((t+64)%12===0||n===1&&t===-37))for(let s=0;s<5;s++){let r=s/5;ye(i,.73-.76*(r+.1)*(1-r-.1),t+3*r+.3,.024,.027,.63,gt),Yc.at(-1).translate(-i,-(.73-.76*(r+.1)*(1-r-.1)),t+3*r+.3).rotateX(.25*(2*r-.8)).translate(i,.73-.76*(r+.1)*(1-r-.1),-t-3*r-.3)}}for(let t=n==1?-44:-52;t<126;t+=18){if(n<0&&t===74||n===1&&t===64)continue;let i=3.81*n;ye(i,2.13,t,.09,4.2,.09,gt),ye(i,.47,t,.23,.9,.23,gt);for(let[s,r]of[[.95,.2],[3.7,.17],[4.1,.46],[4.82,.65]])ye(i,s,t,r,.08,r,gt);ye(i,4.45,t,.4,.7,.4,"#ffedae");for(let s of[-.21,.21])for(let r of[-.21,.21])ye(i+s,4.46,t+r,.035,.7,.035,gt);ln(new Js(.52,.35,4),gt,i,5,t,0,.785),ye(i,5.22,t,.054,.2,.054,gt)}}var sx=new ia;var Bc=0;Ff.onBeforeCompile=n=>{n.vertexShader=`varying vec3 facadePos; attribute vec3 glow; varying vec3 lit;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lit=glow;facadePos=position;`),n.fragmentShader=`varying vec3 facadePos; varying vec3 lit;
`+n.fragmentShader.replace("vec3 totalEmissiveRadiance = emissive;","vec3 totalEmissiveRadiance = emissive*lit;").replace("#include <color_fragment>",`#include <color_fragment>
 if(facadePos.z < 88.0){
 vec3 q=facadePos;
 float footprint=length(fwidth(q));
 float grit=fract(sin(dot(floor(q*72.),vec3(139.87,43.18,62.1)))*1287.52);
 grit=mix(grit,.5,smoothstep(.008,.038,footprint));
 float grain=sin((q.x+q.z)*6.+q.y*145.+sin((q.x+q.z)*2.7)*2.5+grit);
 if(q.y<2.6&&diffuseColor.r>diffuseColor.g*1.45&&diffuseColor.g>diffuseColor.b*1.33)
 diffuseColor.rgb*=1.+.092*grain*(1.-smoothstep(.009,.044,footprint));
 diffuseColor.rgb*=.94+.11*grit+.022*sin(4.*q.y+sin(q.x*2.)+cos(q.z*3.));
 float chips=fract(sin(dot(floor(q*11.),vec3(33.2,53.8,121.47)))*1267.9);
 diffuseColor.rgb*=1.-(1.-smoothstep(.07,.53,q.y))*(.17+.12*chips);
 if(q.x< -9.95&&q.z< -53.&&q.z> -94.&&q.y<7.08){
 float dust=sin(q.z*.97+sin(q.y*3.7)+cos(q.z*4.3))*sin(q.z*3.1+q.y*4.23);
 diffuseColor.rgb*=.97+.024*dust+.031*chips*(1.-smoothstep(.033,.116,footprint));
 }
 if(q.y<7.08&&q.z<-143.5&&q.x>6.7&&diffuseColor.r>0.23&&diffuseColor.r<.69){
 float v=q.y*2.33;float h=(q.x+q.z)*.94+.5*floor(v);
 diffuseColor.rgb*=.8+.2*smoothstep(0.,.036,min(fract(h),fract(v)));
 }
 }`)};var mi="#304448",ls="#fff4dc",un="#ddc5a5",va="#577c78";function At(n,e,t,i,s,r,o=i,a=10){ln(new Ut(o,i,s,a),r,n,e,t)}function ti(n,e,t,i,s,r=1){ln(new bn(i,10,7).scale(1,r,1),s,n,e,t)}function Is(n,e,t,i,s,r=0,o="#163d45",a=5){let l=document.createElement("canvas");l.width=512,l.height=512/a;let c=l.getContext("2d");c.fillStyle=o,c.fillRect(0,0,512,l.height),c.strokeStyle="#ffebbf",c.lineWidth=4,c.strokeRect(6,6,500,l.height-12),c.textAlign="center",c.textBaseline="middle",c.fillStyle="#fff6dd",c.font="bold "+Math.floor(l.height*.58)+"px Arial",c.fillText(i,256,l.height*.53,475),Wi(new On(l),n,e,t,s,s/a,0,r)}var Zc=[],Vi="#452d27",Rs="#ffefd3",Ls="#405160";function mr(n,e,t,i,s,r,o,a,l=!1,c=!1){let f=Math.hypot(t-n,i-e),h=(n+t)/2,u=(e+i)/2,d=Math.atan2(s,-r),m=Math.cos(d),y=Math.sin(d),g=o*3.42+.26,p=l?1:Math.round(f/(c?3.55:3.02)),w=f/p,[x,_,I,M]=[["#f3deb2","#bd9887","#fae6c3","#432f23"],["#e9e2d4","#d8c6ae","#fff4df","#624c3e"],["#c6d0a7","#acb394","#fff2d1","#404e49"],["#dfa77c","#b06a52","#f8deb6","#67412c"],["#dfb87a","#bb9172","#f6dcb4","#52342c"]][a];function C(S,k,ee,j,Z,he,re,ve=0){if(j<.001||Z<.001)return;let le=Ui.clone().scale(j,Z,he);ve&&le.rotateZ(ve),ln(le,re,h+m*S+s*ee,k,u+y*S+r*ee,0,d)}function F(S,k,ee,j){C(0,S,ee/2-.14,f+ee*.65,k,ee+.28,j)}let R=a===0?2:1;for(let S=0;S<o;S++){let k=.26+S*3.42,ee=S<R?_:x;for(let j=0;j<p;j++){let Z=(j+.5)*w-f/2,he=S===0&&(l||!c&&j===Math.floor(p/2)&&p>=5),re=!S&&!he&&a!==0&&a!==1,ve=he?1.67:re?2.02:a===0&&S<2?1.16:1.39,le=he?.095:k+(re?.32:.71),fe=k+(he?2.76:2.86),Se=(fe+le)/2,He=.56,Ke=(w-ve)/2;for(let Re of[-1,1])C(Z+Re*(ve+Ke)/2,k+1.71,-He/2,Ke,3.42,He,ee);if(C(Z,(le+k)/2,-He/2,ve,le-k,He,ee),C(Z,(k+3.42+fe)/2,-He/2,ve,k+3.42-fe,He,ee),C(Z,Se,-.46,ve+.03,fe-le+.04,.11,he?Vi:bt()>.64?"#d4a46e":"#283036"),!he){let Re=new Qt(ve-.08,fe-le-.1);Re.rotateY(d),Re.translate(h+m*Z-s*.285,Se,-u-y*Z+r*.285),Zc.push(Re)}if(n===-10&&S===0){C(Z,Se,-.389,ve-.02,fe-le-.03,.023,"#422521");for(let Re=0;Re<7;Re++)C(Z,fe-.076-.066*Re,-.326,ve-.035,.043,.035,"#c9a274");C(Z-.244,fe-.304,-.359,.019,.61,.019,gt),C(Z-.244,fe-.641,-.355,.285,.114,.101,"#d4a46e"),C(Z-.244,fe-.72,-.354,.102,.084,.086,"#ffec93"),C(Z,le+.554,-.345,ve-.049,.045,.096,Vi);for(let Re=-2;Re<=2;Re++){let ce=.12+.084*Math.sin(Re*3.71+j);C(Z+Re*.167,le+.58+ce/2,-.348,.097,ce,.065,Re%2?"#bd7751":"#528274"),C(Z+Re*.167,le+.6+ce,-.349,.051,.066,.047,"#cfab6b")}for(let Re of[-1,1]){C(Z+Re*(ve*.5+.05),Se,.042,.106,fe-le+.2,.151,"#e0c0a3");for(let ce=0;ce<6;ce++)C(Z+Re*(ve*.5+Ke*.5),.53+ce*.47,.004,Ke-.009,.012,.013,"#ab8372")}C(Z,fe+.083,.081,ve+.398,.125,.265,"#f2d5b2"),C(Z,fe+.212,.023,.179,.205,.295,"#dfbb94")}for(let Re of[-1,1])C(Z+Re*(ve/2-.048),Se,-.244,.096,fe-le,.118,M);if(C(Z,Se,-.235,.068,fe-le,.12,M),C(Z,fe-.54,-.221,ve,.078,.127,M),C(Z,fe-.05,-.22,ve,.105,.12,M),!c){if(C(Z,le+.05,-.221,ve,.11,.13,M),(a==0&&S<2||a==2)&&C(Z,Se,-.23,ve,.052,.11,M),he){for(let Re of[-1,1]){C(Z+Re*.389,1.08,-.32,.69,1.85,.19,M);for(let ce of[.67,1.49])C(Z+Re*.389,ce,-.2,.55,.68,.06,"#835536"),C(Z+Re*.389,ce,-.16,.443,.55,.04,Vi);C(Z+Re*.12,1.08,-.123,.045,.29,.04,"#edbb66"),C(Z+Re*.943,1.2,.1,.235,2.42,.33,I)}for(let Re=0;Re<15;Re++){let ce=(Re+.5)*Math.PI/15;C(Z+Math.cos(ce)*.914,2.36+.914*Math.sin(ce),.13,.19,Re==7?.33:.22,.26,I,ce-Math.PI/2)}C(Z,.135,.23,ve+.56,.15,.59,un)}else if(C(Z,le-.07,.016,ve+.35,.14,.42,I),C(Z,le-.18,.025,ve+.12,.083,.17,_),S>=R||a==1){for(let Re of[-1,1])C(Z+Re*(ve+.125)/2,Se,.055,.126,fe-le,.155,I);if(C(Z,fe+.055,.07,ve+.35,.15,.21,I),j%3==1||l){C(Z,fe+.22,.125,ve+.57,.107,.36,I);for(let Re of[-1,1])C(Z+Re*.49,fe+.36,.12,1.04,.105,.25,I,-Re*.25)}}if(!S&&re)for(let Re=0;Re<9;Re++){let ce=Re%2?Rs:a==2?"#365b53":"#933e33";ln(Ui.clone().scale(.262,.055,1.04).rotateX(.35),ce,h+m*(Z+.26*(Re-4))+s*.48,fe+.08,u+y*(Z+.26*(Re-4))+r*.48,0,d),C(Z+.26*(Re-4),fe-.19,.955,.262,.2,.064,ce)}if(S===1&&!l&&(j===2||j===p-3)&&p>=5){C(Z,le-.15,.49,2.44,.21,1.14,I),C(Z,le+.82,1.01,2.36,.068,.07,gt);for(let Re=-8;Re<=8;Re++)C(Z+Re*.14,le+.38,1,.034,.88,.035,gt),C(Z+Re*.14,le+.43,1,.072,.07,.07,gt);for(let Re of[-1,1])C(Z+Re*1.11,le+.82,.52,.06,.06,1,gt),C(Z+Re*.76,le-.4,.3,.17,.38,.56,I)}}}}if(F(.163,.245,.125,"#827366"),F(.26+R*3.42,.19,.21,I),F(g-.26,.23,.16,I),F(g-.065,.14,.31,I),F(g+.06,.14,.45,Rs),C(0,g+.183,.09,f+.32,.12,.86,Ls),!c){for(let S=.29;S<f-.15;S+=.49)C(S-f/2,g-.43,.116,.16,.19,.273,I);for(let S of[-1,1]){C(S*(f/2-.22),g/2,.039,.33,g-.48,.141,I);for(let k=0;k<R*7;k++)C(S*(f/2-.22),.54+k*.48,.122,.4,.405,.095,_)}l||C(-f/2+.53,g*.5,.112,.102,g,.102,Ls)}}function mo(n,e,t,i,s,r,o,a){let l=[[0,a],[0,r],[s,r],[s,0],[a,0]];a||l.pop();let c=Math.min(3,Math.min(s,r)*.235),f=Math.min(s,r)*.385,h=l.map(([m,y])=>[n+t*(m*(1+.68/s)-.34),o+.22,-e-i*(y*(1+.68/r)-.34)]),u=l.map(([m,y])=>[n+t*(f+m*(s-2*f)/s),o+.22+c,-e-i*(f+y*(r-2*f)/r)]);function d(m,y,g){let p=new Mn;p.setAttribute("position",new Lt([...m,...y,...g],3)),p.setIndex([0,1,2]),p.computeVertexNormals(),p.attributes.normal.getY(0)<0&&(p.setIndex([2,1,0]),p.computeVertexNormals()),p.setAttribute("uv",new Lt([0,0,1,0,1,1],2)),ln(p,Ls,0,0,0)}for(let m=0;m<l.length;m++){let y=(m+1)%l.length;d(h[m],h[y],u[y]),d(h[m],u[y],u[m]),m>0&&y>0&&d(u[0],u[m],u[y])}for(let m of[.27,.72]){let y=n+t*s*m,g=e+i*r*.26;ye(y,o+2.42,g,.83,2.98,.81,"#aa7963"),ye(y,o+3.9,g,.99,.18,.95,un),ye(y,o+4.07,g,.78,.19,.68,Ls)}}var rx={3:[[.13,.48,.034,[.048,.109,.19,.296,.371,.453,.526,.595,.678,.749,.817,.89,.958]],[.705,.996,.038,[.042,.104,.295,.375,.454,.531,.602,.682,.755,.823,.897,.96]]],4:[[.19,.47,.032,[.022,.118,.211,.319,.392,.466,.536,.617,.704,.794,.875,.957]],[.72,.995,.035,[.014,.115,.22,.318,.394,.709,.794,.887,.971]]],6:[[.113,.35,.052,[.087,.204,.324,.435,.558,.687,.797,.896]],[.63,.887,.052,[.08,.203,.32,.438,.555]],[.57,.743,.042,[.816,.914]]],8:[[.075,.173,.044,[.14,.22,.303,.46,.547,.64,.783,.865,.946]],[.34,.48,.045,[.138,.222,.306,.463,.55,.632,.787,.867,.949]],[.61,.741,.045,[.137,.221,.303,.461,.546,.63,.782,.87,.95]],[.879,.998,.075,[.476,.605,.864]]],10:[[.158,.383,.087,[.21,.404,.604,.805]],[.674,.914,.079,[.206,.407,.604,.803]]],12:[[.124,.377,.136,[.229,.529,.815]],[.59,.864,.16,[.174,.491,.794]]]};function ox(n,e,t,i,s){let r=n-.29;ye(r,i,e,.018,s,t,"#33271f");let o=["#c4673e","#bb8e47","#648078","#445774","#954040","#f4dcb1"];for(let a=0;a<4;a++){let l=i-s*.5+a*s/4;ye(r+.035,l,e,.072,.039,t,"#ae7246");let c=-t/2+.09;for(;c<t/2-.11;){let f=.043+bt()*.087,h=s*(.11+bt()*.099);ye(r+.013,l+.02+h*.5,e+c,.026,h,f,o[Math.floor(bt()*6)]),ye(r+.031,l+.041+h*.7,e+c,.005,.025,f*.72,"#dac898"),c+=f+.011}}}function ax(n,e,t){let i=Math.sign(n);ye(n-i*.16,1.624,e,.067,.407,.562,"#4e3a2b"),Is(n-i*.201,1.629,e,t,.51,-i*Math.PI/2,"#325650",1.59);for(let s of[-1,1])for(let r of[-1,1])wi(Fc,n-i*.21,1.62+s*.181,e+.244*r,.018,.018,.018,"#dbac62")}function lx(n,e,t,i,s,r,o){let a=Math.sign(i),l=t-e,c=(t+e)/2,f=I=>c-a*(I-.5)*l,h=I=>s-I*(s-r),u=-a*Math.PI/2,d=sx.load("../upper/"+n+".webp",()=>{Bc++,Yn=!0,Bc===6&&Lx()},void 0,()=>{ze("note").textContent="\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F \u0444\u0430\u0441\u0430\u0434 \u2116 "+n});d.colorSpace=Kt,d.anisotropy=Math.min(8,Ti.capabilities.getMaxAnisotropy());let m=[];function y(I,M,C,F,R=0){if(C-I<1e-5||F-M<1e-5)return;let S=new Qt((C-I)*l,h(M)-h(F)),k=S.attributes.uv;for(let ee=0;ee<4;ee++)k.setXY(ee,ee%2?C:I,ee<2?1-M:1-F);S.rotateY(u),S.translate(i+a*R,(h(M)+h(F))/2,-f((I+C)/2)),m.push(S)}let g=n==12?"#d7a48a":n==8?"#dfc9af":"#f5e1be",p=n==6?"#ede1ce":"#4f3527",w=0;for(let[I,M,C,F]of rx[n]){y(0,w,1,I),w=M;let R=0;for(let S of F){let k=Math.max(0,S-C/2),ee=Math.min(1,S+C/2);y(R,I,k,M),R=ee,y(k,I,ee,M,.308);let j=f((k+ee)/2),Z=(ee-k)*l,he=h(I)-h(M),re=(h(I)+h(M))/2;for(let le of[-1,1])ye(i+a*.155,re,j+le*(Z/2+.015),.326,he+.04,.048,o),ye(i+a*.155,re+le*he/2,j,.326,.056,Z+.05,o),ye(i-a*.04,re,j+le*(Z/2+.051),.113,he+.08,.091,g),ye(i+a*.207,re,j+le*(Z/2-.045),.09,he,.076,p);n===3&&I>.6&&S<.12&&ox(i,j,Z-.06,re,he-.1);let ve=new Qt(Z-.08,he-.06);ve.rotateY(u),ve.translate(i+a*.249,re,-j),Zc.push(ve),ye(i+a*.194,re,j,.079,he,.049,p),ye(i+a*.185,re+he*.199,j,.081,.065,Z,p),ye(i-a*.064,h(M)-.058,j,.42,.119,Z+.39,g),ye(i-a*.049,h(I)+.06,j,.207,.123,Z+.28,g),I<.44&&n!=6&&ye(i-a*.094,h(I)+.152,j,.328,.085,Z+.44,g)}y(R,I,1,M)}y(0,w,1,1);let x=new yt(oi(m),new Zt({map:d,side:jt}));x.receiveShadow=x.castShadow=!0,en.add(x),ye(i+a*5.38,s/2,c,9.96,s,l,o),ye(i-a*.025,r/2,c,.16,r,l,n==8?"#905441":"#ad8066");let _={3:.55,4:.57,6:.48,8:.52,10:.55,12:.51}[n];for(let[I,M,C]of[[.16,.18,.22],[r,.17,.074],[h(_),.217,.12],[s-.22,.29,.18],[s,.48,.16],[s+.15,.63,.16]])ye(i-a*.067,I,c,M,C,l,I==.16?"#82756a":g);for(let I=e+.3;I<t;I+=.52)ye(i-a*.124,s-.39,I,.24,.2,.156,g);for(let I of[-1,1]){let M=c+I*(l/2-.22);ye(i-a*.062,s*.49,M,.17,s*.974,.37,g),At(i-a*.19,s*.493,M-I*.21,.063,s*.98,"#665c50"),ye(i+a*.21,s*.5,c+I*(l/2-.055),.46,s,.11,o)}if(mo(i,e,a,1,10.4,l,s,0),n===8)for(let I of[.055,.368,.704,.989])ye(i-.14,6.97,f(I),.42,13.7,.79,g),ye(i-.22,13.61,f(I),.72,.39,1.16,g);if(n===10){let I=new $s;I.moveTo(-6,0),I.lineTo(0,3.6),I.lineTo(6,0),I.closePath();let M=new yt(new to(I,{depth:1.7,bevelEnabled:!1}),new Zt({color:16172650,side:jt}));M.position.set(i+1.38,s,-c),M.rotation.y=-Math.PI/2,M.castShadow=M.receiveShadow=!0,en.add(M);for(let C of[-1,1])ln(Ui.clone().scale(.58,.26,7.12),yr,i-.32,s+1.8,c+C*3,C*.54);ln(new Ut(.73,.73,.16,24),mi,i-.36,s+1.15,c,0,0,Math.PI/2)}if(n==3||n==4)for(let I of n==4?[.55]:[.19,.378,.532]){let M=f(I),C=h(.549),F=n==4?5.45:2.91;ye(i-a*.55,C,M,1.19,.17,F,g);for(let R=-F/2;R<=F/2;R+=.143)ye(i-a*1.08,C+.53,M+R,.041,1,.041,gt);for(let R of[-1,1])ye(i-a*.56,C+1.03,M+R*F*.49,1.08,.075,.066,gt),ye(i-a*.31,C-.32,M+R*F*.369,.62,.51,.22,g);for(let R of[.19,1.03])ye(i-a*1.08,C+R,M,.077,.079,F,gt);if(n===4)for(let R=-2;R<=2;R++){ye(i-a*1.15,C+.84,M+R,.34,.28,.91,"#8e4530");for(let S=-1;S<=1;S++)ti(i-a*1.18,C+1.02,M+R+S*.27,.198,S?"#466c32":"#be4940")}}for(let I of{3:[.19],4:[.532],6:[.69],8:[.17,.87]}[n]||[]){let M=f(I),C=n==4?2.64:2.25;for(let F of[-1,1])ye(i-a*.143,1.48,M+F*C/2,.38,2.93,.216,g),ye(i-a*.19,2.91,M+F*C/2,.49,.18,.4,g);if(n==4)for(let F=0;F<19;F++){let R=(F+.5)*Math.PI/19;ln(Ui.clone().scale(.44,.24,.235),"#ffe5bd",i-a*.17,2.91+Math.sin(R)*C/2,M+Math.cos(R)*C/2,R)}else ye(i-a*.21,3.078,M,.68,.238,C+.51,g)}}for(let[n,e,t,i,s,r,o]of[[12,80,89,6,8.6,.35,"#bd5d40"],[3,1,53,-7.3,10,.25,"#e6dac2"],[4,-3,32,5.2,8.6,.65,"#e6ae80"],[6,32,50,5.55,8.2,1.35,"#e9bba6"],[8,50,68,5.94,16,1.3,"#d2a58f"],[10,68,80,6,8.5,.95,"#f9cf72"]])lx(n,e,t,i,s,r,o);function Bf(n,e,t,i,s){let r=Math.sign(n),o=Math.max(2,Math.round(i/3.42)),a=3.42*o+.26,l=11,c=Math.abs(n)>15,f=Math.ceil((t-e)/(c?40:25)),h=(t-e)/f;for(let u=0;u<f;u++){let d=e+u*h,m=Math.abs(Math.floor(d/6)+u+5)%5;n===-10&&(m=0),mr(n,d,n,d+h,-r,0,o,m,!1,c),ye(n+r*(l+.72)/2,a/2,d+h/2,l-.72,a,h,s),mo(n,d,r,1,l,h,a,0)}for(let u of[-1,1]){let d=u<0?e:t;ye(n+r*.36,a/2,d-u*.11,.72,a,.23,un);for(let m=0;m<o;m++)ye(n+r*l/2,3.42*m+.31,d+u*.021,l,.174,.23,un)}}for(let n of[[-10,53,94,20.5,"#cba88a"],[6.1,89,107,8,"#efc99c"],[-13,-56,1,14,"#dfac82"],[5.45,-68,-3,10.6,"#efd792"]])Bf(...n);for(let[n,e,t,i,s,r,o,a,l]of[[1,1,6.8,144,21,20,4,0,3.2],[-1,1,6,146,19,21,4,3,1.95],[1,-1,6,125,18,23,2,2,0],[-1,-1,7,126,32,26,3,1,0]]){let c=n*t,f=o*3.42+.26;mr(c,i+e*l,c,i+e*s,-n,0,o,a),mr(c+n*l,i,c+n*r,i,0,-e,o,a),l&&mr(c,i+e*l,c+n*l,i,-n*Math.SQRT1_2,-e*Math.SQRT1_2,o,a,!0),mo(c,i,n,e,r,s,f,l),ye(c+n*(r/2+2.4),f/2,i+e*(s/2+2.4),r-4.8,f,s-4.8,un),ye(c+n*r/2,f+1.17,i+e*s/2,r-5.6,1.7,s-5.6,Ls);for(let h=0;h<3;h++){let u=t+r+18*h,d=[3,2,4][(h+a)%3];mr(n*u,i,n*(u+18),i,0,-e,d,(a+h+1)%5,!1,!0),mo(n*u,i,n,e,18,13,d*3.42+.26,0),ye(n*(u+9),1.71*d+.25,i+e*6.6,18,3.42*d+.5,12,un)}if(e>0){Bf(c,i+s,211,10.7,un);for(let h=0;h<3;h++)cs(n*(5.2+h*2),189+h*6)}Is(c+n*(l+2.1),3.55,i-e*.24,"\u041A\u0410\u041C\u0421\u0410\u041C\u041E\u041B\u042C\u0421\u041A\u0410\u042F",3.1,e===1?0:Math.PI,"#094363",6),Is(c-n*.26,3.55,i+e*(l+2.1),"\u0420\u042D\u0412\u0410\u041B\u042E\u0426\u042B\u0419\u041D\u0410\u042F",3,-n*Math.PI/2,"#094363",6)}for(let n of[-1,1]){for(let e=0;e<8;e++){let t=n*(14+8*e);if(e%2===0){let i=e%4?141:129;At(t,1.88,i,.138,3.76,"#65503e"),Of(t,i,4.07,1.71)}At(t,2.1,135+(e%2?-6:6),.067,4.3,gt),ti(t,4.32,135+(e%2?-6:6),.26,"#ffedae")}for(let e=-3;e<=3;e++){let t=n*(82+bt()*8);(n>0||Math.abs(e)>1)&&cs(t,135+e*4)}if(!(n<0)){ye(95*n,8,135,12,16,72,"#cba983");for(let e=2;e<16;e+=3.4)for(let t=105;t<165;t+=3)ye(89*n,e,t,.15,2,1.4,mi)}}for(let n=0;n<5;n++){let e=(n-2)*11;ye(e,6,236,11,12,14,n%2?un:Rs);for(let t of[2,5.8,9.6])for(let i of[-3,0,3])ye(e+i,t,228.96,1.5,2.31,.14,Ls)}var vp=Ps(!1);vp.repeat.set(36,3);Wi(vp,0,.079,135,180,11,-Math.PI/2);for(let n of[127.8,142.2])for(let e of[-1,1]){let t=Ps(!0);t.repeat.set(20,1),Wi(t,e*44,.137,n,80,3.42,-Math.PI/2),ye(e*44,.085,n+(n<130?1.68:-1.68),80,.146,.18,yr)}for(let n of[-10,10])for(let e=131;e<140;e+=1.3)ye(n,.085,e,2.7,.009,.57,"#e9ddc3");for(let[n,e,t,i]of[[-146,-275,-109,15],[177,-270,-60,22],[45,-189,-135,13],[-111,-267,-200,11],[-31,-237,-202,11],[-97,-59,-20,9],[68,-76,-31,13]])Bf(n,e,t,i,un);var ur=new yt(oi(Zc),new Ss({color:7901857,transparent:!0,opacity:.54,specular:15658734,shininess:32,side:jt,depthWrite:!1}));en.add(ur);for(let[n,e,t]of[[5.2,26,4],[-7.3,50,3],[5.55,48,6],[5.94,66,8],[6,79,10],[6,88,12]]){let i=Math.sign(n);Is(n-i*.32,2.75,e,"\u0420\u042D\u0412\u0410\u041B\u042E\u0426\u042B\u0419\u041D\u0410\u042F  "+t,2,-i*Math.PI/2,"#134b69",6)}function wi(n,e,t,i,s,r,o,a,l){let c=Math.round(e/25)+":"+Math.round(i/30)+":"+n.id;ya.has(c)||ya.set(c,{shape:n,items:[]}),ya.get(c).items.push([new kt().compose(new H(e,t,-i),l||new jn,new H(s,r,o)),a])}function ei(n=0,e=0,t=0){return new jn().setFromEuler(new Hn(n,e,t))}function Un(n,e,t,i,s,r,o,a){let l=new H(i-n,s-e,t-r),c=l.length();wi(xp,(n+i)/2,(e+s)/2,(t+r)/2,o,c,o,a,new jn().setFromUnitVectors(vo,l.normalize()))}function cx(){for(let{shape:n,items:e}of ya.values()){let t=new is(n,n===Ta?Mp:new Zt({side:jt}),e.length);e.forEach(([i,s],r)=>{t.setMatrixAt(r,i),t.setColorAt(r,new pt(s))}),t.computeBoundingSphere(),t.userData.range=n===Mr||n===xp?145:82,t.castShadow=n!==Ta,t.receiveShadow=!0,en.add(t),_p.push(t)}ya.clear()}function hx(){let n=document.createElement("canvas");n.width=128,n.height=192;let e=n.getContext("2d");e.translate(64,188);let t=e.createLinearGradient(-61,0,61,-8);t.addColorStop(0,"#91ad68"),t.addColorStop(.46,"#f6ffbd"),t.addColorStop(.54,"#c8e199"),t.addColorStop(1,"#6a994c"),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(-75,-52,-82,-108,0,-184),e.bezierCurveTo(72,-127,79,-44,0,0),e.fillStyle=t,e.fill(),e.clip(),e.strokeStyle="#f5ffbcaa",e.lineWidth=3,e.beginPath(),e.moveTo(0,0),e.lineTo(0,-177),e.stroke();for(let s of[-1,1])for(let r=19;r<170;r+=16)e.lineWidth=1.6,e.beginPath(),e.moveTo(0,-r),e.quadraticCurveTo(s*31,-r-8,s*59,-r-50),e.stroke();let i=new On(n);return i.colorSpace=Kt,i.anisotropy=4,i}var Ta=new Qt(1,1,2,2),fx=Ta.attributes.position;for(let n=0;n<9;n++)fx.setZ(n,(n%3===1?.075:0)-(n<3?.155:0));Ta.computeVertexNormals();var Mp=new Zt({map:hx(),alphaTest:.4,side:jt});Mp.onBeforeCompile=n=>{n.uniforms.seconds=Cs.material.uniforms.seconds,n.vertexShader=`uniform float seconds;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float wave=seconds*1.24+instanceMatrix[3].x*.72+instanceMatrix[3].z*.89+instanceMatrix[3].y*3.;
 transformed.x+=uv.y*(.034*sin(wave)+.014*sin(2.2*wave));`)};function fo(n,e,t,i,s=!1){let r=["#224d28","#417c36","#528039","#649932","#84b638","#bfd85c"];wi(Mr,n,e,t,i*.8,i*.84,i*.83,r[0]);for(let o=0;o<46;o++){let a=bt()*1.69-.69,l=o*2.39996,c=Math.sqrt(1-a*a),f=i*(.67+bt()*.25),h=Math.sin(l),u=Math.cos(l),d=n+h*c*f,m=t+u*c*f,y=Math.min(5,Math.max(0,Math.floor((a+.71)*2.1+bt()*1.6)));wi(Mr,d,e+f*a,m,i*.29,i*.18,i*.31,r[Math.max(y-1,0)],ei(a,l,bt()));for(let g=0;g<4;g++){let p=i*(.39+.24*bt());wi(Ta,d+h*i*.188,e+f*a+(bt()-.29)*i*.3,m+u*i*.188,p*.68,p,p,r[y],ei(.21+a*.76,Math.PI-l+g*1.55,bt()*2-1))}if(s&&o%5===0&&a>.1){let g=e+f*a+.131;for(let p=0;p<5;p++)wi(Fc,d+Math.cos(p*1.257)*.032,g,m+Math.sin(p*1.257)*.032,.026,.028,.029,o%2?"#fa5354":"#ffe7c1");wi(Fc,d,g+.021,m,.017,.022,.017,"#fac74a")}}}function Of(n,e,t,i){for(let s=0;s<11;s++){let r=s*2.399,o=i*(.35+.48*bt()),a=n+o*Math.sin(r),l=e+o*Math.cos(r),c=t+i*(bt()-.36);Un(n,t-2,e,a,c,l,.083,"#5f4936"),wi(Mr,a,c,l,.64*i,.69*i,.64*i,"#405f33",ei(r,.4));for(let f=0;f<42;f++){let h=bt()*2-1,u=Math.sqrt(1-h*h)*i*.62,d=f*2.4;wi(Mr,a+u*Math.sin(d),c+h*.59*i,l+u*Math.cos(d),.28*i,.126*i,.199*i,["#344e2c","#476932","#618335","#84a244","#a4b34d"][Math.min(4,Math.floor((h+1)*1.55+bt()*2))],ei(h,d,r))}}}function kf(n,e){ye(n,.32,e,.69,.48,1.49,"#523325");for(let t of[-1,1])for(let i=0;i<4;i++)ye(n+t*.347,.165+.112*i,e,.048,.096,1.49,i%2?"#ad6741":"#985436");for(let t of[-1,1])ye(n,.34,e+t*.67,.774,.635,.074,mi);for(let t=-1;t<=1;t++)fo(n,.71,e+t*.49,.35,!0)}function zf(n,e,t){for(let i=0;i<6;i++)ye(n+(i-2.5)*.091,.51,e,.078,.066,2.01,i%2?"#aa633c":"#bb7642");for(let i=0;i<4;i++)ye(n+t*(.25+i*.02),.67+.105*i,e,.066,.085,2.01,i%2?"#b26839":"#d18a53",-t*.17);for(let i of[-1,1]){let s=e+i*.799;for(let r of[-1,1])Un(n+r*.236,.055,s,n+r*.142,.477,s,.047,gt),wi(Fc,n+t*.208,.76,s,.024,.024,.024,"#b9914c");ye(n,.442,s,.57,.063,.079,gt),Un(n+t*.174,.402,s,n+t*.337,1.07,s,.04,gt),Un(n-t*.188,.5,s,n-t*.188,.756,s,.027,gt),Un(n-t*.19,.75,s,n+t*.27,.75,s,.031,gt)}}function ux(n,e,t,i,s=Math.PI/2){let r=Math.sin(s),o=Math.cos(s);for(let c of[-1,1])for(let f of[-1,1])Un(n+c*.275*o+f*.23*r,.062,e+c*.275*r-f*.23*o,n+c*.275*o,1.14,e+c*.275*r,.029,"#97512a");let a=document.createElement("canvas");a.width=320,a.height=460;let l=a.getContext("2d");l.fillStyle="#1c3531",l.fillRect(0,0,320,460),l.strokeStyle="#d5a878",l.lineWidth=9,l.strokeRect(5,5,310,450),l.textAlign="center",l.fillStyle="#f2e7ca",l.font="italic bold 43px serif",l.fillText(t,160,77,270),l.fillStyle=i,l.font="bold 27px serif",l.fillText("\u2727   \u2727   \u2727",160,121),l.strokeStyle="#ffefce",l.lineWidth=4,l.beginPath(),l.arc(151,183,47,0,Math.PI),l.closePath(),l.stroke(),l.beginPath(),l.arc(206,197,15,-Math.PI/2,Math.PI/2),l.stroke();for(let c of[-1,0,1])l.beginPath(),l.moveTo(150+c*19,174),l.bezierCurveTo(138+c*19,156,165+c*19,154,152+c*19,137),l.stroke();l.font="italic 32px serif",["\u042D\u0441\u043F\u0440\u044D\u0441\u0430","\u041A\u0430\u043F\u0443\u0447\u044B\u043D\u0430","\u041A\u0440\u0443\u0430\u0441\u0430\u043D\u044B"].forEach((c,f)=>l.fillText(c,160,296+f*55)),Wi(new On(a),n+r*.16,.673,e-o*.16,.55,.842,0,s)}function dx(n,e,t,i){for(let s of[-1,1])Un(n+s*.24,.058,e-t*.208,n+s*.183,.478,e+t*.157,.022,gt),Un(n+s*.236,.058,e+t*.21,n+s*.19,.474,e-t*.148,.022,gt),Un(n+s*.185,.45,e+t*.16,n+s*.19,.977,e+t*.23,.021,gt);for(let s=0;s<4;s++)ye(n,.49,e+(s-1.5)*.089,.455,.047,.082,i);for(let s=0;s<3;s++)ye(n,.74+s*.092,e+t*(.193+.011*s),.452,.073,.039,i)}function px(){let n=document.createElement("canvas");n.width=1024,n.height=256;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"#570e22"),t.addColorStop(.08,"#8f1628"),t.addColorStop(.81,"#aa2430"),t.addColorStop(1,"#6d0b1d"),e.fillStyle=t,e.fillRect(0,0,1024,256),e.fillStyle="#f1c577",e.fillRect(0,12,1024,6),e.fillRect(0,234,1024,6),e.font='bold 167px Georgia, "Times New Roman", serif',e.textAlign="center",e.textBaseline="middle",e.fillStyle="#531328",e.fillText("\u0410\u043B\u0438\u0432\u0430\u0440\u0438\u044F",516,139,827),e.fillStyle="#fff6d8",e.fillText("\u0410\u043B\u0438\u0432\u0430\u0440\u0438\u044F",512,133,827);for(let s of[55,969])e.fillStyle="#ebc56a",e.beginPath(),e.moveTo(s,90),e.lineTo(s+21,128),e.lineTo(s,166),e.lineTo(s-21,128),e.fill();for(let s=0;s<1024;s+=3)e.fillStyle=s%2?"#00000009":"#ffffff0c",e.fillRect(s,0,1,256);let i=new On(n);return i.colorSpace=Kt,i.anisotropy=8,i}var bp=[],Sp=[[19,59,1],[20,59,-1],[21,72,1],[22,82,-1],[23,85,1],[27,75,-1],[28,88,1]];function mx(n,e){let i=Math.PI/4,s=1.422*Math.cos(i/2);for(let r=0;r<8;r++){let o=r*i,a=o-i/2,l=r%2?"#a1192c":"#bd2632";ln(new Ut(.048,1.422,.595,1,1,!0,a,i),l,n,2.856,e);let c=new Ut(.048,1.422,.595,1,1,!0,a,i),f=c.index.array;for(let u=0;u<f.length;u+=3){let d=f[u];f[u]=f[u+1],f[u+1]=d}c.computeVertexNormals(),ln(c,"#a93037",n,2.848,e),Un(n,3.11,e,n+1.422*Math.sin(a),2.544,e-1.422*Math.cos(a),.018,"#ecd49a"),Un(n,2.13,e,n+.846*Math.sin(a),2.758,e-.846*Math.cos(a),.014,"#72543b");let h=new Qt(2*1.422*Math.sin(i/2)+.002,.263);h.rotateY(o),h.translate(n+s*Math.sin(o),2.432,-e+s*Math.cos(o)),bp.push(h)}At(n,2.167,e,.068,.136,"#694932")}function gx(){let n=new yt(oi(bp),new vn({map:px()}));n.castShadow=!0,en.add(n),en.add(new yt(n.geometry,new Zt({side:Pn,color:"#831b29"})))}function _x(n,e,t){for(let s of[-1,1])ye(-9.42,3.866,n+s*1.45,1.23,.064,.067,gt);ye(-8.772,3.866,n,.139,.596,3.76,"#543421"),Is(-8.689,3.866,n,t,3.71,Math.PI/2,e,6.4);for(let s of[-3,0,3]){let r=n+s;At(-7.54,1.478,r,.036,2.84,"#795130"),At(-7.54,.427,r,.052,.79,gt),At(-7.54,.109,r,.29,.092,gt),At(-7.54,.829,r,.56,.065,"#ad734c",.56,24),mx(-7.54,r),ti(-7.54,3.16,r,.064,"#b48144");for(let o of[-1,1]){dx(-7.54,r+o*.865,o,s===0?"#be7a4c":e);let a=-7.54+o*.129,l=r+o*.332;At(a,.884,l,.104,.019,"#f7ead5"),Sp.some(([,c,f])=>c===r&&f===o)||(At(a,.936,l,.053,.089,"#ffefd8",.068),At(a,.982,l,.058,.005,"#542512"),ln(new pi(.036,.009,5,10),"#f8ead3",a+.063,.939,l))}At(-7.54+.257,.956,r,.052,.196,"#498485",.036);for(let o=0;o<3;o++)Un(-7.54+.257,1.01,r,-7.54+.211+o*.043,1.184,r,.008,"#607832");ti(-7.54+.263,1.19,r,.055,"#ffbd4f")}ux(-5.89,n+2.61,"\u041A\u0430\u0432\u0430",e,2.36)}for(let[n,e,t]of[[59,"#9a402a","\u041A\u0410\u0412\u042F\u0420\u041D\u042F"],[72,"#1f665b","\u0417\u042F\u041B\u0401\u041D\u042B \u0414\u0412\u041E\u0420"],[85,"#354e65","\u041F\u042F\u041A\u0410\u0420\u041D\u042F"]])_x(n,e,t);gx();for(let n of[20,32,48,55,64,78,90,95,112,122])kf(-5.86,n);for(let n of[96,116,56])kf(5.12,n);for(let n of[4,24,42,102,118,-32,-54])zf(-6.02,n,-1);for(let n of[94,112,-44])zf(5.25,n,1);for(let[n,e]of[[-5.95,8],[-5.8,38],[-6,108],[5.36,100],[5.45,119],[-5.8,-28],[-6,-46]])At(n,.39,e,.3,.65,"#905439",.46),At(n,.71,e,.49,.08,"#ae6845"),fo(n,1.054,e,.541),fo(n,1.54,e,.38),fo(n,1.893,e,.257);function wp(n,e,t,i){let s=document.createElement("canvas");s.width=512,s.height=704;let r=s.getContext("2d");r.fillStyle=t,r.fillRect(0,0,512,704),r.strokeStyle="#f5ce87",r.lineWidth=5,r.strokeRect(12,12,488,680),r.fillStyle="#f2b35d",r.beginPath(),r.arc(338,206,116,0,7),r.fill();for(let o=0;o<10;o++){let a=21+o*53,l=390+Math.sin(o*7)*48;r.fillStyle=["#d27852","#b0c1ac","#fff0c9"][o%3],r.fillRect(a,l,54,157),r.beginPath(),r.moveTo(a,l),r.lineTo(a+26,l-39),r.lineTo(a+54,l),r.fill(),r.fillStyle="#273847";for(let c=0;c<4;c++)r.fillRect(a+9+c%2*23,l+13+(c>>1)*42,10,21)}r.fillStyle="#fff4d3",r.fillRect(151,271,81,236),r.beginPath(),r.moveTo(144,271),r.lineTo(191,122),r.lineTo(239,271),r.fill(),r.fillStyle="#274150",r.beginPath(),r.arc(192,310,26,0,7),r.fill(),r.strokeStyle="#fff6d4",r.beginPath(),r.moveTo(191,288),r.lineTo(191,311),r.lineTo(209,316),r.stroke();for(let o=0;o<4;o++){let a=61+o*104,l=96+Math.cos(o*4)*38;r.beginPath(),r.moveTo(a-35,l-12),r.quadraticCurveTo(a-14,l-21,a,l),r.quadraticCurveTo(a+11,l-21,a+37,l-17),r.stroke()}r.fillStyle=t,r.fillRect(0,521,512,160),r.fillStyle="#ffeac5",r.textAlign="center",r.font="bold 62px serif",r.fillText(i,256,603,442),r.font="28px serif",r.fillText("\u0412\u0415\u0420\u0425\u041D\u0406 \u0413\u041E\u0420\u0410\u0414",256,651),Wi(new On(s),n,1.94,e,1.24,1.71,0,n<0?Math.PI/2:-Math.PI/2)}wp(-9.76,73.5,"#285053","\u041C\u0406\u041D\u0421\u041A");wp(-9.76,88.5,"#84432e","\u041C\u0406\u041D\u0421\u041A");for(let[n,e,t,i]of[[-7.3,6,"\u041A\u041D\u0406\u0413\u0406","#624b3c"],[-7.3,45,"\u041A\u0412\u0415\u0422\u041A\u0406","#32574c"],[6.1,102,"\u041A\u0410\u0412\u0410","#844838"],[-7,115,"\u0427\u0410\u0419","#5a5236"],[5.94,63,"\u041C\u0410\u0421\u0422\u0410\u0426\u0422\u0412\u0410","#394761"],[5.45,-16,"\u041A\u0420\u0410\u041C\u0410","#924933"],[-13,-31,"\u0425\u041B\u0415\u0411","#854836"]]){let s=Math.sign(n);ye(n-s*.85,3.65,e,1.77,.063,.062,gt);for(let r of[.49,1.47])ye(n-s*r,3.51,e,.034,.34,.034,gt);ye(n-s*.98,3.05,e,1.36,.67,.123,Vi);for(let r of[-1,1])Is(n-s*.98,3.05,e+r*.07,t,1.32,r===1?Math.PI:0,i,2.15)}for(let[n,e]of[[-7.3,18],[5.55,37.5],[5.94,52.55],[6,86]]){let t=Math.sign(n);for(let i=0;i<3;i++)ye(n-t*(.47-i*.109),.106+.102*i,e,1.08-i*.235,.113,2.17-i*.084,"#a89780");for(let i of[-1,1]){ye(n-t*.11,1.462,e+i*.414,.151,2.37,.784,Vi),ye(n-t*.206,1.824,e+i*.414,.07,1.399,.604,"#35505b");for(let s of[1.26,1.83,2.37])ye(n-t*.259,s,e+i*.414,.041,.057,.633,"#a77143");ye(n-t*.238,1.816,e+i*.414,.052,1.43,.045,Vi),ye(n-t*.221,.729,e+i*.414,.075,.57,.643,"#925832"),ye(n-t*.265,.729,e+i*.414,.044,.436,.516,Vi),ye(n-t*.316,1.136,e+i*.136,.058,.348,.049,"#deb365")}}for(let n=-54;n<127;n+=9)for(let e=n<0?-25:-10;e<=10;e++){let t=n<0?e+7.5:e,i=n<0?.004:.012,s=7.1+i*t**2;ye(e*.52,s,n,.55,.025,.025,gt,t*i*3.8),e%2==0&&ye(e*.52,s-.09,n,.094,.16,.094,"#ffec93")}var Tp=Ps(!0);Tp.repeat.set(105,80);Wi(Tp,0,-.16,-45,450,500,-Math.PI/2);ye(157,-.13,-190,24,.11,280,"#6c777a");for(let n=-315;n<-60;n+=7)ye(157,-.064,n,.19,.04,4,yr);function cs(n,e){At(n,2,e,.174,4.2,"#584534"),Of(n,e,4.56,1.95)}for(let n=0;n<15;n++)n!==12&&n!==13&&cs(127,-80-n*11),n>2&&cs(-134,-70-n*13),cs(-100+n*12,-285);for(let n=0;n<8;n++)n!==3&&n!==4&&cs(-105+n*10,-191),cs(74,-102-n*10);function Oc(n,e,t){ye(n,e,t,.15,2,.15,"#bc9038"),ye(n,e+.25,t,1.16,.14,.15,"#bc9038")}function xx(n,e,t,i){ye(n,7,e,22,14,32,ls),ye(n,14,e,22.64,.45,33,un);for(let r of[-1,1])ye(n+r*5.52,16.09,e,12,.39,33,i,-r*.34);for(let r of[-1,1])for(let o of[-14,-10,-6,-2,2,6,10,14])ye(n+r*11.08,6.68,e+o,.47,13.4,.56,Rs),ye(n+r*11.12,12.93,e+o,.75,.45,.92,un),ye(n+r*11.12,.69,e+o,.78,1.53,.97,un);let s=e+t*16;for(let r of[-8,8]){for(let o=0;o<3;o++){let a=9+o*6,l=6-o*.55;ye(n+r,a,s,l,6,l,ls),ye(n+r,a+3,s,l+.55,.48,l+.55,un);for(let c of[-1,1])ye(n+r,a,s+c*(l/2+.05),1.6,3,.16,mi),ti(n+r,a+1.48,s+c*l/2,.8,mi),ye(n+r+c*l/2,a,s,.19,3,1.65,mi)}At(n+r,25,s,3.7,2.25,i,1.3,8),ti(n+r,26.6,s,1.5,i,1.2),At(n+r,29,s,1.1,3,i,.1),Oc(n+r,31,s)}for(let r of[-4,-2,2,4])At(n+r,6.2,s+t*.52,.46,12.4,ls);for(let[r,o]of[[13,12],[15,9],[17,6],[19,3]])ye(n,r,s,o,2.2,2,ls),ye(n,r+1,s,o+.8,.24,2.3,un);Oc(n,21,s),ye(n,2.8,s+t*1.1,3.4,5.6,.4,"#664735"),ti(n,5.5,s+t*1.2,1.67,"#664735"),ti(n,10.2,s+t*1.12,1.3,"#af883b");for(let r=-12;r<=12;r+=4)for(let o of[-1,1]){ye(n+o*11,8,e+r,.3,6,1.95,mi),ln(new Ut(.98,.98,.28,16),mi,n+o*11,11,e+r,0,0,Math.PI/2),ye(n+o*11.18,8,e+r,.066,6,.096,va);for(let a of[6.5,8.5,10.5])ye(n+o*11.18,a,e+r,.066,.094,1.95,va)}}mr(-56,-56,-13,-56,0,-1,3,1);ye(-40,5.17,-49.5,32,10.64,11.9,"#f2d8ae");mo(-56,-56,1,1,32,12,10.52,0);mr(5.45,-68,26,-68,0,-1,3,0);ye(21.56,5.24,-61.84,9,10.64,11.52,"#e6d6b5");mo(16.45,-68,1,1,9.55,12,10.52,0);function yx(){let n="#ffefd0",e="#fff9ec",t="#d3b798",i="#384452",s="#d5a34d",r="#293142",o=(h,u,d,m,y,g,p,w=0)=>ye(-68+h,u,-55-d,m,y,g,p,w),a=(h,u,d,m,y,g,p=Math.PI)=>ln(new pi(m,y,6,32,p),g,h-68,u,-55-d),l=(h,u,d,m,y,g,p=m)=>At(h-68,u,-55-d,m,y,g,p,16);function c(h,u,d,m,y=.34){o(h,u,d,m,y,.52,t),o(h,u+y*.54,d+.06,m+.27,y*.46,.72,e),o(h,u-y*.51,d,m-.14,.09,.64,e)}function f(h,u,d,m,y,g=!0,p=!1){let w=m/2,x=u+y;o(h,u+y/2,d,m,y,.16,r),g&&(ln(new Ut(w,w,.15,24),r,h-68,x,-55-d,Math.PI/2),a(h,x,d+.12,w+.05,.113,e));for(let _ of[-1,1])o(h+_*(w+.06),u+y/2,d+.1,.17,y,.23,e);if(o(h,u,d+.12,m+.46,.14,.36,e),p)l(h,u+y*.48,d+.17,.5,.83,"#55483d",.21),l(h,u+y*.48+.72,d+.15,.055,.8,i),l(h,u+y*.48-.43,d+.17,.52,.08,s);else{for(let _=-1;_<=1;_++)o(h+_*m*.25,u+y/2,d+.11,.077,y,.08,"#604536");for(let _=1;_<=5;_++)o(h,u+_*y/5,d+.12,m,.068,.084,"#604536")}}o(0,8,-19,22,16,38,n);for(let h of[-1,1])o(h*5.46,17.74,-19,11.78,.48,38,i,-h*.33);for(let h of[.64,8.9,16.4])c(0,h,.24,22.25);for(let h of[-1,1]){let u=h*8.24;o(u,8.2,.12,5.4,16.4,.32,n);for(let d of[11.7,14.4])o(u,d,.38,1.72,1.52,.19,"#f7e2c0");a(u,11.98,.55,.88,.11,e),a(u,6.16,.48,.8,.145,t,Math.PI*2),ln(new Ut(.76,.76,.17,20),r,u-68,6.16,-55.46,Math.PI/2);for(let d of[-1,1])for(let m of[0,.55]){let y=u+d*(2.43-m);o(y,8.47,.46,.46,15.35,.61,e),c(y,15.63,.67,.66,.21)}for(let[d,m,y]of[[16.8,6.18,5.36],[23,4.44,4.42],[27.44,2.42,3.41]]){o(u,d+m/2,-2.18,y,m,5.12,n);for(let g of[-1,1])o(u+g*(y/2-.35),d+m/2,.49,.46,m,.46,e),l(u+g*(y/2-.31),d+m+.64,.39,.193,.72,i,.044);c(u,d+m,.52,y+.39),o(u,d+m,-2.3,y+.37,.32,5.49,e)}f(u,17.56,.52,1.7,3.27,!0,!0),f(u,23.73,.52,1.15,2.37,!0,!0),a(u,28.77,.53,.61,.1,e,Math.PI*2),ln(new Ut(.58,.58,.13,20),r,u-68,28.77,-55.46,Math.PI/2),ti(u-68,30.93,-54.08,1.72,i,1.34),l(u,33.35,-.92,.23,.62,s,.1),Oc(u-68,34.45,-54.08);for(let d=0;d<42;d++){let m=d/41,y=h*(1.87+3.6*m),g=3.58*(1-m)**2+.42;o(y,16.49+g/2,-.33,.101,g,.8,n),o(y,16.49+g,.084,.119,.22,.44,e)}}o(0,18.55,-.18,3.88,4.36,1.12,n),ln(new Ut(1.96,1.96,1.09,28),n,-68,20.66,-54.82,Math.PI/2),a(0,20.63,.46,1.94,.22,e),Oc(-68,23.44,-54.7);for(let h of[-1,1]){for(let u=0;u<3;u++)o(h*(1.85-u*.24),20.42+u*.25,.4,.31,.166,.53,e);l(h*2.06,21.11,.4,.25,.65,i,.031),o(h*.232,18.45,.827,.125,.91,.172,e,h*.47)}o(0,18.18,.45,1.47,2.1,.2,t),a(0,19.2,.58,.75,.137,e),l(0,18.07,.69,.5,1.76,e,.2),ti(-68,19.12,-55.69,.224,e);for(let h of[-5.2,-4.3,-2.61,-1.95,1.95,2.61,4.3,5.2])l(h,12.6,.66,.291,6.48,e),c(h,15.56,.69,.71,.27);a(0,14.93,.66,3.43,.192,e),f(0,10.11,.36,2.68,3.27,!1),o(0,4.61,1.28,10,9.21,2.42,n);for(let h of[-4.73,-2.39,2.39,4.73])l(h,4.45,2.61,.33,8,e),c(h,8.25,2.67,.8),o(h,.55,2.59,.86,1.15,.94,t);c(0,9.11,2.64,10.7,.57);for(let h of[-3.56,3.56])f(h,4.75,2.55,1.3,2.84,!1);f(0,5.04,2.55,2.18,2.02);for(let h=-18;h<=18;h++)o(h*.25,9.96,2.74,.047,1,.05,i);o(0,10.51,2.74,9.18,.089,.1,i),o(0,2.13,2.59,3.19,3.46,.21,"#4c3024");for(let h of[-1,1]){o(h*.81,2.09,2.71,1.43,3.18,.1,"#784431");for(let u of[1.34,2.84])o(h*.81,u,2.79,1.16,1.19,.075,"#563323");o(h*.14,2.06,2.87,.061,.49,.065,s),o(h*.83,4.51,2.68,2.07,.195,.45,e,-h*.34)}c(0,3.98,2.72,3.81);for(let h=0;h<4;h++)o(0,.05+.109*h,4.52-.45*h,6.1-.33*h,.19+.102*h,.55,"#ae9c92");for(let h of[-1,1]){for(let u=0;u<3;u++){let d=h*(3.43+3.46*u);if(o(d,1.51,4.04,.6,3.08,.6,n),c(d,3,4.04,.75,.2),u<2)for(let m=1;m<15;m++)o(d+h*.23*m,1.18,4.03,.056,2.35,.061,i)}for(let u of[.37,1.98])o(h*6.87,u,4.04,7,.087,.08,i)}o(-19,6.3,-5,16,12.6,14,"#d68959");for(let h=0;h<5;h++)for(let u of[1,5,9])f(-12.84-3*h,u,2.05,1.51,2.29,u===1);c(-19,12.61,2.15,16.17),o(-19,13.55,-5,16,1.71,14,"#714233");for(let h of[-9.3,9.47]){l(h,2.39,6,.18,4.8,"#634e41");for(let u=0;u<15;u++){let d=1.66-u*.103;l(h,2.14+u*.55,6,d,2.21,"#30533a",.028);for(let m=0;m<10;m++){let y=m*.628+u*3.21;ln(new Js(d*.255,1.42,5),["#294535","#3b5a38","#49633f"][(m+u)%3],h-68+.72*d*Math.cos(y),1.72+u*.55+.18*Math.sin(u+m),-61-.72*d*Math.sin(y),-.51*Math.sin(y),0,.51*Math.cos(y))}}}}yx();xx(33,-242,1,"#538b77");function vx(){let n=-90,e=-135;for(let t=-12;t<=12;t+=4)for(let i of[-1,1])for(let s of[2.5,7])ye(n+i*9.69,s,e+t,.088,2.86,.097,"#bfa990"),ye(n+i*9.69,s+.43,e+t,.088,.123,1.54,"#bfa990"),ye(n+i*9.64,s-1.54,e+t,.44,.158,1.98,un),ye(n+i*9.64,s+1.54,e+t,.42,.15,1.92,Rs);for(let t of[-1,1])for(let i=-14;i<=14;i+=4)ye(n+t*9.58,5,e+i,.38,9.85,.59,Rs);ye(n,5,e,19,10,30,ls),ye(n,10.25,e,20,.6,31,un),ye(n,11,e,19,1,30,va);for(let t=-12;t<=12;t+=4)for(let i of[-1,1])for(let s of[2.5,7])ye(n+i*9.55,s,e+t,.17,2.9,1.52,mi);for(let t of[-6,-2,2,6])At(n+t,4.77,-116,.58,9.6,ls),ye(n+t,9.27,-116,1.65,.57,1.65,un);ye(n,10,-118,16,.9,7,ls),ye(n,3,-119.9,4,6,.35,"#674333");for(let t=0;t<12;t++)ye(n,10.6+t*.22,-118,16-t*1.3,.24,6,ls);ye(n,15,-122,6,12,6,ls),ye(n,20.7,-122,7,.8,7,un);for(let t=0;t<4;t++){let i=t*Math.PI/2,s=Math.sin(i),r=Math.cos(i);ln(new Ut(1.64,1.64,.18,32),Rs,n+s*3,17,-122-r*3,Math.PI/2,i)}At(n,22.8,-122,3.8,4.2,va,1.1,8),At(n,26,-122,1.06,4,va,.1),ti(n,28,-122,.56,"#dba345")}vx();for(let[n,e,t]of[[-47,-66,"\u041F\u041B\u041E\u0428\u0427\u0410 \u0421\u0412\u0410\u0411\u041E\u0414\u042B"],[-4,-193,"\u0412\u0415\u0420\u0425\u041D\u0406 \u0413\u041E\u0420\u0410\u0414"],[137,-205,"\u041C   \u041D\u042F\u041C\u0406\u0413\u0410"]]){At(n,1.65,e,.076,3.6,gt),ye(n,3.3,e,4.79,1.02,.15,gt);for(let i of[-1,1])Is(n,3.3,e+i*.082,t,4.7,i===1?Math.PI:0,"#186081")}for(let[n,e,t,i]of[[-108,-136,12,68],[37,-138,11,38],[-51,-114,12,8],[91,-169,17,51],[96,-247,52,16],[-9,-253,23,8]]){ye(n,-.04,e,t,.22,i,un),ye(n,.08,e,t-.55,.21,i-.55,"#749648");for(let s of[-1,1])cs(n,e+s*(i/2-3))}for(let[n,e]of[[-63,-122],[-64,-132],[-52,-119],[-37,-116],[5,-174],[33,-186],[67,-198],[109,-200],[124,-231]])At(n,2.1,e,.08,4.3,gt),ti(n,4.45,e,.36,"#ffedae"),kf(n,e+2),zf(n,e-2,1);function Mx(){let n=[23.7,142.9],e=[-31,133],t=-Math.atan2(n[1]-e[1],n[0]-e[0]),i=Math.cos(t),s=Math.sin(t),r=(x,_)=>-3.65+i*x+s*_,o=(x,_)=>-137.95+s*x-i*_,a="#f3f0e8",l="#fffaf0",c="#c2d0d7",f="#554447",h="#4c3128",u="#465964";function d(x,_,I,M,C){x.index||x.setIndex(Array.from({length:x.attributes.position.count},(F,R)=>R)),ln(x,C,r(_,M),I,o(_,M),0,t)}function m(x,_,I,M,C,F,R,S=0){d(Ui.clone().scale(M,C,F).rotateZ(S),x,_,I,R)}function y(x,_,I,M,C,F,R=.13){m(x,_,-C,I,M,R,F)}function g(x,_,I){y(x,_,I+.3,.19,.81,l,1.53);for(let M of[.19,1.04])y(x,_+M,I,.133,1.51,h,.14);for(let M=0;M<=10;M++)y(x+I*(M/10-.5),_+.59,.072,.93,1.51,h,.09);for(let M of[-1,1]){y(x+M*I*.49,_+.57,.17,1.04,1.47,h,.19);for(let C of[.2,1.04])y(x+M*I*.49,_+C,.128,.12,.85,h,1.36)}}function p(x,_,I,M,C){y(x,_,I+.24,2.65+.21,M,l,.22),y(x,_,I+.085,2.65+.08,M+.119,h),y(x,_,I-.126,2.65-.14,M+.166,C?"#d4a46e":u),y(x,_+.96,I-.13,.6,M+.231,C?"#bca886":"#698192",.048),y(x,_,.062,2.65,M+.244,h,.056),y(x,_+.595,I,.105,M+.244,h,.055),y(x,_-1.42,I+.31,.136,M+.217,l,.3)}m(0,8.14,11.4,55.58,16.6,22.8,a),m(0,17.37,11.4,55.9,2,22.95,f),m(0,18.45,11.4,53,.26,21,f),m(0,17.48,1.43,55.72,.27,4.15,f);for(let x of[-19,-8,8,16])m(x,18.81,4,1.08,2.14,1.26,a),m(x,19.9,4,1.32,.18,1.49,f);for(let x=-9;x<=9;x++){let _=x*2.42,I=Math.abs(x)<=2?.5:.13;y(_,10.7,1.69,11.1,I,c,.22);for(let M of[7.96,13.42])p(_,M,1.3,I+.12,(x*7+Math.floor(M))%5===0);for(let M of[-1,1])y(_+.91*M,10.62,.24,10.98,I+.085,l,.28);for(let M=-1;M<=1;M++)y(_+M*.32,10.7,.18,1.96,I+.16,a);y(_,3.11,2.29,3.97,.14,h,.3),y(_,3.1,1.94,3.52,.32,x%4===0?"#715147":u),y(_,3.1,.085,3.57,.43,h),y(_,4.04,2.12,.093,.43,h),x%2===0&&(d(new bn(.41,10,6).scale(1,.6,1),_,16.94,-.055,"#864d38"),y(_,16.9,.43,.18,.43,u))}for(let x of[1.05,5.19,15.8,16.35])y(0,x,55.92,.22,.25,l,.65);for(let x of[-1,1]){let _=x*25.47;y(_,8.75,4.12,16.67,.32,c,.87);for(let I of[-1,1])y(_+1.75*I,8.74,.42,16.7,.81,l,.31);y(_,3.1,2.67,3.91,.82,h);for(let I of[7.96,13.42])p(_,I,1.51,.85,!1);y(_,17.23,4.67,.46,.57,l,1.39),d(new Ut(2.05,2.12,.91,16),_,17.88,1.28,f),d(new bn(2.06,16,10,0,Math.PI*2,0,Math.PI/2).scale(1,.89,1),_,18.31,1.28,f),d(new Ut(.054,.158,3.67,8),_,21.46,1.28,f),d(new bn(.21,8,6),_,20.36,1.28,"#aa8551");for(let I of[4,8])g(x*I*2.42,11.66,2.83);g(x*14.52,5.3,3.08),d(Ui.clone().scale(6.63,.15,3.04).rotateX(-.242),x*4.6,4.57,-1.69,"#49b7c8"),y(x*4.6,4.156,6.65,.36,3.18,"#398695");for(let I of[-1,1])y(x*4.6+3.19*I,2.78,.063,3.29,3,gt,.064)}let w=new $s;w.moveTo(-6.26,15.65),w.lineTo(-6.17,17.33),w.quadraticCurveTo(-6.1,18,-5.42,18.36),w.lineTo(-.73,20.69),w.quadraticCurveTo(0,21.05,.73,20.69),w.lineTo(5.42,18.36),w.quadraticCurveTo(6.1,18,6.17,17.33),w.lineTo(6.26,15.65),w.closePath(),d(new to(w,{depth:2.28,bevelEnabled:!1}),0,0,-.78,l);for(let x of[-1,1])m(x*3.03,19.44,-.69,6.6,.17,.37,f,-x*.452);for(let x of[-1,0,1]){let _=x===0?1.11:.54;y(x*1.36,17.39,_,1.64,.89,h),d(new Ut(_/2,_/2,.16,16).rotateX(Math.PI/2),x*1.36,18.21,-.89,h),y(x*1.36,17.51,_-.17,1.42,.98,u,.064)}g(0,5.32,5.24),m(-37.15,6.02,10.4,18.7,12.32,20.8,"#f2d6a5"),m(-37.15,12.87,10.35,18.94,1.47,21.37,"#a15038");for(let x of[4.2,11.88])y(-37.15,x,18.87,.31,.15,l,.51);for(let x=0;x<6;x++)for(let _ of[2.14,6.35,10.13])p(-29.53-x*3.02,_,1.41,.12,!1);for(let x of[-1,1]){let _=x<0?-46.5:27.79,I=x<0?12:16.3;for(let M=1.6;M<20.5;M+=2.9){m(_+x*.12,I*.49,M+1.32,.24,I,.32,l);for(let C of[2.38,6.45,10.29])m(_+x*.045,C,M,.16,2.77,1.65,l),m(_+x*.149,C,M,.1,2.54,1.4,u),m(_+x*.228,C,M,.09,2.6,.085,h),m(_+x*.228,C+.59,M,.09,.09,1.48,h)}}for(let x=0;x<2;x++){let _=x?20.8:22.8,I=x?-46.5:-27.79,M=x?-27.79:27.79,C=x?3:4;m((I+M)/2,2*C,_+.06,M-I,4*C,.18,x?"#efd5ac":"#e3d6bd");for(let F=0;F<C;F++){let R=2+4*F;m((I+M)/2,R+1.86,_+.18,M-I,.23,.42,l);for(let S=I+1.55;S<M-.66;S+=3.08)m(S,R,_+.19,1.71,2.69,.24,l),m(S,R,_+.35,1.43,2.47,.1,(F+Math.round(S))%6===0?"#d4a46e":"#394952"),m(S,R,_+.44,.075,2.46,.084,h),m(S,R+.54,_+.44,1.47,.077,.083,h),m(S,R-1.41,_+.37,2,.14,.43,l)}}m(-8.5,.39,-5.7,76.3,1.07,11.4,"#c4aea1");for(let x of[-1,1]){m(x*18,.65,-10.52,19.6,.62,2.72,"#8a9750"),m(x*18,1.54,-10.53,19.51,1.31,1.7,"#435f2a");for(let _=0;_<44;_++){let I=x*(8.52+_*.443),M=-10.76+.22*Math.sin(_);wi(Mr,r(I,M),1.83,o(I,M),.68,.42+.14*Math.sin(_*5),.84,_%3?"#547130":"#6f8a35")}for(let _=0;_<3;_++){let I=x*(7.65+_*.45),M=-14.3+_*1.46;m(I,.54+_*.14,M,.76,1.34+_*.25,.76,"#c1aa8e"),d(new bn(.357,10,7),I,1.59+_*.27,M,"#ffedae")}}for(let x=0;x<8;x++)m(0,-.062+x*.07,-15.64+x*.565,14.87,.18+.14*x,.583,"#bd8d72");for(let x of[-13,23]){let _=r(x,-9.5),I=o(x,-9.5);At(_,3.69,I,.202,6.64,"#6d5644",.13),Of(_,I,7.3,3.28)}}Mx();function bx(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=[],i=(h,u,d,m,y)=>{e.fillStyle=y,e.fillRect(h,u,d,m)};i(0,0,256,256,"#f4ecdd"),i(0,235,256,10,"#fff9ef"),i(0,245,256,9,"#beb9ae"),i(59,38,138,180,"#fff9e8"),i(69,49,118,153,"#3e4343"),i(77,60,103,137,"#607182"),i(76,59,105,26,"#404b56"),i(125,50,6,150,"#342e2e"),i(69,98,117,8,"#403832"),i(48,204,160,11,"#fffaec"),i(52,215,152,7,"#a79f93");let s=new On(n);s.wrapS=s.wrapT=Ri,s.colorSpace=Kt,s.anisotropy=4;function r(h,u,d,m,y,g,p="#64595a"){let w=3.55*y;ye(h,w/2-.18,-u,d-.3,w+.1,m-.3,g);for(let x of[-1,1])for(let _ of[!1,!0]){let I=_?m:d,M=new Qt(I,w),C=M.attributes.uv,F=[],R=new pt(g);for(let S=0;S<4;S++)C.setXY(S,C.getX(S)*Math.max(2,Math.round(I/3.2)),C.getY(S)*y),F.push(R.r,R.g,R.b);M.setAttribute("color",new Lt(F,3)),M.rotateY(_?x*Math.PI/2:x>0?0:Math.PI),M.translate(h+(_?x*d/2:0),w/2-.14,u+(_?0:x*m/2)),t.push(M)}ye(h,w,-u,d+.48,.47,m+.48,yr),ye(h,w+1,-u,d+.24,1.63,m+.24,p),ye(h,w+2,-u,d-.89,.84,m-1.68,p);for(let x of[-1,1])ye(h+x*d*.28,w+2.28,-u,1.38,2.53,1.28,"#bfa28a")}let o="#ffdfa3",a="#fff4e5",l="#ebb79d",c="#d1decd";for(let h of[[-43,242,28,14,2,o],[-25,262,29,21,3,a],[-98,271,59,21,3,l],[2,298,33,38,4,a],[64,279,28,21,3,o],[91,302,24,43,3,c],[121,302,30,46,3,l],[-76,332,29,51,3,o],[-47,334,26,19,2,l],[-128,312,36,53,3,c],[50,335,57,29,3,a],[118,66,67,23,8,a],[199,249,38,85,6,o],[195,304,54,25,5,c],[33,369,72,21,6,a],[-71,368,82,18,5,l],[-163,261,25,93,5,a]])r(...h);let f=new yt(oi(t),new Zt({map:s,vertexColors:!0}));f.receiveShadow=!0,en.add(f)}bx();function Sx(){let t="#fff6e2",i="#fffbed",s="#c7b6a3",r="#9d5046";function o(a,l,c,f,h,u,d,m=0){ye(-72+a,l,-193-c,f,h,u,d,m)}o(0,6.74,15,18.5,13.84,30,t),o(-15.6,4.36,18,12.7,9.12,34,"#f3e1c9");for(let a of[-1,1]){o(4.7*a,15.6,15.6,10.55,.34,29.5,r,-a*.41);for(let l=0;l<6;l++)o(a*9.31,6.57,2+l*4.94,.41,13.25,.51,i),o(a*9.31,7.59,4+l*4.94,.18,5.55,1.62,"#4e5758")}for(let a=0;a<5;a++)o(-20.74+2.52*a,5.25,.87,1.37,2.93,.39,Ls),o(-20.74+2.52*a,1.84,.87,1.37,2.93,.39,Ls);o(-15.6,9.46,18,13.04,1.77,34.56,r);for(let[a,l,c]of[[14.35,17,1.43],[15.6,14.8,1.26],[17.33,11.3,2.56],[19.37,9.62,1.7],[21,7.1,1.74],[22.39,5.65,1.09],[23.58,3.18,1.39],[24.55,1.4,.66]]){o(0,a,.27,l,c+.16,1.23,t);for(let f of[-1,1])o(f*(l/2-.28),a,-.39,.41,c+.16,.41,i)}for(let[a,l]of[[12.55,19.25],[13.17,19.56],[18.39,11.97],[21.97,7.34],[23.06,5.82]])o(0,a,-.54,l,.33,.61,i),o(0,a+.23,-.56,l+.12,.16,.7,a===13.17?r:s);for(let a of[15.63,19.63]){o(0,a,-.41,1.51,2.18,.29,Vi),ln(new Ut(.75,.75,.29,14),Vi,-72,a+1.09,-193+.41,Math.PI/2);for(let l of[-1,1])for(let c of[1.34,2.2,3.14])o(c*l,a,-.5,.25,3.38,.245,i),o(c*l+.2,a,-.422,.18,3.38,.146,s)}for(let a of[-8,-5.2,-2.65,0,2.65,5.2,8])o(a,6.58,-.33,2.16,10.72,.73,i),o(a,6.58,-.725,1.62,9.97,.12,s),o(a,6.58,-.793,1.4,9.65,.08,t);o(0,3.1,-.89,3.84,6.29,.47,Vi),o(0,6.5,-.9,5.74,.58,.9,un);for(let a of[-1,1])o(a*2.24,3.28,-.87,.67,6.46,.83,i);for(let a=0;a<5;a++)o(0,.03+a*.086,-3.4+a*.45,7.39-a*.26,.28+a*.17,.48,"#bda590")}Sx();for(let[n,e]of[[-35,110],[-50,111],[31,118],[36,130],[37,144],[-53,184],[-42,187],[-30,190],[4,220],[16,216],[57,232],[67,231],[90,242],[116,244]])ye(n,-.039,-e,4,.22,4,"#c7b79c"),ye(n,.083,-e,3.69,.14,3.69,"#749047"),cs(n,-e);for(let[n,e]of[[-22,114],[15,116],[-57,121],[-56,134],[-54,175],[-37,184],[-23,187],[10,205],[49,193],[57,216]]){At(n,2.29,-e,.108,4.7,gt,.07),At(n,.36,-e,.25,.82,gt,.157),At(n,4.5,-e,.18,.13,"#b89660");for(let t of[-1,1])Un(n,3.76,-e,n+t*.59,4.21,-e,.059,gt),ti(n+.59*t,4.44,-e,.249,"#ffedae");ti(n,4.89,-e,.314,"#ffedae")}for(let n of[-90,-99])ye(0,-.087,n,220,.08,8.96,"#787676");for(let n=-106;n<110;n+=6)for(let e of[-90,-94.5,-99])Math.abs(n+70)>6&&ye(n,-.042,e,3.4,.009,.137,"#fff2cd");for(let n=0;n<13;n++)ye(-5.7,-.04,-86.5-n*1.31,3.44,.01,.72,"#faf1df");for(let n of[-43,-10,17,47])for(let e of[-85.8,-104.1]){At(n,4.92,e,.151,10.07,"#696463",.084);for(let t of[-1,1])Un(n,8.25,e,n+t*1.68,10.15,e,.057,gt),ye(n+t*1.68,10.21,e,.87,.19,.42,"#585554"),ye(n+t*1.68,10.09,e,.79,.08,.35,"#ffedae")}for(let n=-260;n<-150;n+=10)ye(166,1.3,n,.25,2.8,.25,mi),ye(164,3.1,n,4.5,.23,.35,mi);for(let n=0;n<4;n++){let e=-90,t=-122,i=n*Math.PI/2,s=Math.sin(i),r=Math.cos(i),o=document.createElement("canvas");o.width=o.height=256;let a=o.getContext("2d");a.translate(128,128),a.fillStyle="#263338",a.beginPath(),a.arc(0,0,125,0,Math.PI*2),a.fill(),a.fillStyle="#ffe6a8";for(let c=0;c<12;c++)a.fillRect(-4,-114,8,19),a.rotate(Math.PI/6);a.rotate(.93),a.fillRect(-5,-91,10,93),a.rotate(-1.9),a.fillRect(-7,-67,14,70);let l=Wi(new On(o),e+s*3.14,17,t-r*3.14,3.1,3.1,0,i);l.material.alphaTest=.4}var Ea=-35.5;ye(5.01,3.79,Ea,.27,.83,3.65,"#51352b");Is(4.865,3.79,Ea,"Le Gosse",3.54,-Math.PI/2,"#592033",4.62);for(let n of[-1,1])At(4.91,.41,Ea+1.62*n,.204,.73,"#79533b",.317),fo(4.91,1.043,Ea+1.62*n,.364);for(let n of[[-7.3,11.89,"\u041A\u043D\u0456\u0433\u0456"],[-7.3,40,"\u041A\u0432\u0435\u0442\u043A\u0456"],[5.94,54.74,"\u2116 8"],[6,75.11,"\u2116 10"],[5.55,39.42,"\u2116 6"],[5.2,15.21,"\u0410\u0440\u043A\u0430"]])ax(...n);for(let[n,e]of[[-7.3,42],[6.1,99],[5.2,18],[5.55,44],[6,84],[-7,110],[-13,-22],[5.45,-40]]){let t=Math.sign(n);Un(n,4.11,e,n-t*.69,4.11,e,.028,gt),Un(n-t*.04,3.79,e,n-t*.48,4.11,e,.021,gt);for(let i of[-1,1])Un(n-t*.59,4.1,e,n-t*.59,3.44,e+i*.235,.009,gt);At(n-t*.59,3.33,e,.176,.26,"#694024",.277),fo(n-t*.59,3.5,e,.337,!0)}for(let[n,e]of[[-5.84,15],[-5.81,46],[-5.86,115],[5.2,105],[-5.85,-24]]){At(n,.451,e,.227,.768,mi,.283),At(n,.838,e,.295,.05,"#1c2c2b"),At(n,.867,e,.211,.012,"#121916");for(let t=0;t<16;t++){let i=t*Math.PI/8;Un(n+.226*Math.sin(i),.149,e+.226*Math.cos(i),n+.272*Math.sin(i),.775,e+.272*Math.cos(i),.022,"#905233")}}for(let[n,e]of[[-6,104],[5,93],[-5,55],[-5,20],[-5,-29]])for(let t=0;t<12;t++){let i=n*.65+(bt()-.5)*1.6,s=e+bt()*4;wi(Mr,i,Math.abs(i)<3.14?.012:.07,s,.043,.009,.079,t%3===0?"#87673c":"#877a39",ei(0,bt()*6))}cx();var Ma=new Map,Ep=[];for(let n of Yc){n.computeBoundingSphere();let e=n.boundingSphere.center,t=Math.round(e.x/32)+","+Math.round(e.z/26)+(n.boundingSphere.radius<.76?"d":"");Ma.has(t)||Ma.set(t,[]),Ma.get(t).push(n)}for(let[n,e]of Ma){let t=new yt(oi(e),Ff);t.castShadow=t.receiveShadow=!0,t.geometry.computeBoundingSphere(),en.add(t),n.endsWith("d")&&Ep.push(t)}Yc.length=0;Ma.clear();Zc.length=0;var ai=new tr(16772041,3.15),Pf=new js(15069183,14009789,1.21);ai.castShadow=!0;Ti.shadowMap.enabled=!0;Ti.shadowMap.type=Ll;Ti.shadowMap.autoUpdate=!1;Object.assign(ai.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:1,far:360});ai.shadow.camera.updateProjectionMatrix();ai.shadow.mapSize.set(2048,2048);ai.shadow.normalBias=.029;ai.shadow.bias=-55e-6;en.add(ai,ai.target,Pf);var Ln=!1,br=-100;ze("day").onclick=()=>{Ln=!Ln,ze("day").textContent=Ln?"\u0414\u0435\u043D\u044C":"\u0412\u0435\u0447\u0435\u0440",Cs.material.uniforms.dusk.value=Ln?1:0,en.fog.color.set(Ln?7626117:16773080),Pf.color.set(Ln?9868505:15069183),Pf.intensity=Ln?1.52:1.21,ai.color.set(Ln?16751696:16772041),ai.intensity=Ln?1.16:3.15,ur.material.opacity=Ln?.18:.54,Ff.emissiveIntensity=Ln?1.7:0,br=-100,Yn=!0};var Ap=[],Cp=[],rp=[["#c5663d","#22354a","#512e22","#d6986f","#eddec0"],["#446782","#c2a178","#c79153","#efb893","#f1e5d4"],["#e7dcc7","#496977","#432a24","#b9734c","#7c4934"],["#456558","#263243","#986033","#eab38a","#dbc9b9"],["#f0b551","#31415f","#372a28","#be8159","#f6f0de"],["#914454","#765449","#252329","#d79769","#272b30"]],Aa=[new bn(1,10,8),new Ut(.84,1,1,8),new pi(1,.071,6,24),Ui].map(n=>{let e=new is(n,new Zt,1700);return e.count=0,e.frustumCulled=!1,e.receiveShadow=!0,e.instanceMatrix.setUsage(tf),en.add(e),e}),fr=new _n,Af=new Map,Cf=new H,op=new jn,Vf=[],Gf=[],ap=[],Di=!1,ma=!1;function Sr(n,e,t,i=null){let s={id:n,mode:e,room:i,pos:new H};e!=="friend"&&Vf.push(s);let r=e==="server",o=i?.moving||Aa,a=e==="bike",l=e==="sit",c=e==="bench",[f,h,u,d,m]=r?["#fcf7e9","#25242a","#4b2d21","#e9aa7a","#241a17"]:rp[n%rp.length],y=r||l||a||c?1:.92+n%5*.032,g=new _n,p=new yt(new Qt(1.23,1.65),Xf);p.rotation.x=-Math.PI/2,(i?.scene||en).add(p),i||Cp.push(p);function w(M,C,F,R,S,k,ee,j,Z){let he=o[M],re=he.count++;fr.position.set(F,R,S),fr.scale.set(k,ee,j),Z?fr.quaternion.copy(Z):fr.quaternion.identity(),fr.updateMatrix(),fr.matrix.premultiply(g.matrix),he.setMatrixAt(re,fr.matrix),Af.has(C)||Af.set(C,new pt(C)),he.setColorAt(re,Af.get(C))}function x(M,C,F,R,S,k,ee,j){w(0,M,C,F,R,S,k,ee,j)}function _(M,C,F,R,S=1){let[k,ee,j]=C,[Z,he,re]=F;Cf.set(Z-k,he-ee,re-j);let ve=Cf.length();op.setFromUnitVectors(vo,Cf.normalize()),w(1,M,(k+Z)/2,(ee+he)/2,(j+re)/2,R,ve,R*S,op)}function I(M,C){let F=M*6.4+(C<0?Math.PI:0);return[.127*C,.385+.17*Math.cos(F),.016+.17*Math.sin(F)]}(i?.actors||Ap).push(M=>{let C=i?f:Di?["#735134","#293134","#766044"][n%3]:We.era===2050?["#299d92","#e2d9bb","#274573"][n%3]:f,F=n%2?1:-1,R=a?3.85:1.037+.061*(n%5),S=(n*27.6+R*M)%211,k=F>0?148-S:S-63,ee=a?F*2.16:F*4.34,j=F>0?0:Math.PI;if(!t&&!a&&F>0&&n<10)for(let[Xe,Ee]of[[37.5,.41],[52.55,.17],[86,.12]])ee-=Ee*(1-kn.smoothstep(Math.abs(k-Xe),1.32,3.97));if(e==="friend"&&!t.active){p.visible=!1;return}if(e==="friend"?(ee=t.x,k=-t.z,j=t.angle):e==="avenue"?[ee,k,j]=t(M,R):r?(ee=t.x,k=-t.z,j=t.angle):t?[ee,k,j]=t:n>=10&&(ee=(n-10)*23-63,k=-181+Math.sin(M*.121+n)*6,j=Math.cos(M*.121+n)>0?Math.PI:0),a&&Math.abs(ot.position.z+k)<8){let Xe=F*ot.position.x;ee-=F*1.27*kn.smoothstep(Xe,1.23,2.15)*(1-kn.smoothstep(Math.abs(ot.position.z+k),.8,8))}let Z=e==="avenue"?.094:i?0:!a&&Math.abs(Math.abs(k-135)-7.2)<1.71?.139:Math.abs(k-135)<5.5?.085:a?.013:k<-81?0:.065;g.position.set(ee,Z,-k),s.pos.copy(g.position);let he=g.position.distanceToSquared(ot.position);if(p.visible=!!i||he<1600,!i&&he>2025)return;p.position.set(ee-.22,Z+.018,-k-.19);let re=!!i||he<361,ve=!a&&!l&&!c,le=r?t.stride:M*(Math.PI*R/.68)+n,fe=r&&!t.walking?0:ve?.033*Math.cos(2*le):.003*Math.sin(M*3+n),Se=(M+n*2.31)%(6.6+n%4*.55),He=l?kn.smoothstep(Se,.85,2.35)*(1-kn.smoothstep(Se,3.51,5.05)):0,Ke=l?kn.smoothstep(Se,2.1,2.74)*(1-kn.smoothstep(Se,3.08,3.72)):0,Re=(l||c?.551:a?.979:.928)+fe,ce=Re+(a?.412:.503),Pe=a?.302:l?.095+.039*He:c?-.049:.042;g.rotation.y=j,g.scale.setScalar(y),g.updateMatrix();let Qe=n%3===1&&!a;x(h,0,Re,0,.176,.14,.124);let Oe=Math.atan2(Pe,ce-Re);x(C,0,(Re+ce)/2,Pe/2,.191,Qe?.409:.356,.142,ei(Oe)),x(C,0,ce-.043,Pe,.22,.124,.132,ei(Oe)),Qe&&x(C,0,Re+.04,0,.195,.191,.145),_(d,[0,ce,Pe],[0,ce+.16,Pe+.029],.068);let $e=ce+.224+Math.sin(M*2+n)*.005-.017*He+.009*Ke,rt=Pe+.052,nt=Math.sin(M*.83+n)*.028*(1-He);if(x(d,0,$e,rt,.099,.136,.112),x(u,0,$e+.062,rt-.026,.112,.103,.119),x(u,0,$e+.014,rt-.078,.098,.112,.073),n%3===1&&!a&&(x(u,0,$e+.062,rt-.143,.069,.064,.068),x(u,0,$e-.018,rt-.126,.079,.145,.05)),a&&(x("#ddaa47",0,$e+.112,rt,.136,.082,.167),w(3,gt,0,$e+.077,rt+.123,.2,.018,.112)),re){x(d,nt,$e-.009,rt+.106,.018,.026,.021),x("#9b5244",nt,$e-.054,rt+.101,.027,.005,.006);for(let Xe of[-1,1])x(d,Xe*.101,$e,rt,.019,.032,.018),x("#372924",Xe*.039+nt,$e+.017,rt+.102,.011,.008,.006),x(u,Xe*.039+nt,$e+.04,rt+.098,.021,.005,.009);if(x(yr,0,ce+.035,Pe,.102,.028,.101),ve&&!r&&n%2===0){x("#635042",0,ce-.184,Pe-.184,.167,.222,.086);for(let Xe of[-1,1])_("#604b37",[Xe*.144,ce+.049,Pe-.054],[Xe*.143,ce-.078,Pe+.099],.022);for(let Xe of[-1,1])_("#604b37",[Xe*.143,ce-.078,Pe+.099],[Xe*.131,ce-.29,Pe+.084],.022)}}for(let Xe of[-1,1]){let Ee=le+(Xe===1?0:Math.PI),we=r&&!t.walking?0:Math.sin(Ee),N=a?I(M,Xe):l||c?[Xe*.128,.1,.494]:[Xe*.101,.1+(r&&!t.walking?0:.15*Math.max(0,Math.cos(Ee))),.331*we],Ne=Re-N[1],A=N[2],O=Math.hypot(Ne,A),z=Math.sqrt(Math.max(3e-4,.452**2-O**2/4)),Q=[Xe*.111,Re-Ne*.5+z*A/O,A*.5+z*Ne/O];(l||c)&&(Q=[Xe*.128,.536,.393]),_(h,[Xe*.092,Re,0],Q,.109,.98),_(h,Q,N,.078),x(h,...Q,.084,.088,.085),x(m,N[0],N[1]-.037,N[2]+.051,.071,.058,.144),re&&x(Rs,N[0],N[1]-.077,N[2]+.053,.073,.018,.145);let X=[Xe*.236,ce-.281,Pe-.057-.136*we],E=[Xe*.213,Re-.031,.083-.279*we];if(a&&(X=[Xe*.258,1.194,.47],E=[Xe*.248,1.076,.628]),c&&(X=[Xe*.207,Re+.213,.102],E=[Xe*.119,.646,.391]),l&&(X=[Xe*.243,Re+.198,.127],E=[Xe*.161,.872+.011*Math.sin(M+n),.402+.024*Math.sin(M*.74+n)],Xe===1)){let v=n===20||n===22||n===27,D=v?0:-.51*Ke,V=Math.sin(He*Math.PI),U=.129*(1-He)+.015*He,J=kn.lerp(v?.873:.877,$e-(v?.052:.067),He)+.059*V,te=kn.lerp(.533,rt+(v?.147:.187),He)-.042*V;if(X=[.276+.039*V,.811+.112*He,.194+.036*He],E=[U+(v?.074:.099),J-.009,te],v)for(let K=-2;K<=2;K++){let me=1-.155*Math.abs(K);x(K%2?"#ce7028":"#f3a744",U+.036*K,J,te-.008*K*K,.038,.044*me,.052*me,ei(0,.32*K))}else{let K=ei(D),me=Math.cos(D),ne=Math.sin(D);w(1,"#fff5e8",U,J,te,.066,.097,.066,ei(D+Math.PI)),x("#582d1b",U,J+.049*me,te+.049*ne,.059,.003,.059,K),x("#e4ad68",U,J+.052*me,te+.052*ne,.036,.002,.035,K),w(2,yr,U+.069,J,te,.037,.037,.069,K),w(2,yr,U,J+.05*me,te+.05*ne,.063,.063,.063,ei(D+Math.PI/2))}}c&&n%2===0&&(E=[Xe*.11,Re+.17,.346],Xe===1&&w(3,"#f4e6cf",0,Re+.194,.366,.306,.016,.203,ei(-.48))),ve&&!r&&n%4===1&&Xe===1&&(X=[Xe*.232,Re+.231,.029],E=[Xe*.131,Re+.31,.267],w(3,mi,...E,.077,.139,.018,ei(-.44))),r&&(Xe===1&&(w(3,"#632936",0,Re-.045,.137,.361,.58,.061),w(3,"#622334",0,Re+.242,.144,.265,.29,.058,ei(.064)),w(3,"#d4af69",0,Re+.318,.186,.113,.032,.012),w(3,"#391e2a",0,ce+.05,.14,.154,.047,.034)),t.carrying&&Xe===t.side?(X=[Xe*.254,1.062,.117],E=[Xe*.245,1.054,.432]):t.walking||(X=[Xe*.242,1.114,-.01],E=[Xe*.166,.936,.198]));let T=Qe||n%3===0;_(C,[Xe*.175,ce-.019,Pe],X,.079),x(C,Xe*.177,ce-.036,Pe,.081,.083,.088),_(T?C:d,X,E,.054),x(T?C:d,...X,.06,.06,.06),x(d,...E,.044,.064,.043)}if(a){for(let Ee of[-1,1]){let we=Ee*.562+.05;w(2,"#1c2026",0,.35,we,.325,.325,.325,ei(0,Math.PI/2));for(let N=0;N<6;N++){let Ne=M*11+N*Math.PI/6,A=.32*Math.sin(Ne),O=.32*Math.cos(Ne);_("#898e90",[0,.35+A,we+O],[0,.35-A,we-O],.004)}}let Xe="#de6227";for(let[Ee,we]of[[[0,.35,-.512],[0,.862,-.044]],[[0,.35,-.512],[0,.34,0]],[[0,.34,0],[0,.81,.501]],[[0,.34,0],[0,.892,-.044]],[[0,.35,.612],[0,1.08,.529]],[[0,.816,.5],[0,.862,-.044]]])_(Xe,Ee,we,.026);_(gt,[-.289,1.077,.626],[.289,1.077,.626],.02),_(gt,[0,1.077,.626],[0,1.077,.52],.022),_(gt,I(M,-1),I(M,1),.018),x(gt,0,.89,-.04,.115,.043,.151)}})}var kc=document.createElement("canvas");kc.width=kc.height=64;var Hf=kc.getContext("2d"),Wf=Hf.createRadialGradient(32,32,0,32,32,32);Wf.addColorStop(0,"#201511ad");Wf.addColorStop(1,"#20151100");Hf.fillStyle=Wf;Hf.fillRect(0,0,64,64);var Xf=new vn({map:new On(kc),transparent:!0,depthWrite:!1});for(let n=0;n<17;n++)Sr(n,n==8||n==9?"bike":"walk");for(let[n,e,t]of Sp)Sr(n,"sit",[-7.54,e+t*.865,t>0?0:Math.PI]);for(let[n,e]of[[24,24],[25,102],[26,-32]])Sr(n,"bench",[-6.02,e,Math.PI/2]);function wx(){let n=Math.PI,e=n/2,t=[-1,1],i=new Map,s=new Map,r=[Ui,new Ut(1,1,1,10),new no(1,0),new pi(1,.083,5,16,n),new Js(1,1,8),new bn(1,10,6),new Qt(1,1)],o=new _n,a=[],l=[],c=[],f="#ffefd3",h="#233338",u="#32363a",d="#c3924f",m="#38484a",y="#853f2e",g="#ffedae",p="#405c24",w=16222,x=()=>(w=w*16807%2147483647,w/2147483647);function _(v,D,V,U,J,te,K,me,ne=0,Ae=0,be=0){v<=2&&V+te*.5>.38&&V-te*.5<1.86&&Gf.push([D,U,v?J:J*.5,v?K:K*.5,Math.cos(ne),Math.sin(ne),ma]);let ke=V<.4&&Math.max(J,K)>9||Math.max(J,te,K)>4?360:Math.max(J,te,K)>1.4?174:80,Le=[Math.floor(D/65),Math.floor(U/60),v,ke,me===g,ma].join();i.has(Le)||i.set(Le,{kind:v,range:ke,bulb:me===g,parking:ma,list:[]}),o.position.set(D,V,U),o.rotation.set(be,ne,Ae,"YXZ"),o.scale.set(J,te,K),o.updateMatrix(),s.has(me)||s.set(me,new pt(me)),i.get(Le).list.push([o.matrix.clone(),s.get(me)])}let I=(...v)=>_(0,...v),M=(v,D,V,U,J,te)=>_(1,v,D,V,U,J,U,te),C=(v,D,V,U,J)=>_(5,v,D,V,U,U,U,J);function F(v,D,V,U,J,te,K,me){let ne=U-v,Ae=te-V,be=Math.hypot(ne,Ae);I((v+U)/2,(D+J)/2,(V+te)/2,Math.hypot(be,J-D),K,K,me,Math.atan2(-Ae,ne),Math.atan2(J-D,be))}function R(v,D,V){let U=document.createElement("canvas");U.width=v,U.height=D,V(U.getContext("2d"),v,D);let J=new On(U);return J.colorSpace=Kt,J.anisotropy=4,J.wrapS=J.wrapT=Ri,J}let S=new Map;function k(v,D,V,U,J,te,K=0,me=1,ne=1,Ae=!1,be=0){S.has(v)||S.set(v,new Map);let ke=S.get(v),Le=Math.floor(D/110)+","+Math.floor(U/110);ke.has(Le)||ke.set(Le,[]);let st=new Qt(J,te),Je=st.attributes.uv;for(let tt=0;tt<4;tt++)Je.setXY(tt,be+Je.getX(tt)*me,Je.getY(tt)*ne);Ae&&st.rotateX(-e),st.rotateY(K),st.translate(D,V,U),ke.get(Le).push(st)}let ee=Ps(!0),j=Ps(!1);ee.repeat.set(1,1),j.repeat.set(1,1);let Z=R(768,768,(v,D,V)=>{v.fillStyle="#625f5e",v.fillRect(0,0,D,V);for(let U=0;U<83e3;U++)v.fillStyle=U%3?"#231f211e":"#eee7ce29",v.fillRect(D*x(),x()*V,1+x()*3,1.9);for(let U=0;U<5;U++){let J=x()*D,te=x()*V;v.beginPath(),v.moveTo(J,te);for(let K=0;K<17;K++)v.lineTo(J+=x()*17-6,te+=x()*17-5);v.strokeStyle="#28232979",v.stroke()}});function he(v,D,V,U,J,te,K=0){k(v,D,te,V,U,J,K,U/5.4,J/5.4,!0)}he(ee,-420,-50,1150,960,-.205);function re(v,D,V,U,J,te=Z,K=.003){let me=Math.atan2(v-V,D-U),ne=Math.hypot(V-v,U-D);he(te,(V+v)/2,(U+D)/2,J,ne+.16,K,me)}function ve(v,D,V,U,J,te,K="#17516b",me=5,ne="#fff3d6"){let Ae=R(512,Math.round(512/me),(ke,Le,st)=>{ke.fillStyle=K,ke.fillRect(0,0,Le,st),ke.strokeStyle=ne,ke.lineWidth=2,ke.strokeRect(6,6,Le-12,st-12),ke.fillStyle=ne,ke.font="bold "+st*.58+"px Arial",ke.textAlign="center",ke.textBaseline="middle",ke.fillText(v,256,st*.535,470)}),be=new yt(new Qt(J,J/me),new vn({map:Ae}));be.position.set(D,V,U),be.rotation.y=te,en.add(be),l.push(be)}function le(v,D,V){return R(1536,400,(U,J,te)=>{let K=(me,...ne)=>{U.fillStyle=me,U.fillRect(...ne)};K(v,0,0,J,te);for(let me=0;me<10;me++)for(let ne=-1;ne<18;ne++){let Ae=ne*96+me%2*48;K(x()>.5?"#4426170e":"#ffefd922",Ae,me*40,96,40),K("#4c261214",Ae,me*40,96,1.7),K("#61331412",Ae,me*40,1.9,40)}for(let me=0;me<4;me++){U.save(),U.translate(me*384,0);let ne=V?276:161,Ae=(384-ne)/2,be=V?72:61,ke=V?297:232;K("#563e312f",Ae-18,be-5,ne+44,ke+41),K(D===2?"#d8c6a5":"#f6dfbd",Ae-12,be-13,ne+24,ke+26),K("#624d3e",Ae-5,be-5,ne+10,ke+10);let Le=U.createLinearGradient(0,be,0,be+ke);Le.addColorStop(0,"#23353e"),Le.addColorStop(.28,"#607d8c"),Le.addColorStop(.74,"#a5ac9e"),Le.addColorStop(1,"#46545a"),K(Le,Ae,be,ne,ke);for(let Je=0;Je<6;Je++){let tt=be+ke*(.42+.21*x()),$=Ae+ne*Je/6;K("#253033bc",$,tt,ne/6+1,be+ke-tt),Je%2&&K("#d6ad7566",$+6,tt+16,11,20)}if(!V&&me!==2)for(let Je of t)U.fillStyle=me===0?"#fbddbd99":"#c1c4b579",U.beginPath(),U.moveTo(192+Je*80,be),U.lineTo(192+Je*23,be),U.lineTo(192+Je*59,be+144),U.lineTo(192+Je*42,be+ke),U.lineTo(192+Je*80,be+ke),U.fill();if(V){K("#1b1e23aa",Ae,be+95,ne,199);for(let Je=0;Je<3;Je++){let tt=Ae+48+82*Je;K("#e2ae63",tt-22,111,44,6),K("#ffebbf",tt-15,117,30,3);let $=(D+me+Je)%5,Ie=["#b75643","#bc905e","#83a196","#ebcb84","#d1b396","#78383e"];if($===0||$===4)for(let P=0;P<3;P++){K("#a67549",tt-32,204+P*38,64,5);for(let q=0;q<7;q++){let b=11+19*x();K(Ie[Math.floor(x()*6)],tt-30+q*8,204+P*38-b,6,b)}}else $===2?(K("#b7a284",tt-3,178,6,116),K("#eaca92",tt-10,168,20,18),U.fillStyle=Ie[D%6],U.beginPath(),U.moveTo(tt-10,187),U.lineTo(tt+9,187),U.lineTo(tt+28,272),U.lineTo(tt-26,272),U.fill()):(K("#bd986f",tt-29,195+$*12,58,82-$*12),K("#492e26",tt-26,198+$*12,52,76-$*12),K(Ie[(me+Je)%6],tt-20,205+$*12,40,62-$*12),K("#fff7d9",tt-16,216+$*12,32,4));let ie=U.createRadialGradient(tt,149,3,tt,149,61);ie.addColorStop(0,"#ffc77466"),ie.addColorStop(1,"#ffd38900"),K(ie,tt-40,114,80,109),K("#261e19",tt-33,287,67,9)}K("#ffe8bc",Ae+29,346,ne-58,4)}let st=V?"#302923":"#483b31";for(let Je=0;Je<=(V?3:2);Je++)K(st,Ae-4+ne*Je/(V?3:2),be,8,ke);for(let Je of[0,.28,1])K(st,Ae,be+ke*Je-4,ne,8);K("#fff3d536",Ae+9,be+7,4,ke-14),V&&(U.fillStyle="#acc0cb24",U.beginPath(),U.moveTo(Ae+87,be),U.lineTo(Ae+170,be),U.lineTo(Ae+79,be+ke),U.lineTo(Ae,be+ke),U.fill()),K("#44352755",Ae-6,be+2,ne+9,17),K("#76594666",Ae-21,be+ke+21,ne+39,14),K(f,Ae-22,be+ke+8,ne+44,12),U.restore()}for(let me=0;me<42e3;me++)K(me%2?"#351a1312":"#fff6df18",x()*J,x()*te,2.1,1.6)})}let fe=[["#db9971","#a16d50","#86573e"],["#f0d8ac","#b89e83","#6c5646"],["#dfc9b5","#a49888","#736252"],["#f7edda","#bea691","#796555"],["#e4be86","#a37958","#8c5843"],["#ced6cc","#9caba2","#68736a"],["#f1c5b2","#bd8772","#8f6156"],["#f7e8cb","#bb6649","#763c30"]].map(([v,D,V],U)=>({base:v,lower:D,trim:V,map:le(v,U,!1),shop:le(D,U,!0)}));function Se(v,D,V,U,J,te,K="",me="",ne="",Ae=13){let{base:be,lower:ke,trim:Le,map:st,shop:Je}=fe[te],tt=Math.cos(V),$=Math.sin(V),Ie=ne==="grand"?4.12:3.6,ie=4.94+(J-1)*Ie,P=(ue,Y)=>v+tt*ue+$*Y,q=(ue,Y)=>D-$*ue+tt*Y;function b(ue,Y,Ce,Be,Te,Fe,mt,xt=0){I(P(ue,Ce),Y,q(ue,Ce),Be,Te,Fe,mt,V,xt)}function B(ue,Y,Ce,Be,Te,Fe,mt=6){ve(ue,P(Y,Be),Ce,q(Y,Be),Te,V,Fe,mt)}function W(ue,Y,Ce,Be){b(0,ue,Y*.5-.025,U+Y*.4,Ce,Y,Be)}let ae=Math.max(3,Math.round(U/(ne==="grand"?4.7:3.82))),G=U/ae;b(0,ie/2-.16,-Ae/2-.046,U-.03,ie+.39,Ae,be),k(st,v,(4.94+ie)/2,D,U,ie-4.94,V,ae/4,J-1),k(Je,v,2.46,D,U,4.94,V,ae/4),W(.207,.214,.48,Le),W(4.81,.29,.26,Le),W(5.04,.41,.164,f),W(ie-.21,.42,.26,Le),W(ie+.026,.64,.24,f),W(ie+.33,.94,.245,be);let _e=["palace","grand","gum","bank","hotel"].includes(ne);if(b(0,ie+.7,-Ae/2,U+.32,.51,Ae+.47,Le),_e){b(0,ie+1.55,-1.14,U,.18,.45,f);for(let ue=0;ue<ae*3;ue++)b((ue+.5)*G/3-U/2,ie+1.17,-1.12,.24,.67,.29,be)}else b(0,ie+1.23,-Ae/2,U-.49,1.12,Ae-.74,"#594944"),b(0,ie+1.98,-Ae/2,U-.88,.66,Ae*.58,"#725344");for(let ue of[-U*.28,U*.34])b(ue,ie+1.88,-5,1.18,2.58,1.13,ke);for(let ue of t)for(let Y=0;Y<3;Y++)b(ue*(U/2-.43),1.18+Y*1.44,.164,.77,1.41,.42,ke);for(let ue=0;ue<ae;ue++){let Y=(ue+.5)*G-U/2,Ce=Math.abs(Y)<G*1.51;if((ue===Math.floor(ae/2)||ue%7===2&&ae>9)&&ne!=="bank"){let Be=["#5c3524","#3e2722","#303637","#2e514b"][te%4];b(Y,1.65,.2,2.29,3.13,.23,Be);for(let Te of t)b(Y+Te*.512,2.02,.336,.89,1.899,.071,"#263b40"),b(Y+Te*.512,.716,.34,.845,.487,.06,Le),b(Y+Te*.512,2.656,.386,.91,.068,.039,d),b(Y+Te*.114,1.547,.435,.052,.688,.106,d),b(Y+Te*1.24,1.596,.243,.18,3.02,.421,f);for(let Te=0;Te<2;Te++)b(Y,.09+Te*.104,.44,2.836,.168,1.25-Te*.47,Te?ke:Le)}if(ne==="bank"||ne==="hotel"||ne==="gum"){b(Y,ie-.618,.21,G*.92,.237,.446,f);for(let Be=-2;Be<=2;Be++)b(Y+Be*G*.186,ie-.934,.228,.234,.477,.46,be);b(Y,5.61,.102,G,.474,.271,Le)}if(ne==="hotel")for(let Be of t)b(Y+Be*G*.443,ie*.524,.206,.21,ie*.81,.309,f),b(Y+Be*G*.443,ie-1.86,.236,.47,.331,.391,f);if(b(Y,2.53,.061,G*.744,.104,.169,h),b(Y,4.08,.12,G*.764,.15,.38,f),ne==="arcade"||ne==="awn"||ne==="gum"||ne==="palace"){_(3,P(Y,.213),3.02,q(Y,.213),G*.394,G*.395,.98,Le,V);for(let Be of t)b(Y+Be*G*.406,1.53,.194,.337,3.04,.43,Le);if(ne==="awn"||ne==="gum"&&ue%3){for(let Be=-3;Be<=3;Be++)b(Y+Be*.389,3.54,.65,.39,.161,1.44,ne==="awn"?Be%2?"#27675b":"#1a554c":Be%2?"#8e2621":"#b63b32");b(Y,3.343,1.298,2.717,.38,.133,ne==="awn"?"#1b5c50":"#932c27")}}else(ue%2===0||_e)&&b(Y-G*.5,2.5,.123,.49,4.95,.36,ke);for(let Be=0;Be<J-1;Be++){let Te=4.94+Be*Ie;if(b(Y,Te+Ie*.23,.115,1.94,.122,.349,f),(Be===0||Be===J-2&&_e)&&b(Y,Te+Ie*.9,.117,2.01,.128,.32,be),ne==="museum"||ne==="swan"||ne==="academy"){for(let Fe of t)b(Y+Fe*.893,Te+Ie*.535,.118,.139,Ie*.617,.273,f);if(b(Y,Te+Ie*.866,.178,2.112,.204,.384,f),ne==="swan"&&ue===ae-1){_(1,P(Y,.1),Te+.13,q(Y,.1),1.57,.32,1.57,f);for(let Fe=-4;Fe<=4;Fe++){let mt=Fe*.36,xt=1.476*Math.cos(mt),at=1.476*Math.sin(mt);M(P(Y+at,xt),Te+.759,q(Y+at,xt),.051,1.014,m),b(Y+at,Te+1.245,xt,.58,.108,.55,f)}}}if(Be===0&&Ce&&ne!=="bank")for(let Fe of t)b(Y+Fe*.5,Te+Ie*.92,.172,1.08,.121,.361,f,-Fe*.324);if((_e&&Ce||ue%4===1||ne==="hotel"&&ue%2===0)&&Be>0&&(Be%2||ne==="hotel")&&ne!=="bank"){b(Y,Te+.352,.502,2.34,.208,1.218,f);for(let Fe of[.53,1.354])b(Y,Te+Fe,1.07,2.16,.068,.074,m);for(let Fe=-4;Fe<=4;Fe++)b(Y+.26*Fe,Te+.929,1.071,.041,.88,.057,m);for(let Fe of t)b(Y+1.035*Fe,Te+1.35,.57,.072,.067,1.04,m),b(Y+.75*Fe,Te+.112,.44,.183,.437,.61,Le);x()<.24&&b(Y,Te+.729,.916,1.74,.35,.24,p)}}if(ne==="bank"||ne==="grand"&&Ce){let Be=Y-G*.5;M(P(Be,.26),ie*.47,q(Be,.26),.378,ie*.91,be);for(let Te of[1,ie-1.42])b(Be,Te,.438,1.12,.51,.97,f)}}if(ne==="hotel"){b(0,ie+1.81,-1.94,U*.46,2.38,3.92,f),b(0,ie+3.19,-1.94,U*.48,.37,4.21,m),b(0,4.18,1.72,10.7,.281,3.57,m);for(let ue of t)M(P(4.6*ue,2.55),2,q(4.6*ue,2.55),.101,4.2,d),b(ue*2.44,4.7,1.73,5.39,.174,3.66,m,-ue*.184);for(let ue=-U*.42;ue<U*.47;ue+=5)b(ue,ie+1.86,-1.51,1.65,1.89,1.76,u)}if((ne==="gum"||ne==="hotel"||ne==="palace")&&B(ne==="gum"?"\u0413\u0423\u041C":ne==="hotel"?"\u0415\u0412\u0420\u041E\u041F\u0410":"\u0423\u041D\u0406\u0412\u0415\u0420\u0421\u0410\u041C",0,ie+1.62,.37,ne==="hotel"?12:9,ne==="gum"?"#9f2725":"#194564",ne==="gum"?3.7:5.3),me){let ue=Math.min(U*.69,Math.max(5.1,me.length*.64));B(me,0,4.599,.562,ue,["#224949","#523b33","#8d392a","#173c61"][ae%4],ue/.709)}K&&B(K,-U*.5+1.518,3.12,.623,2.81,"#16496e",5.94);for(let ue of t)if(U>25){let Y=ue*(U*.5-.657);M(P(Y,.364),ie/2,q(Y,.364),.086,ie,Le)}}function He(v,D,V,U,J,te,K,me=""){Se(-(v+D)/2,V,V<76?0:n,D-v,U,J,te?"\u041B\u0415\u041D\u0406\u041D\u0410  "+te:"",K,me)}He(80,117,56,3,1,"","\u041C\u0423\u0417\u042B\u0427\u041D\u0410\u042F \u0428\u041A\u041E\u041B\u0410"),He(118,168,55,4,4,"","\u041A\u041D\u0406\u0413\u0406");for(let[v,D]of[[-627,58],[-634,50]]){M(v,1.49,D,.048,2.98,m);for(let V=0;V<7;V++)M(v,2.58+V*.087,D,1.89-V*.267,.1,"#355981");M(v,.93,D,.45,.09,f),M(v,.47,D,.093,.91,m)}let Ke=R(768,336,v=>{v.fillStyle="#c71d2a",v.fillRect(0,0,768,336),v.fillStyle="#fff",v.beginPath(),v.ellipse(159,168,76,104,0,0,2*n),v.fill(),v.font="900 192px Arial",v.fillText("\u041C\u0422\u0421",291,234,420)}),Re=R(768,336,v=>{v.fillStyle="#37342b",v.fillRect(0,0,768,336),v.fillStyle=f,v.font="bold 97px Georgia",v.textAlign="center",v.fillText("\u0424\u041E\u0422\u0410",384,201)}),ce;{let V=function(b){return R(512,512,(B,W,ae)=>{B.fillStyle="#f7f7f7",B.fillRect(0,0,W,ae);for(let G=0;G<1300;G++){let _e=D()*W,ue=D()*ae,Y=D()*58+3,Ce=B.createRadialGradient(_e,ue,0,_e,ue,Y);Ce.addColorStop(0,G%2?"#9375500c":"#ffffff15"),Ce.addColorStop(1,"#ffffff00"),B.fillStyle=Ce,B.fillRect(_e-Y,ue-Y,2*Y,2*Y)}for(let G=0;G<32e3;G++)B.fillStyle=G%3?"#fff4":"#79544422",B.fillRect(W*D(),ae*D(),2,1+D()*3);if(b)for(let G=0;G<8;G++){let _e=G*64;B.fillStyle="#57392359",B.fillRect(0,_e,512,2),B.fillStyle="#fff",B.fillRect(0,_e+2,512,2);for(let ue=0;ue<4;ue++){let Y=ue*128+G%2*64;B.fillStyle="#4f371933",B.fillRect(Y,_e,1.5,64),B.fillStyle="rgba(92,59,41,"+D()*.067+")",B.fillRect(Y,_e,128,64)}}})},ne=function(b,B,W,ae,G,_e){let ue=b.id+"_"+B;K.has(ue)||K.set(ue,{map:b,xyz:[],uv:[],rgb:[],indices:[]});let Y=K.get(ue),Ce=Y.xyz.length/3;me.has(G)||me.set(G,new pt(G));let Be=me.get(G);for(let Te=0;Te<W.length;Te++){let Fe=_e?_e[Te]:1;Y.xyz.push(...W[Te]),Y.uv.push(...ae[Te]),Y.rgb.push(Be.r*Fe,Be.g*Fe,Be.b*Fe),Te>=2&&Y.indices.push(Ce,Ce+Te-1,Ce+Te)}},Ae=function(){for(let{map:b,xyz:B,uv:W,rgb:ae,indices:G}of K.values()){let _e=new Mn;for(let[Be,Te,Fe]of[["position",B,3],["uv",W,2],["color",ae,3]])_e.setAttribute(Be,new Lt(Te,Fe));_e.setIndex(G),_e.computeVertexNormals(),_e.computeBoundingSphere();let ue=b===te,Y=new Zt({map:b,vertexColors:!0,side:jt});ue&&(Y.onBeforeCompile=Be=>{Be.uniforms.cityDusk=T,Be.fragmentShader=`uniform float cityDusk;
`+Be.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 float row = floor(vMapUv.y*7.);
 float glow = (row==2.||row==1.) ? 1. : step(.48,fract(floor(vMapUv.x*8.)*.37));
 totalEmissiveRadiance += vec3(1.2,.57,.19)*cityDusk*glow*clamp(diffuseColor.g*6.-.11,0.,1.);`)},Y.customProgramCacheKey=()=>"city-pane");let Ce=new yt(_e,Y);Ce.castShadow=!ue,Ce.receiveShadow=!0,en.add(Ce),a.push([Ce,_e.boundingSphere,345])}K.clear()},be=function(b,B,W,ae,G,_e,ue,Y="#ffedce",Ce=7,Be=0){let Te=Math.cos(W),Fe=Math.sin(W),mt=Math.floor(b/80)+"_"+Math.floor(B/80),xt=(pe,xe,Me)=>[b+Te*pe+Fe*Me,xe,B-Fe*pe+Te*Me],at=(pe,xe,Me,De,Ge,qe,lt,ut=0)=>I(...xt(pe,xe,Me),De,Ge,qe,lt,W,ut),vt=(pe,xe,Me,De=Y)=>at(0,pe,Me*.34,ae+.035,xe,Me,De),It=(pe,xe,Me,De,Ge="#27455b",qe=4.8,lt=.31,ut="#fff1ce")=>{let[dt,ft,_t]=xt(xe,Me,lt);ve(pe,dt,ft,_t,De,W,Ge,qe,ut)},Vt=(pe,xe,Me,De,Ge,qe=.16)=>M(...xt(pe,(Me+xe)/2,qe),De,Me-xe,Ge);function ni(pe,xe,Me=U,De,Ge){ne(Me,mt,pe.map(qe=>xt(...qe)),Ge||pe.map(([qe,lt,ut])=>[(qe+ut)/4,(lt+ut)/4]),xe,De)}function bo(pe,xe,Me,De,Ge,qe=!1,lt=1){xe-pe<1e-4||De-Me<1e-4||ni([[pe,Me,0],[xe,Me,0],[xe,De,0],[pe,De,0]],Ge,qe?J:U,[1,1,lt,lt])}at(0,(G+Be)/2,-Ce/2-.49,ae-.9,G-Be,Ce,_e);for(let pe of t){let xe=pe*ae*.5;ni([[xe,Be,0],[xe-pe*.45,Be,-.49],[xe-pe*.45,G,-.49],[xe,G,0]],_e,U,[.84,.62,.74,.96]),at(xe-pe*.18,(G+Be)/2,-.02,.34,G-Be,.16,Y)}Be||vt(.16,.32,.19,"#726254"),vt(G-.42,.16,.37),vt(G-.2,.23,.48),vt(G+.015,.15,.69),vt(G+.124,.068,.73,"#72665a"),at(0,G+.21,-1.1,ae,.17,2.39,"#71675f");function Ue(pe,xe=.54){let Me=Math.round(ae/xe);for(let De=0;De<Me;De++)at(ae*((De+.5)/Me-.5),pe,.106,xe*.33,.2,.29,Y)}function Wt(pe,xe,Me,De=.55,Ge=Y){at(pe,(xe+Me)/2,.073,De,Me-xe,.235,Ge);for(let[qe,lt,ut]of[[xe+.12,.24,.39],[xe+.34,.12,.34],[Me-.31,.1,.356],[Me-.12,.21,.49]])at(pe,qe,.12,De+ut*.57,lt,ut,Ge)}function tn(pe,xe,Me,De,Ge=_e){ni([[pe-Me/2,xe,.14],[pe+Me/2,xe,.14],[pe,xe+De,.14]],Ge),at(pe,xe,.22,Me+.21,.17,.61,Y);for(let qe of t)at(pe+qe*Me*.25,xe+De/2,.19,Math.hypot(Me*.5,De)+.14,.158,.49,Y,-qe*Math.atan2(2*De,Me))}function mn(pe,xe,Me,De=Y){for(let[Ge,qe,lt]of[[Me,.121,De],[Me*.79,.163,"#907b63"],[Me*.63,.205,De]])_(1,...xt(pe,xe,qe),Ge,.066,Ge,lt,W,0,e)}function L(pe,xe,Me=!0){if(!Me){tn(pe,G+.1,xe,xe*.235);return}let De=xe/2;at(pe,G+.5,-.12,xe,.98,.55,_e);for(let Ge=0;Ge<18;Ge++){let qe=Ge*n/18,lt=(Ge+1)*n/18,ut=nn=>[pe+De*Math.cos(nn),G+.94+De*.72*Math.sin(nn),.145];ni([[pe,G+.94,.145],ut(qe),ut(lt)],_e);let[dt,ft]=ut(qe),[_t,it]=ut(lt);at((dt+_t)/2,(ft+it)/2,.18,Math.hypot(dt-_t,ft-it)+.034,.2,.45,Y,Math.atan2(it-ft,_t-dt))}mn(pe,G+.63+De*.23,Math.min(.54,De*.24))}function se(pe,xe,Me,De=.94,Ge=!1,qe=!1){let lt=Ge?Y:"#3d3933";at(pe,xe,De*.48,Me+.14,.18,De+.12,Y),at(pe,xe-.126,De*.48,Me,.095,De+.04,"#ab947e");for(let dt of t)at(pe+dt*Me*.37,xe-.31,.23,.22,.45,.53,Y),at(pe+dt*Me*.37,xe-.28,.38,.23,.23,.59,Y,-dt*.08),at(pe+dt*(Me/2-.049),xe+.54,De*.54,Ge?.19:.066,.94,De,lt);for(let dt of[.21,.91,1.06])at(pe,xe+dt,De,Me,.068,.09,lt);let ut=Math.ceil(Me/(Ge?.265:.167));for(let dt=0;dt<=ut;dt++){let ft=pe+(dt/ut-.5)*(Me-.133);at(ft,xe+.57,De,Ge?.104:.034,.9,Ge?.13:.039,lt),Ge?at(ft,xe+.58,De,.175,.32,.17,lt):dt%2&&at(ft,xe+.75,De,.107,.107,.065,lt,n/4)}if(qe){at(pe,xe+.69,De+.13,Me*.72,.242,.261,"#9e5233");for(let dt=0;dt<14;dt++){let ft=pe+(D()-.5)*Me*.67;C(...xt(ft,xe+.84+D()*.12,De+.13),.125,dt%3===1?"#496932":"#6d803d"),dt%2&&C(...xt(ft,xe+.92,De+.23),.081,dt%3?"#da4741":"#ffded9")}}}function de(pe,xe,Me,De){at(pe,xe-.13,.6,Me,.115,1.28,De),at(pe,xe-.31,1.166,Me,.263,.11,De);for(let Ge of t)at(pe+Ge*Me*.435,xe-.48,.53,.054,.073,1.04,m)}function ge(pe,xe,Me,De=2){for(let Ge=0;Ge<De;Ge++)at(pe,.08+.15*Ge,.18,Me-.12*Ge,.15,(De-Ge)*.58,"#978979");for(let Ge of t){let qe=pe+Ge*Me*.44;Wt(qe,.2,xe,.33),at(qe,xe-.6,.48,.125,.09,.62,m),at(qe,xe-.81,.72,.263,.42,.24,g),at(qe,xe-.59,.72,.32,.12,.33,m)}at(pe,xe+.08,.33,Me+.46,.24,.97,Y),at(pe,xe+.235,.33,Me+.64,.094,1.13,"#877663")}function oe(pe,xe,Me,De){Vt(pe,xe,Me,De,Y,.24);for(let Ge of[xe+.16,Me-.17])at(pe,Ge,.24,De*2.86,.33,De*2.82,Y),Vt(pe,Ge-.16,Ge+.18,De*1.23,Y,.24)}function Ve(pe,xe,Me,De){let Ge=-ae/2,qe=De.col||(pe===0?ue:_e),lt=De.block||!1,ut=(dt,ft,_t,it,nn)=>bo(dt,ft,_t,it,qe,lt,nn);for(let dt=0;dt<Me.length;dt++){let ft=Me[dt],_t={...De,...De.change?.(dt,ft)};qe=_t.col||(pe===0?ue:_e);let{w:it=1.48,low:nn=.81,high:Bt=3.02,style:ii=0,arch:Ni=0,cap:En=0,sill:Fs=!0,tone:Rt=Y,deep:si=.286}=_t,Jt=ft-it/2,qt=ft+it/2,Ot=pe+nn,pn=pe+Bt,Bn=pn-Ni;if(Jt<Ge-.001||qt>ae/2+.001||Bn<=Ot||pn>xe+.001)throw Error("Opening "+b+","+B+" at "+ft+" level "+pe);ut(Ge,Jt,pe,xe,.89),ut(Jt,qt,pe,Ot,.84),ut(Jt,qt,pn,xe,.81),Ge=qt;let Jn=-si,Ba=[[Jt,Ot,Jn],[qt,Ot,Jn],[qt,Bn,Jn]],em=Math.floor(D()*8);for(let xi of t){let $n=xi<0?Jt:qt;ni([[$n,Ot,0],[$n,Bn,0],[$n,Bn,Jn],[$n,Ot,Jn]],Rt,U,[.96,.78,.42,.59]),at($n+xi*.062,(Ot+Bn)/2,.034,.123,Bn-Ot,.136,Rt)}if(ni([[Jt,Ot,0],[qt,Ot,0],[qt,Ot,Jn],[Jt,Ot,Jn]],Rt),Ni){let xi=($n,So=0,wo=0)=>[ft+(it/2+So)*Math.cos($n),Bn+(Ni+So)*Math.sin($n),wo];for(let $n=0;$n<12;$n++){let So=n*$n/12,wo=n*($n+1)/12,qi=xi(So),Yi=xi(wo);Ba.push(xi(wo,0,Jn)),ni([qi,Yi,[Yi[0],pn,0],[qi[0],pn,0]],qe,lt?J:U),ni([qi,Yi,xi(wo,0,Jn),xi(So,0,Jn)],Rt,U,[.85,.85,.4,.4]);let eh=Math.atan2(Yi[1]-qi[1],Yi[0]-qi[0]);at((qi[0]+Yi[0])/2-.07*Math.sin(eh),(qi[1]+Yi[1])/2+.07*Math.cos(eh),.046,Math.hypot(Yi[0]-qi[0],Yi[1]-qi[1])+.045,.16,.194,Rt,eh)}at(ft,pn+.04,.091,.28,.34,.31,Rt),at(ft,Bn,Jn+.064,it,.071,.075,"#473a31")}else Ba.push([Jt,Bn,Jn]),ni([[Jt,pn,0],[qt,pn,0],[qt,pn,Jn],[Jt,pn,Jn]],Rt,U,[.74,.74,.39,.39]),at(ft,pn+.07,.06,it+.245,.15,.19,Rt);if(ni(Ba,"#ffffff",te,null,Ba.map(([xi,$n])=>[(em+.012+.976*(xi-Jt)/it)/8,1-(ii+.012+.976*(pn-$n)/(pn-Ot))/7])),ii===5){for(let xi of t)at(ft+xi*.126,Ot+1.14,Jn+.071,.037,.39,.075,"#d8ab60");at(ft,Ot-.058,.008,it+.33,.116,.79,"#a69886")}else Fs&&at(ft,Ot-.049,-.012,it+.431,.127,.642,Rt);(En===1||En===2)&&at(ft,pn+.213,.093,it+.52,.127,.395,Rt),En===2&&tn(ft,pn+.266,it+.57,.454,Rt),En===3&&mn(ft,pn+.41,.243),_t.balcony&&se(ft,Ot-.09,..._t.balcony),_t.shade&&de(ft,pn+.16,it+.5,_t.shade)}ut(Ge,ae/2,pe,xe,.89)}return{length:ae,top:G,box:at,band:vt,point:xt,sign:It,pipe:Vt,tooth:Ue,pilaster:Wt,attic:L,pediment:tn,roundel:mn,balcony:se,awning:de,entry:ge,colonnade:oe,floorRow:Ve}},Ie=function(b,B,W,ae={}){let G=Array.isArray(W)?W:$(b.length,W);for(let _e=0;_e<B.length-1;_e++){let ue=B[_e],Y=B[_e+1];b.floorRow(ue,Y,G,{high:Y-ue-.78,...ae,change:(Ce,Be)=>ae.change?.(Ce,_e,Be)})}},ie=function(b,B,W,ae,G={}){let _e=Array.isArray(W)?W:$(b.length,W);b.floorRow(0,B,_e,{block:!0,low:.57,high:B-1.04,w:2.07,style:4,...G,change:(ue,Y)=>({...ue===ae?{low:.24,style:5}:{},...G.change?.(ue,Y)})}),b.band(B-.15,.135,.29),b.band(B,.13,.46)},P=function(b,B,W,ae=3.49){b.sign(String(B),W,ae,.87,Je,1.24,.4)},q=function(b,B=-.5,W=.5){let ae=b.length*(W-B),G=b.length*(W+B)/2;b.box(G,b.top+.966,.012,ae,.152,.33,ke);let _e=Math.round(ae/.309);for(let ue=0;ue<_e;ue++)b.box(G+ae*((ue+.5)/_e-.5),b.top+.55,.02,ue%7?.115:.354,.79,.23,Le)},v=621,D=()=>(v=v*16807%2147483647)/2147483647,U=V(!1),J=V(!0),te=R(1536,1792,b=>{for(let B=0;B<7;B++)for(let W=0;W<8;W++){let Y=function(Te,Fe,mt,xt,at){b.fillStyle=at,b.fillRect(Te,Fe,mt,xt)},Be=function(Te,Fe,mt,xt){Y(Te-2,Fe-2,mt+5,xt+5,"#1d1412aa"),Y(Te,Fe,mt,xt,ue),Y(Te,Fe,mt,1.7,"#fff3d690"),Y(Te,Fe,1.7,xt,"#fff3d690")},ae=B===4,G=B===5,_e=B===6,ue=["#643f32","#ddd3bd","#4e3830","#d3c1a3","#44312b","#59352a","#4d4642"][B];b.save(),b.translate(W*192,B*256),b.beginPath(),b.rect(0,0,192,256),b.clip();let Ce=b.createLinearGradient(0,0,43,258);Ce.addColorStop(0,["#94adbf","#96a5ac","#627787","#809bac"][W%4]),Ce.addColorStop(.57,["#4a5a67","#526672","#535459","#46525f"][W%4]),Ce.addColorStop(1,"#22282e"),Y(0,0,192,256,Ce);for(let Te=-20;Te<215;Te+=64){let Fe=116+D()*70;Y(Te,Fe,64,160,"#2631368c"),Y(Te,Fe-4,64,6,"#19202b99"),Y(Te+36,Fe-18,9,20,"#29303788");for(let mt=Fe+10;mt<250;mt+=31)for(let xt=0;xt<3;xt++)Y(Te+6+18*xt,mt,9,17,D()<.6?"#141a2155":"#fff1c933")}if(ae||G){Y(0,50,192,206,"#13141a97");for(let Te=0;Te<3;Te++){let Fe=33+63*Te,mt=86+D()*24;Y(Fe,0,2,mt,"#37271f"),Ce=b.createRadialGradient(Fe,mt,3,Fe,mt,46),Ce.addColorStop(0,"#ffe1a8a8"),Ce.addColorStop(1,"#edac5700"),Y(Fe-48,mt-48,96,96,Ce),Y(Fe-7,mt,15,5,"#ffdeb0"),Y(Fe-10,mt-4,21,4,"#9e7649")}if(G){Y(0,169,192,12,"#291c1a"),Y(0,170,192,2,"#ae865c");for(let Te of[21,122]){Y(Te,111,48,33,"#e8c890"),Y(Te+2,113,44,29,"#653e2e");for(let Fe=0;Fe<3;Fe++)Y(Te+9,119+Fe*6,30-Fe*4,1.7,"#d8ba8c")}}else if(W<2)for(let Te of[177,219]){Y(0,Te,192,5,"#8e6749");for(let Fe=0;Fe<14;Fe++){let mt=9+D()*23;Y(Fe*13,Te-mt,9,mt,["#bd9565","#957263","#768378","#baae93"][Fe%4])}}else if(W<5){for(let Te of[43,152]){Y(Te-5,181,10,59,"#7d634a"),Y(Te-37,177,73,7,"#c69e77"),Y(Te-16,165,14,12,"#ebdbc2"),Y(Te-19,175,21,2,"#d6b490"),Y(Te+8,162,9,15,"#846046");for(let Fe=0;Fe<9;Fe++)Y(Te+D()*23,143+D()*16,5,8,Fe%3?"#72834e":"#d69069")}Y(0,211,192,3,"#be9c69")}else{for(let Te of[44,147]){Y(Te-15,185,31,45,"#a36647"),Y(Te-18,184,37,8,"#c3916c"),Y(Te-1,128,3,56,"#686e3d");for(let Fe=0;Fe<44;Fe++)b.fillStyle=["#546346","#88914c","#6e803e"][Fe%3],b.beginPath(),b.ellipse(Te+D()*39-20,129+D()*56,5,13,D()*2-1,0,n*2),b.fill()}Y(0,230,192,8,"#af8363")}}else{if(W===2||W===6)for(let Te=0;Te<(W===2?25:13);Te++)Y(0,8+Te*6,192,5,"#ece0cc91");else if(W!==3)for(let Te of t){let Fe=12+D()*35;for(let mt=0;mt<Fe;mt+=3)Y(Te<0?mt:189-mt,0,3,256,mt%2?"#f3e3d158":"#f6e7d238")}if(W%3===0)for(let Te=0;Te<5;Te++)Y(26+6*Te,210-D()*20,7,30,"#314330"),Y(28,226,26,18,"#914e39")}b.fillStyle="#d9f6ff19",b.beginPath(),b.moveTo(0,69),b.lineTo(192,16),b.lineTo(192,95),b.lineTo(0,161),b.fill();for(let Te of[2,181])Be(Te,0,9,256);for(let Te of[1,246])Be(0,Te,192,9);if(!_e){let Te=B===2?89:67;if(B===1||B===4)for(let Fe of[61,126])Be(Fe,0,5,256);else Be(92,0,8,256);if(Be(0,Te,192,7),B===2&&Be(0,174,192,5),G){for(let Fe of[9,100])Be(Fe,181,83,68),Y(Fe+8,189,67,52,"#35231f"),Y(Fe+12,193,59,44,"#603d2c");for(let Fe of[81,106])Y(Fe,135,5,30,"#e4bd74")}}Ce=b.createLinearGradient(0,0,0,75),Ce.addColorStop(0,"#190e08ba"),Ce.addColorStop(1,"#20140800"),Y(0,0,192,75,Ce),b.restore()}}),K=new Map,me=new Map,ke="#fff1d7",Le="#f4dec0",st="#845746",Je="#21445f",tt="#976634",$=(b,B)=>Array.from({length:B},(W,ae)=>b*((ae+.5)/B-.5));{let b=be(-653,89,e,24,15.92,"#e6dbc5","#ab9f8c"),B=[-10.15,-7.08,-4.69,-1.76,.61,3.69,6.09,8.28,10.43];ie(b,4.24,B,7,{col:"#a7998a",style:2,w:1.38,arch:.27,change:G=>G===7?{w:1.82}:null}),Ie(b,[4.24,8.13,12,15.92],B,{style:0,w:1.35,change:(G,_e)=>({cap:_e===1?1:0,low:[1,2,3,4,7].includes(G)&&_e<2?.29:.88})});for(let G of[-5.89,-.56,8.28])b.balcony(G,4.42,G===8.28?2.09:4.25,1,!1,G<0),G<1&&b.balcony(G,8.32,4.23,.55);b.entry(8.28,3.38,2.76),b.tooth(15.35);for(let G of[-11.53,11.56])b.pipe(G,.17,15.72,.089,"#736656",.28);for(let G of B)if(G!==8.28){for(let _e=-4;_e<=4;_e++)b.box(G+_e*.153,1.59,.051,.024,2,.04,m);b.box(G,1.83,.061,1.42,.037,.051,m)}b.pediment(-1.86,16.12,11.76,2.44),b.roundel(-1.86,16.95,.46);for(let G of[-8.61,-3.25,2.17,7.18])b.pilaster(G,4.38,15.51,.296);P(b,13,10.35,3.72);let W=be(-653,73,e,8,12.4,"#e1d6bd","#bbb2a2");ie(W,4.06,3,1,{col:"#a89c8a",arch:.47,w:1.79}),Ie(W,[4.06,8.04,12.4],[0],{low:.32,w:1.62,cap:1}),W.balcony(0,4.16,7.69,1.24,!1,!0),W.balcony(0,8.19,2.4,.67,!1,!0);for(let G of t)W.pilaster(3.38*G,.27,4,.43);W.box(0,14.19,0,7.76,3.39,.29,"#812519"),k(Ke,-652.824,14.19,73,7.61,3.28,e);let ae=be(-683,69,n,60,12.4,"#ede0c9","#ad9983");ie(ae,4.06,16,3,{col:"#b3a58d",style:0,arch:.32,w:1.64}),Ie(ae,[4.06,8.04,12.4],18,{cap:1,change:(G,_e)=>G%6===2&&!_e?{balcony:[2.34,.69],low:.34}:null}),ae.sign("\u041B\u0415\u041D\u0406\u041D\u0410  13",-28.5,3.55,2.25,Je,3.6),Se(-734,69,n,42,4,5,"","\u041C\u0423\u0417\u0415\u0419 \u041F\u0415\u0422\u0420\u0423\u0421\u042F \u0411\u0420\u041E\u040E\u041A\u0406")}for(let b of[!0,!1]){let B=b?be(-609.5,55,0,43,16.84,"#efc4b0",st):be(-631,36,-e,38,16.84,"#efc4b0",st),W=b?-1:1,ae=W*(B.length/2-4.5),G=b?13:12,_e=$(B.length,G);ie(B,4.64,_e,b?2:10,{col:"#bb633f",w:2.17,high:3.36,tone:"#804735"}),Ie(B,[4.64,8.54,12.53,16.84],_e,{w:1.62,style:0,change:(Ce,Be)=>({cap:Be===2?1:Be===1&&Ce%3===1?2:0})});for(let Ce=1;Ce<G;Ce++)((b?Ce:G-Ce)<=3||Ce%2===0)&&B.pilaster((_e[Ce-1]+_e[Ce])/2,4.8,16.4,.434,"#f6d9c8");for(let Ce of[8.51,12.49])B.band(Ce,.115,.23,"#dfab91");B.tooth(16.29);let ue=B.point(ae,0,0),Y=be(ue[0],ue[2],b?0:-e,9,20.98,"#efc4b0",Le,ke,8,16.95);Y.floorRow(16.95,20.98,[-2.81,0,2.81],{style:1,high:2.91,low:.756});for(let Ce of[-4.24,-1.43,1.43,4.24])Y.pilaster(Ce,16.91,20.84,.32);for(let Ce of[20.26,20.74,21.02])Y.band(Ce,.16,.61);Y.box(0,21.44,-.085,9,.7,.28,"#c39b81");for(let Ce=-14;Ce<=14;Ce++)Y.box(Ce*.3,21.44,.081,.126,.68,.18,Le);Y.band(21.84,.17,.46),B.sign(b?"16  \u041B\u0415\u041D\u0406\u041D\u0410":"33  \u041A. \u041C\u0410\u0420\u041A\u0421\u0410",W*(B.length/2-1.24),3.96,2.12,Je,3.02),B.sign("\u0411\u0415\u0420\u0420\u0418",ae-W,4.03,4.14,"#733b32",5.52),B.sign(b?"\u041A\u041E\u0424\u0415\u0419\u041D\u042F":"\u041A\u041B\u0410\u0421\u0421\u0418\u041A \u0422\u0420\u042D\u0412\u0415\u041B",ae-W*9.92,4.03,b?4.03:7.43,"#653c34",b?5.7:9.3)}for(let b=0;b<3;b++){let B=[[-560,102,n,72],[-613.5,103,n,35],[-631,113.5,-e,21]][b];B=be(...B,19.91,b?"#ebd7b9":"#e8dfcf",Le);let W=[21,11,7][b],ae=[[2,6,10,14,18],[1,4,7,9],[1,5]][b];if(ie(B,4.68,W,b?2:10,{style:0,arch:.63,w:1.92,col:b?"#caa982":"#c0b19e",change:G=>G===0&&b===1?{w:2.66,style:5,arch:1.1,high:4.21,low:.23}:null}),Ie(B,[4.68,8.46,12.29,16,19.91],W,{style:b?0:1,change:(G,_e)=>({cap:_e===0?1:_e===3?3:0,...ae.includes(G)&&_e>0&&_e<3?{low:.35,balcony:[2.45,.85,_e===1,(G+_e)%2===0]}:{}})}),q(B),B.tooth(19.41),!b)for(let G of[-24,0,24])B.attic(G,4.37);b===1&&B.band(8.54,.19,.39),P(B,[9,11,35][b],B.length/2-.72)}for(let[b,B,W,ae,G]of[[-674,45,0,36,10],[-654.5,43.5,n/4,Math.sqrt(18),1],[-653,35.5,e,13,4]]){let _e=be(b,B,W,ae,15.35,"#eec3a6","#bc7146","#f8ddbe");ie(_e,4.08,G,G===1?0:1,{arch:1.03,w:2.19,col:"#be7044",tone:"#f2bd8e",high:3.35}),Ie(_e,[4.08,7.76,11.46,15.35],G,{style:0,col:"#edc5a6",change:(ue,Y)=>({col:Y?void 0:"#cc8658",cap:Y===1?2:0,...Y===1&&(G===1||ue%2===1)?{low:.31,balcony:[2.15,.76,!0]}:{}})}),_e.band(7.74,.24,.45,"#e9b08b");for(let ue=0;ue<=G;ue++)_e.pilaster(ae*(ue/G-.5),7.94,15.07,.38);G===1&&(_e.roundel(0,11.53,.341,tt),P(_e,28,1.62,3.58)),G>1&&_e.sign("BELAVIA",$(ae,G)[G===4?1:8],3.71,3.15,"#453846",7.7)}{let b=be(-652,17,e,24,15.46,"#f1d0b8",st),B=[-10.24,-7.07,-4.64,-1.76,.3,3.15,5.51,8.37,10.43];ie(b,3.95,[-10.24,-7,-4.37,-.57,3.37,5.83,8.41,10.43],3,{col:"#b47e60",w:1.52,change:W=>W===3?{arch:.78,w:1.91}:null}),Ie(b,[3.95,7.67,11.41,15.46],B,{w:1.3,style:0,change:(W,ae)=>({cap:ae===2?1:0,low:!ae&&[1,2,5,6].includes(W)?.33:.77})}),b.balcony(-5.855,4.1,3.71),b.balcony(4.33,4.1,3.66),b.band(7.76,.24,.45),b.tooth(7.48),b.pediment(-.57,3.17,2.74,.59),P(b,26,1.34,2.52);for(let W of[-8.71,-2.99,1.74,6.96])b.pilaster(W,7.93,15.06,.37)}for(let b of[0,-1,1]){let B=be(b?-627.7:-625,b===1?-2.5:b?-57:-29.5,-e,b===1?21:b?20:35,17.7,"#d1b49b",Le,"#e8c9aa"),W=b?5:10;ie(B,4.25,W,-1,{style:0,col:"#977f70",w:1.83,change:ae=>!b&&ae>=3&&ae<=6?{style:5,w:2.98,low:.31,deep:.42}:null}),Ie(B,[4.25,7.52,10.78,14,17.7],W,{w:1.77,style:2});for(let ae=0;ae<=W;ae++)B.pilaster(B.length*(ae/W-.5),4.44,17.24,b?.48:.93);if(!b){B.box(0,3.65,.57,15.15,.48,1.77,"#544d43");for(let ae of[-7,-3.5,0,3.5,7])B.box(ae,1.87,.43,.43,3.19,1.37,"#575046");for(let ae of[.08,.23,.38])B.box(0,ae,.59,15.92,.16,3.97-5*ae,"#938679");for(let ae of t)B.sign(ae<0?"\u042D\u041A\u0410\u041D\u0410\u041C\u0406\u0427\u041D\u042B \u0424\u0410\u041A\u0423\u041B\u042C\u0422\u042D\u0422":"\u0424\u0406\u041B\u0410\u041B\u0410\u0413\u0406\u0427\u041D\u042B \u0424\u0410\u041A\u0423\u041B\u042C\u0422\u042D\u0422",ae*10.74,3.56,5.63,Je,7);P(B,31,15.93,3.49)}}{let b=be(-651.5,-17.5,e,45,16.42,"#ebe9dd","#c9c4b8","#fff9ef"),B=[-20.5,-16.5,-12.5,-8.5,-4.5,0,4.5,8.5,12.5,16.5,20.5];ie(b,5.31,B,5,{style:2,arch:.86,w:2.07,high:3.98,change:W=>W===5?{arch:0,w:2.34}:null}),Ie(b,[5.31,8.76,12.27,16.42],B,{w:1.49,style:2,change:(W,ae)=>({cap:ae===2?2:1})});for(let W of B)W&&b.roundel(W,12.19,.392);for(let W of t)for(let ae=0;ae<6;ae++)b.pilaster(W*(2.5+4*ae),5.47,16.05,.534);b.entry(0,4,3.23),b.roundel(0,4.77,.59),b.tooth(15.82,.39),P(b,24,2.5,3.34)}{let b=be(-629,-87,-e,32,12.93,"#e3d9cc","#bfb6a5","#fff1de");ie(b,4.27,9,4,{w:1.86,style:2,high:3.48,arch:.42}),Ie(b,[4.27,8.57,12.93],9,{w:1.87,style:2,arch:.87,high:3.56}),b.attic(0,5.44),b.band(8.57,.16,.39);for(let B of $(32,9))for(let W of[4.54,8.91])b.box(B,W,.103,2.15,.189,.238,"#957e6b");for(let B=0;B<10;B++)b.pilaster(32*(B/9-.5),.38,8.53,.43);b.entry(0,3.68,2.7),P(b,29,1.76,2.74)}{let b=be(-652,-65.5,e,51,22,"#d2bf9d","#ae9172"),B=-255/13;ie(b,4.7,13,1,{style:0,w:1.96,arch:.86,change:W=>W===1?{w:2.58,arch:0,high:4.15}:null}),Ie(b,[4.7,8.14,11.38,14.69,18,22],13,{w:1.65,style:1,low:.68,change:(W,ae)=>({cap:ae===4?1:0})});for(let W=0;W<=13;W++)b.pilaster(51*(W/13-.5),8.29,21.67,.63);b.band(8.13,.21,.54),b.entry(B,4.15,3.38,3),b.attic(B,6.1),b.sign("\u0410\u041A\u0410\u0414\u042D\u041C\u0406\u042F \u041A\u0406\u0420\u0410\u0412\u0410\u041D\u041D\u042F",B,4.97,7.05,"#78512d",8.4,.54),P(b,22,B+2,3.53);for(let W of t){let ae=B+2.59*W;b.pipe(ae,.12,.75,.428,m,1.23),C(...b.point(ae,1.02,1.23),.463,p)}}{let b=be(-629,-123.5,-e,41,14.42,"#c9b899","#b7a180","#fee6bc");ie(b,4.02,13,7,{w:1.52,style:0,change:B=>B===7?{arch:.67,high:3.35}:null}),Ie(b,[4.02,7.42,10.89,14.42],13,{style:0,w:1.47,block:!0,change:(B,W)=>{if([2,7,11].includes(B))return W===1?{low:.27,cap:2,balcony:[2.57,.95,!0]}:W===0?{cap:1}:null}}),b.pediment(3.15,3.37,2.68,.56),b.band(7.38,.11,.35),P(b,27,4.45,2.32)}{let b=be(-648,-120,e,40,12.36,"#f5e2bc","#ded0b8");ie(b,4.07,12,6,{w:1.56,style:0,arch:.21}),Ie(b,[4.07,8.12,12.36],12,{w:1.49,style:1,arch:.74,high:3.47,change:(B,W)=>({arch:W?.21:.74,...[1,4,7,10].includes(B)?{low:.34,balcony:[2.46,.85,!0,!W]}:{}})}),b.tooth(11.82),q(b),b.entry(1.67,3.29,2.36),P(b,20,3.34,2.79)}for(let b of[!1,!0]){let B=b?be(-614,-205,n,26,18.74,"#f0dac8","#bca691"):be(-627,-174.5,-e,61,18.74,"#f0dac8","#bca691"),W=b?7:17;if(ie(B,4.12,W,b?3:13,{w:2.48}),Ie(B,[4.12,7.63,11.1,14.61,18.74],W,{style:0,change:(ae,G)=>(b?[1,5]:[2,6,10,13,15]).includes(ae)?{low:.29,balcony:[2.87,1.07,!1,G===0]}:{cap:G===3?1:0}}),!b){B.attic(305/17,6.24),P(B,25,366/17,3.56);for(let ae of[-1,1])B.pilaster(61*(5+ae*1.5)/17,4.31,18.31,.6)}B.tooth(18.19)}{let b=be(-645,-167,e,36,15.59,"#eacb98","#b49066");ie(b,4,11,5,{w:1.52,style:0}),Ie(b,[4,7.66,11.32,15.59],11,{w:1.46,style:1,change:(B,W)=>[2,8].includes(B)&&W>0?{w:2.32,arch:W===2?1.13:0,deep:.432,high:W===2?3.68:3.49,low:.24,balcony:[2.57,.51,!0]}:{cap:1}});for(let B of[-108/11,108/11]){b.attic(B,4.02);for(let W of t)b.pilaster(B+W*1.48,7.68,15.28,.26)}b.band(7.67,.19,.39),P(b,18,1.38,2.61)}for(let b of[!1,!0]){let B=b?be(-658.5,-212,n,27,14.84,"#c49982","#ad8775"):be(-645,-198.5,e,27,14.84,"#c49982","#ad8775");ie(B,3.86,9,4,{style:2,w:1.59,change:W=>W===4?{w:2.17}:null}),Ie(B,[3.86,7.4,10.94,14.84],9,{style:1,w:1.41});for(let W of[-10.5,-4.5,-1.5,1.5,4.5,10.5])B.pilaster(W,3.98,14.51,.66);b||(B.awning(0,3.64,4.86,u),B.roundel(0,11.03,.4),P(B,16,2,2.89))}for(let b=0;b<3;b++){let[B,W,ae,G,_e]=[[-189,121,e,34,9],[-212.5,100,n,39,11],[-191,102,1.5*e,Math.sqrt(32),1]][b],ue=be(B,W,ae,G,23.85,"#fff0da","#9a8069","#f6debf");if(ie(ue,4.62,_e,b===0?2:0,{w:b===2?3.74:2.51,high:3.66,arch:.43}),Ie(ue,[4.62,8.42,12.1,15.81,19.56,23.85],_e,{style:0,w:1.82,change:(Y,Ce)=>({cap:Ce===4?1:0,arch:Ce===4?.69:0,..._e===1||Y%3===1||Y===Math.floor(_e/2)?{low:.34,w:_e===1?2.57:1.88,balcony:[_e===1?4.46:2.67,.94,!1,Ce===0]}:{}})}),ue.tooth(23.29,.41),b<2){for(let Y=1;Y<_e;Y+=2)ue.pilaster(G*(Y/_e-.5),4.8,23.44,.421);for(let Y of $(G,_e))ue.box(Y,24.53,-1.43,1.74,1.62,1.98,"#635142");ue.attic(0,8.53),ue.sign("HOTEL  D\u2019EUROPE",0,24.78,11.97,"#584337",8.1,.7)}if(b===0){let Y=-G*2/9;ue.box(Y,4.32,2.03,11.14,.264,4.55,m),ue.box(Y,4.05,4.23,11.22,.31,.16,tt);for(let Ce of t)ue.pipe(Y+Ce*5.23,.17,4.39,.132,tt,4.03);for(let Ce=-4;Ce<=4;Ce++)ue.box(Y+Ce*1.26,4.51,2.14,.111,.22,4.21,tt);ue.sign("\u0415 \u0412 \u0420 \u041E \u041F \u0410",Y,4.12,5.01,"#484337",6.72,4.37)}}for(let[b,B,W,ae,G,_e,ue,Y,Ce]of[[2,-224.5,55,0,55,15,"#dd995e",[3,11],[2,7,12]],[0,-190,33,e,30,8,"#dd995e",[3],[1,6]],[4,-288,54,0,72,20,"#e5a66c",[1,11,17],[3,8,13,16]],[6,-343.5,56,0,39,11,"#ecb476",[3,7],[2,5,8]],[8,-387,56,0,48,13,"#df995c",[4,10],[1,6,11]],[3,-274,100,n,84,23,"#e8ab6b",[6,11,19],[2,7,15,20]],[5,-351,100,n,70,19,"#d6945a",[2,9,13],[3,7,11,15]]]){let Be=b%2===0,Te=b===2||!b?21.57:20.4,Fe=be(B,W,ae,G,Te,ue,"#af6742","#f4ca98"),mt=$(G,_e);ie(Fe,4.71,_e,-1,{arch:Be?1.33:.18,w:Be?2.73:2.44,high:Be?4.04:3.64,tone:"#d7915c",change:xt=>({...Y.includes(xt)?{low:.19,style:5}:{},shade:!Be&&xt%4!==0?"#305953":null})}),Ie(Fe,[4.71,8.6,12.44,16.19,Te],mt,{style:0,block:!0,w:b===5?1.74:1.56,change:(xt,at)=>({tone:at===3?"#f4ca98":"#d79961",cap:at===3?1:0,...Ce.includes(xt)&&at<3?{low:.32,balcony:[2.36,.91,b===4,at===0]}:{}})}),Fe.band(8.56,.15,.38,"#ae6a43"),Fe.band(16.16,.16,.4),Fe.tooth(Te-.59,.58),(b===3||b===4||b===8)&&Fe.attic(mt[b===3?17:b===4?6:8],16.45,!1),(b===2||b===6||b===5)&&q(Fe);for(let xt=1;xt<_e;xt+=6)Fe.pipe(G*(xt/_e-.5),.31,Te-.33,.072,"#785b47",.21);b&&Fe.sign("\u041B\u0415\u041D\u0406\u041D\u0410  "+b,-G/2+1.9,4.97,2.86,Je,4.1)}{let b=be(-193.5,51.5,e/2,Math.sqrt(98),23.35,"#df9658","#ad6340","#f0b176",4);ie(b,5.61,[0],0,{arch:1.87,w:4.28,high:4.94,deep:.428}),Ie(b,[5.61,9.81,14.13,18.62,23.35],3,{block:!0,style:0,cap:1}),b.entry(0,5.04,5.71),b.band(18.67,.17,.41),b.tooth(22.74);for(let B of t)b.pilaster(B*4.59,.3,22.88,.64);P(b,2,3.54,3.41)}for(let b of[!0,!1]){let B=b?be(-447,15,-e,82,21.18,"#e5cba9","#bd9e82"):be(-429,56,0,36,21.18,"#e5cba9","#bd9e82"),W=b?17:7,ae=$(B.length,W),G=B.length/W,_e=(W-1)/2;ie(B,5.49,ae,-1,{style:4,low:.49,high:4.22,w:3.93,change:ue=>b&&Math.abs(ue-_e)<=1?{style:5,low:.23,w:3.83,arch:1.71,high:4.12}:null}),Ie(B,[5.49,10.04,14.92],ae,{style:1,w:3.05,high:3.81,low:.58}),B.floorRow(14.92,19.07,ae,{style:6,low:.81,high:3.24,w:2.31,arch:1.02,change:ue=>ue%2===0?{w:1.64,arch:.8}:null}),B.floorRow(19.07,21.18,[],{});for(let ue of ae)B.pediment(ue,14.42,G-.24,.79,Le),B.roundel(ue,20.04,.469,tt);for(let ue=0;ue<=W;ue++){let Y=G*(ue-W/2);B.pilaster(Y,.23,5.18,.59,"#be9878"),B.pilaster(Y,5.68,14.43,.856,Le),B.pilaster(Y,15.21,18.97,.48)}for(let ue of[10.14,14.34,19.02])B.band(ue,.23,.72);if(B.tooth(18.73,.52),b){B.sign("\u0423 \u041D \u0406 \u0412 \u0415 \u0420 \u041C \u0410 \u0413",0,4.86,10.26,"#c5ad8b",13,.49,"#54331c");for(let ue of t){let Y=ue*7.32;B.box(Y,3.87,.63,.12,3.43,.12,tt),B.box(Y,4.12,.73,.13,1.63,.43,"#ac2132")}}else B.sign("\u0413\u0423\u041C",-10.31,4.89,3.45,"#95251d",4.1,.49)}for(let b of[!1,!0])for(let B of[!0,!1]){let W=b?-486:-446,ae=B?b?117:124:b?38:60,G=B?b?21:23:b?7:11,_e=be(B?W:b?-505:-416,B?b?160.5:162:b?102:100,B?b?e:-e:n,ae,21.3,b?"#ceb195":"#e5cda8","#bb9676"),ue=$(ae,G);ie(_e,5.51,G,Math.floor(G/2),{arch:1.92,w:3.88,high:4.98,style:4});let Y=ue.flatMap(Ce=>[Ce-1.09,Ce+1.09]);Ie(_e,[5.51,9.52,13.21,17.05,21.3],Y,{w:1.32,style:b?2:0,change:(Ce,Be)=>({cap:Be===2?1:0,arch:Be===3&&b?.59:0})});for(let Ce=1;Ce<G;Ce++)_e.pilaster(ae*(Ce/G-.5),13.34,20.89,b?.72:.49);for(let Ce=1;Ce<G;Ce+=b?4:3)_e.balcony(ue[Ce],9.87,4.25,.94,!0);if(_e.band(13.23,.195,.58),_e.tooth(20.76,.48),q(_e),!B){_e.box(0,22.78,-.29,14.73,1.65,.48,st),_e.sign(b?"\u0412\u0406\u0426\u042F\u0417\u042C":"\u0426\u042D\u041D\u0422\u0420\u0410\u041B\u042C\u041D\u042B",0,22.84,14.35,Je,9.1,.39);for(let Ce of[-ae*.47,-ae*.43,ae*.43,ae*.47])_e.pipe(Ce,21.38,23.64,.23,ke)}}{let b=be(-493,16.5,e,81,22.98,"#dfbf97","#b29372"),B=$(81,15);ie(b,4.82,B,7,{style:2,w:2.62,high:3.89,change:W=>W===7?{w:3.29,low:.62}:null}),Ie(b,[4.82,10.17,14.74,19.65],B,{w:2.88,style:2,arch:1.28,low:.56,change:(W,ae)=>ae===1?{w:2.41,arch:.37}:null}),b.floorRow(19.65,22.98,B,{w:1.71,style:6,low:.81,high:2.45});for(let W=0;W<=15;W++)b.colonnade(5.4*(W-7.5),4.91,19.43,.5);b.band(19.58,.38,1.15),b.tooth(22.42,.49),b.entry(0,4.08,4.7,5),b.sign("\u041D\u0410\u0426\u042B\u042F\u041D\u0410\u041B\u042C\u041D\u042B \u0411\u0410\u041D\u041A",0,4.95,10.85,"#765334",9,.98),b.roundel(0,19.72,.82,tt)}for(let b of[!0,!1]){let B=b?29:66,W=b?22.98:20.7,ae=b?6:12,G=be(b?-507.5:-555,57,0,B,W,b?"#deb992":"#e9d9bd",b?"#8e765e":"#ae835e"),_e=$(B,ae);b?(ie(G,4.24,ae,2,{w:2.23,style:2}),Ie(G,[4.24,8.07,11.73,15.42,19.12,W],_e,{style:1,w:2.09})):(ie(G,5.01,ae,6,{w:3.36,arch:1.62,style:2,high:4.37}),G.floorRow(5.01,8.11,_e,{col:"#b99369",block:!0,w:2.51,style:6,high:2.14}),Ie(G,[8.11,11.86,15.67,W],_e.flatMap(ue=>[ue-.98,ue+.98]),{style:1,w:1.32}),G.attic(0,17.65,!1),G.sign("\u041B\u0415\u041D\u0406\u041D\u0410  14",-30,7.52,3.23,Je,4.6));for(let ue=0;ue<=ae;ue++)G.pilaster(B*(ue/ae-.5),b?4.31:8.24,W-.32,.74);G.band(W-2.01,.175,.58),G.tooth(W-.57)}Ae()}for(let[v,D,V,U,J,te,K]of[[-447,-26,56,5,1,"\u0413\u0423\u041C","gum"],[-450,-176,-27,5,2,"\u041D\u0415\u0417\u0410\u041B\u0415\u0416\u041D\u0410\u0421\u0426\u0406 19","grand"],[-446,100,224,5,1,"\u0426\u042D\u041D\u0422\u0420\u0410\u041B\u042C\u041D\u042B","palace"],[-493,-24,57,6,1,"\u041D\u0410\u0426\u042B\u042F\u041D\u0410\u041B\u042C\u041D\u042B \u0411\u0410\u041D\u041A","bank"],[-494,-192,-25,6,4,"\u041A\u0420\u0410\u041C\u0410","arcade"],[-486,102,219,6,1,"\u041D\u0415\u0417\u0410\u041B\u0415\u0416\u041D\u0410\u0421\u0426\u0406 22","grand"],[-451,-335,-205,5,1,"","grand"],[-497,-335,-239,5,4,"","arcade"]])[-447,-446,-493,-486].includes(v)||Se(v,(D+V)/2,v<-470?e:-e,V-D,U,J,"",te,K);for(let v of t)Se(-470,v>0?-390:310,v>0?0:n,125,6,4);function Pe(v,D,V,U,J,te,K,me=""){Se(v,(D+V)/2,v<-640?e:-e,V-D,U,J,te?"\u041A. \u041C\u0410\u0420\u041A\u0421\u0410  "+te:"",K,me)}Pe(-653,101,127,5,6,"32","\u041B\u0406\u0422\u0410\u0420\u0410\u0422\u0423\u0420\u0410"),Pe(-654,127,177,4,1,"34","\u041A\u041D\u0406\u0413\u0406"),Pe(-655,177,225,4,7,"36",""),Pe(-631,124,153,4,6,"37",""),Pe(-632,153,227,5,1,"39",""),Pe(-646,-330,-258,4,2,"14","\u0411\u0415\u041B\u042D\u041D\u0415\u0420\u0413\u0410"),Pe(-625,-390,-278,4,6,"21","\u0414\u041E\u041C \u041A\u0420\u0423\u0413\u0415\u0420\u0410"),Se(-637,274,n,130,5,1),Se(-640,-435,0,120,4,3),Se(-703,1,e,71,3,2,"\u041B\u0415\u041D\u0406\u041D\u0410 20","","",35);for(let v=-3;v<=3;v++){let D=v*4.56;M(-696,6.01,D,.687,11.08,"#c0ac93");for(let V of[.65,11.52])I(-696,V,D,1.81,.619,1.83,f)}I(-699,12.49,0,9.3,1.673,34.88,un),ve("\u041C\u0410\u0421\u0422\u0410\u0426\u041A\u0406 \u041C\u0423\u0417\u0415\u0419",-694.24,12.46,0,13.05,e,"#655245",11);for(let v=0;v<5;v++)I(-695+v*.42,.37-v*.084,0,.47,.86-v*.16,33.49,"#af9985");Se(-625,16.93,n,12,4,7,"","","",4),Se(-153,108,n,24,4,1,"","\u0413\u0410\u0421\u0426\u0406\u041D\u042B \u0414\u0412\u041E\u0420","arcade",7),Se(-165,146,-e,76,4,1,"","","arcade",7),Se(-194,310,n,134,5,3),Se(-189,199,e,120,4,3),Se(-468,-341,0,86,5,1),Se(-466,252,n,117,5,1),Se(-443,-176.5,n,14,5,2),Se(-497,-196,n,21,6,4),Se(-422,-170,n,26,5,1),Se(-690.5,-212,n,37,4,3,"","\u041A\u0410\u041C\u0421\u0410\u041C\u041E\u041B\u042C\u0421\u041A\u0410\u042F 31"),Se(-732,-222,n,46,4,5,"","\u041C\u0410\u0419\u0421\u0422\u042D\u0420\u041D\u042F"),Se(-677,-258,0,64,4,2,"","\u041A. \u041C\u0410\u0420\u041A\u0421\u0410 14","arcade"),Se(-746,-268,0,74,4,1),Se(-805,-244,e,128,5,3),Se(-788,52,e,88,5,4),Se(-871,19,e,143,5,3),Se(-732,78,n,53,4,5),Se(-724,43,0,56,3,2),Se(-712,-97,e,82,4,3),Se(-688,-160,e,44,4,6),Se(-582,-278,0,86,4,6),Se(-494,-366,e,62,5,0),Se(-380,186,n,175,5,2),Se(-259,160,n,67,4,6),Se(-186,-62,-e,132,4,2),Se(-165,-66,e,116,3,4),re(-634,-233,-812,-256,25),re(-178,198,-177,-143,13,Z,.008);let Qe=v=>v<-478?-212+(v+477)*.14:v<-177?-190+(v+451)*.164:-145+(v+177)*.094;function Oe(v,D,V,U,J,te){let K=(v+D)/2,me=-Math.atan((Qe(D)-Qe(v))/(D-v));Se(K,Qe(K)+V*(K<-478?21:11),me+(V>0?n:0),Math.hypot(D-v,Qe(D)-Qe(v)),U,J,"",te,U>4?"grand":"")}for(let[v,D,V,U,J,te]of[[-624,-538,5,1,"\u041A\u0410\u041C\u0421\u0410\u041C\u041E\u041B\u042C\u0421\u041A\u0410\u042F",4],[-538,-502,4,6,"\u041A\u0420\u0410\u041C\u0410",4],[-450,-398,5,1,"",5],[-398,-355,5,3,"\u041A\u041B\u0423\u0411",5],[-355,-323,5,4,"\u041A\u0410\u0424\u042D",4],[-323,-279,4,5,"\u041A\u041D\u0406\u0413\u0406",4],[-277,-237,2,6,"\u0424\u041E\u0422\u0410",3],[-237,-188,3,1,"\u041C\u0406\u041D\u0421\u041A",2],[-165,-116,3,4,"\u0413\u0410\u0421\u0426\u0406\u041D\u0406\u0426\u0410",3],[-116,-85,4,7,"\u041A\u0410\u0412\u0410",3]])Oe(v,D,-1,V,U,J),Oe(v===-624?-601:v,D,1,te,(U+2)%8,"");re(-92,76,-453,76,19),re(-453,76,-625,71,20),re(-625,71,-785,55,18),re(-644,220,-634,-380,12.6,Z,.009),re(-634,-233,-479,-211,32,Z,.011),re(-480,-211,-448,-190,20,Z,.013),re(-451,-190,-177,-145,14),re(-177,-145,-85,-135,13),re(-470,-385,-470,296,36,Z,.019);for(let v of[61.6,92.31])re(-187,v,-446,v,v>65?14.91:8.65,ee,.083);re(-493,86,-627,85.42,9.2,j,.081),re(-640,66,-634,-225,8.27,j,.056);for(let v=-2;v<=2;v++)re(-470+6*v,-304,-470+6*v,223,.12,ee,.027);for(let v=-207;v>-444;v-=5)I(v,.039,76,2.84,.015,.129,f);for(let v of[66.49,85.63])I(-316,.066,v,256,.164,.272,un);for(let v of[-232,-151,-64,12,39,72,113,174])for(let D=0;D<5;D++)I(-470+3*D,.043,v,2.4,.02,.124,f);function $e(v,D,V,U=0){for(let J=0;J<V;J++){let te=(J-(V-1)/2)*1.09;I(v+te*Math.cos(U),.097,D-te*Math.sin(U),.58,.018,3.48,"#efdfbd",U)}}for(let v of[61,91,-192,-227])$e(-470,v,31);for(let v of[-451,-491,-189,-625])$e(v,75,16,e);$e(-639,49,11),$e(-634,-206,11),$e(-612,-229,24,e);function rt(v,D,V=7.9){M(v,2.68,D,.173,5.3,"#67513c");for(let J=0;J<5;J++){let te=J*2.43,K=1.53*Math.cos(te),me=1.53*Math.sin(te);F(v,2.42+J*.285,D,v+K,V*.726,D+me,.151,"#59483b")}let U=["#467033","#5a843a","#718d40","#63803d"][Math.floor(x()*4)];for(let J=0;J<22;J++){let te=J*2.4,K=x()*2.27,me=x()*2.6;_(2,v+Math.cos(te)*K,V-2.61+me,D+Math.sin(te)*K,1.47,1.48,1.54,J%3?U:me>1.21?"#8ca448":"#43652e",te,me)}for(let J=0;J<49;J++){let te=J*2.398,K=2.5+x()*.79,me=V-3.18+3.68*x();_(2,v+K*Math.sin(te),me,D+Math.cos(te)*K,.48,.36,.51,J%3===0?"#879c43":U,te,x()),_(6,v+(K+.264)*Math.sin(te),me-.061,D+Math.cos(te)*(K+.264),2.04,1.87,1,J%3?"#99be63":"#6c9149",te,x(),.88),_(6,v+(K-.45)*Math.sin(te),me-.518,D+Math.cos(te)*(K-.45),2.24,2,1,"#7ba04c",te,x(),1.24)}}let nt=R(256,256,(v,D,V)=>{for(let U=0;U<185;U++){let J=2.4*U,te=113*Math.sqrt(x()),K=128+te*Math.cos(J),me=128+te*Math.sin(J);v.fillStyle=["#edf5b2","#97ad71","#c6df89","#fff7c1"][U%4],v.beginPath(),v.ellipse(K,me,7,16,x()*5,0,n*2),v.fill()}}),Xe=new Zt({map:nt,alphaTest:.43,side:jt});function Ee(v,D,V=0){M(v,2.6,D,.073,5.28,m),M(v,.459,D,.196,.882,h);for(let U of[.94,3.91,4.1,4.61])M(v,U,D,.12,.102,d);for(let U of[-1,0,1]){let J=v+U*.781*Math.cos(V),te=D+U*.781*Math.sin(V),K=U?4.84:5.52;U&&F(v,4.03,D,J,4.481,te,.075,h),M(J,K-.314,te,.172,.153,m),_(4,J,K,te,.307,.691,.307,g,0,n),_(4,J,K+.441,te,.374,.338,.374,m),C(J,K+.647,te,.068,d)}}function we(v,D,V,U){I(v,.147,D,V,.21,U,"#ad9980"),I(v,.265,D,V-.21,.084,U-.19,"#6b883e");for(let J=0;J<V*2;J++){let te=v+(x()-.5)*(V-.52),K=D+(x()-.5)*(U-.58);_(2,te,.387,K,.514,.282,.418,p,x()),_(2,te,.589,K,.19,.145,.2,J%3?"#c14749":"#f2cfa8",x())}}function N(v,D,V,U=0){for(let J=0;J<5;J++)I(v,.573,D+(J-2)*.127,2.46,.09,.103,"#955434"),J<3&&I(v,.824+J*.153,D+V*.291,2.46,.121,.083,"#a76036");for(let J of t)I(v+J*.9,.386,D,.102,.54,.499,h),I(v+J*.9,.904,D+V*.318,.07,.768,.107,h)}for(let v=0;v<20;v++){let D=-195-v*12.72;v===14||v===19||(rt(D,87.52,7+x()*2.4),v%2===0&&v!==8&&Ee(D-5.9,87.37),v%4!==2&&v!==7&&v!==13&&(we(D-6.3,87.04,7.24,1.69),N(D-5.1,88.42,-1)),v%3===0&&(rt(D-4,63.6),Ee(D-11.2,63.56)))}for(let v=0;v<8;v++){let D=-515-v*13.2;for(let V of[80.79,92.68])rt(D,V),we(D-5.91,V,8.16,2.67),V>88&&N(D-5,91.12,1);Ee(D-2.33,82.19)}for(let v=0;v<14;v++){let D=36-v*17.4,V=-640+(51-D)*.027,U=v%2?1:-1;Ee(V+U*6.89,D,e),v%3!==1&&rt(V-U*7.19,D-5.1,6.12+x()*1.53),v%3===0&&we(V+U*7.05,D+3,2.17,2.69)}for(let v=-609;v<-99;v+=17){if(Math.abs(v+470)<30)continue;let D=Qe(v),V=v<-480?8.15:6.68;for(let U of t)(v<-480||U>0)&&rt(v,D+U*V,6.95),(v>-480||U<0)&&Ee(v-5,D+U*(V+.06))}function Ne(v,D,V){M(v,2.13,D,.085,4.42,m),I(v,3.44,D,.53,1.493,.44,h,V);for(let U of t)for(let J=-1;J<2;J++)C(v+U*.22*Math.sin(V),3.44+J*.447,D+U*.22*Math.cos(V),.176,J===-1?"#59ec9c":"#542f23")}for(let v of[-450,-490])for(let D of[63,96,-198,-232])Ne(v,D,e);for(let v of[-627,-649])for(let D of[52,76])Ne(v,D,0);for(let v=-201;v>=-611;v-=37){if(Math.abs(v+470)<36)continue;let D=v<-470?72:76;if(M(v,4.8,D-10.44,.089,9.64,"#646261"),F(v,9.56,D-10.44,v,8.17,D-5,.087,m),I(v,8.183,D-5,.32,.13,1.58,m),v>-600){let V=Math.abs(v-37+470)<36?111:37;for(let U of[-6,-2,2,6])F(v,6.03,D+U,v-V,6.03,(v-V<-470?72:76)+U,.028,"#474545")}F(v,6.1,D-10.4,v,6.1,D+10.4,.023,m)}for(let v=0;v<7;v++)rt(-658-14*v,-223-v*1.7,7),rt(-658-14*v,-251-v*1.7,7),v<5&&rt(-665-14*v,34-v*1.1,6.73);for(let v=0;v<5;v++)rt(-184,164+18*v,7.25);let A=55;function O(v,D,V,U,J){let te=V-v,K=U-D,me=Math.hypot(te,K);for(let ne=0;ne<J;ne++){let Ae=me*(ne+.24)/J,be=ne%2;Sr(A++,"avenue",(ke,Le)=>{let st=((Ae+Le*ke)/me+be)%2,Je=st>1?-1:1;return st>1&&(st=2-st),[v+te*st,-(D+K*st),Math.atan2(te*Je,K*Je)]})}}O(-196,98.25,-438,98.25,14),O(-440,59.4,-208,59.4,10),O(-495,97,-625,97,9),O(-614,60,-501,60,6),O(-646,32,-642,-133,8),O(-632.72,39,-630.84,-133,7),O(-435,-178,-191,-138.5,10),O(-584,-209,-518,-199,4),O(-249,-145,-192,-136,3),ma=!0;function z(v,D,V,U){let J=Math.cos(V),te=Math.sin(V);function K(me,ne,Ae,be,ke,Le,st){I(v+me*J+Ae*te,ne,D-me*te+Ae*J,be,ke,Le,st,V)}K(0,.276,0,3.67,.183,1.62,h),K(0,.648,0,4.38,.641,1.894,U),K(-.16,1.128,0,2.917,.51,1.759,"#243840"),K(-.12,1.44,0,2.786,.141,1.804,U),K(-.093,1.124,0,.125,.647,1.799,U);for(let me of t){K(2.197,.728,me*.621,.061,.188,.431,g),K(-2.197,.784,me*.62,.062,.215,.424,"#ae2820"),K(.865,1.132,me*.959,.249,.129,.166,U);for(let ne of t){let Ae=1.37*ne;_(1,v+Ae*J+me*.877*te,.39,D-Ae*te+me*.877*J,.37,.252,.37,"#242122",V,0,e),_(1,v+Ae*J+me*1.01*te,.39,D-Ae*te+me*1.01*J,.214,.031,.214,"#b5afa2",V,0,e)}}}let Q=["#963c30","#9dabb3","#d6c3a9","#364f64","#465050","#fffaf4"];for(let v=0;v<20;v++)z(-210-v*11.39,68.88,v%2?n:0,Q[v*13%6]);for(let v=0;v<7;v++)z(-496-v*16.51,65.61-v*.36,0,Q[v%6]);for(let v=0;v<10;v++)z(-634.01+v*.44,32-v*17.9,e+.027,Q[v%6]);ma=!1;for(let v of[-290.5,-373]){for(let[J,te,K,me]of[[.244,2.547,.336,"#9f8778"],[.477,2.239,.299,f],[.647,2.054,.111,"#39888b"]])M(v,J,87.19,te,K,me);let V=[];for(let J=0;J<12;J++){let te=n*J/6,K=me=>new H(v+Math.cos(te)*(1.84-me*1.61),.717+4.77*me*(1-me),87.19+Math.sin(te)*(1.84-me*1.61));for(let me=0;me<8;me++){let ne=K(me/8),Ae=K((me+1)/8);F(ne.x,ne.y,ne.z,Ae.x,Ae.y,Ae.z,.022,"#b9e2e1")}V.push(K)}let U=new is(r[2],new vn({color:13758968}),48);U.frustumCulled=!1,en.add(U),c.push((J,te)=>{if(U.visible=Math.hypot(v-te.x,87.19-te.z)<54,!!U.visible){for(let K=0;K<48;K++){let me=V[K%12]((J*.00119+K*.131)%1);U.setMatrixAt(K,new kt().makeScale(.048,.056,.048).setPosition(me))}U.instanceMatrix.needsUpdate=!0}})}let X=new Zt,E=new vn;for(let{list:v,kind:D,range:V,bulb:U,parking:J}of i.values()){let te=new is(r[D],D===6?Xe:U?E:X,v.length);v.forEach(([K,me],ne)=>{te.setMatrixAt(ne,K),te.setColorAt(ne,me)}),te.castShadow=D!==6&&!U,te.receiveShadow=!U,te.computeBoundingSphere(),en.add(te),a.push([te,te.boundingSphere,V]),J&&ap.push(te)}let T={value:0};for(let[v,D]of S){v.colorSpace=Kt,v.anisotropy=4;let V=new Zt({map:v});if(v===Ke&&(ce=V),fe.some(U=>v===U.shop||v===U.map)){let U=fe.some(J=>v===J.shop);V.onBeforeCompile=J=>{J.uniforms.cityDusk=T,J.fragmentShader=`uniform float cityDusk;
`+J.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 vec2 bay=fract(vMapUv*vec2(4.,1.));
 float light=${U?"1.0":"step(.52,fract(dot(floor(vMapUv*vec2(4.,1.)),vec2(.387,.773))))"};
 if(abs(bay.x-.5)<${U?.346:.2} && abs(bay.y-.45)<${U?.34:.27}){
 totalEmissiveRadiance+=vec3(1.32,.67,.22)*cityDusk*light*clamp(diffuseColor.g*7.,0.,1.);
 }`)},V.customProgramCacheKey=()=>U?"display":"apartment"}for(let U of D.values()){let J=new yt(oi(U),V);J.receiveShadow=!0,J.geometry.computeBoundingSphere(),en.add(J),a.push([J,J.geometry.boundingSphere,345])}}return i.clear(),S.clear(),{era(v){ce.map=v<1995?Re:Ke},update(v,D,V){T.value=V?.79:0;for(let[U,J,te]of a)U.visible=D.distanceToSquared(J.center)<(te+J.radius)**2;if(Di)for(let U of ap)U.visible=!1;for(let U of l)U.visible=!Di&&D.distanceToSquared(U.position)<145**2;for(let U of c)U(v,D)}}}var qf=wx(),Ds=new Zs([[0,150],[0,133],[0,60],[0,-42],[0,-70],[-7,-83],[-48,-80],[-66,-88],[-71,-110],[-70,-142],[-46,-164],[-10,-182],[20,-202],[49,-207],[95,-216],[144,-214]].map(([n,e])=>new H(n,0,-e)));Ds.arcLengthDivisions=1200;var Xn=new Zs([[0,-150],[0,-133],[0,-60],[0,42],[0,70],[-7,83],[-48,80],[-75,79],[-132,81],[-178,92.42],[-258,93.02],[-410,93.02],[-456,92],[-492,88],[-555,87],[-608,86.72],[-625,85.6],[-636,76],[-641,61],[-640,34],[-637,-51],[-635,-144],[-634,-204],[-632,-224],[-627,-231],[-613,-232],[-530,-219],[-477,-212],[-453,-192],[-431,-185],[-288,-163.3],[-178,-145],[-102,-137],[-63,-135],[-15,-135],[-5,-134],[0,-128],[0,-116],[0,-82]].map(([n,e])=>new H(n,0,e)));Xn.arcLengthDivisions=5400;var go=Math.floor(Xn.getLength()),Ca=Math.floor(Ds.getLength()),hn=Xn,qn=go,_o=1;function In(n,e){let t=1/0,i=0;for(let s=0;s<go;s++){let r=Xn.getPointAt(s/go),o=(r.x-n)**2+(r.z-e)**2;o<t&&(t=o,i=s)}return i}var ga=[[0,"\u0420\u044D\u0432\u0430\u043B\u044E\u0446\u044B\u0439\u043D\u0430\u044F","\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F"],[225,"\u041F\u043B\u043E\u0448\u0447\u0430 \u0421\u0432\u0430\u0431\u043E\u0434\u044B","\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0421\u0432\u043E\u0431\u043E\u0434\u044B"],[In(-147,77),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0412\u043F\u0435\u0440\u0435\u0434\u0438 \xB7 \u0418\u043D\u0442\u0435\u0440\u043D\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u0430\u044F"],[In(-190,76),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0413\u043E\u0441\u0442\u0438\u043D\u0438\u0446\u0430 \xAB\u0415\u0432\u0440\u043E\u043F\u0430\xBB \u0441\u043B\u0435\u0432\u0430"],[In(-251,76),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0411\u0443\u043B\u044C\u0432\u0430\u0440 \xB7 \u0443\u043B\u0438\u0446\u0430 \u041B\u0435\u043D\u0438\u043D\u0430"],[In(-392,76),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0413\u0423\u041C \xB7 \u0441\u043F\u0440\u0430\u0432\u0430 \u043F\u043E \u0445\u043E\u0434\u0443"],[In(-451,76),"\u041D\u0435\u0437\u0430\u043B\u0435\u0436\u043D\u0430\u0441\u0446\u0456","\u041F\u0440\u043E\u0441\u043F\u0435\u043A\u0442 \u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438"],[In(-484,75),"\u041B\u0435\u043D\u0456\u043D\u0430","\u041D\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0431\u0430\u043D\u043A \u0441\u043F\u0440\u0430\u0432\u0430"],[In(-547,74),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0414\u0430\u043B\u044C\u0448\u0435 \u043D\u0430\u043F\u0440\u0430\u0432\u043E \xB7 \u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430"],[In(-630,70),"\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430","\u0414\u043E\u043C \u0421\u0432\u0435\u043D\u0446\u0438\u0446\u043A\u043E\u0433\u043E \xB7 \u2116 30/13"],[In(-638,12),"\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430","\u0411\u0413\u0423 \xB7 \u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 31"],[In(-637,-66),"\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430","\u0414\u043E\u043C \u0421\u0442\u0440\u0430\u0432\u0438\u043D\u0441\u043A\u043E\u0433\u043E \xB7 \u2116 20"],[In(-635,-162),"\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430","\u0414\u0430\u043B\u044C\u0448\u0435 \u043D\u0430\u043F\u0440\u0430\u0432\u043E \xB7 \u041A\u043E\u043C\u0441\u043E\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F"],[In(-623,-231),"\u041A\u0430\u043C\u0441\u0430\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F","\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043D\u0430 \u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0443\u044E"],[In(-502,-215),"\u041D\u0435\u0437\u0430\u043B\u0435\u0436\u043D\u0430\u0441\u0446\u0456","\u041F\u0440\u043E\u0441\u043F\u0435\u043A\u0442 \u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438"],[In(-450,-191),"\u041A\u0430\u043C\u0441\u0430\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F","\u041A\u043E\u043C\u0441\u043E\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F"],[In(-190,-146),"\u041A\u0430\u043C\u0441\u0430\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F","\u041A \u043D\u0430\u0447\u0430\u043B\u0443 \u043A\u0440\u0443\u0433\u0430"],[In(-8,-135),"\u0420\u044D\u0432\u0430\u043B\u044E\u0446\u044B\u0439\u043D\u0430\u044F","\u0421\u043D\u043E\u0432\u0430 \u043D\u0430 \u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u043E\u0439"]];function Rp(n,e){Us(),hn=n?Xn:Ds,qn=n?go:Ca,ht=e,br=-100,_o=1}var Tx=0,zc=1;ze("cafe").onclick=()=>{let n=[[185.34,1.559,.073,-.27],[90.4,-1.45,.05,2.65],[64.21,-1.44,.078,2.3],[86,-1.554,-.201,2.57],[81,-.76,1.06,1.55]];Us(),zn=!0;let e=Tx++%n.length;zc=[1,1.26,1.06,1.19,1][e],ot.zoom=zc,ot.updateProjectionMatrix(),[ht,Et,St,dn]=n[e],Pt=Et,Yt=St};var Ex=0,Ax=0,zn=!1;ze("details").onclick=()=>{Us(),zn=!0;let n=[[77,-1.425,-.003,.84],[124,-1.25,-.066,1.1],[85,.162,-.49,0],[76,1.14,.085,-.41],[60,-1.14,.023,.8],[141,-1.295,.02,.68]];[ht,Et,St,dn]=n[Ax++%n.length]};ze("next").onclick=()=>{Us(),zn=!0;let n=[[85,-.93,.19],[85,1.25,.39],[112,.85,.26],[133,-.83,.25],[178,.61,.19]];[ht,Et,St]=n[Ex++%n.length],Yn=!0};ze("jump").onclick=()=>{Us(),ht=15,Et=2.38,St=.31,Yn=!0};var zt=null,ba=0,dr=null,Pp=()=>!zn&&!zt&&ht>=261&&ht<=295;function Ip(n=!1){let e=hn.getPointAt(ht/qn),t=hn.getTangentAt(ht/qn);e.add(new H(-t.z*dn,0,t.x*dn));let i=new H(-68,0,64.7);n&&(t.copy(i).sub(e).normalize(),dr=Math.atan2(-t.x,-t.z)),sn||(Et=0,St=.135);let s=new eo(e,e.clone().addScaledVector(t,Math.min(8,e.distanceTo(i)*.31)),new H(-68,0,74),i);zt={path:s,len:s.getLength(),distance:0},dn=ba=0,ze("front").textContent="\u041A \u043F\u0443\u0442\u0438"}function Vc(){zt=dr=null,ba=0,ze("front").textContent="\u041F\u0440\u044F\u043C\u043E"}function Cx(n){let e=zt?zt.path:hn,t=zt?zt.distance/zt.len:ht/qn,i=e.getPointAt(t),s=e.getTangentAt(t),r=Math.atan2(-s.x,-s.z),o=Math.atan(rn*.42),a=zt?Math.atan2(i.x+68,i.z-57):r-o;(dr===null||zn)&&(dr=a);let l=a-dr,c=Math.atan2(Math.sin(l),Math.cos(l)),f=(zt?1.36:1.85)*n;return dr+=_i(c*(1-Math.exp(-n*9)),-f,f),{p:i,f:s,heading:zn?r:dr}}function Rx(n,e,t){if(ba=Pp()&&e>.38&&Dt>.5?ba+n:0,ba>=.22&&Ip(),zt){let i=zt.len-zt.distance;return zt.distance=Math.min(zt.len,zt.distance+t),i<=t&&(Dt=rn=0),Math.min(i,t)}return dn=_i(dn+rn*t*.42,-2.72,2.72),ht+=t,ht>=qn&&(hn===Xn?(ht=68,_o++,br=-100):Dt=rn=0),t}function Px(n,e){Cs.material.uniforms.seconds.value=n*.001;let t=ht/qn,{p:i,f:s,heading:r}=Cx(e);ot.position.set(i.x-dn*s.z,1.64+.0027*(Math.sin(uo)+.25*Math.sin(uo*2.7))*Dt,i.z+dn*s.x),je&&(ot.position.copy(je.p),ot.position.y=je.eye+(je.kind==="walk"?.031*Math.sin(uo)*Math.min(1,Dt):0),i.copy(je.p)),Ia&&zn&&!je&&ot.position.copy(Ia),zn&&ht===303&&(ot.zoom=(hn===Xn?.82:1)*(ot.aspect<1?Math.min(.94,ot.aspect*1.84):.72),ot.updateProjectionMatrix());let o=1-kn.smoothstep(Math.abs(Pt),.12,.84),a=zt?.085+.121*Math.sin(Math.PI*zt.distance/zt.len):0,l=zt?0:-rn*.028*Dt/9*o;if(ot.rotation.set(Yt+a*o,(je?je.angle:r)+Pt,je?0:l,"YXZ"),Cs.position.copy(ot.position),Math.abs(br-ht)>14||ot.position.distanceToSquared(ai.target.position)>420){br=ht;let h=new H(73,Ln?45:121,59),u=new H().crossVectors(vo,h).normalize(),d=new H().crossVectors(h,u).normalize(),m=104/ai.shadow.mapSize.x,y=ai.target.position.copy(i);for(let g of[u,d]){let p=y.dot(g);y.addScaledVector(g,Math.round(p/m)*m-p)}ai.position.copy(y).add(h),Ti.shadowMap.needsUpdate=!0}for(let h of Ep){let u=h.geometry.boundingSphere;h.visible=u.center.distanceToSquared(ot.position)<(u.radius+102)**2}for(let h of _p)h.visible=h.boundingSphere.center.distanceToSquared(ot.position)<(h.boundingSphere.radius+h.userData.range)**2;for(let h of Aa)h.count=0;for(let h of Ap)h(n/1e3);for(let h of Aa)h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0);let c=-i.z;qf.update(n,ot.position,Ln);let f="";if(c>-3&&c<112&&Math.abs(Math.sin(Pt))>.4){let h=Math.sin(Pt)>0,u=c-(h?5.7+dn:7.4-dn)*Math.cos(Pt)/Math.abs(Math.sin(Pt));f=h?u<-3?"":u<32?"\u2116 4 \xB7 \u0414\u043E\u043C \u041F\u0440\u0443\u0448\u0438\u043D\u0441\u043A\u043E\u0439":u<50?"\u2116 6 \xB7 \u0414\u043E\u043C \u0413\u0443\u0440\u0432\u0438\u0447\u0430":u<68?"\u2116 8 \xB7 \u0414\u043E\u043C \u0428\u0443\u043B\u044C\u043C\u0430\u043D\u0430":u<80?"\u2116 10 \xB7 \u0414\u043E\u043C \u0412\u0435\u043D\u0434\u043E\u0440\u0444\u0430":u<89?"\u2116 12 \xB7 \u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0444\u0430\u0441\u0430\u0434":"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F":u<1?"":u<53?"\u2116 3 \xB7 \u0414\u043E\u043C \u0432\u0438\u0446\u0435-\u0433\u0443\u0431\u0435\u0440\u043D\u0430\u0442\u043E\u0440\u0430":u<94?"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F \xB7 \u0422\u0435\u0440\u0440\u0430\u0441\u044B":"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F"}if(ze("portal").hidden=ht<261||ht>329,ze("enter").hidden=ht<163||ht>209,ze("meter").style.width=100*t+"%",ze("place").textContent=zt?"\u041F\u043B\u043E\u0448\u0447\u0430 \u0421\u0432\u0430\u0431\u043E\u0434\u044B":c>126&&c<144?"\u041A\u0430\u043C\u0441\u0430\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F":c>-75?"\u0420\u044D\u0432\u0430\u043B\u044E\u0446\u044B\u0439\u043D\u0430\u044F":i.x>103?"\u041D\u044F\u043C\u0456\u0433\u0430":c<-165?"\u0412\u0435\u0440\u0445\u043D\u0456 \u0433\u043E\u0440\u0430\u0434":"\u041F\u043B\u043E\u0448\u0447\u0430 \u0421\u0432\u0430\u0431\u043E\u0434\u044B",ze("note").textContent=Bc<6?"\u0424\u0430\u0441\u0430\u0434\u044B "+Bc+" / 6":zt?zt.distance===zt.len?"\u0423 \u0432\u0445\u043E\u0434\u0430 \xB7 \u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0421\u0432\u043E\u0431\u043E\u0434\u044B, 9":"\u041A \u043A\u043E\u0441\u0442\u0451\u043B\u0443 \xB7 "+Math.ceil(zt.len-zt.distance)+" \u043C":Pp()?"\u041A \u043A\u043E\u0441\u0442\u0451\u043B\u0443  \u2197  \u0420\u0443\u043B\u044C \u0432\u043F\u0440\u0430\u0432\u043E":ze("portal").hidden?ht>=qn?"\u041D\u044F\u043C\u0456\u0433\u0430 \xB7 \u0424\u0438\u043D\u0438\u0448  \u21BB":ht<4?"\u0422\u044F\u043D\u0438 \u043A\u0440\u0443\u0436\u043E\u043A \u0432\u0432\u0435\u0440\u0445 \u0438 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B":ht>180&&ht<191?"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F, 2 \xB7 Le Gosse":f||(c>126?"\u041F\u0435\u0440\u0435\u043A\u0440\u0451\u0441\u0442\u043E\u043A \xB7 \u041A\u043E\u043C\u0441\u043E\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F":c>90?"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F":c>80?"\u2116 12 \xB7 \u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0444\u0430\u0441\u0430\u0434":c>68?"\u2116 10 \xB7 \u0414\u043E\u043C \u0412\u0435\u043D\u0434\u043E\u0440\u0444\u0430":c>50?"\u2116 8 \xB7 \u0414\u043E\u043C \u0428\u0443\u043B\u044C\u043C\u0430\u043D\u0430":c>32?"\u2116 6 \xB7 \u0414\u043E\u043C \u0413\u0443\u0440\u0432\u0438\u0447\u0430":c>0?"\u2116 3 \u0438 4 \xB7 \u0418\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0444\u0430\u0441\u0430\u0434\u044B":c>-72?"\u0412\u043F\u0435\u0440\u0435\u0434\u0438 \xB7 \u0413\u043E\u0441\u0442\u0438\u043D\u044B\u0439 \u0434\u0432\u043E\u0440":ht<295?"\u041A\u043E\u0441\u0442\u0451\u043B \u0414\u0435\u0432\u044B \u041C\u0430\u0440\u0438\u0438":c>-160?"\u041C\u0438\u043D\u0441\u043A\u0430\u044F \u0440\u0430\u0442\u0443\u0448\u0430":i.x<55?"\u0421\u0432\u044F\u0442\u043E-\u0414\u0443\u0445\u043E\u0432 \u0441\u043E\u0431\u043E\u0440":"\u041A \u041D\u0435\u043C\u0438\u0433\u0435"):"\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0421\u0432\u043E\u0431\u043E\u0434\u044B, 9",hn===Xn&&ht>=330){let[,h,u]=ga.findLast(([d])=>d<=ht);ze("place").textContent=h,ze("note").textContent=u}else hn===Xn&&_o>1&&ht<99&&(ze("note").textContent="\u041A\u0440\u0443\u0433 "+_o+" \xB7 \u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F")}ze("length").textContent=((go-68)/1e3).toFixed(2).replace(".",",")+" \u043A\u043C";cn("trip",()=>{xn(),Dt=rn=0,ze("itinerary").showModal()});ze("backTrip").onclick=()=>ze("itinerary").close();for(let[n,e]of[["circuit",0],["lenin",ga[2][0]],["gum",ga[5][0]],["marx",ga[8][0]+40],["homeRoute",ga[13][0]],["oldTrip",0]])ze(n).onclick=()=>{ze("itinerary").close(),Rp(n!=="oldTrip",e)};var Jc=Ps(!1);Jc.repeat.set(1.6,82);var Yf=new Qt(6.6,1,1,440),Ix=Yf.attributes.position;for(let n=0;n<=440;n++){let e=(232+(Ca-232)*n/440)/Ca,t=Ds.getPointAt(e),i=Ds.getTangentAt(e);for(let s=0;s<2;s++){let r=(s-.5)*6.6;Ix.setXYZ(2*n+s,t.x-r*i.z,-.025,t.z+r*i.x)}}Yf.computeVertexNormals();Jc.colorSpace=Kt;Jc.anisotropy=4;var Lp=new yt(Yf,new Zt({map:Jc,side:jt,color:15982532}));Lp.receiveShadow=!0;en.add(Lp);var Dp=new Zr(128,{generateMipmaps:!0,minFilter:Pi}),_a=new Yr(.5,490,Dp);_a.position.set(-8.9,5,-72);var Lx=()=>{qf.update(0,_a.position,!1);let n=Cs.position.clone(),e=[...Aa,...Cp,ur],t=e.map(i=>i.visible);_a.position.set(0,4,-72),Cs.position.copy(_a.position),e.forEach(i=>i.visible=!1),_a.update(Ti,en),e.forEach((i,s)=>i.visible=t[s]),ur.material.envMap=Dp.texture,ur.material.reflectivity=.58,ur.material.combine=zl,ur.material.needsUpdate=!0,Cs.position.copy(n)},dn=0,ht=0,Dt=0,rn=0,lp=0,uo=0,Yn=!0,Et=0,St=.135,sn=null,Tn={},If=ze("hud"),Ze=If.getContext("2d"),Dn,an;onresize=()=>{let n=innerWidth,e=innerHeight;ot.aspect=n/e,ot.fov=n<e?73:Math.max(46,Math.min(60,94/ot.aspect)),ot.updateProjectionMatrix(),Ti.setSize(n,e,!1),Dn=If.width=n*1.5,an=If.height=e*1.5,Yn=!0};onresize();function xo(){Ia=null,zn=!1,(zc!==1||ot.zoom!==1)&&(zc=ot.zoom=1,ot.updateProjectionMatrix())}function Us(){je=null,li=null,_o=1,br=-100,Xt&&Xt.leave(),Vc(),Pt=0,Yt=.135,xn(),xo(),dn=ht=Dt=rn=uo=Et=0,St=.135,Yn=!0}ze("again").onclick=Us;ze("front").onclick=()=>{dn=_i(dn,-2.72,2.72),zt&&(xn(),Vc(),dn=Dt=rn=0,Pt=0,Yt=.135),xo(),Et=0,St=.135,Yn=!0};var Gi=ze("stick"),Up=ze("knob"),Lf=ze("tether"),_i=kn.clamp,fn=null,wr=0,Mo=0;function Np(n){if(!fn||n&&n.pointerId!==fn.id)return;let e=fn.id;fn=null,wr=Mo=0,Gi.classList.remove("moving"),Up.style.transform="",Lf.style.transform="",Gi.hasPointerCapture(e)&&Gi.releasePointerCapture(e),Yn=!0}Gi.onpointerdown=n=>{fn||n.button!==0||(n.preventDefault(),Gi.setPointerCapture(n.pointerId),fn={id:n.pointerId,x:n.clientX,y:n.clientY,reach:_i(innerHeight*.12,66,98)},innerHeight<=500&&(fn.reach=61),Gi.classList.add("moving"))};Gi.onpointermove=n=>{if(!fn||n.pointerId!==fn.id)return;let e=_i(n.clientX-fn.x,-66,66),t=_i(fn.y-n.clientY,Xt||je?-fn.reach:0,fn.reach);wr=Math.sign(t)*Math.max(0,Math.abs(t)-5)/(fn.reach-5);let i=Math.max(0,Math.abs(e)-7)/59;Mo=Math.sign(e)*i*(.55+.45*i),Up.style.transform="translate("+e+"px,"+-t+"px)";let s=Math.hypot(e,t);Lf.style.height=s+6+"px",Lf.style.transform="translate("+e/2+"px,"+(-t/2-s/2)+"px) rotate("+Math.atan2(e,t)+"rad)",Yn=!0};Gi.onpointerup=Gi.onpointercancel=Gi.onlostpointercapture=Np;function xn(){Np(),Tn={},sn=null}onkeydown=onkeyup=n=>{let e={KeyW:"Up",KeyS:"Down",KeyA:"Left",KeyD:"Right"}[n.code]||n.code.replace("Arrow","");if(!(ze("album").open||ze("itinerary").open||ze("book").open)){if(Xt&&n.code==="Escape"&&n.type==="keydown"){Xt.escape();return}n.code==="KeyR"&&n.type==="keydown"&&Us(),["Up","Down","Left","Right"].includes(e)&&(n.preventDefault(),document.body.classList.contains("quiet")||(Tn[e]=n.type==="keydown"?1:0))}};onblur=xn;addEventListener("resize",xn);document.addEventListener("visibilitychange",()=>{document.hidden&&(xn(),Dt=rn=0)});fs.onpointerdown=n=>{sn||n.button!==0||(fs.setPointerCapture(n.pointerId),sn={id:n.pointerId,x:n.clientX,y:n.clientY,yaw:Et,pitch:St,moved:!1})};fs.onpointerup=n=>{if(!(!sn||sn.id!==n.pointerId)&&!fn&&!sn.moved&&Math.hypot(sn.x-n.clientX,sn.y-n.clientY)<6){if(Xt){if(Xt===hs&&dp(n.clientX,n.clientY,hs.view))return;Xt.tap(n.clientX,n.clientY);return}if(!document.body.classList.contains("quiet")&&(dp(n.clientX,n.clientY,ot)||Kx(n.clientX,n.clientY)))return;if(!ze("portal").hidden&&!document.body.classList.contains("quiet")){let t=new ss;t.setFromCamera({x:n.clientX/innerWidth*2-1,y:1-n.clientY/innerHeight*2},ot);let i=t.ray.intersectPlane(new Qn(new H(0,0,1),-57),new H);if(i&&Math.abs(i.x+68)<2.6&&i.y>-.5&&i.y<5){ze("portal").click();return}}if(!ze("enter").hidden&&!document.body.classList.contains("quiet")){let t=new ss;t.setFromCamera({x:n.clientX/innerWidth*2-1,y:1-n.clientY/innerHeight*2},ot);let i=t.ray.intersectPlane(new Qn(new H(1,0,0),-5.45),new H);if(i&&Math.abs(i.z+Ea)<1.54&&i.y>0&&i.y<4.2){ze("enter").click();return}}document.body.classList.toggle("quiet")&&(xn(),Dt=rn=0)}};fs.onlostpointercapture=n=>{sn&&sn.id===n.pointerId&&(Pt=Et,Yt=St,sn=null)};fs.onpointermove=n=>{if(!sn||sn.id!==n.pointerId)return;let e=n.clientX-sn.x,t=n.clientY-sn.y;!sn.moved&&Math.hypot(e,t)<6||(sn.moved=!0,Et=sn.yaw+e*3/innerWidth,St=_i(sn.pitch+t*2/innerHeight,-.8,Xt&&Xt===Sa?1.55:1.2),Yn=!0)};function Dx(){let n=Math.min(Dn,an*1.2);Ze.save(),Ze.translate(Dn/2+Math.sin(Pt)*n,an-Math.max(an*.145,Math.min(155*1.5,an*.25))),Ze.scale(n,n),Ze.rotate(zt?0:rn*.115);function e(t,i,...s){Ze.beginPath();for(let r of s)Ze.lineTo(...r);Ze.lineJoin=Ze.lineCap="round",Ze.strokeStyle=t,Ze.lineWidth=i,Ze.stroke()}for(let t of[-1,1]){e("#182729",.005,[0,.085],[t*.135,-.12],[t*.23,-.087]);let i=[[0,.015],[t*.12,.009],[t*.2,-.05],[t*.34,-.03]];e("#182729",.029,...i),e(We.bike==="speed"?"#e55438":We.coat?"#449a99":"#819299",.012,...i),e("#273332",.048,i[2],i[3]),e("#e49d56",.009,[t*.214,-.049],[t*.224,-.047])}e("#1e3034",.044,[0,0],[0,.22]),Ze.fillStyle="#14232a",Ze.fillRect(-.05,-.039,.1,.086),Ze.fillStyle="#d2ebad",Ze.fillRect(-.041,-.03,.082,.064),Ze.fillStyle="#172929",Ze.font="bold 0.04px monospace",Ze.textAlign="center",Ze.fillText(Math.round(Dt*3.6),0,.017),Ze.restore()}var hs=null,Xt=null,Sa=null;function cn(n,e){let t=ze(n);t.addEventListener("touchend",s=>s.preventDefault(),{passive:!1});let i=null;t.onpointerdown=s=>{s.pointerType==="touch"&&(i=s.pointerId)},t.onpointercancel=()=>{i=null},t.onpointerup=s=>{s.pointerId===i&&(i=null,t.contains(document.elementFromPoint(s.clientX,s.clientY))&&e())},t.onclick=e}cn("mary",()=>{Us(),zn=!0,ht=303;let n=hn.getPointAt(ht/qn),e=hn.getTangentAt(ht/qn);Pt=Et=Math.atan2(n.x+68,n.z-55)-Math.atan2(-e.x,-e.z),St=Yt=.352});cn("portal",()=>{Sa||(Sa=Ux()),Sa.enter()});var gr=[...ze("album").querySelectorAll("img")],pr=0;function Zf(n){pr=(n+gr.length)%gr.length,gr.forEach((t,i)=>t.hidden=i!==pr),ze("label").textContent=gr[pr].alt+"   \xB7   "+(pr+1)+" / 3";let e="https://commons.wikimedia.org/wiki/File:Jezuici_w_Mi\u0144sku_wn\u0119trze"+["","_o\u0142tarz","_kopula"][pr]+".jpg";ze("credit").innerHTML='<a href="'+e+'" target="_blank" rel="noopener">Konarski</a> \xB7 <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a><br>\u0412 3D \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u044B \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u044B \u0444\u043E\u0442\u043E'}cn("prevPic",()=>Zf(pr-1));cn("nextPic",()=>Zf(pr+1));cn("closeAlbum",()=>ze("album").close());function Ux(){let n=new Ys,e=new yn(63,1,.042,80);Nx(n);let t=new vi;n.add(t),t.position.set(-.33,1.36,9.82);let i=new yt(new Ut(.055,.064,.28,16),new vn({color:16772528})),s=new yt(new bn(.038,10,8),new vn({color:16757277}));s.position.y=.21,t.add(i,s);let r=new yt(new Ut(.1,.2,1,12),new Zt({color:9921334}));r.position.y=-.57,t.add(r);let o,a,l,c,f,h,u,d;function m(I,M,C,F,R){xn(),o=M,a=C,l=u=d=0,c=!1,f=I,Pt=Et=F,St=Yt=R,ze("caption").textContent=I,ze("sit").textContent="\u0421\u0435\u0441\u0442\u044C \u043D\u0430 \u0441\u043A\u0430\u043C\u044C\u044E",ze("stick").hidden=!1}function y(){je=null,li=null,h=[Et,St],Xt=Sa,document.body.className="inside church",Dt=rn=0,Ze.clearRect(0,0,Dn,an),m("\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u043D\u0435\u0444",0,11.58,0,.207)}function g(){xn(),Xt=null,document.body.className="",ze("stick").hidden=!1,[Pt,Yt]=[Et,St]=h,Yn=!0}cn("exitChurch",g),cn("altarView",()=>m("\u0410\u043B\u0442\u0430\u0440\u044C",-.55,-6.24,-.045,.334)),cn("vaultView",()=>m("\u0421\u0432\u043E\u0434\u044B",0,2.62,0,1.363)),cn("pipes",()=>m("\u041E\u0440\u0433\u0430\u043D",-2.85,-3.38,Math.PI+.199,.393)),cn("photos",()=>{xn(),Zf(f==="\u0410\u043B\u0442\u0430\u0440\u044C"?1:f==="\u0421\u0432\u043E\u0434\u044B"?2:0),ze("album").showModal()});function p(I,M){if(c){m("\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u043D\u0435\u0444",Math.sign(o)*.84,a,0,.172);return}let C=I<0?-1:1,F=_i(Math.round((M+4.9)/1.42),0,9);m("\u041D\u0430 \u0441\u043A\u0430\u043C\u044C\u0435",C*2.21,-4.9+F*1.42-.16,C*.169,.158),c=!0,ze("sit").textContent="\u0412\u0441\u0442\u0430\u0442\u044C",ze("stick").hidden=!0}cn("sit",()=>p(o,a));function w(I,M){let C=new ss;C.setFromCamera({x:I/innerWidth*2-1,y:1-M/innerHeight*2},e);let F=C.ray.intersectPlane(new Qn(vo,-.57),new H);if(document.body.classList.contains("quiet")){document.body.classList.remove("quiet");return}F&&Math.abs(F.x)>1.22&&Math.abs(F.x)<4.39&&F.z>-5.54&&F.z<8.6?p(F.x,F.z):F&&F.z>13.8&&Math.abs(F.x)<1.62?g():(xn(),document.body.classList.add("quiet"))}function x(I,M){let C=Math.abs(I);return!(C>8.49||M<-9.44||M>13.56||C>1.08&&C<4.56&&M>-5.58&&M<8.63||C>4.25&&C<5.95&&Math.abs(M-6*Math.round(M/6))<1.09)}function _(I,M){if((e.aspect!==ot.aspect||e.fov===63)&&(e.aspect=ot.aspect,e.fov=ot.aspect<1?83:68,e.updateProjectionMatrix()),!c&&!ze("album").open){let C=fn?Mo:(Tn.Right||0)-(Tn.Left||0),F=fn?wr:(Tn.Up||0)-(Tn.Down||0),R=3.26/Math.max(1,Math.hypot(C,F)),S=Math.sin(Et),k=Math.cos(Et),ee=1-Math.exp(-15*M);u+=(R*(C*k-F*S)-u)*ee,d+=(R*(-C*S-F*k)-d)*ee,x(o+u*M,a)&&(o+=u*M),x(o,a+d*M)&&(a+=d*M),l+=Math.hypot(u,d)*M*3.7,(C||F)&&(ze("caption").textContent=f=a<-6?"\u0423 \u0430\u043B\u0442\u0430\u0440\u044F":Math.abs(o)>5?"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043D\u0435\u0444":"\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u043D\u0435\u0444")}t.visible=Ft("candle"),s.scale.y=1.8+.4*Math.sin(.012*I),e.position.set(o,c?1.16:1.59+.009*Math.sin(l),a),e.rotation.set(St,Et,0,"YXZ"),e.updateMatrixWorld(),Ti.render(n,e)}return{enter:y,leave:g,draw:_,tap:w,escape(){c?p():g()}}}function Nx(n){let e=[],t=[],i=[],{shape:s,B:r,O:o,C:a,segment:l,shade:c,paint:f,panel:h}=Fp(n,e,t,i),u="#fff5e1",d="#e4d3bf",m="#e9b7a7",y="#f8e6d6",g="#d69b41",p="#985f29",w="#fff5d9",x="#824322",_="#4c2519",I="#332625",M=Math.PI,C=[-1,1],F=new pt(1.85,1.68,1.54),R=(A,O)=>{let z=new yt(A,O);return n.add(z),z},S=gr.map(A=>{let O=new Rn(A);return O.colorSpace=Kt,O.anisotropy=4,A.complete?O.needsUpdate=!0:A.addEventListener("load",()=>O.needsUpdate=!0,{once:!0}),O});function k(A,O,z,Q,X){let E=S[A].clone();return E.offset.set(O,1-z-X),E.repeat.set(Q,X),gr[A].complete||gr[A].addEventListener("load",()=>E.needsUpdate=!0,{once:!0}),E}function ee(A,O,z,Q,X,E,T=!1){s(new pi(Q,X,7,32,M),E,A,O,z,1,1,1,0,T?M/2:0)}function j(A,O,z,Q,X){for(let[E,T,v,D]of[[0,0,.26,d],[.17,.12,.11,u],[.28,.18,.061,g],[.47,.28,.28,u],[.68,.44,.143,y],[.81,.54,.099,u]])r(D,A,O+E,z,Q+T,v,X+T)}let Z=81,he=()=>(Z=Z*16807%2147483647,Z/2147483647),re=f(1024,2048,(A,O,z)=>{A.fillStyle="#968474",A.fillRect(0,0,O,z);for(let X=0;X<32;X++)for(let E=0;E<64;E++)A.fillStyle="hsl(32,32%,"+(71+he()*7)+"%)",A.fillRect(X*32,E*32,31.4,31.4);for(let X=0;X<68e3;X++)A.fillStyle=he()>.5?"#53362a21":"#fff5da51",A.fillRect(O*he(),z*he(),he()*3,1+he()*1.6);for(let X of C)for(let E of[1.18,4.66,8.52]){let T=O/2+X*E*O/18;A.fillStyle="#52463b",A.fillRect(T-6,0,12,z),A.fillStyle="#eedab6",A.fillRect(T-1,0,2,z)}let Q=A.createLinearGradient(0,0,O,0);for(let[X,E]of[[0,"#2b191290"],[.16,"#46372712"],[.25,"#311c1460"],[.5,"#fff3d329"],[.75,"#311c145a"],[1,"#3125197a"]])Q.addColorStop(X,E);A.fillStyle=Q,A.fillRect(0,0,O,z);for(let X=0;X<5;X++){A.save(),A.translate(335,323+346*X),A.transform(1,-.33,0,1,0,0);let E=A.createLinearGradient(-260,0,340,0);E.addColorStop(0,"#fffcdf14"),E.addColorStop(.52,"#fffad5b0"),E.addColorStop(1,"#fff4c400"),A.fillStyle=E;for(let T=0;T<4;T++)for(let v=0;v<4;v++)A.fillRect(-252+v*150,T*36,146,33);A.restore()}});h(re,0,0,-2,18,32,0,-M/2),r(m,0,7.7,-18,18,15.4,.35),r(y,0,7.7,14,18,15.4,.36),r(u,0,11,-16,18,.38,4);for(let A of C)r(y,A*7,9.52,-2,4,2.6,32);let ve=k(2,.031,.03,.944,.86),le=[k(1,.324,.302,.434,.157),k(1,.238,.03,.583,.223),ve,k(0,.304,.002,.429,.124),k(0,.315,.43,.413,.092)];for(let A of[-12,-6,0,6,12]){let O=new Qt(1,1,48,24),z=O.attributes.position;for(let Q=0;Q<z.count;Q++){let X=z.getX(Q)*M,E=6*z.getY(Q),T=5.1*Math.sin(X),v=A===0?Math.max(0,1-(T*T+E*E)/8.94)**2:0;z.setXYZ(Q,T,10.48+4.05*Math.cos(X)+1.92*v,A+E),A===0&&O.attributes.uv.setX(Q,_i(.5+T/8.34,.006,.994))}O.computeVertexNormals(),R(O,new vn({map:le[A/6+2],side:jt,color:A===0?new pt(1.14,1.14,1.1):new pt(2.9,2.85,2.73)}));for(let Q of[4.98,5.11])s(new pi(Q,.133,8,40,M),Q>5?g:u,0,10.48,A-3,1,.802,1)}for(let A of[-15,13.77])r(y,0,12.59,A,10.28,4.1,.26);function fe(A,O,z,Q,X,E){let T=!!E;function v(D,V,U,J,te,K){T?r(D,A-E*J,U,z+V,.094,K,te):r(D,A+V,U,z+J,te,K,.094)}v(w,0,O+X/2,.05,Q,X),s(new Ut(Q/2,Q/2,.095,32),w,A-(E||0)*.05,O+X,z+(E?0:.05),1,1,1,M/2,E?M/2:0),ee(A,O+X,z,Q/2+.07,.145,u,T);for(let D=-3;D<=3;D++){let V=Q*D/6,U=X+Math.sqrt(Math.max(0,Q*Q/4-V*V));v(I,V,O+U/2,.126,D%3?.025:.069,U)}for(let D=0;D<=4;D++)v(I,0,O+X*D/4,.131,Q,.052);v(u,0,O,.17,Q+.48,.18)}function Se(A,O,z){for(let Q=-3;Q<=3;Q++){let X=Q*.155;o(Q%2?g:p,A+X,O,z,.093,.26,.122,0,0,-Q*.16),o(g,A+X,O+.213,z+.062,.072,.078,.074)}}for(let A of C){r(m,A*9,4.4,-2,.26,8.9,32),r(d,A*7,8.4,-2,4,.52,32),r(d,A*5.23,9.43,-2,.49,3.4,32),j(A*5.1,7.46,-2,.77,31.69),r("#a98c71",A*8.78,.5,-2,.21,1,32);for(let O of[-12,-6,0,6,12]){let z=5.11*A;r(y,z,3.9,O,1.32,7.8,1.47),c(z,O,3.59,3.63);for(let Q of[-.48,.48])r(u,A*4.41,3.97,O+Q,.22,6.62,.22),r(g,A*4.29,7.08,O+Q,.18,.4,.34);r(m,A*4.41,3.82,O,.12,5.6,.66),r(u,A*4.39,3.82,O,.17,5.46,.56),r(m,A*4.348,3.82,O,.12,5.31,.51),j(z,7.37,O,1.53,1.8),r(d,z,.32,O,1.62,.64,1.74);for(let Q of C){Se(z,7.04,O+Q*.77);for(let X=-2;X<=2;X++)o(g,A*4.26,7.1,O+X*.197,.103,.24,.119,X*.24)}r(y,A*8.7,4,O,.47,8.02,1.42),r(m,A*8.41,3.6,O,.114,5.86,.89);for(let Q of[-1,1])o(w,A*4.03,2.91,O+Q*.158,.074,.159,.074);l(g,A*4.28,2.48,O,A*4.04,2.79,O,.048)}for(let O of[-15,-9,-3,3,9]){let z=new Qt(1,1,32,1),Q=z.attributes.position;for(let X=0;X<Q.count;X++){let E=2*Q.getX(X);Q.setXYZ(X,A*4.56,Q.getY(X)>0?7.63:4.77+2.36*Math.sqrt(1-E*E),O+2.36*E)}z.computeVertexNormals(),R(z,new Zt({color:m,side:jt}));for(let[X,E,T]of[[2.31,.19,u],[2.54,.063,d],[2.64,.073,u]])ee(A*4.57,4.77,O,X,E,T,!0);for(let X of C)r(u,A*4.78,2.43,O+X*2.28,.72,4.9,.22);fe(8.81*A,4.69,O,3.22,1.4,A),fe(4.92*A,8.55,O,2.51,1.13,A);for(let X=-8;X<=8;X++)r(I,A*4.51,8.59,O+X*.29,.045,.58,.038);r(I,A*4.51,8.9,O,.058,.053,5.03),r(_,A*8.77,1.34,O,.18,2.68,1.83);for(let X of C)r(x,A*8.59,1.33,O+X*.435,.19,2.39,.74);ee(A*8.65,2.36,O,.96,.132,_,!0)}}for(let A of C)for(let O=0;O<10;O++){let z=-4.9+O*1.42,Q=A*2.817;c(Q,z,4.65,1.86),r(x,Q,.478,z,3.012,.105,.43),r(_,Q,.708,z+.229,2.94,.57,.092,.143),r(x,Q,.996,z+.269,3.011,.074,.137),r("#ad632e",Q,1.026,z+.27,3.02,.032,.138),r(x,Q,.163,z+.559,2.98,.077,.177);for(let X=-2;X<=2;X++){let E=Q+X*.55;r("#673620",E,.726,z+.306,.488,.378,.035,.143),r(_,E,.726,z+.329,.409,.292,.032,.143)}r(p,Q,.945,z+.316,2.873,.016,.045),r(x,Q,.636,z+.391,2.622,.05,.161);for(let X=0;X<(O%3===2?2:1);X++){let E=Q+A*(X*.57-.383),T=O%2?"#56202c":"#213a37";r(T,E,.781,z+.374,.178,.258,.034,.191),r("#e9d9ad",E,.778,z+.404,.171,.249,.022,.191),r(T,E,.78,z+.424,.177,.256,.018,.191),r(g,E,.804,z+.445,.01,.076,.01,.191),r(g,E,.815,z+.446,.046,.009,.01)}for(let X of C){let E=Q+X*1.42;r(_,E,.227,z,.154,.45,.53),r(x,E,.093,z+.066,.198,.166,.84),r(x,E,.69,z+.09,.15,.59,.356,.29),o(x,E,.876,z+.192,.092,.178,.176),o(_,E,.596,z-.098,.099,.113,.143),o(p,E,.882,z+.199,.101,.079,.078)}}for(let A=0;A<5;A++)r(d,0,.09+A*.151,-14.12-A*.236,12,.18,8.12-A*.472),r("#95332e",0,.104+A*.151,-14.09-A*.236,2.61,.182,8.21-A*.472);for(let A of C){for(let z=0;z<2;z++){let Q=A*(2.18+z*1.48),X=-16.81+z*1.44;r(y,Q,1.55,X,1.34,1.64,1.38),a("#c9b3a1",Q,5.42,X,.461,6.52);for(let E of[2.34,2.5,8.21,8.43])a(g,Q,E,X,.56,.13);Se(Q,8.66,X+.302),j(Q,9.05,X,1.38,1.44)}let O=2.91*A;r(u,O,1.76,-15.29,1.47,1.99,1.28),s(new Ut(.269,.496,1.78,11),"#503329",O,3.66,-15.21,1,1,1),o("#81553b",O,4.656,-15.159,.173,.237,.167),o("#39281f",O,4.741,-15.219,.192,.206,.196),o("#81553b",O-A*.036,4.639,-14.995,.035,.064,.042),o("#4c2f20",O,4.498,-15.042,.121,.108,.078);for(let z of C)o("#31211b",O+z*.072-A*.036,4.682,-15.004,.033,.012,.021);for(let z=0;z<9;z++)o("#593b29",O+.159*Math.cos(z*.77),4.754+.03*Math.cos(z*3),-15.2+.164*Math.sin(z*.77),.056,.084,.054);for(let z=0;z<5;z++)l("#865637",O-.282+z*.04,4.36-z*.086,-14.981,O+.302,3.934-z*.078,-15.042,.02);for(let z=-3;z<=3;z++){let Q=z*.35;l(z%2?"#734529":"#3d2820",O+.49*Math.sin(Q),2.867,-15.21+.498*Math.cos(Q),O+.33*Math.sin(Q+.21),3.874,-15.21+.35*Math.cos(Q+.21),.041)}A===1?(l(p,O+.44,2.82,-14.976,O+.44,4.86,-14.976,.028),o(g,O+.44,4.94,-14.976,.063,.085,.063)):(r("#412419",O-.24,4.06,-14.79,.317,.441,.105,0,0,-.17),r(g,O-.24,4.06,-14.718,.179,.022,.025,0,0,-.17)),o("#58332a",O,4.28,-15.21,.39,.221,.32),l("#412823",O+.288,4.23,-15.18,O+.349,3.89,-14.89,.12),l("#59372b",O+.349,3.89,-14.89,O+.094,4.04,-14.75,.095),o("#926449",O+.088,4.025,-14.76,.09,.099,.085);for(let z=-2;z<=2;z++)l("#5d3d2c",O+.138*z,2.85,-14.871,O+.067*z,3.79,-14.928,.049);r("#45291e",O,2.82,-15.21,1.01,.14,.89),l("#503329",O-.23,4.32,-15.17,O+.19,3.89,-14.97,.136)}fe(0,8.11,-14.76,2.08,2.06,0);let He=k(1,.496,.714,.126,.205);h(He,0,5.66,-16.43,2.74,5.13,0,0,!0).material.color.setRGB(3.65,3.45,3.14);for(let A of C)r(g,A*1.413,5.67,-16.45,.11,5.39,.19);for(let A of[3.04,8.28])r(g,0,A,-16.45,2.92,.15,.19);ee(0,8.28,-16.45,1.4,.091,g),r(u,0,1.84,-15.47,4.62,1.96,1.144),j(0,2.45,-15.47,4.81,1.27),r(p,0,2.17,-14.84,1.09,1.84,.39),r("#8e2321",0,2.25,-14.6,.77,1.31,.14),r(u,0,1.25,-12.83,3,.98,1.01),r(g,0,1.68,-12.83,3.31,.094,1.14),r("#fffef5",0,1.78,-12.83,3.48,.124,1.25);for(let[A,O,z,Q]of[[0,1.24,.087,.694],[0,1.37,.439,.079]])r(g,A,O,-12.29,z,Q,.094);for(let A of C)for(let O=0;O<4;O++){let z=A*(1.96+O*.36);a(g,z,1.45,-12.62,.036,1.33),a(u,z,2.26,-12.62,.06,.4),o(w,z,2.53,-12.62,.04,.091,.039)}let Ke=f(2048,112,(A,O,z)=>{let Q=A.createLinearGradient(0,0,0,z);for(let[X,E]of[[0,"#72533d"],[.12,"#ead9ba"],[.5,"#fff0d6"],[.91,"#cfb392"],[1,"#533e2e"]])Q.addColorStop(X,E);A.fillStyle=Q,A.fillRect(0,0,O,z),A.fillStyle="#533529",A.textAlign="center",A.font="55px Georgia,serif",A.fillText("NON NOBIS DOMINE NON NOBIS SED NOMINI TUO DA GLORIAM",1024,75,1970)});function Re(A,O){let z=new Qt(1,1,72,1),Q=z.attributes.position;for(let X=0;X<Q.count;X++){let E=M*(.5-Q.getX(X)),T=4.72+Q.getY(X)*.637;Q.setXYZ(X,T*Math.cos(E),10.47+.802*T*Math.sin(E),A)}z.computeVertexNormals(),R(z,new Zt({map:O,side:jt}))}Re(-8.91,Ke);let ce=f(1024,128,(A,O,z)=>{A.fillStyle="#ae6751",A.fillRect(0,0,O,z);for(let Q of[6,121])A.fillStyle="#fbe4ba",A.fillRect(0,Q,O,5);for(let Q=0;Q<16;Q++){A.save(),A.translate(Q*64+32,64),A.strokeStyle="#efd4ad",A.lineWidth=5,A.stroke(new Path2D("M-32 0L0 -38 32 0 0 38Z"));for(let X=0;X<4;X++)A.rotate(M/2),A.fillStyle="#ffecbe",A.beginPath(),A.ellipse(0,11,4,9,0,0,2*M),A.fill();A.restore()}});for(let A of[-3,3,9])Re(A+.12,ce),Re(A-.12,ce);let Pe=f(160,1024,(A,O,z)=>{A.fillStyle="#eec4ad",A.fillRect(0,0,O,z),A.strokeStyle="#bf855f",A.lineWidth=4,A.strokeRect(9,8,O-18,z-16);for(let Q of[0,1]){A.save(),Q&&(A.translate(160,1024),A.rotate(M));for(let X of C){A.save(),A.translate(80,27),A.scale(X,1),A.strokeStyle="#fff0cd",A.lineWidth=6,A.stroke(new Path2D("M0 158 Q0 81 33 76 C83 67 36 13 25 42 Q23 58 41 54 M0 0 Q21 24 0 44"));for(let E=0;E<7;E++)A.fillStyle=E%2?"#c48454":"#fae7c4",A.beginPath(),A.ellipse(16,139+E*33,9,21,.77,0,2*M),A.fill();A.restore()}A.restore()}});for(let A of C){for(let O of[-12,-6,0,6,12]){h(Pe,4.274*A,3.88,O,.499,5.24,-A*M/2),r(g,A*4.257,2.49,O,.098,.417,.198);for(let z of C)l(p,A*4.27,2.43,O,A*4.04,2.7,O+z*.158,.029),a(g,A*4.03,2.771,O+z*.158,.108,.051)}for(let O of[-9,-3,3,9]){for(let z of C){let Q=O+z*1.71;if(O===-9&&z===1){r(p,A*8.728,2.51,Q,.17,1.66,.961),r(g,A*8.624,2.51,Q,.063,1.59,.882),r(u,A*8.588,2.51,Q,.041,1.52,.804);let X=k(1,z*A>0?.366:.691,.812,.063,.139);h(X,8.552*A,2.51,Q,.729,1.442,-A*M/2,0,!0).material.color.setRGB(2.2,2.03,1.74)}else if(z*A>0){let X=O===3?g:_;r(X,A*8.692,2.618,Q,.108,1.035,.099),r(X,A*8.686,2.84,Q,.123,.096,.731),o(g,A*8.598,2.84,Q,.047,.113,.113)}else r(d,8.7*A,2.65,Q,.196,1.86,.927),r(y,8.572*A,2.65,Q,.098,1.72,.831),h(Pe,8.494*A,2.65,Q,.627,1.61,-A*M/2);for(let X of[.88,1.84])r("#542d21",A*8.477,X,O+z*.438,.073,.838,.53),r("#924628",A*8.42,X,O+z*.438,.05,.693,.433);o(g,8.337*A,1.34,O+z*.16,.068,.075,.067)}for(let z=-4;z<=4;z++){let Q=O+z*.581;s(new pi(.157,.018,4,12),I,A*4.5,8.59,Q,1.46,1.29,1,0,M/2)}}}for(let A of C){for(let O=0;O<3;O++){let z=A*(1.42+O*.078);r(O===1?p:g,z,5.632,-16.32,.066,5.483,.133)}for(let O of[3.12,8.16])for(let z=0;z<4;z++)o(g,A*(1.51+z*.084),O,-16.145,.072,.21,.077,0,0,A*.63);for(let O=0;O<2;O++){let z=A*(2.18+O*1.48),Q=-16.81+O*1.44;for(let X of[2.69,8.04])for(let E=0;E<3;E++)a(E===1?u:g,z,X+E*.053,Q,.48+E*.018,.041);for(let X=0;X<9;X++){let E=M*(X-4)/9;o(g,z+.52*Math.sin(E),8.57,Q+.52*Math.cos(E),.104,.211,.101,0,E,.34)}}r(d,A*2.92,1.67,-14.624,1.214,1.682,.122),r(m,A*2.92,1.67,-14.546,1.056,1.567,.07),r(u,A*2.92,1.67,-14.493,.974,1.45,.054),o(g,A*2.92,1.89,-14.39,.298,.32,.089);for(let O=0;O<10;O++)o(p,A*2.92+.23*Math.sin(O*.628),1.89+.23*Math.cos(O*.628),-14.32,.04,.074,.026,0,0,-O*.628);r(g,A*1.123,1.239,-12.294,.23,.813,.12);for(let O=-1;O<2;O++)r(p,A*1.123+O*.058,1.239,-12.201,.027,.717,.032)}for(let A=0;A<30;A++){let O=A*2*M/30,z=A%2?.36:.51;l(g,.158*Math.cos(O),8.753+.158*Math.sin(O),-16.028,z*Math.cos(O),8.753+z*Math.sin(O),-16.026,.017)}o(p,0,8.753,-16.015,.265,.265,.091),o(w,0,8.753,-15.96,.201,.201,.08);let Qe=f(768,384,(A,O,z)=>{A.fillStyle="#782432",A.fillRect(0,0,O,z);for(let Q=0;Q<O;Q+=48)for(let X=0;X<z;X+=48){A.save(),A.translate(Q,X);for(let E=0;E<4;E++)A.rotate(M/2),A.fillStyle="#963948",A.beginPath(),A.ellipse(0,13,4,9,.41,0,2*M),A.fill();A.restore()}A.strokeStyle="#e4b764",A.lineWidth=7,A.strokeRect(10,10,O-20,z-20),A.lineWidth=3,A.strokeRect(26,26,O-52,z-52);for(let Q=0;Q<36;Q++){let X=2*M*Q/36,E=Q%2?107:141;A.beginPath(),A.moveTo(384+71*Math.cos(X),192+71*Math.sin(X)),A.lineTo(384+E*Math.cos(X),192+E*Math.sin(X)),A.stroke()}for(let Q of[110,658]){A.lineWidth=4,A.beginPath(),A.arc(Q,192,46,0,M*2),A.stroke();for(let X=0;X<8;X++)A.fillStyle="#eac379",A.beginPath(),A.ellipse(Q+21*Math.sin(X*M/4),192+21*Math.cos(X*M/4),6,15,-X*M/4,0,2*M),A.fill()}});h(Qe,0,1.23,-12.302,1.81,.781);for(let A=-22;A<=22;A++)r(g,A*.074,1.636,-12.172,.032,.112,.023);for(let A of[1.4,2.84,2.93])r(g,0,A,-14.487,1.28,.072,.212);r(g,0,2.25,-14.473,.041,.514,.069),r(g,0,2.32,-14.475,.315,.056,.071);for(let A of C)for(let O=0;O<4;O++){let z=A*(1.96+O*.36);a(p,z,.854,-12.62,.162,.16),a(g,z,1.994,-12.62,.126,.062);for(let Q of[1.03,1.74])o(g,z,Q,-12.62,.079,.102,.079)}for(let A of C){let O=2.098*A,z=-11.48;c(O,z,1.48,1.31,.791),a(p,O,.901,z,.247,.091),s(new Ut(.259,.114,.52,18),g,O,1.183,z,1,1,1),a(p,O,1.462,z,.291,.083);for(let Q=0;Q<27;Q++){let X=Q*2.4,E=.12+.48*Math.sqrt(Q/27),T=O+E*Math.sin(X),v=z+E*Math.cos(X),D=1.97-E*.72+he()*.181;l("#4b5b38",O,1.352,z,T,D,v,.013),o(Q%2?"#61723c":"#34452f",T,D-.137,v,.059,.189,.042,.54,X,-.81);let V=Q%5===0?"#ac3641":Q%3?"#fff3d7":"#e5bc9e";o(V,T,D,v,.092,.071,.091),o(u,T+.04,D+.033,v+.034,.059,.051,.049)}}r(_,0,1.91,13.65,3.54,3.91,.26);for(let A of[-1,1])for(let O of[1.01,2.79])r(x,.86*A,O,13.42,1.58,1.58,.23);r(y,0,4.56,12.39,9.55,1.37,3.31),j(0,4.39,12.37,9.74,3.35);for(let A=-4;A<=4;A++){let O=A*1,z=11.58+Math.abs(A)%2*.529,Q=[6.69,5.48,4.29,3.29,5.19][Math.abs(A)];r(_,O,5.39+Q/2,z,1.06,Q,.92);for(let X=-2;X<=2;X++){let E=Q-.28-Math.abs(X)*.17,T=O+X*.184;a("#bcbaba",T,5.42+E/2,z-.49,.089,E),r("#e8e6e0",T-.037,5.42+E/2,z-.572,.011,E,.013),r(I,T,6.16+.047*X*X,z-.575,.106,.125,.025),a(p,T,5.398+E,z-.49,.092,.12),a(g,O+X*.184,6.03+.047*X*X,z-.49,.096,.109)}for(let X of[5.46,5.39+Q])r(u,O,X,z-.38,1.14,.205,1.03),r(g,O,X-.141,z-.38,1.11,.076,1);Se(O,4.26,10.71),Se(O,4.99+Q,z-.63)}let Oe=f(128,128,A=>{let O=A.createRadialGradient(64,64,0,64,64,64);O.addColorStop(0,"#fff8cb"),O.addColorStop(.144,"#ffd1728c"),O.addColorStop(1,"#e6992200"),A.fillStyle=O,A.fillRect(0,0,128,128)}),$e=[];for(let A of[-9,0,6.47]){a(p,0,11.026,A,.026,10.63);for(let z of[5.52,5.93,6.31,6.69])o(g,0,z,A,.213,.283,.213);for(let z=0;z<2;z++)s(new pi(.41+z*.174,.031,5,24),g,0,6.51-z*.612,A,1,1,1,M/2);for(let z=0;z<12;z++){let Q=z*M/6,X=z%2?.69:1.02,E=Math.cos(Q)*X,T=Math.sin(Q)*X,v=z%2?6.39:5.79;l(p,0,v+.23,A,E*.66,v-.24,A+T*.66,.044),l(g,E*.66,v-.24,A+T*.66,E,v,A+T,.041),a(g,E,v+.049,A+T,.12,.079),a(u,E,v+.18,A+T,.044,.202),o(w,E,v+.359,A+T,.081,.148,.081),o(g,E*.66,v-.384,A+T*.66,.061,.142,.061);for(let D=1;D<=8;D++){let V=D/9;s(new bn(.037,4,2),D%4?g:w,E*V,v+.22+(1-V)*1.22-.45*Math.sin(V*M),A+T*V,1,1.35,1)}o(u,E*.66,v-.574,A+T*.66,.044,.094,.044);for(let D of[0,M/2])$e.push(new Qt(.75,.75).rotateY(D).translate(E,v+.36,A+T))}let O=new er(16764547,19,11,2);O.position.set(0,6.28,A),n.add(O)}R(oi($e),new vn({map:Oe,transparent:!0,depthWrite:!1,blending:ra,side:jt}));let rt=f(512,512,(A,O,z)=>{A.fillStyle="#faf8f4",A.fillRect(0,0,O,z);for(let Q=0;Q<36e3;Q++)A.fillStyle=Q%3?"#5b341d16":"#fff6e2a1",A.fillRect(he()*O,he()*z,he()*4,1.4);for(let Q=0;Q<230;Q++){let X=he()*O,E=he()*z;A.strokeStyle="#4c361816",A.lineWidth=he()*1.8,A.beginPath(),A.moveTo(X,E),A.bezierCurveTo(X-290,E+5,X+11,E-17,X-350,E),A.stroke()}});rt.wrapS=rt.wrapT=Ri;let nt=oi(e),{position:Xe,normal:Ee,uv:we}=nt.attributes;for(let A=0;A<Xe.count;A++){let O=Xe.getX(A),z=Xe.getY(A),Q=Xe.getZ(A);we.setXY(A,Math.abs(Ee.getX(A))>.65?Q*.6:O*.56,Math.abs(Ee.getY(A))>.65?Q*.64:z*.8)}R(nt,new Ss({vertexColors:!0,map:rt,shininess:21,specular:2563091})),R(oi(t),new vn({vertexColors:!0})),R(oi(i),Xf),n.add(new js(16776185,13219503,1.48));let N=new tr(16774108,1.35);N.position.set(-6,6,2),n.add(N);let Ne=new er(16771014,26,11,2);Ne.position.set(0,5,-13.62),n.add(Ne)}function Fp(n,e,t,i){let s=new bn(1,12,8),r=new Ut(1,1,1,14);function o(m,y,g,p,w,x,_,I,M=0,C=0,F=0){let R=m.clone().scale(x,_,I);(M||C||F)&&R.applyMatrix4(new kt().makeRotationFromEuler(new Hn(M,C,F,"YXZ"))),R.translate(g,p,w);let S=new pt(y),k=new Float32Array(R.attributes.position.count*3);for(let ee=0;ee<k.length;ee+=3)S.toArray(k,ee);R.setAttribute("color",new Cn(k,3)),(y==="#fff5d9"?t:e).push(R)}let a=(...m)=>o(Ui,...m),l=(...m)=>o(s,...m);function c(m,y,g,p,w,x){o(r,m,y,g,p,w,x,w)}function f(m,y,g,p,w,x,_,I){let M=new H(w-y,x-g,_-p),C=new Hn().setFromQuaternion(new jn().setFromUnitVectors(vo,M.clone().normalize()),"YXZ");o(r,m,(y+w)/2,(g+x)/2,(p+_)/2,I,M.length(),I,C.x,C.y,C.z)}function h(m,y,g,p,w=.006){let x=new Qt(g,p);x.rotateX(-Math.PI/2),x.translate(m,w,y),i.push(x)}function u(m,y,g){let p=document.createElement("canvas");p.width=m,p.height=y,g(p.getContext("2d"),m,y);let w=new On(p);return w.colorSpace=Kt,w.anisotropy=4,w}function d(m,y,g,p,w,x,_=0,I=0,M=!1){let C=new yt(new Qt(w,x),M?new vn({map:m}):new Zt({map:m}));return C.position.set(y,g,p),C.rotation.set(I,_,0,"YXZ"),n.add(C),C}return{shape:o,B:a,O:l,C:c,segment:f,shade:h,paint:u,panel:d}}function Fx(){let n=new Ys,e=new yn(68,1,.028,48);n.background=new pt("#efe3c9");let t=[],i=[],s=[],r=[],o=[],a={scene:n,actors:[],moving:Aa.map(P=>{let q=new is(P.geometry,P.material,480);return q.count=0,q.frustumCulled=!1,n.add(q),q})},l="#fff9ed",c="#252529",f="#b67e4a",h="#d0a254",u="#642337",d="#babeaa",m="#e2e1cd",y="#20374b",g=65,p=()=>(g=g*16807%2147483647,g/2147483647),{B:w,O:x,C:_,segment:I,shade:M,paint:C,panel:F}=Fp(n,t,i,s),R=C(1024,1024,(P,q,b)=>{P.fillStyle="#67452c",P.fillRect(0,0,q,b);for(let B=0;B<16;B++)for(let W=-1;W<4;W++){let ae=B*64,G=W*256+B%3*85;P.fillStyle="hsl("+(26+p()*5)+",42%,"+(49+p()*12)+"%)",P.fillRect(ae+1,G+1,63,255);for(let _e=0;_e<150;_e++){let ue=p()*61+ae+2;P.strokeStyle=p()<.5?"#47260e20":"#ffeac922",P.lineWidth=p()*1.8,P.beginPath(),P.moveTo(ue,G),P.bezierCurveTo(ue+4,G+64,ue-3,G+129,ue,G+256),P.stroke()}}});R.wrapS=R.wrapT=Ri,R.repeat.set(3,3),F(R,0,0,0,9.8,14,0,-Math.PI/2),w("#fcf6e8",0,3.74,0,9.8,.22,14),w(d,0,1.8,-6.9,9.8,3.7,.22),w(d,0,1.8,6.5,9.8,3.7,.22);for(let P of[-1,1]){w(d,P*4.82,1.8,0,.24,3.7,14),w(u,P*4.65,.099,0,.13,.2,13),w(m,P*4.62,3.46,0,.21,.132,13),w(m,P*4.674,1.02,0,.081,.052,13);for(let q=-6;q<=6;q++)w("#d6d8c2",P*4.666,1.79,q,.096,3.24,.045);for(let q of[-1,1])w(m,0,3.45,q*6.33,9.45,.15,.19),w(u,0,.12,q*6.34,9.45,.24,.15)}let S=C(768,768,(P,q,b)=>{let B=P.createLinearGradient(0,0,0,768);B.addColorStop(0,"#b8daea"),B.addColorStop(1,"#fff6de"),P.fillStyle=B,P.fillRect(0,0,q,b),P.fillStyle="#ccb39a",P.fillRect(0,157,q,600);for(let W=0;W<6;W++)for(let ae=0;ae<2;ae++){let G=W*143-33,_e=196+ae*281;P.fillStyle="#fff2dd",P.fillRect(G-7,_e-7,99,196),P.fillStyle="#98a39b",P.fillRect(G,_e,84,181),P.fillStyle="#f3eddf",P.fillRect(G+39,_e,6,181),P.fillRect(G,_e+55,84,6)}for(let W=0;W<500;W++)P.fillStyle=["#73864e86","#c8ce8282","#9ba96672"][W%3],P.beginPath(),P.arc(p()*768,580+p()*245,p()*28+4,0,7),P.fill();P.fillStyle="#fffcee75",P.fillRect(0,0,q,b)});for(let P of[-3.25,.48,3.72]){w(l,-4.57,1.94,P,.28,2.59,2.34),F(S,-4.41,1.94,P,2.06,2.3,Math.PI/2,0,!0);for(let q of[-1,0,1])w(l,-4.38,1.94,P+q*1.02,.155,2.38,.069);w(l,-4.39,2.32,P,.106,.066,2.14),w(l,-4.35,.754,P,.43,.135,2.42);for(let q=0;q<5;q++){let b=-3.94+.17*q;M(b,P,1.4,3)}}for(let P of[-1,1]){let q=P*3.28;w(d,q,1.8,-1.31,2.96,3.62,.34),w(u,q,.11,-1.31,2.99,.22,.43),w(m,P*1.84,1.69,-1.31,.19,3.4,.49),w(m,P*1.84,3.09,-1.31,.36,.16,.64),o.push([q,-1.31,1.54,.25])}w(d,0,3.39,-1.31,3.74,.55,.35),w(m,0,3.14,-1.31,3.85,.09,.47),w("#674734",0,1.42,6.29,2.24,2.84,.23);for(let P of[-1,1])F(S,P*.51,1.75,6.16,.89,1.83,Math.PI,0,!0),w(h,P*.15,1.13,6.05,.04,.53,.085);function k(P,q,b,B,W){let ae=C(420,564,(G,_e,ue)=>{let Y="#182f37",Ce="#f9edda",Be="#cd4932",Te="#edae37",Fe="#266c75",mt="#ea9990",xt="#48683b",at="#31528a",vt=(Ue,...Wt)=>{G.fillStyle=Ue,G.fillRect(...Wt)},It=(Ue,Wt,tn,mn,L=mn,se=0)=>{G.fillStyle=Ue,G.beginPath(),G.ellipse(Wt,tn,mn,L,se,0,Math.PI*2),G.fill()},Vt=(Ue,Wt,tn=0)=>{let mn=new Path2D(Wt);tn?(G.lineWidth=tn,G.strokeStyle=Ue,G.stroke(mn)):(G.fillStyle=Ue,G.fill(mn))},ni=["MINSK","LE H\xC9RON","ESPRESSO","FLEURS","LA MER","JAZZ","AGRUMES","LE CHAT","MINUIT","ALPES"][P],bo=[mt,"#bcc9b7",Te,"#f1b2a5","#f4d1a3",Y,"#eadcbb",Fe,at,"#98c1bc"][P];if(vt(Ce,0,0,_e,ue),G.save(),G.translate(23,23),G.beginPath(),G.rect(0,0,374,436),G.clip(),vt(bo,0,0,374,436),P===0){It(Te,259,94,65);for(let Ue=0;Ue<6;Ue++){let Wt=73*Ue-25,tn=160+42*Math.sin(Ue*4);vt([Ce,Be,"#ed9961"][Ue%3],Wt,tn,75,239),Vt(Y,"M"+Wt+" "+tn+" l36 -40 39 40Z");for(let mn=0;mn<3;mn++)for(let L=0;L<3;L++)vt(Y,Wt+10+mn*20,tn+15+L*36,9,22)}vt(Fe,0,310,374,127),Vt(Y,"M0 45L370 169M0 105L360 20M163 233l35 -45 21 45",4),vt(Be,35,232,284,129),vt(Ce,35,310,284,14);for(let Ue=0;Ue<6;Ue++)vt(Y,46+Ue*45,247,37,49);for(let Ue of[75,277])It(Y,Ue,362,19);Vt(Ce,"M-10 398L380 378M-10 420L380 396",4)}else if(P===1){It(Be,241,134,92),vt(Fe,0,327,374,109),Vt(Y,"M129 288L114 403M172 287L198 415",7),Vt(Ce,"M25 281Q52 191 185 208 C247 209 110 91 206 80 Q239 75 259 98 Q167 81 222 174 Q268 300 138 308Z"),Vt(Y,"M34 290Q78 199 192 231 Q143 313 34 290M238 87L360 101L249 104Z"),It(Y,219,89,5);for(let Ue=0;Ue<5;Ue++)vt(Ce,35+65*Ue,349+Ue%3*22,43,4)}else if(P===2)vt(Be,0,325,374,111),It(Y,199,357,138,24),Vt(Y,"M226 118H312L300 221H260L278 142H217Z"),Vt(Ce,"M52 113H257L231 228L261 354H85L113 228L91 160Z"),Vt(Fe,"M145 113H214L198 225L222 354H137L157 225ZM51 113L170 70L257 113Z"),vt(Y,154,55,36,21),vt(Y,103,218,137,18),It(Y,118,154,10),It(Ce,307,349,44,19),vt(Ce,278,301,58,48),It(Y,307,301,29,9);else if(P===3){vt(Ce,0,341,374,97),It(Be,186,380,125,19);for(let Ue=0;Ue<9;Ue++){let Wt=63+Ue*103%252,tn=51+Ue*73%157;Vt(xt,"M186 309L"+Wt+" "+tn,5),It(xt,(Wt+162)/2,tn+72,15,47,Ue%2?.94:-.94);for(let mn=0;mn<7;mn++)It([Ce,Be,Te][Ue%3],Wt+Math.sin(.9*mn)*22,tn+Math.cos(.9*mn)*22,16);It(Y,Wt,tn,12)}Vt(at,"M115 243H252Q222 271 261 297Q289 387 187 387Q79 387 109 297Q139 271 115 243");for(let Ue=139;Ue<252;Ue+=24)vt(Ce,Ue,300,6,63)}else if(P===4){It(Be,115,160,81),vt(Fe,0,231,374,205);for(let Ue=0;Ue<32;Ue++)vt(Ue%3?Ce:Te,Ue*77%350,234+6*Ue,10+Ue%7*7,3);Vt(Ce,"M221 37L99 266H221ZM234 105L312 266H234Z"),Vt(Y,"M74 280H338L298 311H113Z"),vt(Y,223,33,6,259),Vt(Y,"M25 86q20 -8 37 6q12 -23 36 -24M66 37q17 -5 28 7q7 -16 26 -19",5)}else if(P===5){It(Be,170,205,143),It(Y,170,204,107),It(Te,170,204,34);for(let Ue=0;Ue<6;Ue++)G.strokeStyle="#597982",G.lineWidth=2,G.beginPath(),G.arc(170,204,45+Ue*10,0,6.29),G.stroke();G.save(),G.rotate(-.36);for(let Ue=-4;Ue<8;Ue++)vt(Ce,Ue*48,350,44,202);for(let Ue=-4;Ue<8;Ue++)Ue%3&&vt(Y,Ue*48-12,350,23,93);G.restore(),Vt(Te,"M297 180V46L348 32V154",10),It(Te,280,182,23,15,-.35),It(Te,332,155,23,15,-.35)}else if(P===6){Vt(xt,"M-9 397Q95 231 293 23",8);for(let Ue of[[88,269,-1],[160,151,-.76],[270,68,1.22],[260,211,1.2],[235,334,1.35]])It(xt,Ue[0],Ue[1],31,81,Ue[2]);for(let[Ue,Wt]of[[131,318],[206,189],[85,102]])It(Be,Ue,Wt,67),It(Te,Ue-7,Wt-6,62),It(Ce,Ue-32,Wt-31,8,18,.7);It(Ce,278,336,74);for(let Ue=0;Ue<10;Ue++)G.beginPath(),G.moveTo(278,336),G.arc(278,336,65,Ue*.628,Ue*.628+.557),G.fillStyle=Be,G.fill()}else if(P===7){vt(Te,58,43,260,282),It(Ce,224,135,53),vt(Y,183,43,10,285),vt(Y,58,203,260,10),Vt(Y,"M80 356Q81 272 140 235L124 145L172 172L232 148L226 238Q266 289 245 356Z");for(let Ue of[157,202])It(Ce,Ue,203,12,6),It(Y,Ue,203,3,6);vt(Be,0,355,374,81),Vt(Y,"M207 334C320 355 212 424 329 395",19)}else if(P===8){It(Ce,262,81,52),It(at,243,68,49);for(let Ue=0;Ue<29;Ue++)It(Ce,Ue*137%367,13+Ue*87%169,2+Ue%3);for(let Ue=0;Ue<375;Ue+=43){let Wt=202+Math.cos(Ue)*48;vt(Y,Ue,Wt,44,174);for(let tn=0;tn<5;tn++)vt(tn%2?Te:mt,Ue+13,Wt+10+18*tn,11,11)}vt(Fe,0,317,374,120);for(let Ue=0;Ue<44;Ue++)vt(Ue%3?at:Te,Ue*67%354,318+17*Ue%111,9+Ue%24,3)}else{It(Be,111,131,74),Vt(at,"M-20 283L95 175L134 203L239 57L394 283V444H0Z"),Vt(Ce,"M134 203L239 57L339 204L262 160L237 193L208 134Z"),Vt(Fe,"M0 210L394 363V444H0Z");for(let Ue=7;Ue<375;Ue+=28){let Wt=277+Math.sin(Ue)*28;Vt(Y,"M"+Ue+" "+Wt+"l-46 144h92Z")}}G.restore(),G.fillStyle=Y,G.font="bold 33px Georgia,serif",G.textAlign="center",G.fillText(ni,210,512),G.font="13px system-ui",G.fillText("L E   G O S S E     /     "+String(P+1).padStart(2,"0"),210,540);for(let Ue=0;Ue<18500;Ue++)vt(Ue%2?"#45231214":"#fffaec1c",p()*_e,p()*ue,1.4,1.35)});w(f,q,b,B,.88,1.17,.07,0,W),F(ae,q+.04*Math.sin(W),b,B+.04*Math.cos(W),.817,1.104,W)}for(let P=0;P<3;P++)k(P,4.55,2.04,3.72-1.26*P,-Math.PI/2),k(P+3,4.55,2.04,-2.34-1.26*P,-Math.PI/2);for(let P of[-1,1])for(let q of[-1,1])k(6+(P+1)+(q+1)/2,3.26*P+q*.51,2.06,-1.087,0);function ee(P,q,b){let B=b*.32;_("#ae7456",P,B/2,q,b*.166,B),_("#d3936e",P,B-.031,q,b*.184,.078),_("#4d3926",P,B+.007,q,b*.149,.029);for(let W=0;W<9;W++){let ae=W*2.4,G=b*(.3+.69*p()),_e=Math.cos(ae)*b*.29,ue=Math.sin(ae)*b*.29;I("#5e733e",P,B,q,P+_e,B+G,q+ue,.012);for(let Y=2;Y<=6;Y++){let Ce=Y/6;x(["#375432","#718244","#506739"][Y%3],P+_e*Ce,B+G*Ce,q+ue*Ce,.072*b,.018*b,.135*b,-.37,ae+Y*1.52,.32)}}M(P,q,1.38,1.38),o.push([P,q,.29,.29])}for(let[P,q]of[[-3.91,5.52],[3.95,5.49],[-3.81,-.69],[3.95,-.69],[-4,-4.87],[3.95,-4.88]])ee(P,q,1.51);function j(P,q,b){for(let B of[-1,1]){for(let W of[-1,1])I(c,P+B*.24,.023,q+W*.226,P+B*.19,.49,q+W*.186,.021);I(c,P+B*.205,.441,q+.184*b,P+B*.221,.946,q+.233*b,.024)}w(c,P,.46,q,.487,.076,.474),w("#876548",P,.504,q,.432,.046,.425),w(c,P,.867,q+b*.221,.506,.174,.061,-.11*b),M(P,q,.91,.94)}function Z(P,q,b){r.push({x:P,z:q,guest:b}),o.push([P,q,.72,1.11]),M(P,q,2.43,2.38),_(c,P,.05,q,.359,.078),_(c,P,.389,q,.057,.732),w(l,P,.774,q,1.31,.077,1.137);for(let W of[-1,1]){w("#f7f0e1",P+W*.641,.658,q,.033,.302,1.155),w(l,P,.66,q+W*.568,1.29,.295,.024);for(let ae of[-1,1])w(l,P+.64*W,.579,q+.561*ae,.115,.42,.046,.08,W*ae*.73);j(P,q+W*.89,W),(!b||W===-1)&&(_("#d3c5a6",P,.824,q+W*.33,.177,.022),_("#fffef4",P,.84,q+W*.33,.174,.02),w("#b0b6ad",P+.255,.828,q+W*.32,.028,.014,.259),w("#b0b6ad",P-.25,.828,q+W*.32,.023,.015,.258))}let B=P+.41*(P>0?1:-1);_("#739991",B,.939,q,.068,.24),_("#97aea7",B,1.066,q,.047,.074);for(let W=0;W<7;W++){let ae=B+Math.cos(W*2.4)*.112,G=q+Math.sin(W*2.4)*.115,_e=1.29+p()*.16;I("#587244",B,1.094,q,ae,_e,G,.006),x(W%2?"#ba574a":"#f6d8ac",ae,_e,G,.055,.048,.046),x("#527544",(B+ae)/2,1.186,(q+G)/2,.059,.016,.031,.1,W,.52)}b&&Sr(b,"sit",[P,-(q-.89),0],a)}for(let P of[-1,1])Z(P*2.53,3.49,0),Z(P*2.53,.46,P>0?20:0),Z(P*2.53,-3.19,P<0?22:0);w(y,0,1.8,-6.66,8.96,3.6,.23),w(y,0,.515,-5.23,7.15,1.04,.68);for(let P=-21;P<=21;P++)w("#354b56",P*.163,.52,-4.875,.035,.936,.05);w(f,0,1.062,-5.21,7.31,.127,.89),w(h,0,.161,-4.833,7.18,.035,.034);for(let P of[1.21,1.88,2.53])w(f,0,P,-6.34,8.45,.07,.48);for(let P=-19;P<=19;P++)for(let q of[0,1]){if(q===1&&Math.abs(P)<6)continue;let b=P*.204,B=1.246+q*.67,W=.064+p()*.025,ae=.241+p()*.159,G=["#664039","#46583b","#b97c48","#2d4235"][Math.floor(p()*4)];_(G,b,B+ae/2,-6.22,W,ae),_(G,b,B+ae+.055,-6.22,W*.44,.143),_(P%2?"#d4b881":"#f3edcd",b,B+ae*.477,-6.22,W+.003,ae*.377)}let he=C(320,100,(P,q,b)=>{P.fillStyle=u,P.fillRect(0,0,q,b),P.fillStyle=l,P.font="bold 43px serif",P.textAlign="center",P.fillText("\u041D\u0410 \u0423\u041B\u0418\u0426\u0423",160,65)});F(he,0,3.06,6.28,.98,.303,Math.PI);let re=C(1024,242,(P,q,b)=>{P.fillStyle=y,P.fillRect(0,0,q,b),P.textAlign="center",P.fillStyle="#fce5b4",P.font="italic 142px Georgia,serif",P.fillText("Le Gosse",512,149),P.font="29px serif",P.fillText("B I S T R O    \xB7    M I N S K",512,210)});F(re,0,2.983,-6.48,3.15,.743,0,0,!0),w("#a79f92",-2.16,1.326,-5.25,.93,.41,.52),w(c,-2.16,1.392,-4.978,.81,.143,.09);for(let P=0;P<6;P++)_(l,-2.5+P*.14,1.594,-5.2,.057,.105);for(let P=0;P<9;P++)_(l,2.15,1.138+P*.026,-5.17,.245,.025);for(let P of[-1,1]){w(c,P*2.51,3.575,0,.052,.064,11.69);for(let q of[3.49,.46,-3.19])_(c,P*2.51,3.04,q,.012,1.01),_(h,P*2.51,2.56,q,.068,.12),x("#fff5d9",P*2.51,2.32,q,.224,.224,.224)}for(let P of[-2.5,-1.28,1.28,2.5])_(h,P,3.25,-5,.022,.67),x("#fff5d9",P,2.81,-5,.147,.15,.146);for(let P=-10;P<=10;P++)w("#5f7682",P*.402,.57,-4.881,.008,.88,.012);for(let P=0;P<5;P++)w("#5f7682",0,.16+.17*P,-4.881,7.04,.01,.012);_("#dad3b2",.77,1.16,-5.12,.25,.065);for(let P=-1;P<=1;P++)x("#c17f3b",.77+.134*P,1.248,-5.11,.073,.057,.113,.02,P*.37,.15);let ve=new yt(new bn(.264,20,12,0,6.283,0,1.571),new Ss({color:16776431,transparent:!0,opacity:.25}));ve.position.set(.77,1.184,-5.12),n.add(ve),_(h,.77,1.452,-5.12,.029,.069);for(let P of[-4.09,4.09])for(let q of[-3.25,.48,3.72])M(P,q,2.8,4.1);for(let P of[-2.53,2.53])for(let q of[3.49,.46,-3.19]){M(P,q,3.2,3.1);for(let b of[-1,1])M(P,q+b*.332,.55,.48,.816),w("#c3ad85",P-.369,.832,q+b*.33,.122,.022,.268),w("#fff4d8",P-.369,.848,q+b*.33,.12,.019,.259),w("#b79a57",P-.369,.867,q+b*.33,.127,.015,.041)}n.add(new yt(oi(t),new Zt({vertexColors:!0}))),n.add(new yt(oi(i),new vn({vertexColors:!0}))),n.add(new yt(oi(s),Xf)),n.add(new js(16775142,13284761,1.5));let le=new tr(16775399,1.37);le.position.set(-6,5,3),n.add(le);for(let[P,q,b,B]of[[-3,2,2,11],[-3,2,-3,9],[1,2.9,-4,12],[2.5,2.55,2,7]]){let W=new er(16769462,B,6,2);W.position.set(P,q,b),n.add(W)}let fe={x:0,z:-.68,angle:0,stride:0,walking:!1,carrying:!1,side:1};Sr(33,"server",fe,a);let Se=["\u041A\u0430\u043F\u0443\u0447\u0438\u043D\u043E","\u0427\u0430\u0439 \u0441 \u043B\u0438\u043C\u043E\u043D\u043E\u043C","\u041B\u0438\u043C\u043E\u043D\u0430\u0434"],He=new vi,Ke=new vi;n.add(He,Ke);function Re(P,q,b,B,W,ae){let G=new yt(q,new Ss({color:b,shininess:47}));return G.position.set(B,W,ae),P.add(G),G}Re(He,new Ut(.226,.212,.026,32),f,0,0,0);let ce=[[0,-.068],[.059,-.068],[.063,-.061],[.098,.065],[.096,.071],[.089,.071],[.056,-.053],[0,-.053]],Pe=Re(Ke,new Qo(ce.map(([P,q])=>new Ye(P,q)),36),l,0,.07,0),Qe=Re(Ke,new pi(.043,.011,8,20),l,.093,.075,0),Oe=Re(Ke,new Ut(.09,.057,.126,30),"#995124",0,.074,0),$e=Re(Ke,new Ut(.082,.082,.006,32),"#e4af70",0,.14,0);for(let P=-3;P<=3;P++){let q=Re(Ke,new bn(.01,10,7),l,0,.143,P*.013);q.scale.set(5.1-Math.abs(P)*.9,.33,1),q.rotation.y=P*.13}let rt=Re(Ke,new Ut(.053,.053,.012,18),"#ffe275",-.074,.148,0);rt.rotation.z=1.03;let nt=Re(Ke,new Ut(.006,.006,.247,8),"#b04743",.047,.212,-.037);nt.rotation.z=-.19;function Xe(P){Pe.material.color.set([l,"#86a692","#edb845"][P]),Pe.scale.y=P===2?1.47:1,Pe.position.y=.07*Pe.scale.y,Oe.material.color.set(["#a8693c","#91441b","#f6ce70"][P]),Qe.visible=P!==2,nt.visible=P===2,rt.visible=P!==0,Oe.position.y=P===2?.108:.073,rt.position.y=.148+(P===2?.062:0),Oe.scale.set(.972,P===2?1.446:1,.972),$e.scale.set(1,1,1);for(let q of Ke.children.slice(3,11))q.visible=P===0,q.position.y=q===$e?.14:.143}let Ee=0,we=5.68,N=null,Ne="walk",A=0,O=0,z=0,Q=0,X=0,E,T=new H,v=!1,D=0,V=0,U=null,J=!1,te=()=>r.filter(P=>!P.guest).sort((P,q)=>Math.hypot(P.x-Ee,P.z-we)-Math.hypot(q.x-Ee,q.z-we))[0];function K(){let P=Ne==="walk";ze("stick").hidden=!P,ze("offer").hidden=v||Ne==="bring"||Ne==="sip"||Ne==="placing",ze("getup").hidden=P||v,ze("card").hidden=!v,ze("progress").textContent=P?"\u0414\u0436\u043E\u0439\u0441\u0442\u0438\u043A \u2014 \u0445\u043E\u0434\u0438\u0442\u044C \xB7 \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443 \u2014 \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F":Ne==="seated"?"\u0412\u044B \u0437\u0430 \u0441\u0442\u043E\u043B\u0438\u043A\u043E\u043C":Ne==="placing"?"\u0412\u0430\u0448 \u0437\u0430\u043A\u0430\u0437":Ne==="bring"?"\u041E\u0444\u0438\u0446\u0438\u0430\u043D\u0442 \u043D\u0435\u0441\u0451\u0442 \u0437\u0430\u043A\u0430\u0437":Ne==="sip"?"\u041F\u0440\u0438\u044F\u0442\u043D\u043E\u0433\u043E \u043E\u0442\u0434\u044B\u0445\u0430":Se[O]+" \xB7 "+z+" \u0438\u0437 3 \u0433\u043B\u043E\u0442\u043A\u043E\u0432",ze("offer").textContent=P?U?.x<0?"\u0421\u0435\u0441\u0442\u044C \u0443 \u043E\u043A\u043D\u0430":"\u0421\u0435\u0441\u0442\u044C \u0437\u0430 \u0441\u0442\u043E\u043B\u0438\u043A":Ne==="served"?"\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u0433\u043B\u043E\u0442\u043E\u043A":"\u0417\u0430\u043A\u0430\u0437\u0430\u0442\u044C"}function me(P){Ne=P,A=0,K()}function ne(P){xn(),v=P,K()}function Ae(P){Ne==="walk"&&(xn(),D=V=0,E=[Ee,we,Et,St],N=P,Et=Math.sign(N.x)*.21,St=-.31,me("seated"))}function be(){xn(),v=!1,[Ee,we,Et,St]=E,fe.carrying=!1,N=null,me("walk")}cn("getup",be),ze("offer").onclick=()=>{Ne==="walk"?Ae(U||te()):Ne==="seated"?ne(!0):Ne==="served"&&(Et=Math.sign(N.x)*.065,St=-.41,me("sip"))},ze("cancelOrder").onclick=()=>ne(!1);for(let P=0;P<3;P++)ze("drink"+P).onclick=()=>{v&&(ne(!1),O=P,Xe(P),z=0,J=!0,me("bring"))};for(let P of["offer","cancelOrder","drink0","drink1","drink2"])cn(P,ze(P).onclick);function ke(P){let q=N?Math.sign(N.x):1,b=Ne==="bring"&&fe.carrying,B=Ne==="placing"||Ne==="served"&&A<.84&&z===0,W=.84,ae=Ne==="bring"&&!fe.carrying,G=b||B?N.x-q*.97:ae?0:W,_e=b||B?N.z-.55:ae?-4.38:-.44;!b&&!B&&Math.abs(fe.x-G)>.08&&(_e=fe.z),b&&Math.abs(fe.z-_e)>.06&&(G=0);let ue=G-fe.x,Y=_e-fe.z,Ce=Math.hypot(ue,Y),Be=Math.min(Ce,P*2.32);if(fe.walking=Ce>.04,Ce>.04){let mt=Math.atan2(ue,Y);fe.angle+=Math.atan2(Math.sin(mt-fe.angle),Math.cos(mt-fe.angle))*Math.min(1,P*16),fe.x+=ue*Be/Ce,fe.z+=Y*Be/Ce,fe.stride+=Be*6.6}else{let mt=b||B?q*.76:Math.atan2((N?.x??Ee)-fe.x,(N?N.z+.94:we)-fe.z);fe.angle+=Math.atan2(Math.sin(mt-fe.angle),Math.cos(mt-fe.angle))*Math.min(1,P*9),ae&&fe.z<-4.3&&(fe.carrying=!0,fe.side=q),b&&Math.abs(fe.x-G)<.05&&Math.abs(fe.z-_e)<.07&&Math.abs(Math.sin(mt-fe.angle))<.13&&(T.copy(Ke.position),fe.carrying=!1,me("placing"))}He.visible=fe.carrying;let Te=Math.cos(fe.angle),Fe=Math.sin(fe.angle);He.position.set(fe.x+Te*.245*q+Fe*.432,1.13,fe.z-Fe*.245*q+Te*.432)}let Le=P=>kn.smoothstep(P,0,1);function st(){if(Ke.visible=fe.carrying||Ne==="placing"||Ne==="served"||Ne==="sip",!Ke.visible)return;if(Ke.rotation.set(0,0,0),fe.carrying){Ke.position.copy(He.position),Ke.position.y+=.016;return}let P=Math.sign(N.x),q=new H(N.x,.854,N.z+.33);if(Ne==="placing"){let b=Le(A/.46);Ke.position.lerpVectors(T,q,b),Ke.position.y+=.06*Math.sin(b*Math.PI),A>=.46&&(me("served"),Ua("drink",0))}else if(Ne==="sip"){let b=Le(A/.59)*(1-Le((A-1.03)/.66)),B=new H(.035,-.196,-.313).applyMatrix4(e.matrixWorld);if(Ke.position.lerpVectors(q,B,b),Ke.position.y+=.067*Math.sin(Math.PI*b),Ke.rotation.x=b*.52,A>1.73){z++,T.copy(q),$e.scale.set(1-z*.107,1,1-z*.107),Oe.scale.set(.972-z*.074,(O===2?1.446:1)*(1-.23*z),.972-z*.074),Oe.position.y-=O===2?.021:.0145;for(let W of Ke.children.slice(3,11))W.position.y-=.029;me(z===3?"seated":"served")}}else Ke.position.copy(q)}function Je(){je=null,li=null,Xt=hs,xn(),Dt=rn=0,Ze.clearRect(0,0,Dn,an),Ee=0,we=5.61,D=V=Q=X=0,U=te(),N=null,fe.x=.87,fe.z=-.44,fe.angle=0,fe.carrying=!1,Et=Pt=0,St=Yt=-.119,v=!1,document.body.className="inside",me("walk")}function tt(){Xt=null,xn(),document.body.className="",ze("stick").hidden=!1,xo(),Dt=rn=0,St=Yt=.135,Et=Pt=0,Yn=!0}function $(P,q){if(v||Ne!=="walk")return;let b=new ss;b.setFromCamera({x:P/innerWidth*2-1,y:1-q/innerHeight*2},e);let B=b.ray.intersectPlane(new Qn(vo,-.79),new H);if(!B)return;let W=r.find(ae=>!ae.guest&&Math.abs(B.x-ae.x)<.85&&Math.abs(B.z-ae.z)<.95);W?Ae(W):B.z>5.94&&Math.abs(B.x)<1.25&&tt()}function Ie(P,q){return Math.abs(P)<4.08&&q>-4.51&&q<5.9&&!o.some(([b,B,W,ae])=>Math.abs(P-b)<W+.18&&Math.abs(q-B)<ae+.18)&&Math.hypot(P-fe.x,q-fe.z)>.48}function ie(P,q){A+=q,(e.aspect!==ot.aspect||e.fov===68)&&(e.aspect=ot.aspect,e.fov=ot.aspect<1?80:63,e.updateProjectionMatrix());let b=Ne==="walk";if(!v&&b){let B=fn?Mo:(Tn.Right||0)-(Tn.Left||0),W=fn?wr:(Tn.Up||0)-(Tn.Down||0),ae=2.12/Math.max(1,Math.hypot(B,W)),G=Math.sin(Et),_e=Math.cos(Et);D+=(ae*(B*_e-W*G)-D)*(1-Math.exp(-15*q)),V+=(ae*(-B*G-W*_e)-V)*(1-Math.exp(-15*q)),Ie(Ee+D*q,we)&&(Ee+=D*q),Ie(Ee,we+V*q)&&(we+=V*q),Q+=Math.hypot(D,V)*q*4.64;let ue=te();ue!==U&&(U=ue,K())}if(X+=((b?0:1)-X)*(1-Math.exp(-q*7)),e.position.set(Ee,1.57+.018*Math.sin(Q)*Math.min(1,Math.hypot(D,V)),we),N){let B=X,W=N.x-Math.sign(N.x)*.92;e.position.set(Ne==="seated"?kn.lerp(W,N.x,B):N.x,1.56-.33*X,N.z+.943)}if(sn?.moved&&(J=!1),Ne==="bring"&&J&&(Et=Math.atan2(N.x-fe.x,N.z+.943-fe.z),St=-.105),(Ne==="served"||Ne==="placing")&&J){let B=Le((A+(Ne==="served"?.46:0)-.16)/.67);Et=kn.lerp(Math.sign(N.x)*.58,Math.sign(N.x)*.075,B),St=kn.lerp(-.105,-.39,B),B===1&&(J=!1)}Pt+=(Et-Pt)*(sn?1:1-Math.exp(-q*11)),Yt+=(St-Yt)*(sn?1:1-Math.exp(-q*11)),e.rotation.set(Yt,Pt,0,"YXZ"),e.updateMatrixWorld(),ke(q),st();for(let B of a.moving)B.count=0;for(let B of a.actors)B(P/1e3);for(let B of a.moving)B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0);Ti.render(n,e)}return{enter:Je,leave:tt,draw:ie,tap:$,view:e,escape(){v?ne(!1):N?be():tt()}}}ze("enter").onclick=()=>{hs||(hs=Fx()),(!zn||Math.abs(ht-185.34)>1)&&(ht=185.34,dn=0),hs.enter()};cn("outside",()=>Xt.leave());var Bx={next:[[378,-190,12,103],[687,-440,10,51],[692,-501,12,52],[858,-653,6,76],[956,-629,6,-30],[1032,-648,4,-119]],details:[[514,-291,1.41,87],[583,-366,3.74,100],[743,-541,1.49,82],[836,-653,8.4,82],[880,-625,10.6,51],[882,-653,7.1,73],[951,-629,4.55,-31],[1099,-628,4,-166]],jump:[[404,-273,6,77],[686,-472,6,76],[850,-637,6,54],[1156,-612,5,-230]]},cp="";for(let[n,e]of Object.entries(Bx)){let t=ze(n).onclick;ze(n).onclick=()=>{if(je=null,li=null,hn!==Xn||ht<330){t();return}let i=e.findIndex(([h])=>h>=ht-(zn&&cp===n?-.5:12));i<0&&(i=0);let[s,r,o,a]=e[i],l=hn.getPointAt(s/qn),c=hn.getTangentAt(s/qn);xn(),dn=rn=Dt=0,ht=s,zn=!0,Ia=null,cp=n,Yn=!0,ot.zoom=s===880||s===882?ot.aspect>1.85?.62:.76:s===836&&ot.aspect<.75?.84:1,ot.updateProjectionMatrix();let f=Math.atan2(l.x-r,l.z-a)-Math.atan2(-c.x,-c.z);Pt=Et=Math.atan2(Math.sin(f),Math.cos(f)),Yt=St=Math.atan2(o-1.64,Math.hypot(r-l.x,a-l.z))}}for(let n of["front","cafe","again","enter","day","next","details","jump"])cn(n,ze(n).onclick);var Pt=0,Yt=.135,Bp="zyvy-minsk.v1",Ra=ze("book"),Pa=ze("paper"),We={step:0,coins:12,bike:"town",era:2026,weather:"sun",flags:{},met:[],film:"",best:0},Jf=!0;try{let n=JSON.parse(localStorage.getItem(Bp));n&&n.flags&&Array.isArray(n.met)&&Number.isInteger(n.step)&&n.step>=0&&n.step<=10&&Object.assign(We,n)}catch{Jf=!1}function Xi(){try{localStorage.setItem(Bp,JSON.stringify(We))}catch{Jf=!1}}var hp,je=null,li=null,Gc=null,$f=!1,Ft=n=>We.flags[n]===!0;function Ua(n,e){return Ft(n)?!1:(We.flags[n]=!0,We.coins+=e,Xi(),!0)}function Nn(n){clearTimeout(hp),ze("toast").hidden=!1,ze("toast").textContent=n,hp=setTimeout(()=>ze("toast").hidden=!0,3e3)}function gi(n){Ra.close(),n&&Nn(n)}function Ns(n,e=0){return We.step!==n?!1:(We.step++,We.coins+=e,Xi(),!0)}var Ox=["\u0417\u0433\u0443\u0431\u043B\u0435\u043D\u044B \u0444\u043E\u0442\u0430\u0437\u0434\u044B\u043C\u0430\u043A","\u0421\u0432\u044F\u0442\u043B\u043E \u045E \u0430\u043A\u043D\u0435","\u041B\u0456\u0441\u0442 \u0437 \u0431\u0443\u0434\u0443\u0447\u044B\u043D\u0456"],Op=["\u0412\u0441\u0442\u0440\u0435\u0442\u0438\u0442\u044C \u0410\u043D\u043D\u0443 \u0432 Le Gosse","\u0420\u0430\u0441\u0441\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u0440\u043E\u0445\u043E\u0436\u0435\u0433\u043E","\u0421\u043D\u044F\u0442\u044C \u0434\u043E\u043C \u0441 \u0431\u0430\u043B\u043A\u043E\u043D\u043E\u043C","\u041E\u0442\u0434\u0430\u0442\u044C \u0444\u043E\u0442\u043E \u0410\u043D\u043D\u0435","\u0417\u0430\u0436\u0435\u0447\u044C \u0441\u0432\u0435\u0447\u0443 \u0432 \u043A\u043E\u0441\u0442\u0451\u043B\u0435","\u041D\u0430\u0439\u0442\u0438 \u0441\u0432\u0435\u0442 \u043D\u0430 \u043A\u0430\u0440\u0442\u0438\u043D\u0435","\u041E\u0442\u043D\u0435\u0441\u0442\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0443 \u0432 \u0413\u0423\u041C","\u0412\u0437\u044F\u0442\u044C \u043F\u0438\u0441\u044C\u043C\u043E \u0432 \xAB\u0415\u0432\u0440\u043E\u043F\u0435\xBB","\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u041C\u0438\u043D\u0441\u043A 2050","\u0414\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u0438\u0441\u044C\u043C\u043E \u0410\u043D\u043D\u0435","\u0418\u0441\u0442\u043E\u0440\u0438\u0438 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u044B"],kx=["\u0412 \u043A\u0430\u0444\u0435 \u043D\u0430 \u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u043E\u0439 \u0410\u043D\u043D\u0430 \u0438\u0449\u0435\u0442 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430 \u0441 \u0444\u043E\u0442\u043E\u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043E\u043C. \u0417\u0430\u0439\u0434\u0438 \u0432 \u0437\u0430\u043B \u0438 \u043D\u0430\u0436\u043C\u0438 \xAB\u0413\u0430\u043D\u043D\u0430\xBB.","\u0412\u044B\u0439\u0434\u0438 \u0438\u0437 \u043A\u0430\u0444\u0435 \u0438 \u043D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430 \u0438\u043B\u0438 \xAB\u041F\u043E\u0433\u043E\u0432\u043E\u0440\u0438\u0442\u044C\xBB. \u0421\u043F\u0440\u043E\u0441\u0438 \u043F\u043E-\u0431\u0435\u043B\u043E\u0440\u0443\u0441\u0441\u043A\u0438, \u0433\u0434\u0435 \u044D\u0442\u043E\u0442 \u0434\u043E\u043C.","\u0423 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430 \u0441 \u041B\u0435\u043D\u0438\u043D\u0430 \u043D\u0430 \u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430 \u043D\u0430\u0439\u0434\u0438 \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u0434\u043E\u043C \u0441 \u0442\u0435\u0440\u0440\u0430\u0441\u043E\u0439 \u0438 \u043A\u0440\u0430\u0441\u043D\u043E\u0439 \u0432\u044B\u0432\u0435\u0441\u043A\u043E\u0439. \u041F\u043E\u0432\u0435\u0440\u043D\u0438 \u043A\u0430\u043C\u0435\u0440\u0443 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0438 \u043D\u0430\u0436\u043C\u0438 \xAB\u0421\u043D\u044F\u0442\u044C\xBB.","\u0410\u043D\u043D\u0430 \u0436\u0434\u0451\u0442 \u0432 \u043A\u0430\u0444\u0435. \u041F\u043E\u043A\u0430\u0436\u0438 \u0435\u0439 \u0441\u043D\u0438\u043C\u043E\u043A, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0441\u0442\u0430\u0440\u044B\u0439 \u0444\u043E\u0442\u043E\u0430\u043F\u043F\u0430\u0440\u0430\u0442.","\u0417\u0430\u0439\u0434\u0438 \u0432 \u043A\u043E\u0441\u0442\u0451\u043B \u0438 \u043D\u0430\u0436\u043C\u0438 \xAB\u0421\u0432\u0435\u0447\u0430\xBB. \u0423 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u043D\u0438\u043A\u0430 \u043E\u0441\u0442\u0430\u0432\u0438\u043B\u0438 \u0437\u0430\u043F\u0438\u0441\u043A\u0443.","\u041D\u0430 \u0432\u0438\u0440\u0442\u0443\u0430\u043B\u044C\u043D\u043E\u0439 \u0432\u044B\u0441\u0442\u0430\u0432\u043A\u0435 \u0432\u044B\u0431\u0435\u0440\u0438 \u0440\u0430\u0431\u043E\u0442\u0443 \u0441 \u043E\u043A\u043D\u043E\u043C, \u043A\u043E\u0442\u043E\u0440\u043E\u0435 \u0441\u0432\u0435\u0442\u0438\u0442\u0441\u044F \u0432 \u0441\u0443\u043C\u0435\u0440\u043A\u0430\u0445.","\u041F\u0435\u0440\u0435\u0434\u0430\u0439 \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0443 \u0432 \u0413\u0423\u041C\u0435. \u041F\u0440\u043E\u0434\u0430\u0432\u0449\u0438\u0446\u0430 \u0437\u043D\u0430\u0435\u0442, \u043A\u043E\u043C\u0443 \u043F\u0440\u0438\u043D\u0430\u0434\u043B\u0435\u0436\u0438\u0442 \u043A\u043E\u043D\u0432\u0435\u0440\u0442.","\u0417\u0430\u0433\u043B\u044F\u043D\u0438 \u0432 \u0433\u043E\u0441\u0442\u0438\u043D\u0438\u0446\u0443 \xAB\u0415\u0432\u0440\u043E\u043F\u0430\xBB \u0438 \u043F\u043E\u043F\u0440\u043E\u0441\u0438 \u043F\u0438\u0441\u044C\u043C\u043E \u043D\u0430 \u0441\u0442\u043E\u0439\u043A\u0435.","\u041E\u0442\u043A\u0440\u043E\u0439 \xAB\u0412\u0440\u0435\u043C\u044F\xBB, \u0432\u044B\u0431\u0435\u0440\u0438 2050 \u0438 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0438 \u043D\u0430 \u0433\u043E\u0440\u043E\u0434 \u0443 \u0433\u043E\u0441\u0442\u0438\u043D\u0438\u0446\u044B.","\u0412\u0435\u0440\u043D\u0438\u0441\u044C \u0432 \u043A\u0430\u0444\u0435 \u0438 \u043E\u0442\u0434\u0430\u0439 \u0410\u043D\u043D\u0435 \u043F\u0438\u0441\u044C\u043C\u043E \u043E\u0442 \u0432\u043D\u0443\u0447\u043A\u0438.","\u0412 \u0430\u043B\u044C\u0431\u043E\u043C\u0435 \u043E\u0441\u0442\u0430\u043B\u0441\u044F \u0442\u0432\u043E\u0439 \u0441\u043D\u0438\u043C\u043E\u043A. \u0422\u0435\u043F\u0435\u0440\u044C \u043C\u043E\u0436\u043D\u043E \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C \u0432 \u0442\u0430\u043A\u0441\u0438, \u043C\u0435\u043D\u044F\u0442\u044C \u043F\u043E\u0433\u043E\u0434\u0443, \u0443\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0442\u044C \u0437\u0430\u0435\u0437\u0434\u044B \u0438 \u0437\u043D\u0430\u043A\u043E\u043C\u0438\u0442\u044C\u0441\u044F \u0441 \u0433\u043E\u0440\u043E\u0436\u0430\u043D\u0430\u043C\u0438."],Df=()=>We.step<4?0:We.step<7?1:2;function zx(){ze("toast").hidden=!0,xn(),Dt=rn=0,je&&(je.speed=0),Ra.open||Ra.showModal()}function ct(n,e,t,i="",s=!1,r=Pa){let o=document.createElement("button");if(o.id=n,o.textContent=e,i){let a=document.createElement("span");a.className="tag",a.textContent=i,o.prepend(a)}return s&&(o.className="hot"),o.onclick=t,r.append(o),o}function Ct(n,e,t=""){let i=document.createElement(n);return i.className=t,i.textContent=e,Pa.append(i),i}function Zn(n,e,t){zx(),Pa.replaceChildren(),ze("tabs").replaceChildren(),ze("cash").textContent=We.coins+" \u043C\u0430\u043D\u0435\u0442";for(let[i,s,r]of[[0,"\u0413\u043E\u0440\u043E\u0434",Qf],[1,"\u0418\u0441\u0442\u043E\u0440\u0438\u0438",Hi],[2,"\u041F\u043E\u0435\u0437\u0434\u043A\u0438",jx],[3,"\u041C\u043E\u0438 \u0432\u0435\u0449\u0438",Xp]]){let o=ct("tab"+i,s,r,"",!1,ze("tabs"));i===n&&(o.className="sel")}Ct("small",e),Ct("h2",t),Ra.scrollTop=0}function _r(){return Ct("div","","pair")}function po(n){n&&n.startsWith("data:image/jpeg;base64,")&&(Ct("img","").src=n)}function Fn(n,e,t,i){if(gi(),Rp(!0,n),e===void 0)return;let s=hn.getPointAt(n/qn),r=hn.getTangentAt(n/qn),o=Math.atan2(s.x-e,s.z-i)-Math.atan2(-r.x,-r.z);Et=Pt=Math.atan2(Math.sin(o),Math.cos(o)),St=Yt=Math.atan2(t-1.64,Math.hypot(e-s.x,i-s.z)),zn=!0}function Ic(){Fn(185),ze("enter").click()}function kp(){Fn(303),ze("portal").click()}function Hi(){let n=We.step;Zn(1,n===10?"\u0424\u0438\u043D\u0430\u043B \xB7 3 \u0438\u0437 3":"\u0418\u0441\u0442\u043E\u0440\u0438\u044F 0"+(Df()+1)+" / 03",n===10?"\u0414\u0437\u044F\u043A\u0443\u0439, \u041C\u0456\u043D\u0441\u043A!":Ox[Df()]),n<=2&&$c(0,!0),(n===3||n===10)&&po(We.film),Ct("b",Op[n]),Ct("p",kx[n]),ct("goal",...[["\u0412\u043E\u0439\u0442\u0438 \u0432 Le Gosse",Ic],["\u041D\u0430\u0439\u0442\u0438 \u0441\u043E\u0431\u0435\u0441\u0435\u0434\u043D\u0438\u043A\u0430",()=>{Uf(30)?xr(Uf(30)):(Fn(100),Nn("\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043F\u0440\u043E\u0445\u043E\u0436\u0435\u0433\u043E"))}],["\u041A \u0434\u043E\u043C\u0443 \u0421\u0432\u0435\u043D\u0446\u0438\u0446\u043A\u043E\u0433\u043E",()=>{We.era=2026,Xc(),Fn(847,-653,8,76),Nn("\u041D\u0430\u0432\u0435\u0434\u0438 \u043D\u0430 \u0442\u0435\u0440\u0440\u0430\u0441\u0443 \u0441 \u0432\u044B\u0432\u0435\u0441\u043A\u043E\u0439 \u041C\u0422\u0421")}],["\u0412 \u043A\u0430\u0444\u0435 \u043A \u0410\u043D\u043D\u0435",Ic],["\u0412\u043E\u0439\u0442\u0438 \u0432 \u043A\u043E\u0441\u0442\u0451\u043B",kp],["\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432\u044B\u0441\u0442\u0430\u0432\u043A\u0443",()=>La(0)],["\u0412 \u0413\u0423\u041C",Qc],["\u041A \u0441\u0442\u043E\u0439\u043A\u0435 \u043E\u0442\u0435\u043B\u044F",eu],["\u0412\u0440\u0435\u043C\u044F \u0438 \u043F\u043E\u0433\u043E\u0434\u0430",Jp],["\u041A \u0410\u043D\u043D\u0435",Ic],["\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0430\u043B\u044C\u0431\u043E\u043C",Xp]][n],"\u2192",!0),(n===2||Ft("camera"))&&ct("take","\u0421\u043D\u044F\u0442\u044C \u0441 \u044D\u0442\u043E\u0433\u043E \u043C\u0435\u0441\u0442\u0430",Hc),ct("homeCity","\u041A \u0441\u043F\u0438\u0441\u043A\u0443 \u043C\u0435\u0441\u0442",Qf)}function Hc(){if(Xt){gi("\u0421\u043D\u0438\u043C\u0430\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u043D\u0430 \u0443\u043B\u0438\u0446\u0435");return}let n=ot.position,e=new H(-653,8,76).sub(n);if(We.step===2&&(n.distanceTo(new H(-636,1.64,77))>31||ot.getWorldDirection(new H).dot(e.normalize())<.928)){gi("\u0412\u0441\u0442\u0430\u043D\u044C \u0443 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430 \u0438 \u043D\u0430\u0432\u0435\u0434\u0438 \u0446\u0435\u043D\u0442\u0440 \u043D\u0430 \u0431\u0430\u043B\u043A\u043E\u043D\u044B");return}We.step!==2&&!Ft("camera")||(gi(),$f=!0)}function Vx(){$f=!1;let n=document.createElement("canvas");n.width=Math.round(640*Math.min(1,ot.aspect)),n.height=Math.round(640*Math.min(1,1/ot.aspect));let e=n.getContext("2d");e.filter=fs.style.filter||"none",e.drawImage(fs,0,0,n.width,n.height);let t=n.toDataURL("image/jpeg",.86);if(Ft("camera")&&Ln&&Math.abs(ht-514)<22&&new H(-291,1.5,87).sub(ot.position).normalize().dot(ot.getWorldDirection(new H))>.91&&!Ft("commission")){We.fountain=t,Ua("commission",8),Nn("\u0424\u043E\u0442\u043E\u0441\u0442\u0443\u0434\u0438\u044F \xB7 +8 \u043C\u043E\u043D\u0435\u0442");return}We.step===2?(We.film=t,Ns(2),Nn("\u041A\u0430\u0434\u0440 \u0433\u043E\u0442\u043E\u0432! \u041E\u0442\u043D\u0435\u0441\u0438 \u0435\u0433\u043E \u0410\u043D\u043D\u0435")):(We.last=t,Xi(),Nn("\u0421\u043D\u0438\u043C\u043E\u043A \u0432 \u0440\u0430\u0437\u0434\u0435\u043B\u0435 \xAB\u041C\u043E\u0438 \u0432\u0435\u0449\u0438\xBB"))}var Ia=null,Kf=[["\u041B\u0435\u043D\u0438\u043D\u0430, 9","\u0411\u0430\u043B\u043A\u043E\u043D\u044B \u0438 \u0430\u0442\u0442\u0438\u043A\u0438",750,-558,9.4,102,.86,[-538,10.4,71]],["\u041B\u0435\u043D\u0438\u043D\u0430, 11","\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 35",874,-617,8.8,103,.94],["\u041B\u0435\u043D\u0438\u043D\u0430, 13","\u0414\u043E\u043C \u0421\u0432\u0435\u043D\u0446\u0438\u0446\u043A\u043E\u0433\u043E",836,-653,8.4,82,.99],["\u041B\u0435\u043D\u0438\u043D\u0430, 16","\u0423\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F",880,-625,10.6,51,.75],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 28","\u0421\u0440\u0435\u0437\u0430\u043D\u043D\u044B\u0439 \u0443\u0433\u043E\u043B",875,-659,7.5,42,1.16],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 26","\u041F\u0430\u0440\u043D\u044B\u0435 \u0431\u0430\u043B\u043A\u043E\u043D\u044B",915,-652,7.2,16,.91,[-633.4,3.6,23]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 31","\u041A\u043E\u0440\u043F\u0443\u0441 \u0411\u0413\u0423",946,-625,8.2,-26,.78,[-644,5,-34]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 24","\u041C\u0435\u0434\u0430\u043B\u044C\u043E\u043D\u044B",944,-651.5,7.35,-16,.82,[-632.5,4.2,-11]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 29","\u0410\u0440\u043E\u0447\u043D\u044B\u0435 \u043E\u043A\u043D\u0430",1013,-629,6.5,-86,.79,[-644,3.7,-81]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 22","\u0410\u043A\u0430\u0434\u0435\u043C\u0438\u044F",994,-652,9,-59,.71,[-632,6.1,-51]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 27","\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0435 \u0431\u0430\u043B\u043A\u043E\u043D\u044B",1049,-629,6.23,-121,.76,[-641.2,4,-122]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 20","\u0414\u043E\u043C \u0421\u0442\u0440\u0430\u0432\u0438\u043D\u0441\u043A\u043E\u0433\u043E",1044,-648,6,-119,.81,[-630,4,-118]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 25","\u0423\u0433\u043B\u043E\u0432\u043E\u0439 \u0430\u0442\u0442\u0438\u043A",1082,-627,8.51,-162,.69,[-641.6,5.5,-169]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 18","\u0414\u0432\u0435 \u043B\u043E\u0434\u0436\u0438\u0438",1091,-645,7.18,-165,.72,[-630.6,4.8,-165]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 16","\u041A \u041A\u043E\u043C\u0441\u043E\u043C\u043E\u043B\u044C\u0441\u043A\u043E\u0439",1173,-645,6.81,-197,.83,[-630,4.1,-192]],["\u041B\u0435\u043D\u0438\u043D\u0430, 1","\u0415\u0432\u0440\u043E\u043F\u0430",408,-189,11,111,.87,[-161,5.6,90]],["\u041B\u0435\u043D\u0438\u043D\u0430, 2","\u0412\u0445\u043E\u0434 \u043D\u0430 \u0443\u0433\u043B\u0443",420,-199,9.7,53,.92,[-168,5.6,83]],["\u041B\u0435\u043D\u0438\u043D\u0430, 3","\u0410\u0440\u043A\u0430\u0434\u0430",495,-265,9.84,100,.91,[-237,11,70]],["\u041B\u0435\u043D\u0438\u043D\u0430, 4","\u041E\u0445\u0440\u0438\u0441\u0442\u044B\u0439 \u0444\u0430\u0441\u0430\u0434",516,-294,9.55,54,.95,[-274,9.4,91]],["\u041B\u0435\u043D\u0438\u043D\u0430, 5","\u041C\u0430\u0440\u043A\u0438\u0437\u044B",577,-350,9.8,100,.91,[-326,10.8,71]],["\u041B\u0435\u043D\u0438\u043D\u0430, 6 \u0438 8","\u0411\u0443\u043B\u044C\u0432\u0430\u0440",583,-361,10.11,56,.81,[-379,12.4,89]],["\u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438, 21","\u0413\u0423\u041C",690,-447,10,15,1.04,[-470,5,23]],["\u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438, 23","\u0410\u0440\u043A\u0430\u0434\u044B",671,-435,10,106,.91,[-472,6.65,72]],["\u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438, 22","\u0412\u0438\u0442\u044F\u0437\u044C",721,-495,10,111,.88,[-462,6.75,77]],["\u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438, 20","\u041D\u0430\u0446\u0431\u0430\u043D\u043A",711,-493,11.4,22,.81,[-461,6.6,46]],["\u041B\u0435\u043D\u0438\u043D\u0430, 14","\u0424\u0440\u043E\u043D\u0442\u043E\u043D",787,-554,10,57,.91,[-577,9.72,90]]],Lc=!1,zp=[[-547,94,-559,102,5.6,.84],[-627,92,-612,103,6,.79],[-638,66,-653,81,9,.83],[-616,68,-631,52,9.4,.77],[-665,56,-654,43,6.4,.84],[-643,8,-652,19,5.1,.84],[-636,-23,-625,-32,5.8,.73],[-643,-8,-651,-20,5.8,.78],[-638,-98,-629,-85,5,.85],[-642,-37,-652,-50,6.1,.79],[-639,-112,-629,-128,5.4,.95],[-641,-110,-648,-121,4.8,.72],[-636,-148,-627,-164,6.2,.89],[-637,-175,-645,-163,5.8,.86],[-636,-205,-645,-195,5.2,.83],[-178,126,-189,112,6.4,.8],[-210,64,-193,52,6.8,.82],[-287,92,-271,100,6,.76],[-282,66,-301,54,6.4,.95],[-362,92,-349,100,5.8,.78],[-372,65,-353,56,6.7,.91],[-460,3,-447,19,6.8,.86],[-437,86,-416,100,7.4,.94],[-497,89,-513,102,6.8,.93],[-478,34,-493,15,7.5,.98],[-572,70,-553,57,6.8,.87]];if(zp.length!==Kf.length)throw Error("Missing street view");function Gx(n){let[e,t,i,s,r,o,a,l]=Kf[n];if(Lc){let[c,f,h,u,d,m]=zp[n];l=[c,1.68,f],s=h,o=u,r=d,a=m}if(Fn(i,s,r,o),l){Ia=new H(...l);let c=hn.getTangentAt(i/qn),f=Math.atan2(l[0]-s,l[2]-o)-Math.atan2(-c.x,-c.z);Pt=Et=Math.atan2(Math.sin(f),Math.cos(f)),Yt=St=Math.atan2(r-l[1],Math.hypot(s-l[0],o-l[2]))}ot.zoom=a*Math.min(1,ot.aspect*1.62,1.72/ot.aspect),ot.updateProjectionMatrix(),Nn(e+" \xB7 "+t)}function Vp(){Zn(0,"\u041B\u0435\u043D\u0456\u043D\u0430  /  \u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430","\u0424\u0430\u0441\u0430\u0434\u044B"),Ct("p","\u0412\u044B\u0431\u0435\u0440\u0438 \u0434\u043E\u043C \u0434\u043B\u044F \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438. \u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0443\u043B\u0438\u0446\u044B, \u0447\u0442\u043E\u0431\u044B \u0441\u043A\u0440\u044B\u0442\u044C \u043A\u043D\u043E\u043F\u043A\u0438. \u041E\u0431\u044A\u0451\u043C\u043D\u044B\u0435 \u0444\u0430\u0441\u0430\u0434\u044B \u043F\u043E \u0441\u043D\u0438\u043C\u043A\u0430\u043C \u0440\u0430\u0437\u043D\u044B\u0445 \u043B\u0435\u0442. \u0420\u0430\u0437\u043C\u0435\u0440\u044B \u0438 \u0432\u044B\u0432\u0435\u0441\u043A\u0438 \u043F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u0435\u043B\u044C\u043D\u044B.","caption"),ct("changeView","\u0420\u0430\u043A\u0443\u0440\u0441",()=>{Lc=!Lc,Vp()},Lc?"\u0421 \u0443\u043B\u0438\u0446\u044B \u21C4":"\u041E\u0431\u0449\u0438\u0439 \u0432\u0438\u0434 \u21C4",!0);for(let[n,e]of[["\u041D\u0430 \u043F\u0435\u0440\u0435\u043A\u0440\u0451\u0441\u0442\u043A\u0435",[2,3,4,1]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430 \xB7 \u043A \u041A\u043E\u043C\u0441\u043E\u043C\u043E\u043B\u044C\u0441\u043A\u043E\u0439",[5,6,7,8,9,10,11,12,13,14]],["\u041B\u0435\u043D\u0438\u043D\u0430 \xB7 \u043E\u0442 \u0418\u043D\u0442\u0435\u0440\u043D\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0439",[15,16,17,18,19,20,21,22,23,24,0,25]]]){Ct("b",n);for(let t of e){let[i,s]=Kf[t];ct("house"+t,i,()=>Gx(t),s)}}}function Qf(){Zn(0,"\u041C\u0456\u043D\u0441\u043A  /  "+We.era,"\u041A\u0443\u0434\u0430 \u0437\u0430\u0433\u043B\u044F\u043D\u0435\u043C?"),ct("facades","\u0424\u0430\u0441\u0430\u0434\u044B",Vp,"26 \u0432\u0438\u0434\u043E\u0432"),ct("weather","\u0412\u0440\u0435\u043C\u044F \u0438 \u043F\u043E\u0433\u043E\u0434\u0430",Jp,Yp[We.weather],!0);let n=_r();ct("le","Le Gosse",Ic,"",!1,n),ct("churchGo","\u041A\u043E\u0441\u0442\u0451\u043B",kp,"",!1,n);let e=_r();ct("museum","\u0412\u044B\u0441\u0442\u0430\u0432\u043A\u0430",()=>La(0),"",!1,e),ct("hotel","\u0415\u0432\u0440\u043E\u043F\u0430",eu,"",!1,e);let t=_r();ct("store","\u0413\u0423\u041C",Qc,"",!1,t),ct("flat","\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430",jf,"",!1,t),ct("studio","\u0424\u043E\u0442\u043E\u0441\u0442\u0443\u0434\u0438\u044F",Wp,"\u0417\u0430\u043A\u0430\u0437 \u0434\u043D\u044F"),ct("friends","\u0412\u0441\u0442\u0440\u0435\u0447\u0430 \u0441 \u0434\u0440\u0443\u0433\u043E\u043C",ru);let i=_r();for(let[s,r]of[["details","\u0414\u0435\u0442\u0430\u043B\u0438"],["next","\u0414\u043E\u043C\u0430"],["jump","\u0423\u0433\u043E\u043B"]])ct("goto"+s,r,()=>{gi(),ze(s).click()},"",!1,i);ct("newRide","\u0421\u043D\u043E\u0432\u0430 \u043A \u043D\u0430\u0447\u0430\u043B\u0443",()=>Fn(0),"\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F"),Ct("p","\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043F\u0440\u043E\u0445\u043E\u0436\u0435\u0433\u043E \u0434\u043B\u044F \u0440\u0430\u0437\u0433\u043E\u0432\u043E\u0440\u0430. \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u0443\u043B\u0438\u0446\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F. \u041A\u0430\u0441\u0430\u043D\u0438\u0435 \u043F\u0443\u0441\u0442\u043E\u0433\u043E \u043C\u0435\u0441\u0442\u0430 \u0441\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441.","caption")}var fp=["\u0410\u043B\u0435\u0441\u044C","\u0406\u0440\u044B\u043D\u0430","\u041F\u0430\u0432\u0435\u043B","\u041D\u0430\u0441\u0442\u0430","\u042F\u043D","\u0412\u043E\u043B\u044C\u0433\u0430","\u041C\u0456\u043A\u043E\u043B\u0430","\u0414\u0430\u0440\u2019\u044F","\u0410\u0440\u0446\u0451\u043C","\u0421\u043E\u0444\u2019\u044F","\u0421\u044F\u0440\u0433\u0435\u0439","\u0412\u0435\u0440\u0430","\u0410\u043D\u0442\u043E\u043D","\u042F\u043D\u0430","\u041C\u0456\u0445\u0430\u0441\u044C","\u041B\u0456\u0437\u0430"],up=[["\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444","\u042F \u043F\u0430\u043B\u044E\u044E \u043D\u0430 \u0441\u0432\u044F\u0442\u043B\u043E. \u0411\u0430\u0447\u044B\u0448 \u0446\u0435\u043D\u044C \u043F\u0430\u0434 \u0431\u0430\u043B\u043A\u043E\u043D\u0430\u043C?","\u041B\u044E\u0431\u043B\u044E \u0437\u0434\u044B\u043C\u0430\u0446\u044C \u0433\u043E\u0440\u0430\u0434 \u043F\u0430\u0441\u043B\u044F \u0434\u0430\u0436\u0434\u0436\u0443. \u0423 \u043A\u043E\u0436\u043D\u0430\u0439 \u043B\u0443\u0436\u044B\u043D\u0435 \u2014 \u044F\u0448\u0447\u044D \u0430\u0434\u0437\u0456\u043D \u041C\u0456\u043D\u0441\u043A."],["\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u043E\u0440","\u041F\u0440\u044B\u0432\u0456\u0442\u0430\u043D\u043D\u0435! \u041F\u0430\u0433\u043B\u044F\u0434\u0437\u0456, \u044F\u043A \u0441\u043E\u043D\u0446\u0430 \u043A\u043B\u0430\u0434\u0437\u0435\u0446\u0446\u0430 \u043D\u0430 \u043A\u0430\u0440\u043D\u0456\u0437.","\u041A\u0430\u043B\u0456 \u0437\u0430\u0432\u044F\u0434\u0437\u0435\u0448 \u0437\u0432\u044B\u0447\u043A\u0443 \u0433\u043B\u044F\u0434\u0437\u0435\u0446\u044C \u0443\u0433\u043E\u0440\u0443, \u0437\u0430\u045E\u0441\u0451\u0434\u044B \u0431\u0443\u0434\u0437\u0435\u0448 \u0437\u043D\u0430\u0445\u043E\u0434\u0437\u0456\u0446\u044C \u043D\u0435\u0448\u0442\u0430 \u043D\u043E\u0432\u0430\u0435."],["\u041A\u0443\u0440\u044C\u0435\u0440","\u0412\u0456\u0442\u0430\u044E! \u0423 \u043C\u044F\u043D\u0435 \u044F\u0448\u0447\u044D \u0442\u0440\u044B \u043B\u0456\u0441\u0442\u044B, \u0430 \u044F \u045E\u0436\u043E \u0441\u0442\u0430\u043C\u0456\u045E\u0441\u044F.","\u0410\u0434\u043D\u043E\u0439\u0447\u044B \u044F \u0446\u044D\u043B\u044B \u0434\u0437\u0435\u043D\u044C \u0448\u0443\u043A\u0430\u045E \u0430\u0434\u0440\u0430\u0441. \u0410\u043A\u0430\u0437\u0430\u043B\u0430\u0441\u044F, \u043B\u0456\u0441\u0442 \u0431\u044B\u045E \u0434\u043B\u044F \u043C\u044F\u043D\u0435!"],["\u0425\u0443\u0434\u043E\u0436\u043D\u0438\u0446\u0430","\u041C\u0430\u043B\u044E\u044E \u0441\u0442\u0430\u0440\u044B \u0433\u043E\u0440\u0430\u0434. \u0425\u043E\u0447\u0430\u0448 \u043F\u0430\u0433\u043B\u044F\u0434\u0437\u0435\u0446\u044C?","\u041C\u043D\u0435 \u043F\u0430\u0434\u0430\u0431\u0430\u0435\u0446\u0446\u0430 \u0431\u0443\u043B\u044C\u0432\u0430\u0440 \u043D\u0430 \u041B\u0435\u043D\u0456\u043D\u0430. \u0422\u0430\u043C \u043D\u0430\u0432\u0430\u0442 \u0443\u0437\u0456\u043C\u043A\u0443 \u0448\u043C\u0430\u0442 \u043A\u043E\u043B\u0435\u0440\u0430\u045E."],["\u041C\u0443\u0437\u044B\u043A\u0430\u043D\u0442","\u0412\u0456\u0442\u0430\u044E! \u0422\u044B \u0447\u0443\u0435\u0448, \u044F\u043A \u0433\u0443\u0447\u044B\u0446\u044C \u0431\u0440\u0443\u043A \u043F\u0430\u0434 \u043A\u043E\u043B\u0430\u043C\u0456?","\u042F \u0437\u0430\u043F\u0456\u0441\u0432\u0430\u044E \u0433\u0443\u043A\u0456 \u0433\u043E\u0440\u0430\u0434\u0430. \u0414\u043E\u0436\u0434\u0436 \u043D\u0430 \u0434\u0430\u0445\u0443 \u2014 \u043C\u043E\u0439 \u043B\u044E\u0431\u0456\u043C\u044B \u0431\u0430\u0440\u0430\u0431\u0430\u043D."],["\u0411\u0430\u0440\u0438\u0441\u0442\u0430","\u0414\u043E\u0431\u0440\u044B \u0434\u0437\u0435\u043D\u044C! \u041A\u0430\u0432\u044B \u0445\u043E\u0447\u0430\u0448?","\u041C\u0430\u044F \u0431\u0430\u0431\u0443\u043B\u044F \u0437\u0430\u045E\u0441\u0451\u0434\u044B \u0434\u0430\u0434\u0430\u0432\u0430\u043B\u0430 \u045E \u043A\u0430\u0432\u0443 \u0434\u0440\u043E\u0431\u043A\u0443 \u043A\u0430\u0440\u044B\u0446\u044B. \u042F \u0442\u0430\u043A\u0441\u0430\u043C\u0430 \u0442\u0430\u043A \u0440\u0430\u0431\u043B\u044E."],["\u041F\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u0438\u043A","\u041F\u0440\u044B\u0432\u0456\u0442\u0430\u043D\u043D\u0435! \u0414\u0430\u045E\u043D\u043E \u0442\u044B \u045E \u041C\u0456\u043D\u0441\u043A\u0443?","\u041A\u043E\u0436\u043D\u044B \u0440\u0430\u0437, \u043A\u0430\u043B\u0456 \u0432\u044F\u0440\u0442\u0430\u044E\u0441\u044F, \u0456\u0434\u0443 \u043F\u0435\u0448\u0448\u0443 \u0434\u0430 \u043F\u043B\u043E\u0448\u0447\u044B \u0421\u0432\u0430\u0431\u043E\u0434\u044B."],["\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430\u0440\u044C","\u0412\u0456\u0442\u0430\u044E! \u0428\u0443\u043A\u0430\u044E \u0446\u0456\u0445\u0430\u0435 \u043C\u0435\u0441\u0446\u0430, \u043A\u0430\u0431 \u043F\u0430\u0447\u044B\u0442\u0430\u0446\u044C.","\u0423 \u0441\u0442\u0430\u0440\u043E\u0439 \u043A\u043D\u0456\u0437\u0435 \u044F \u0437\u043D\u0430\u0439\u0448\u043B\u0430 \u043B\u0456\u0441\u0442 \u0430\u0434 \u0434\u0437\u044F\u045E\u0447\u044B\u043D\u043A\u0456, \u044F\u043A\u0430\u044F \u043C\u0430\u0440\u044B\u043B\u0430 \u045E\u0431\u0430\u0447\u044B\u0446\u044C \u0431\u0443\u0434\u0443\u0447\u044B\u043D\u044E."]],Hx=["\u041B\u0430\u0432\u0443 \u0448\u0443\u043A\u0430\u0439 \u0443 \u0446\u0435\u043D\u0456.","\u0421\u0451\u043D\u043D\u044F \u0446\u0443\u0434\u043E\u045E\u043D\u044B \u0434\u0437\u0435\u043D\u044C \u0434\u043B\u044F \u0448\u043F\u0430\u0446\u044B\u0440\u0443!","\u0422\u044B \u045E\u0436\u043E \u0431\u044B\u045E \u0443 \u043A\u0430\u0432\u044F\u0440\u043D\u0456?","\u0421\u043F\u044B\u043D\u0456\u0441\u044F \u043A\u0430\u043B\u044F \u0444\u0430\u043D\u0442\u0430\u043D\u0430.","\u041C\u043D\u0435 \u043F\u0430\u0440\u0430 \u0431\u0435\u0433\u0447\u044B.","\u041F\u0435\u0440\u0430\u0434\u0430\u0432\u0430\u0439 \u043F\u0440\u044B\u0432\u0456\u0442\u0430\u043D\u043D\u0435 \u0413\u0430\u043D\u043D\u0435!"];function Uf(n){let e=null,t=n;for(let i of Vf){if(!!i.room!=!!Xt)continue;let s=i.pos.distanceTo((Xt?hs.view:ot).position);s<t&&(e=i,t=s)}return e}function dp(n,e,t){if(Xt&&!ze("card").hidden)return!1;let i=1,s=null;for(let r of Vf){if(!!Xt!=!!r.room)continue;let o=r.pos.distanceTo(t.position);if(o>27)continue;let a=r.pos.clone();if(a.y+=r.mode==="sit"||r.mode==="bench"?.79:1,a.project(t),a.z>1||a.z<0)continue;let l=innerHeight/(Math.max(1,o)*Math.tan(t.fov*Math.PI/360)*2)*t.zoom,c=Math.hypot((n-(a.x+1)*innerWidth/2)/Math.max(16,l*.39),(e-(1-a.y)*innerHeight/2)/Math.max(22,l*.87));c<i&&(i=c,s=r)}return s?.room&&s.id===20?Hp():s&&xr(s),!!s}function Gp(n){let e=window.speechSynthesis?.getVoices().find(t=>t.localService&&/^be(-|$)/i.test(t.lang));e&&ct("listen","\u041F\u0440\u0430\u0441\u043B\u0443\u0445\u0430\u0446\u044C",()=>{let t=new SpeechSynthesisUtterance(n);t.voice=e,t.lang=e.lang,speechSynthesis.speak(t)})}function xr(n,e){if(!n)return;if(!Xt){let u=ot.position.x-n.pos.x,d=ot.position.z-n.pos.z,m=Math.atan2(u,d)-(je?je.angle:ot.rotation.y-Pt);Et=Pt=Math.atan2(Math.sin(m),Math.cos(m)),St=Yt=-.052}let t=n.id+(n.room?200:0),i=n.mode==="server"?"\u042F\u0433\u043E\u0440":fp[t%fp.length],[s,r,o]=n.mode==="server"?["\u041E\u0444\u0438\u0446\u0438\u0430\u043D\u0442","\u0412\u0456\u0442\u0430\u044E! \u0428\u0442\u043E \u0431\u0443\u0434\u0437\u0435\u0448 \u043F\u0456\u0446\u044C?","\u0423 \u043D\u0430\u0441 \u0451\u0441\u0446\u044C \u043A\u0430\u0432\u0430, \u0433\u0430\u0440\u0431\u0430\u0442\u0430 \u0456 \u043B\u0456\u043C\u0430\u043D\u0430\u0434."]:up[(t+2*Math.floor(t/16))%up.length],a=We.met.includes(t);a||(We.met.push(t),Xi()),Zn(-1,"\u0420\u0430\u0437\u043C\u043E\u0432\u0430  /  "+s,i);let l=e||(a?"\u0417\u043D\u043E\u045E \u0431\u0430\u0447\u044B\u043C\u0441\u044F! \u042F\u043A \u0441\u043F\u0440\u0430\u0432\u044B?":r);Ct("blockquote",l),Gp(l);function c(){Ns(1),xr(n,"\u041D\u0430 \u0437\u0434\u044B\u043C\u043A\u0443 \u0434\u043E\u043C \u0421\u0432\u044F\u043D\u0446\u0456\u0446\u043A\u0456\u0445! \u041D\u0430 \u0440\u0430\u0433\u0443 \u041B\u0435\u043D\u0456\u043D\u0430 \u0456 \u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430. \u041F\u0430\u0437\u043D\u0430\u0435\u0448 \u044F\u0433\u043E \u043F\u0430 \u0442\u044D\u0440\u0430\u0441\u0435 \u0456 \u0447\u044B\u0440\u0432\u043E\u043D\u0430\u0439 \u0448\u044B\u043B\u044C\u0434\u0437\u0435.")}We.step===1&&ct("ask","\u0414\u0437\u0435 \u0433\u044D\u0442\u044B \u0434\u043E\u043C?",c,"\u0424\u043E\u0442\u043E",!0),We.step===2&&ct("hint","\u041F\u0430\u043A\u0430\u0436\u044B \u043D\u0430 \u043C\u0430\u043F\u0435",Hi,"\u2192",!0),ct("who","\u0420\u0430\u0441\u043A\u0430\u0436\u044B \u043F\u0440\u0430 \u0441\u044F\u0431\u0435",()=>xr(n,o)),ct("where","\u0428\u0442\u043E \u043F\u0430\u0440\u0430\u0456\u0448 \u043F\u0430\u0433\u043B\u044F\u0434\u0437\u0435\u0446\u044C?",()=>xr(n,Hx[t%6]+" "+["\u0417\u0430\u0437\u0456\u0440\u043D\u0456 \u045E \u0413\u0423\u041C.","\u0421\u0445\u0430\u0434\u0437\u0456 \u043D\u0430 \u0432\u044B\u0441\u0442\u0430\u0432\u0443.","\u041F\u0430\u0433\u043B\u044F\u0434\u0437\u0456 \u043D\u0430 \u0432\u0435\u0436\u044B \u043A\u0430\u0441\u0446\u0451\u043B\u0430.","\u0417\u0430\u0432\u0456\u0442\u0430\u0439 \u0443 \u0433\u0430\u0441\u0446\u0456\u043D\u0456\u0446\u0443 \xAB\u0415\u045E\u0440\u043E\u043F\u0430\xBB."][Math.floor(t/6)%4]));let f=Ct("input","");f.placeholder="\u0421\u043F\u0440\u043E\u0441\u0438 \u043F\u0440\u043E \u0434\u043E\u043C, \u043A\u043E\u0444\u0435, \u043F\u043E\u0433\u043E\u0434\u0443\u2026",f.maxLength=120;function h(){let u=f.value.toLowerCase();if(/дом|здым|фот|будынак|балкон/.test(u))return c();xr(n,/кав|коф|гарбат|чай/.test(u)?"\u041D\u0430 \u0420\u044D\u0432\u0430\u043B\u044E\u0446\u044B\u0439\u043D\u0430\u0439 \u0451\u0441\u0446\u044C \u0443\u0442\u0443\u043B\u044C\u043D\u0430\u044F \u043A\u0430\u0432\u044F\u0440\u043D\u044F. \u0422\u0430\u043C \u0447\u0430\u0441\u0442\u0430 \u0441\u044F\u0434\u0437\u0456\u0446\u044C \u0413\u0430\u043D\u043D\u0430.":/надвор|погод|дожд|дождж|снег/.test(u)?["\u0425\u0430\u0439 \u0441\u0430\u0431\u0435 \u0456\u0434\u0437\u0435 \u0434\u043E\u0436\u0434\u0436, \u0443 \u043C\u044F\u043D\u0435 \u0451\u0441\u0446\u044C \u043F\u0430\u0440\u0430\u0441\u043E\u043D!","\u0421\u043D\u0435\u0433 \u043D\u0430\u0433\u0430\u0434\u0432\u0430\u0435 \u043C\u043D\u0435 \u0434\u0437\u044F\u0446\u0456\u043D\u0441\u0442\u0432\u0430.","\u042F\u043A \u043F\u0440\u044B\u0433\u043E\u0436\u0430 \u0441\u0432\u0435\u0446\u0456\u0446\u044C \u0441\u043E\u043D\u0446\u0430!"][We.weather==="rain"?0:We.weather==="snow"?1:2]:/імя|зовут|кто|хто|сябе/.test(u)?"\u041C\u044F\u043D\u0435 \u0437\u0430\u0432\u0443\u0446\u044C "+i+". "+o:/віт|прив|дравст|добры/.test(u)?r:"\u041D\u0435 \u0432\u0435\u0434\u0430\u044E, \u044F\u043A \u0430\u0434\u043A\u0430\u0437\u0430\u0446\u044C. \u0421\u043F\u044B\u0442\u0430\u0439 \u043F\u0440\u0430 \u0434\u043E\u043C \u043D\u0430 \u0437\u0434\u044B\u043C\u043A\u0443, \u043A\u0430\u0432\u0443 \u0446\u0456 \u043D\u0430\u0434\u0432\u043E\u0440\u2019\u0435.")}f.onkeydown=u=>{u.key==="Enter"&&h()},ct("say","\u0421\u043F\u044B\u0442\u0430\u0446\u044C",h,"\u21B5"),ct("bye","\u0414\u0430 \u0441\u0443\u0441\u0442\u0440\u044D\u0447\u044B!",()=>gi()),Ct("p","\u0421\u0446\u0435\u043D\u0430\u0440\u043D\u044B\u0439 \u0434\u0438\u0430\u043B\u043E\u0433. \u041C\u043E\u0436\u043D\u043E \u0441\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u043E-\u0440\u0443\u0441\u0441\u043A\u0438 \u0438\u043B\u0438 \u043F\u043E-\u0431\u0435\u043B\u043E\u0440\u0443\u0441\u0441\u043A\u0438.","caption")}function Hp(){let n=We.step;Zn(1,"Le Gosse  /  \u0420\u0430\u0437\u043C\u043E\u0432\u0430","\u0413\u0430\u043D\u043D\u0430");let e=n===0?"\u0412\u043E\u0441\u044C \u0442\u0443\u0442 \u043C\u044B \u0437 \u043C\u0443\u0436\u0430\u043C \u043F\u0430\u0437\u043D\u0430\u0451\u043C\u0456\u043B\u0456\u0441\u044F. \u041F\u0430\u043C\u044F\u0442\u0430\u044E \u0431\u0430\u043B\u043A\u043E\u043D \u043D\u0430\u0434 \u0443\u0432\u0430\u0445\u043E\u0434\u0430\u043C\u2026 \u0414\u0430\u043F\u0430\u043C\u043E\u0436\u0430\u0448 \u0437\u043D\u0430\u0439\u0441\u0446\u0456 \u0433\u044D\u0442\u044B \u0434\u043E\u043C?":n===3?"\u0413\u044D\u0442\u0430 \u0436 \u0451\u043D! \u0412\u043E\u0441\u044C \u043D\u0430 \u0433\u044D\u0442\u044B\u043C \u0440\u0430\u0433\u0443 \u043C\u044B \u0456 \u0441\u0443\u0441\u0442\u0440\u044D\u043B\u0456\u0441\u044F. \u0412\u0430\u0437\u044C\u043C\u0456 \u043C\u043E\u0439 \u0441\u0442\u0430\u0440\u044B \u0444\u043E\u0442\u0430\u0430\u043F\u0430\u0440\u0430\u0442. \u0410 \u045E \u043A\u0430\u0441\u0446\u0451\u043B\u0435 \u0446\u044F\u0431\u0435 \u0447\u0430\u043A\u0430\u0435 \u0437\u0430\u043F\u0456\u0441\u043A\u0430.":n===9?"\u041F\u043E\u0447\u044B\u0440\u043A \u043C\u0430\u0451\u0439 \u0443\u043D\u0443\u0447\u043A\u0456! \u042F\u043D\u0430 \u043F\u0456\u0448\u0430, \u0448\u0442\u043E \u0456 \u045E 2050 \u0433\u043E\u0434\u0437\u0435 \u043C\u044B \u045E\u0441\u0451 \u044F\u0448\u0447\u044D \u0441\u0443\u0441\u0442\u0440\u0430\u043A\u0430\u0435\u043C\u0441\u044F \u045E \u0433\u044D\u0442\u0430\u0439 \u043A\u0430\u0432\u044F\u0440\u043D\u0456. \u0414\u0437\u044F\u043A\u0443\u0439 \u0442\u0430\u0431\u0435!":"\u0414\u0437\u044F\u043A\u0443\u0439, \u0448\u0442\u043E \u0437\u0430\u0439\u0448\u043E\u045E! \u042F\u043A \u0442\u0432\u0430\u0435 \u043F\u043E\u0448\u0443\u043A\u0456?";Ct("blockquote",e),Gp(e),n===0&&$c(0,!0),n===3&&po(We.film),[0,3,9].includes(n)?ct("accept",n===0?"\u0414\u0430\u043F\u0430\u043C\u0430\u0433\u0443!":n===3?"\u0410\u0434\u0434\u0430\u0446\u044C \u0437\u0434\u044B\u043C\u0430\u043A":"\u041F\u0435\u0440\u0430\u0434\u0430\u0446\u044C \u043B\u0456\u0441\u0442",()=>{n===3&&Ua("camera",0),Ns(n,n===0?0:15),Xt.leave(),Hi()},n?"+15":"\u2192",!0):ct("review","\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0437\u0430\u0434\u0430\u043D\u0438\u0435",Hi)}function Wx(){Zn(1,"\u041F\u043B\u043E\u0448\u0447\u0430 \u0421\u0432\u0430\u0431\u043E\u0434\u044B, 9","\u0421\u0432\u0435\u0447\u0430 \u0443 \u0430\u043B\u0442\u0430\u0440\u044F"),Ft("candle")?Ct("blockquote","\xAB\u0428\u0443\u043A\u0430\u0439 \u0430\u043A\u043D\u043E, \u0443 \u044F\u043A\u0456\u043C \u044F\u0448\u0447\u044D \u0433\u0430\u0440\u044B\u0446\u044C \u0441\u0432\u044F\u0442\u043B\u043E\xBB. \u041D\u0430 \u043E\u0431\u043E\u0440\u043E\u0442\u0435 \u043D\u0430\u0440\u0438\u0441\u043E\u0432\u0430\u043D\u0430 \u0440\u0430\u043C\u043A\u0430 \u043A\u0430\u0440\u0442\u0438\u043D\u044B."):Ct("p","\u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u043D\u0430 \u043C\u0438\u043D\u0443\u0442\u0443 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C\u0441\u044F \u0438 \u0437\u0430\u0436\u0435\u0447\u044C \u0441\u0432\u0435\u0447\u0443."),ct("light",Ft("candle")?"\u041F\u0440\u043E\u0447\u0435\u0441\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u043A\u0443":"\u0417\u0430\u0436\u0435\u0447\u044C \u0441\u0432\u0435\u0447\u0443",()=>{Ua("candle",0);let n=Ns(4);gi(n?"\u0423 \u0441\u0432\u0435\u0447\u0438 \u0437\u0430\u043F\u0438\u0441\u043A\u0430 \xB7 \u0434\u0430\u043B\u044C\u0448\u0435 \u043D\u0430 \u0432\u044B\u0441\u0442\u0430\u0432\u043A\u0443":"\u0421\u0432\u0435\u0447\u0430 \u0437\u0430\u0436\u0436\u0435\u043D\u0430")},"",!0)}function $c(n,e=!1){let i='<svg viewBox="0 0 360 164" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="164" fill="'+["#c5dcd9","#e4b891","#424669","#8fb8bb"][n]+'"/><circle cx="289" cy="42" r="24" fill="#fff0be"/><path fill="#637475" d="M0 95L60 75L84 88L149 66L257 86L360 73V164H0Z"/>';function s(r,o,a,l,c){i+='<rect x="'+r+'" y="'+o+'" width="'+a+'" height="'+l+'" fill="'+c+'"/>'}if(n===1||n===3){s(0,103,360,66,"#497480");for(let r=0;r<36;r++)s(r*103%354,104+r*11%59,9+r*13%58,2,r%4?"#92b1ab":"#f7c476");for(let r of[60,96,187])s(r,66,3,54,"#243948"),i+='<path fill="#fff2cf" d="M'+r+' 68l-22 42h22Z"/><path fill="#843a32" d="M'+(r-27)+' 115h42l-10 8h-23Z"/>'}else{for(let r=0;r<4;r++){let o=r*98-20,a=22+r*37%33;s(o,a,98,151-a,["#b96e51","#e7d6ae","#c19069","#e4be9f"][r]),s(o-2,a-4,102,7,"#513f37");for(let l=0;l<3;l++)for(let c=0;c<3;c++){let f=o+10+l*30,h=a+12+c*30;s(f-2,h-2,17,23,"#faf0c9"),s(f,h,13,19,n===2&&r===1&&c===1&&l===2?"#ffbd3f":"#344c59"),s(f+6,h,1,19,"#e3c9a3"),s(f,h+6,13,1,"#e3c9a3"),r===1&&l===2&&c===1&&(i+='<path d="M'+(f-6)+" "+(h+10)+'q11 5 25 0v11q-13 5-25 0Z" fill="#c7ba9a" stroke="#44372d"/>')}}s(0,149,360,15,"#977d65")}n===3&&(i+='<path fill="#c17857" d="M0 0H360V164H0Z M95 11V109H258V11Z" fill-rule="evenodd"/>',s(0,129,360,36,"#865844"),s(177,8,4,107,"#f7eaca"),Ft("rug")&&s(62,134,227,24,"#9b2939"),Ft("chair")&&(s(48,78,66,54,"#25605d"),s(39,107,83,29,"#33736b")),Ft("lamp")&&(s(292,68,4,66,"#3f362f"),i+='<path fill="#ffe793" d="M272 42h44l14 34h-72Z"/>')),i+="</svg>",Pa.insertAdjacentHTML("beforeend",i),e&&(Pa.lastElementChild.style.filter="sepia(.95) contrast(.85)")}function La(n){Zn(0,"\u0412\u044B\u0441\u0442\u0430\u0432\u043A\u0430  /  "+(n+1)+" \u0438\u0437 3",["\u0412\u0443\u043B\u0456\u0446\u0430","\u0412\u0435\u0442\u0440\u0430\u0437\u0456","\u0412\u044F\u0447\u044D\u0440\u043D\u0456 \u041C\u0456\u043D\u0441\u043A"][n]),$c(n);let e=_r();ct("prevArt","\u2190 \u041D\u0430\u0437\u0430\u0434",()=>La((n+2)%3),"",!1,e),ct("nextArt","\u0414\u0430\u043B\u044C\u0448\u0435 \u2192",()=>La((n+1)%3),"",!1,e),We.step===5?(Ct("p","\xAB\u0428\u0443\u043A\u0430\u0439 \u0430\u043A\u043D\u043E, \u0443 \u044F\u043A\u0456\u043C \u044F\u0448\u0447\u044D \u0433\u0430\u0440\u044B\u0446\u044C \u0441\u0432\u044F\u0442\u043B\u043E\xBB. \u0413\u0434\u0435 \u0441\u043F\u0440\u044F\u0442\u0430\u043D\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0430?"),ct("guess","\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u044D\u0442\u0443 \u043A\u0430\u0440\u0442\u0438\u043D\u0443",()=>{if(n!==2){Ct("p","\u0417\u0434\u0435\u0441\u044C \u043D\u0435\u0442 \u0441\u0432\u0435\u0442\u044F\u0449\u0435\u0433\u043E\u0441\u044F \u043E\u043A\u043D\u0430. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0434\u0440\u0443\u0433\u0443\u044E.");return}Ns(5),Hi()},"",!0)):Ct("p","\u0422\u0440\u0438 \u0430\u0432\u0442\u043E\u0440\u0441\u043A\u0438\u0435 \u0438\u043B\u043B\u044E\u0441\u0442\u0440\u0430\u0446\u0438\u0438 \u0434\u043B\u044F \u0432\u0438\u0440\u0442\u0443\u0430\u043B\u044C\u043D\u043E\u0439 \u0432\u044B\u0441\u0442\u0430\u0432\u043A\u0438.","caption")}function Kc(n,e,t){if(!Ft(n)&&We.coins<e){Ct("p","\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043C\u043E\u043D\u0435\u0442. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0437\u0430\u043A\u0430\u0437 \u0432 \u0442\u0430\u043A\u0441\u0438 \u0438\u043B\u0438 \u0444\u043E\u0442\u043E\u0441\u0442\u0443\u0434\u0438\u0438.");return}Ua(n,-e),t()}function Qc(){Zn(0,"\u0413\u0423\u041C  /  \u0418\u0433\u0440\u043E\u0432\u044B\u0435 \u043C\u043E\u043D\u0435\u0442\u044B","\u0413\u0430\u043B\u043E\u045E\u043D\u044B \u045E\u043D\u0456\u0432\u0435\u0440\u0441\u0430\u043B\u044C\u043D\u044B"),We.step===6&&ct("deliver","\u041E\u0442\u0434\u0430\u0442\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0443",()=>{Ns(6,12),Hi()},"+12",!0),Ct("p","\xAB\u041F\u0440\u044B\u043C\u0435\u0440 \u043F\u043B\u0430\u0448\u0447! \u0423 \u0434\u0430\u0436\u0434\u0436\u043B\u0456\u0432\u044B \u0434\u0437\u0435\u043D\u044C \u0451\u043D \u0442\u0430\u0431\u0435 \u0441\u043F\u0430\u0442\u0440\u044D\u0431\u0456\u0446\u0446\u0430\xBB."),Ft("coat")&&Ct("p",We.coat?"\u041F\u043B\u0430\u0449 \u043D\u0430\u0434\u0435\u0442. \u0420\u0443\u043A\u0430\u0432\u0430 \u0432\u0438\u0434\u043D\u044B \u043D\u0430 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434\u0435.":"\u041F\u043B\u0430\u0449 \u0432 \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u0435."),ct("coat",Ft("coat")?We.coat?"\u0421\u043D\u044F\u0442\u044C \u043F\u043B\u0430\u0449":"\u041D\u0430\u0434\u0435\u0442\u044C \u043F\u043B\u0430\u0449":"\u0411\u0438\u0440\u044E\u0437\u043E\u0432\u044B\u0439 \u043F\u043B\u0430\u0449",()=>Kc("coat",6,()=>{We.coat=!We.coat,Xi(),Qc()}),Ft("coat")?"\u0412 \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u0435":"6 \u043C\u043E\u043D\u0435\u0442"),ct("seeGum","\u041A \u0432\u0438\u0442\u0440\u0438\u043D\u0430\u043C",()=>Fn(687,-440,10,51))}function jf(){Zn(0,"\u0414\u043E\u043C  /  \u0418\u043D\u0442\u0435\u0440\u044C\u0435\u0440","\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u0443 \u0440\u0435\u043A\u0438"),$c(3);for(let[n,e,t]of[["rug","\u041A\u043E\u0432\u0451\u0440",4],["chair","\u041A\u0440\u0435\u0441\u043B\u043E",8],["lamp","\u0422\u043E\u0440\u0448\u0435\u0440",6]])Ft(n)||ct(n,e,()=>Kc(n,t,jf),t+" \u043C\u043E\u043D\u0435\u0442");Ct("p","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u043F\u043E \u043C\u0435\u0440\u0435 \u043F\u043E\u043A\u0443\u043F\u043E\u043A. \u0412\u0441\u0435 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u044B \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u0443 \u0442\u0435\u0431\u044F.","caption")}function eu(){Zn(0,"\u041B\u0435\u043D\u0456\u043D\u0430  /  \u0415\u045E\u0440\u043E\u043F\u0430","\u0413\u043E\u0441\u0442\u0438\u043D\u0438\u0446\u0430 \xAB\u0415\u0432\u0440\u043E\u043F\u0430\xBB"),Ct("blockquote","\u0414\u043E\u0431\u0440\u044B \u0432\u0435\u0447\u0430\u0440! \u0417 \u0432\u0435\u0440\u0445\u043D\u044F\u0433\u0430 \u043F\u0430\u0432\u0435\u0440\u0445\u0430 \u0431\u0430\u0447\u043D\u044B \u045E\u0432\u0435\u0441\u044C \u0431\u0443\u043B\u044C\u0432\u0430\u0440."),We.step===7&&ct("letter","\u0417\u0430\u0431\u0440\u0430\u0442\u044C \u043F\u0438\u0441\u044C\u043C\u043E",()=>{Ns(7),Hi()},"2050",!0),ct("rent",Ft("room")?"\u041F\u043E\u0434\u043E\u0439\u0442\u0438 \u043A \u043E\u043A\u043D\u0443":"\u0421\u043D\u044F\u0442\u044C \u043D\u043E\u043C\u0435\u0440 \u0441 \u0432\u0438\u0434\u043E\u043C",()=>Kc("room",4,()=>{Fn(430),je={kind:"window",p:new H(-206,0,98),eye:17,angle:1.06},St=Yt=-.31,Nn("\u0414\u043B\u044F \u0432\u044B\u0445\u043E\u0434\u0430 \u043D\u0430\u0436\u043C\u0438 \xAB\u041D\u0430 \u0443\u043B\u0438\u0446\u0443\xBB")}),Ft("room")?"\u041A\u043B\u044E\u0447 \u2116 7":"4 \u043C\u043E\u043D\u0435\u0442\u044B"),ct("seeHotel","\u041A \u0444\u0430\u0441\u0430\u0434\u0443",()=>Fn(375,-191,13,103))}function Wp(){Zn(0,"\u0424\u043E\u0442\u043E\u0430\u0442\u0435\u043B\u044C\u0435  /  01","\u0412\u0435\u0447\u0435\u0440\u043D\u0438\u0439 \u0444\u043E\u043D\u0442\u0430\u043D"),Ct("p","\u0421\u043D\u0438\u043C\u0438 \u0444\u043E\u043D\u0442\u0430\u043D \u043D\u0430 \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0435 \u0432 \u0432\u0435\u0447\u0435\u0440\u043D\u0438\u0445 \u043E\u0433\u043D\u044F\u0445. \u0414\u043B\u044F \u0437\u0430\u043A\u0430\u0437\u0430 \u043D\u0443\u0436\u043D\u0430 \u043F\u043B\u0451\u043D\u043E\u0447\u043D\u0430\u044F \u043A\u0430\u043C\u0435\u0440\u0430 \u0438\u0437 \u043F\u0435\u0440\u0432\u043E\u0439 \u0438\u0441\u0442\u043E\u0440\u0438\u0438."),Ft("commission")?(Ct("b","\u0421\u0435\u0440\u0438\u044F \u0433\u043E\u0442\u043E\u0432\u0430 \xB7 8 \u043C\u043E\u043D\u0435\u0442 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u044B"),po(We.fountain)):Ft("camera")?ct("eveningShot","\u0412\u044B\u0439\u0442\u0438 \u043A \u0444\u043E\u043D\u0442\u0430\u043D\u0443",()=>{Fn(514,-291,1.5,87),Ln||ze("day").click(),Nn("\u041D\u0430\u0436\u043C\u0438 \xAB\u0421\u043D\u044F\u0442\u044C\xBB")},"+8",!0):ct("beginStory","\u041A \u043F\u0435\u0440\u0432\u043E\u0439 \u0438\u0441\u0442\u043E\u0440\u0438\u0438",Hi)}function Xp(){Zn(3,"\u0418\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u044C  /  "+We.met.length+" \u0437\u043D\u0430\u043A\u043E\u043C\u0441\u0442\u0432","\u041C\u043E\u0438 \u0432\u0435\u0449\u0438");let n=["\u0413\u043E\u0440\u043E\u0434\u0441\u043A\u043E\u0439 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434",Ft("drink")&&"\u0427\u0435\u043A \u0438\u0437 Le Gosse",Ft("camera")&&"\u041F\u043B\u0451\u043D\u043E\u0447\u043D\u0430\u044F \u043A\u0430\u043C\u0435\u0440\u0430",Ft("candle")&&"\u0417\u0430\u043F\u0438\u0441\u043A\u0430",We.step===6&&"\u041E\u0442\u043A\u0440\u044B\u0442\u043A\u0430",We.step>=8&&We.step<10&&"\u041F\u0438\u0441\u044C\u043C\u043E",Ft("coat")&&"\u041F\u043B\u0430\u0449",Ft("room")&&"\u041A\u043B\u044E\u0447 \u2116 7",Ft("speed")&&"\u0428\u043E\u0441\u0441\u0435\u0439\u043D\u044B\u0439 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434"];Ct("p",n.filter(Boolean).join("  \xB7  ")),ct("decorate","\u041E\u0431\u0443\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443",jf),Ft("camera")&&!Xt&&ct("take","\u0421\u043D\u044F\u0442\u044C \u0441 \u044D\u0442\u043E\u0433\u043E \u043C\u0435\u0441\u0442\u0430",Hc,"\u2192",!0),We.best&&Ct("p","\u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430\u0435\u0437\u0434 \u2014 "+We.best+" \u0441"),po(We.last),po(We.film),po(We.fountain),Ct("p",Jf?"\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435. \u0412\u0430\u043B\u044E\u0442\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0433\u0440\u043E\u0432\u0430\u044F.":"\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u0437\u0430\u043F\u0440\u0435\u0442\u0438\u043B \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435. \u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0434\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B.","caption")}function Xx(){We.step===2&&hn===Xn&&Math.abs(ht-859)<27&&!Xt?Hc():We.step===8&&We.era===2050&&hn===Xn&&Math.abs(ht-420)<58?(Ns(8),Hi()):Ft("camera")&&Ln&&Math.abs(ht-514)<22&&!Ft("commission")?Hc():Hi()}cn("life",Qf);cn("task",Xx);cn("visit",()=>Xt===hs?Hp():Wx());cn("dismiss",()=>gi());cn("chat",()=>{Gc&&xr(Gc)});Ra.addEventListener("close",()=>{xn(),Yn=!0});function qx(){let n=qp();ze("nearby").hidden=!n,n&&(ze("nearby").textContent=n[2]+"  \u203A"),!je&&li&&ht<462&&(li=null),Gc=Uf(15),ze("chat").hidden=!Gc||Dt>4;let e=We.step;ze("task").textContent=li?"\u0413\u043E\u043D\u043A\u0430  \xB7  "+li.time.toFixed(1)+" \u0441":je?.taxi?"\u0422\u0430\u043A\u0441\u0438 \xB7 \u0434\u043E \u043E\u0442\u0435\u043B\u044F "+Math.round(Math.hypot(je.p.x+211,je.p.z-76))+" \u043C":e===2&&hn===Xn&&Math.abs(ht-859)<27?"\u25CE  \u0421\u043D\u044F\u0442\u044C \u0434\u043E\u043C":e===8&&We.era===2050&&Math.abs(ht-420)<58?"\u041F\u0440\u043E\u0447\u0435\u0441\u0442\u044C \u043F\u0438\u0441\u044C\u043C\u043E \u0438\u0437 2050":Ft("camera")&&Ln&&!Ft("commission")&&Math.abs(ht-514)<22?"\u25CE  \u0421\u043D\u044F\u0442\u044C \u0444\u043E\u043D\u0442\u0430\u043D":(e<10?"0"+(Df()+1)+"  \xB7  ":"\u2713  ")+Op[e]+"   \u203A",ze("travel").textContent=je?je.kind==="walk"?"\u0412\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434":je.kind==="window"?"\u041D\u0430 \u0443\u043B\u0438\u0446\u0443":"\u0412\u044B\u0439\u0442\u0438":"\u041F\u0435\u0448\u043A\u043E\u043C",je&&(ze("read").textContent=je.kind==="walk"?"\u041F\u0435\u0448\u043A\u043E\u043C \xB7 "+We.era:je.kind==="window"?"\u041D\u043E\u043C\u0435\u0440 7":je.auto?je.auto+" \xB7 "+Math.ceil(je.left)+" \u043C":(je.taxi?"\u0422\u0430\u043A\u0441\u0438":"\u0410\u0432\u0442\u043E")+" \xB7 "+Math.round(Dt*3.6)+" \u043A\u043C/\u0447",ze("note").textContent=je.auto?"\u0414\u043E \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438 \xB7 "+je.stop:je.kind==="window"?"\u0412\u0438\u0434 \u0438\u0437 \u043E\u043A\u043D\u0430":je.taxi?"\u041F\u043E \u041B\u0435\u043D\u0438\u043D\u0430 \u043F\u0440\u044F\u043C\u043E \u043A \xAB\u0415\u0432\u0440\u043E\u043F\u0435\xBB":je.kind==="walk"?"\u0421\u043C\u043E\u0442\u0440\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \xB7 \u0438\u0434\u0438 \u0434\u0436\u043E\u0439\u0441\u0442\u0438\u043A\u043E\u043C":"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0432\u0431\u043E\u043A \xB7 \u0442\u044F\u043D\u0438 \u0432\u043D\u0438\u0437 \u0434\u043B\u044F \u0437\u0430\u0434\u043D\u0435\u0433\u043E \u0445\u043E\u0434\u0430")}var Yx=[[399,450,"\u0415\u0432\u0440\u043E\u043F\u0430",eu],[493,534,"\u0424\u043E\u0442\u043E\u0441\u0442\u0443\u0434\u0438\u044F",Wp],[635,692,"\u0413\u0423\u041C",Qc],[840,889,"\u0412\u044B\u0441\u0442\u0430\u0432\u043A\u0430",()=>La(0)]];function qp(){return hn===Xn&&Yx.find(([n,e])=>n<=ht&&ht<=e)}cn("nearby",()=>{let n=qp();n&&n[3]()});var Zx=[[-103,76,-453,76,8.7],[-453,76,-623,71,8.8],[-623,71,-643,66,7.8],[-644,184,-634,-281,5.9],[-470,-275,-470,208,16.8],[-634,-233,-479,-211,14.8],[-480,-211,-448,-190,9],[-451,-190,-177,-145,6.6],[-177,-145,-85,-135,6.2],[-177,-145,-178,199,6.1],[-7,-135,78,-135,4.6],[-85,-135,-7,-135,4.6]];function Jx(n,e,t,i,s,r){let o=s-t,a=r-i,l=_i(((n-t)*o+(e-i)*a)/(o*o+a*a),0,1);return Math.hypot(n-t-o*l,e-i-a*l)}var Dc=new Map;for(let n of Gf){let[e,t,i,s]=n,r=Math.hypot(i,s)+2;for(let o=Math.floor((e-r)/16);o<=Math.floor((e+r)/16);o++)for(let a=Math.floor((t-r)/16);a<=Math.floor((t+r)/16);a++){let l=o*200+a;Dc.has(l)||Dc.set(l,[]),Dc.get(l).push(n)}}function $x(n,e,t){let i=t?1.03:.29,s=Zx.some(([r,o,a,l,c])=>Jx(n,e,r,o,a,l)<c+(t?-i:4.5));if(t&&!s)return!1;if(!t&&!s){if(hn===Ds&&e>79){for(let r=230;r<=Ca;r+=2){let o=tu.get(Ds)[r];if(Math.hypot(n-o.x,e-o.z)<3.3)return!0}return!1}if(n<-102){if(!(n>=-449&&n<=-184&&e>56&&e<99.4||n>=-631&&n<=-486&&e>57&&e<100))return!1}else if(!(Math.abs(n)<3.6&&e>-152&&e<82||n>=-110&&n<=5&&e>66&&e<92||Math.abs(n+68)<4&&e>64&&e<82))return!1}for(let[r,o,a,l,c,f,h]of Dc.get(Math.floor(n/16)*200+Math.floor(e/16))||[]){if(h&&Di)continue;let u=n-r,d=e-o;if(Math.abs(u*c-d*f)<a+i&&Math.abs(u*f+d*c)<l+i)return!1}return!0}var tu=new Map;for(let[n,e]of[[Xn,go],[Ds,Ca]])tu.set(n,Array.from({length:e+1},(t,i)=>n.getPointAt(i/e)));function nu(){let n=1/0,e=ht;for(let[t,i]of tu.get(hn).entries()){let s=(i.x-je.p.x)**2+(i.z-je.p.z)**2;s<n&&(n=s,e=t)}ht=e}function Kx(n,e){if(Di||je&&je.kind!=="walk")return!1;let t=new ss;t.setFromCamera({x:2*n/innerWidth-1,y:1-2*e/innerHeight},ot);for(let[i,s,r,o,a,l,c]of Gf){if(!c||r<2||o<.83||Math.hypot(ot.position.x-i,ot.position.z-s)>16)continue;let f=Math.abs(r*a)+Math.abs(o*l),h=Math.abs(o*a)+Math.abs(r*l),u=new Mi(new H(i-f,.14,s-h),new H(i+f,1.56,s+h));if(!t.ray.intersectsBox(u))continue;let d=i<-625,m=d?new H(-640+(51-s)*.026,0,s):new H(i,0,i>-460?76:73);return Zn(2,"\u041F\u0440\u043E\u043A\u0430\u0442  /  0 \u043C\u043E\u043D\u0435\u0442","\u041F\u043E\u0435\u0445\u0430\u0442\u044C \u0437\u0430 \u0440\u0443\u043B\u0451\u043C?"),Ct("p","\u041C\u0430\u0448\u0438\u043D\u0430 \u0432\u044B\u0435\u0434\u0435\u0442 \u043D\u0430 \u0441\u043E\u0441\u0435\u0434\u043D\u044E\u044E \u043F\u043E\u043B\u043E\u0441\u0443. \u041F\u043E\u0442\u044F\u043D\u0438 \u043A\u0440\u0443\u0436\u043E\u043A \u0432\u043F\u0435\u0440\u0451\u0434 \u0438 \u043E\u0442\u043A\u043B\u043E\u043D\u044F\u0439 \u0435\u0433\u043E \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430."),ct("board","\u041F\u043E\u0435\u0445\u0430\u043B\u0438",()=>{Fn(In(m.x,m.z)),je={kind:"car",p:m,angle:d?0:Math.PI/2,eye:1.36,speed:0},St=Yt=.018},"\u2192",!0),!0}return!1}function iu(){if(li=null,xn(),je?.kind==="walk"||je?.kind==="window"){nu(),je=null,Vc(),xo(),Dt=dn=rn=Pt=Et=0,St=Yt=.135;return}let n=(je?je.p:ot.position).clone().setY(0),e=je?je.angle+Pt:ot.rotation.y;Vc(),xo(),je={kind:"walk",p:n,angle:e,eye:1.63},Dt=dn=rn=Et=Pt=0,St=Yt=.054}cn("travel",iu);function pp(n=!1){Fn(n?663:482),je={kind:"car",p:new H(n?-433:-250,0,76),angle:n?-Math.PI/2:Math.PI/2,eye:1.36,taxi:n,speed:0},St=Yt=.018,Nn(n?"\u0417\u0430\u043A\u0430\u0437 \u043F\u0440\u0438\u043D\u044F\u0442 \xB7 \u043F\u0440\u044F\u043C\u043E \u0434\u043E \xAB\u0415\u0432\u0440\u043E\u043F\u044B\xBB":"\u0414\u0436\u043E\u0439\u0441\u0442\u0438\u043A \u2014 \u0433\u0430\u0437 \u0438 \u0440\u0443\u043B\u044C. \u0412\u043D\u0438\u0437 \u2014 \u0437\u0430\u0434\u043D\u0438\u0439 \u0445\u043E\u0434")}var Wc=[[-197,76,"\u0415\u0432\u0440\u043E\u043F\u0430"],[-419,76,"\u0413\u0423\u041C"],[-547,73,"\u0411\u0443\u043B\u044C\u0432\u0430\u0440"],[-612,71,"\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430"]];function Qx(n,e){let[t,i]=Wc[n],[s,r,o]=Wc[n+1];Fn(In(t,i)),je={kind:"bus",p:new H(t,0,i),eye:2.18,angle:Math.atan2(t-s,i-r),left:Math.hypot(t-s,i-r),auto:e?"\u0422\u0440\u043E\u043B\u043B\u0435\u0439\u0431\u0443\u0441":"\u0410\u0432\u0442\u043E\u0431\u0443\u0441",stop:o,idx:n},St=Yt=.074}function jx(){Zn(2,"\u041F\u0440\u043E\u043A\u0430\u0442  /  \u041B\u0438\u043D\u0438\u044F 01","\u041A\u0430\u043A \u043F\u043E\u0435\u0434\u0435\u043C?"),ct("foot",je?.kind==="walk"?"\u041D\u0430 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434":"\u0418\u0434\u0442\u0438 \u043F\u0435\u0448\u043A\u043E\u043C",()=>{gi(),iu()}),ct("drive","\u0417\u0430 \u0440\u0443\u043B\u044C \u043D\u0430 \u041B\u0435\u043D\u0438\u043D\u0430",()=>pp(),"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u043E",!0),ct("taxi","\u0422\u0430\u043A\u0441\u0438 \xB7 \u0413\u0423\u041C \u2192 \u0415\u0432\u0440\u043E\u043F\u0430",()=>pp(!0),"+5");for(let[n,[e,t,i]]of Wc.slice(0,-1).entries())ct("bus"+n,i+" \u2192 "+Wc[n+1][2],()=>Qx(n,n!==1),n===1?"\u0410\u0432\u0442\u043E\u0431\u0443\u0441":"\u0422\u0440\u043E\u043B\u043B\u0435\u0439\u0431\u0443\u0441");ct("rentBike",Ft("speed")?We.bike==="speed"?"\u0413\u043E\u0440\u043E\u0434\u0441\u043A\u043E\u0439 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434":"\u0428\u043E\u0441\u0441\u0435\u0439\u043D\u044B\u0439 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434":"\u0412\u0437\u044F\u0442\u044C \u0448\u043E\u0441\u0441\u0435\u0439\u043D\u044B\u0439 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434",()=>Kc("speed",5,()=>{We.bike=We.bike==="speed"?"town":"speed",Xi(),je?(nu(),Fn(ht)):gi("\u0412\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434 \u0432\u044B\u0431\u0440\u0430\u043D")}),Ft("speed")?"\u0421\u043C\u0435\u043D\u0438\u0442\u044C":"5 \u043C\u043E\u043D\u0435\u0442"),ct("race","\u0421\u043F\u0440\u0438\u043D\u0442 \u043F\u043E \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0443",()=>{Fn(462),li={time:0},Nn("\u0422\u044F\u043D\u0438 \u0432\u0432\u0435\u0440\u0445 \xB7 \u0434\u043E \u0444\u0438\u043D\u0438\u0448\u0430 191 \u043C")},We.best?We.best+" \u0441":"191 \u043C"),Ct("p","\u0418\u0433\u0440\u043E\u0432\u044B\u0435 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438 \u0438 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u044B \u0443\u0441\u043B\u043E\u0432\u043D\u044B\u0435. \u0414\u0436\u043E\u0439\u0441\u0442\u0438\u043A \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C, \u043E\u0431\u0437\u043E\u0440 \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u043F\u0430\u043B\u044C\u0446\u0435\u043C.","caption")}function e3(n){let e=je,t=fn?wr:(Tn.Up||0)-(Tn.Down||0),i=fn?Mo:(Tn.Right||0)-(Tn.Left||0);if(e.kind!=="window"){if(e.auto){let s=Math.min(e.left,n*Math.min(12,Math.sqrt(e.left*5),Dt+4*n));if(e.p.x-=Math.sin(e.angle)*s,e.p.z-=Math.cos(e.angle)*s,e.left-=s,Dt=s/(n||1),e.left<.05){let r=e.stop;iu(),Nn("\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \xB7 "+r)}}else{let s=e.kind==="car",r=0,o=0;if(s){let h=t*(t>=0?14:5);e.speed+=_i(h-e.speed,-9*n,n*(h?6:10)),o=e.speed,rn=i,e.angle-=i*n*Math.sign(o)*Math.min(1.16,Math.abs(o)*.32)}else o=t*3.1,r=i*3.1;let a=e.angle+(s?0:Pt),l=(r*Math.cos(a)-o*Math.sin(a))*n,c=(-o*Math.cos(a)-r*Math.sin(a))*n,f=0;for(let h of["x","z"]){let u=h==="x"?l:c;if(!u)continue;let d=e.p.x+(h==="x"?u:0),m=e.p.z+(h==="z"?u:0);$x(d,m,s)&&(e.p[h]+=u,f+=u*u)}Dt=Math.sqrt(f)/(n||1),uo+=Math.sqrt(f)*3.8,s&&!Dt&&n&&(e.speed=0),e.taxi&&Math.hypot(e.p.x+211,e.p.z-76)<9&&(e.taxi=!1,We.coins+=5,Xi(),Nn("\u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0440 \u0443 \xAB\u0415\u0432\u0440\u043E\u043F\u044B\xBB \xB7 +5 \u043C\u043E\u043D\u0435\u0442"))}je&&(je.timer=(je.timer||0)-n,je.timer<=0&&(nu(),je.timer=.21))}}function t3(){let n=je.kind,e=!!je.auto;if(n==="walk"||Math.cos(Pt)<.45)return;Ze.save();function t(i,s,r,o,a){Ze.fillStyle=i,Ze.fillRect(Dn*s,an*r,Dn*o,an*a)}if(n==="window")t("#332823",.035,0,.021,1),t("#332823",.928,0,.024,1),t("#463831",0,.79,1,.21),t("#d7b690",0,.78,1,.025),t("#473329",0,.09,1,.018);else if(t("#15272e",0,.795,1,.21),t(e?"#ddac5e":je.taxi?"#f2b322":"#557f85",0,.783,1,.016),e)t("#ebbf58",.1,0,.014,.79),t("#283836",.83,0,.022,.79),t("#212223",.28,.22,.44,.045),Ze.textAlign="center",Ze.fillStyle="#ffc670",Ze.font="600 "+Math.min(Dn*.03,an*.032)+"px monospace",Ze.fillText("01   "+je.stop.toUpperCase(),Dn*.5,an*.253);else{let i=Math.min(.32*Dn,.174*an);Ze.translate(Dn*.5,an*.858),Ze.rotate(rn*.77),Ze.beginPath(),Ze.arc(0,0,i,0,Math.PI*2),Ze.lineWidth=i*.129,Ze.strokeStyle="#192025",Ze.stroke(),Ze.fillStyle="#424c50",Ze.fillRect(-i,-.082*i,2*i,.16*i),Ze.fillRect(-i*.11,0,i*.22,i),Ze.beginPath(),Ze.arc(0,0,i*.29,0,Math.PI*2),Ze.fillStyle="#232b2c",Ze.fill(),Ze.rotate(-rn*.77),Ze.textAlign="center",Ze.font="600 "+i*.197+"px monospace",Ze.fillStyle="#deedbd",Ze.fillText(Math.round(Dt*3.6),0,.069*i)}Ze.restore()}var Yp={sun:"\u042F\u0441\u043D\u043E",rain:"\u0414\u043E\u0436\u0434\u044C",snow:"\u0421\u043D\u0435\u0433",fall:"\u041E\u0441\u0435\u043D\u044C"},Zp=[1913,1965,1995,2026,2050],n3=["sepia(.83) contrast(.91) saturate(.8)","saturate(.62) contrast(.91)","contrast(1.1) saturate(.78)","none","hue-rotate(18deg) saturate(1.22)"];function Jp(){Zn(0,"\u041A\u0430\u043C\u0435\u0440\u0430 \u0432\u0440\u0435\u043C\u0435\u043D\u0438  /  "+We.era,"\u0421\u0432\u0435\u0442 \u0438 \u0441\u0435\u0437\u043E\u043D\u044B");let n=_r();ct("lightTime",Ln?"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0434\u0435\u043D\u044C":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0432\u0435\u0447\u0435\u0440",()=>{ze("day").click(),gi()},"",!1,n),ct("cycle",We.cycle?"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0447\u0430\u0441\u044B":"\u0421\u043C\u0435\u043D\u0430 \u0434\u043D\u044F",()=>{We.cycle=!We.cycle,Xi(),gi(We.cycle?"\u0414\u0435\u043D\u044C \u0438 \u0432\u0435\u0447\u0435\u0440 \u0441\u043C\u0435\u043D\u044F\u044E\u0442\u0441\u044F \u0440\u0430\u0437 \u0432 \u043C\u0438\u043D\u0443\u0442\u0443":"\u0412\u0440\u0435\u043C\u044F \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E")},"",!1,n);let e=_r();for(let[i,s]of Object.entries(Yp))ct(i,s,()=>{We.weather=i,Xc(),gi(s)},"",We.weather===i,e);Ct("p","\u0425\u0443\u0434\u043E\u0436\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0435 \u0432\u0435\u0440\u0441\u0438\u0438 \u0433\u043E\u0440\u043E\u0434\u0430. \u0423\u043B\u0438\u0446\u044B \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442 \u0441\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u0443\u044E \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0443. \u0412\u0438\u0434\u044B \u044D\u043F\u043E\u0445 \u043F\u0440\u0438\u0434\u0443\u043C\u0430\u043D\u044B.");let t=["\u041A\u043E\u043D\u043A\u0430 \xB7 \u0441\u0435\u043F\u0438\u044F","\u0422\u0440\u043E\u043B\u043B\u0435\u0439\u0431\u0443\u0441 \xB7 \u043F\u043B\u0430\u043A\u0430\u0442\u044B","\u0410\u0432\u0442\u043E\u0431\u0443\u0441 \xB7 \u043A\u0438\u043E\u0441\u043A","\u0421\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u0433\u043E\u0440\u043E\u0434","\u0411\u0430\u0448\u043D\u0438 \xB7 \u0430\u044D\u0440\u043E\u0442\u0430\u043A\u0441\u0438"];Zp.forEach((i,s)=>ct("era"+i,String(i),()=>{We.era=i,Xc(),i===2050?(Fn(437,-356,35,9),dn=13):Fn(436,-245,4.8,76),Nn(i+" \xB7 "+t[s])},t[s],We.era===i))}function Na(){let n=new vi;en.add(n);function e(t,i,s,r,o,a,l){let c=new yt(Ui,new Zt({color:l}));return c.scale.set(r,o,a),c.position.set(t,i,s),n.add(c),c}return{group:n,part:e}}var vr=Na(),Nf=Na(),Uc=Na(),xa=Na(),{part:Tr}=vr,i3=Tr(0,1.1,0,8.5,1.49,2.4,"#16736b");Tr(0,2.17,0,8.46,1.16,2.37,"#28404b");Tr(0,2.84,0,8.75,.24,2.54,"#f3e3c1");Tr(0,1.55,0,8.62,.15,2.45,"#ffd884");for(let n=-4;n<=4;n++)Tr(n,2.17,0,.075,1.13,2.41,"#fce5bd");for(let n of[-1,1])for(let e of[-1,1]){let t=new yt(new Ut(.465,.465,.24,15),new Zt({color:2631723}));t.rotation.x=Math.PI/2,t.position.set(n*2.84,.485,e*1.174),vr.group.add(t),Tr(n*4.27,.78,e*.78,.084,.19,.363,n===1?"#fff1ba":"#ca4230")}var s3=[-1,1].map(n=>{let e=Tr(-.8,4.5,n*.4,.05,4.16,.05,"#41413b");return e.rotation.z=.69,e});for(let n=0;n<11;n++){let e=94+Math.sin(n*1.31)*22;Nf.part(-356-n*20,e/2,10,16,e,15,"#34768b");for(let t=25;t<e;t+=5)Nf.part(-356-n*20,t,10,16.4,.46,15.4,"#84ede5")}for(let n=0;n<6;n++){let e=-202-38*n;Uc.part(e,2.7,65.6,.12,5.4,.12,"#563936"),Uc.part(e,5.6,65.6,.61,.81,.61,"#f6db90"),Uc.part(e,6.09,65.6,.8,.19,.8,"#343332")}for(let[n,e]of[[-229,60.6],[-401,60.6]]){xa.part(n,1.4,e,3.9,2.7,2.12,"#9b3833"),xa.part(n,1.54,e+1.08,3.4,1.4,.11,"#23444d"),xa.part(n,2.79,e,4.45,.23,2.63,"#ead295");for(let t=0;t<8;t++)xa.part(n-1.38+t*.4,1.32,e+1.17,.31,.49,.04,["#eeb980","#9abcb9","#f9e8cd"][t%3])}var jc=document.createElement("canvas");jc.width=512;jc.height=80;var su=new On(jc);su.colorSpace=Kt;var $p=new yt(new Qt(4,.56),new vn({map:su,side:jt}));$p.position.set(.25,1.06,1.22);vr.group.add($p);var Da=Na(),Kp=[];function Fa(n,e,t,i,s,r,o,a=0){let l=new yt(new bn(1,10,7),new Zt({color:o}));return l.scale.set(i,s,r),l.position.set(n,e,t),l.rotation.z=a,Da.group.add(l),l}Fa(0,1.25,0,.93,.42,.36,"#784328");Fa(.78,1.59,0,.29,.68,.29,"#764025",-.48);Fa(1.11,1.97,0,.445,.236,.21,"#7b4932",-.51);Fa(-.98,.96,0,.15,.61,.12,"#372b25",-.27);for(let n of[-1,1])for(let e of[-1,1])Kp.push(Fa(.59*n,.62,.21*e,.112,.637,.1,"#533632"));for(let n of[-1,1])Da.part(-1.1,1.15,n*.39,2.51,.075,.075,"#473729");function Xc(){let n=Zp.indexOf(We.era);Di=n===0,qf.era(We.era),Nf.group.visible=n===4,Uc.group.visible=Di,xa.group.visible=n===2,Da.group.visible=Di,s3.forEach(i=>i.visible=n===1||n===3),i3.material.color.set(["#764233","#bc402d","#eab34f","#16736b","#394690"][n]),vr.group.scale.setScalar(Di?.75:1);let e=jc.getContext("2d");e.fillStyle="#102933",e.fillRect(0,0,512,80),e.fillStyle="#fff4c5",e.font="bold 46px Arial",e.textAlign="center",e.fillText(["\u041A\u041E\u041D\u041A\u0410","01   \u2022   \u0426\u042D\u041D\u0422\u0420","\u041C\u0406\u041D\u0421\u041A    1995","01   \u2022   \u041B\u0415\u041D\u0406\u041D\u0410","AERO    2050"][n],256,56,496),su.needsUpdate=!0;let t={rain:"brightness(.8) saturate(.65)",snow:"saturate(.43) brightness(1.06)",fall:"sepia(.4) saturate(1.35)",sun:""}[We.weather];fs.style.filter=[n3[n],t].filter(i=>i&&i!=="none").join(" ")||"none",en.fog.density=We.weather==="snow"?.006:We.weather==="rain"?.008:.00242,br=-100,Xi()}var Rf=0;function r3(n,e){if(Rf+=e,We.cycle&&Rf>60&&(ze("day").click(),Rf=0),li&&Dt>0&&(li.time+=e,ht>=653)){let l=Number(li.time.toFixed(1));We.best=Math.min(We.best||1/0,l),We.coins+=3,Xi(),li=null,Nn("\u0424\u0438\u043D\u0438\u0448 \xB7 "+l+" \u0441 \xB7 +3 \u043C\u043E\u043D\u0435\u0442\u044B")}let t=We.era===2050,s=(n*.001*(Di?3.4:7)+183)%430,r=s<215?1:-1,o=-429+(s<215?s:430-s),a=r===1?81:73;vr.group.position.set(o,t?7+Math.sin(n*.002):.03,a),vr.group.rotation.y=r===1?0:Math.PI,Di&&(Da.group.position.set(o+r*5.13,0,a),Da.group.rotation.y=vr.group.rotation.y,Kp.forEach((l,c)=>l.rotation.z=(c===1||c===2?-1:1)*.56*Math.sin(n*.009))),je&&je.kind==="car"&&!t&&Math.abs(je.p.x-o)<6&&Math.abs(je.p.z-a)<2.8&&(je.speed=0,je.p.z=a+(je.p.z>a?2.88:-2.88)),a3(n)}function o3(n){if($f&&Vx(),We.coat&&!je&&!zn&&Math.cos(Pt)>.95&&St<.33){let i=Math.min(Dn,an*1.2),s=an-Math.max(an*.145,Math.min(155*1.5,an*.25));for(let r of[-1,1]){let o=Dn/2+Math.sin(Pt)*i+r*i*.29,a=s-i*.034+r*rn*i*.033;Ze.save(),Ze.lineCap="round",Ze.lineWidth=i*.084,Ze.strokeStyle="#1c6468",Ze.beginPath(),Ze.moveTo(Dn/2+r*.47*i,an+18),Ze.lineTo(o,a+i*.047),Ze.stroke(),Ze.lineWidth=i*.066,Ze.strokeStyle="#a86743",Ze.beginPath(),Ze.moveTo(o,a+i*.028),Ze.lineTo(o,a),Ze.stroke(),Ze.restore()}}je&&t3();let e=We.weather==="rain",t=We.weather==="snow";if(We.weather!=="sun"){Ze.save(),Ze.fillStyle=t?"#fffdfaab":"#de8739cf",Ze.strokeStyle="#e9f9ff8a",Ze.lineWidth=1.3,Ze.beginPath();for(let i=0;i<(e?238:t?116:32);i++){let s=(i*.617*Dn+Dn+(e?-n*.09:Math.sin(i+n*.001)*63))%Dn,r=(i*.37*an+n*(e?1.085:t?.113:.085)*(1+i%5*.095))%an;e?(Ze.moveTo(s,r),Ze.lineTo(s-2,r+22)):(Ze.moveTo(s,r),Ze.ellipse(s,r,t?2+i%4:9,3,n*.004+i,0,Math.PI*2))}e?Ze.stroke():Ze.fill(),Ze.restore()}(We.era!==2026||We.weather!=="sun")&&(Ze.save(),Ze.font="600 18px system-ui",Ze.fillStyle="#163133dd",Ze.fillRect(14,an*.44,76,39),Ze.fillStyle="#ffefbd",Ze.fillText(We.era,24,an*.44+26),Ze.restore())}Xc();var yo={active:!1,x:0,z:0,angle:0};Sr(8,"friend",yo);var Li=null,qc="",mp=0,Qp=-1/0,jp=0;function a3(n){if(jp=n,!Li||(n-Qp>5e3&&(yo.active=!1),n-mp<100||Li.readyState!==void 0&&Li.readyState!==1))return;mp=n;let e=JSON.stringify([ot.position.x,ot.position.z,ot.rotation.y]);Li.postMessage?Li.postMessage(e):Li.send(e)}function wa(){Li?.close(),Li=null,yo.active=!1,qc=""}function gp(n){if(!/^[a-f0-9]{16}$/.test(n))return Nn("\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043A\u043E\u0434 \u043A\u043E\u043C\u043D\u0430\u0442\u044B");wa();let e=location.protocol==="file:"||!window.gameRelay;try{qc=n;let t=Li=e?new BroadcastChannel("zyvy-"+n):new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/pair/"+n);t.onmessage=i=>{if(Li!==t)return;let s;try{s=JSON.parse(i.data)}catch{return}if(!Array.isArray(s)||s.length!==3||!s.every(Number.isFinite))return;let[r,o,a]=s;Math.abs(r)>1200||Math.abs(o)>500||Math.abs(a)>100||(yo.active||Nn("\u0414\u0440\u0443\u0433 \u043D\u0430 \u0443\u043B\u0438\u0446\u0435 \xB7 \u043C\u0435\u043D\u044E \xAB\u0412\u0441\u0442\u0440\u0435\u0447\u0430\xBB"),Object.assign(yo,{x:r,z:o,angle:a+Math.PI,active:!0}),Qp=jp)},t.onclose=()=>{Li===t&&(wa(),Nn("\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u0430 \u0438\u043B\u0438 \u0437\u0430\u043D\u044F\u0442\u0430"))},ru()}catch{wa(),Ct("p","\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.")}}function ru(){if(Zn(0,"\u0414\u0432\u0430 \u0438\u0433\u0440\u043E\u043A\u0430  /  \u0412\u0441\u0442\u0440\u0435\u0447\u0430","\u0412\u043C\u0435\u0441\u0442\u0435 \u0432 \u0433\u043E\u0440\u043E\u0434\u0435"),Ct("p",window.gameRelay?"\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u044D\u0442\u0443 \u0436\u0435 \u0438\u0433\u0440\u0443 \u043D\u0430 \u0434\u0432\u0443\u0445 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430\u0445. \u0421\u043E\u0437\u0434\u0430\u0439 \u043A\u043E\u043C\u043D\u0430\u0442\u0443 \u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0439 \u0434\u0440\u0443\u0433\u0443 \u043A\u043E\u0434.":"\u0412 \u044D\u0442\u043E\u0439 \u0441\u0431\u043E\u0440\u043A\u0435 \u0432\u0441\u0442\u0440\u0435\u0447\u0430 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043C\u0435\u0436\u0434\u0443 \u0432\u043A\u043B\u0430\u0434\u043A\u0430\u043C\u0438 \u043E\u0434\u043D\u043E\u0433\u043E \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430, \u0435\u0441\u043B\u0438 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0440\u0430\u0437\u0440\u0435\u0448\u0430\u0435\u0442 \u043E\u0431\u043C\u0435\u043D. \u0414\u043B\u044F \u0434\u0432\u0443\u0445 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432 \u043D\u0443\u0436\u0435\u043D \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u0441\u0435\u0440\u0432\u0435\u0440 \u043A\u043E\u043C\u043D\u0430\u0442."),Ct("p","\u041F\u0435\u0440\u0435\u0434\u0430\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0432\u043E\u0440\u043E\u0442 \u043D\u0430 \u0443\u043B\u0438\u0446\u0435. \u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B, \u0432\u0435\u0449\u0438 \u0438 \u0437\u0430\u0434\u0430\u043D\u0438\u044F \u0443 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0441\u0432\u043E\u0438.","caption"),qc){let n=Ct("input","");n.value=qc,n.readOnly=!0,n.onclick=()=>n.select(),Ct("p",yo.active?"\u0414\u0440\u0443\u0433 \u043D\u0430 \u043A\u0430\u0440\u0442\u0435":"\u041E\u0436\u0438\u0434\u0430\u043D\u0438\u0435 \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u0438\u0433\u0440\u043E\u043A\u0430\u2026"),ct("meetHere","\u041A \u043C\u0435\u0441\u0442\u0443 \u0432\u0441\u0442\u0440\u0435\u0447\u0438",()=>Fn(501)),ct("part","\u041F\u043E\u043A\u0438\u043D\u0443\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443",()=>{wa(),ru()})}else{ct("pair","\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443",()=>gp(Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>e.toString(16).padStart(2,"0")).join("")),"",!0);let n=Ct("input","");n.placeholder="\u041A\u043E\u0434 \u0434\u0440\u0443\u0433\u0430",n.maxLength=16,ct("join","\u041F\u0440\u0438\u0441\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u044C\u0441\u044F",()=>gp(n.value.trim().toLowerCase()))}}window.addEventListener("pagehide",wa);function Nc(n){let e=Math.max(0,Math.min(.1,(n-lp)/1e3));if(lp=n,ze("book").open||ze("itinerary").open){requestAnimationFrame(Nc);return}if(Xt){ze("visit").textContent=Xt===hs?"\u0413\u0430\u043D\u043D\u0430":"\u0421\u0432\u0435\u0447\u0430",Xt.draw(n,e),requestAnimationFrame(Nc);return}if(Yn||Dt||Tn.Up||wr||e>0){if(je)e3(e);else{let t=We.bike==="speed"?11:9,i=Tn.Down?0:Tn.Up?t:t*wr;i&&zn&&(dn=_i(dn,-2.72,2.72),ht===303&&(Ip(!0),Pt=0,Yt=St=.135),xo(),Et=0,St=.135),zt&&(i=Math.min(i,Math.sqrt(7*(zt.len-zt.distance)),6.2));let s=Dt;i===0?Dt=Math.max(0,Math.sqrt(Dt)-3.75*e)**2:Dt+=_i(i-Dt,-12*e,6*e);let r=fn?Mo:(Tn.Right||0)-(Tn.Left||0);rn+=(r-rn)*(1-Math.exp(-e*(r?10:16)));let o=Math.min(qn-ht,e*(s+Dt)*.5);uo+=Rx(e,r,o)*3}sn&&(Pt=Et,Yt=St),Pt+=(Et-Pt)*(1-Math.exp(-e*18)),Yt+=(St-Yt)*(1-Math.exp(-e*18)),Px(n,e),r3(n,e),Ti.render(en,ot),Ze.clearRect(0,0,Dn,an),!je&&!zn&&Math.cos(Pt)>.6&&St<.33&&Dx(),o3(n),ze("read").textContent=Math.round(Dt*3.6)+" \u043A\u043C/\u0447 \xB7 "+(zt?"\u041A \u043A\u043E\u0441\u0442\u0451\u043B\u0443":hn===Xn?Math.floor(ht)+" \u043C \xB7 \u043A\u0440\u0443\u0433 "+_o:Math.floor(ht)+" \u043C / "+qn+" \u043C"),qx(),Yn=!1}requestAnimationFrame(Nc)}requestAnimationFrame(Nc);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
