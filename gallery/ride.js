(()=>{var lu=0,Ic=1,cu=2;var Pc=1,Pa=2,hi=3,bi=0,en=1,Be=2,Ei=0,hs=1,_o=2,Lc=3,Dc=4,hu=5,Hi=100,uu=101,fu=102,du=103,pu=104,mu=200,gu=201,_u=202,xu=203,oa=204,aa=205,yu=206,vu=207,Mu=208,Su=209,bu=210,Tu=211,wu=212,Eu=213,Au=214,La=0,Da=1,Ua=2,us=3,Na=4,Fa=5,Ba=6,Oa=7,xo=0,za=1,Cu=2,Ai=0,Ru=1,Iu=2,Pu=3,Lu=4,Du=5,Uu=6,Nu=7;var Uc=300,Ss=301,bs=302,ka=303,Va=304,yo=306,ai=1e3,Gi=1001,la=1002,An=1003,Fu=1004;var vo=1005;var Un=1006,Ga=1007;var ii=1008;var ui=1009,Nc=1010,Fc=1011,Mr=1012,Ha=1013,$i=1014,si=1015,Sr=1016,Wa=1017,Xa=1018,Ts=1020,Bc=35902,Oc=1021,zc=1022,Yn=1023,kc=1024,Vc=1025,cs=1026,fs=1027,qa=1028,Ya=1029,Gc=1030,Za=1031;var Ja=1033,Mo=33776,So=33777,bo=33778,To=33779,$a=35840,Ka=35841,Qa=35842,ja=35843,tl=36196,el=37492,nl=37496,il=37808,sl=37809,rl=37810,ol=37811,al=37812,ll=37813,cl=37814,hl=37815,ul=37816,fl=37817,dl=37818,pl=37819,ml=37820,gl=37821,wo=36492,_l=36494,xl=36495,Hc=36283,yl=36284,vl=36285,Ml=36286;var qr=2300,ca=2301,ra=2302,gc=2400,_c=2401,xc=2402;var Bu=3200,Ou=3201;var Sl=0,zu=1,Ci="",Fe="srgb",ds="srgb-linear",Yr="linear",be="srgb";var ls=7680;var yc=519,ku=512,Vu=513,Gu=514,Wc=515,Hu=516,Wu=517,Xu=518,qu=519,vc=35044,Xc=35048;var qc="300 es",ri=2e3,Zr=2001;var Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dh=1234567,Gr=Math.PI/180,sr=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function Yc(i,t){return(i%t+t)%t}function ed(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function nd(i,t,e){return i!==t?(e-i)/(t-i):0}function Hr(i,t,e){return(1-e)*i+e*t}function id(i,t,e,n){return Hr(i,t,1-Math.exp(-e*n))}function sd(i,t=1){return t-Math.abs(Yc(i,t*2)-t)}function rd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function od(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ad(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ld(i,t){return i+Math.random()*(t-i)}function cd(i){return i*(.5-Math.random())}function hd(i){i!==void 0&&(Dh=i);let t=Dh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ud(i){return i*Gr}function fd(i){return i*sr}function dd(i){return(i&i-1)===0&&i!==0}function pd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function md(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var on={DEG2RAD:Gr,RAD2DEG:sr,generateUUID:ws,clamp:te,euclideanModulo:Yc,mapLinear:ed,inverseLerp:nd,lerp:Hr,damp:id,pingpong:sd,smoothstep:rd,smootherstep:od,randInt:ad,randFloat:ld,randFloatSpread:cd,seededRandom:hd,degToRad:ud,radToDeg:fd,isPowerOfTwo:dd,ceilPowerOfTwo:pd,floorPowerOfTwo:md,setQuaternionFromProperEuler:gd,normalize:gn,denormalize:tr},Tt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],_=s[7],A=s[2],S=s[5],C=s[8];return r[0]=o*x+a*v+l*A,r[3]=o*m+a*y+l*S,r[6]=o*p+a*_+l*C,r[1]=c*x+u*v+h*A,r[4]=c*m+u*y+h*S,r[7]=c*p+u*_+h*C,r[2]=f*x+d*v+g*A,r[5]=f*m+d*y+g*S,r[8]=f*p+d*_+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=e*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xl.makeScale(t,e)),this}rotate(t){return this.premultiply(Xl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xl=new Kt;function Zc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yu(){let i=rr("canvas");return i.style.display="block",i}var Uh={};function Ki(i){i in Uh||(Uh[i]=!0,console.warn(i))}function Zu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ju(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $u(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Nh=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fh=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _d(){let i={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?Yr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ds]:{primaries:t,whitePoint:n,transfer:Yr,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),i}var ce=_d();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vs,ha=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vs===void 0&&(Vs=rr("canvas")),Vs.width=t.width,Vs.height=t.height;let n=Vs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Vs}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=rr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xd=0,or=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ql(s[o].image)):r.push(ql(s[o]))}else r=ql(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yd=0,Qe=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=Un,o=ii,a=Yn,l=ui,c=i.DEFAULT_ANISOTROPY,u=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=ws(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ai:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case la:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ai:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case la:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Uc;Qe.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,A=(p+1)/2,S=(u+f)/4,C=(h+x)/4,U=(g+m)/4;return y>_&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=C/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=U/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=C/r,s=U/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ua=class extends Ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Qe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new or(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jr=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fa=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let m=1-a,p=l*f+c*d+u*g+h*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let A=Math.sqrt(y),S=Math.atan2(A,p*v);m=Math.sin(m*S)/A,a=Math.sin(a*S)/A}let _=a*v;if(l=l*m+f*_,c=c*m+d*_,u=u*m+g*_,h=h*m+x*_,m===1-a){let A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*h+l*d-c*f,t[e+1]=l*g+u*f+c*h-a*d,t[e+2]=c*g+u*d+a*f-l*h,t[e+3]=u*g-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yl.copy(this).projectOnVector(t),this.sub(Yl)}reflect(t){return this.sub(Yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yl=new F,Bh=new xn,ci=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Nr),Oo.subVectors(this.max,Nr),Gs.subVectors(t.a,Nr),Hs.subVectors(t.b,Nr),Ws.subVectors(t.c,Nr),Ni.subVectors(Hs,Gs),Fi.subVectors(Ws,Hs),ss.subVectors(Gs,Ws);let e=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-ss.z,ss.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,ss.z,0,-ss.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-ss.y,ss.x,0];return!Zl(e,Gs,Hs,Ws,Oo)||(e=[1,0,0,0,1,0,0,0,1],!Zl(e,Gs,Hs,Ws,Oo))?!1:(zo.crossVectors(Ni,Fi),e=[zo.x,zo.y,zo.z],Zl(e,Gs,Hs,Ws,Oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},_i=[new F,new F,new F,new F,new F,new F,new F,new F],ti=new F,Bo=new ci,Gs=new F,Hs=new F,Ws=new F,Ni=new F,Fi=new F,ss=new F,Nr=new F,Oo=new F,zo=new F,rs=new F;function Zl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rs.fromArray(i,r);let a=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=t.dot(rs),c=e.dot(rs),u=n.dot(rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var vd=new ci,Fr=new F,Jl=new F,Wi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);let e=Fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(Jl)),this.expandByPoint(Fr.copy(t.center).sub(Jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new F,$l=new F,ko=new F,Bi=new F,Kl=new F,Vo=new F,Ql=new F,$r=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$l.copy(t).add(e).multiplyScalar(.5),ko.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub($l);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ko),a=Bi.dot(this.direction),l=-Bi.dot(ko),c=Bi.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy($l).addScaledVector(ko,f),d}intersectSphere(t,e){xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){Kl.subVectors(e,t),Vo.subVectors(n,t),Ql.crossVectors(Kl,Vo);let o=this.direction.dot(Ql),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,t);let l=a*this.direction.dot(Vo.crossVectors(Bi,Vo));if(l<0)return null;let c=a*this.direction.dot(Kl.cross(Bi));if(c<0||l+c>o)return null;let u=-a*Bi.dot(Ql);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class i{constructor(t,e,n,s,r,o,a,l,c,u,h,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,f,d,g,x,m)}set(t,e,n,s,r,o,a,l,c,u,h,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),o=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,g=c*u,x=c*h;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,g=c*u,x=c*h;e[0]=f-x*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;e[0]=l*u,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+g,e[10]=f-x*h}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Md,t,Sd)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Oi.crossVectors(n,Ln),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Oi.crossVectors(n,Ln)),Oi.normalize(),Go.crossVectors(Ln,Oi),s[0]=Oi.x,s[4]=Go.x,s[8]=Ln.x,s[1]=Oi.y,s[5]=Go.y,s[9]=Ln.y,s[2]=Oi.z,s[6]=Go.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],y=n[7],_=n[11],A=n[15],S=s[0],C=s[4],U=s[8],E=s[12],M=s[1],N=s[5],W=s[9],G=s[13],O=s[2],K=s[6],$=s[10],ot=s[14],Y=s[3],Z=s[7],Mt=s[11],mt=s[15];return r[0]=o*S+a*M+l*O+c*Y,r[4]=o*C+a*N+l*K+c*Z,r[8]=o*U+a*W+l*$+c*Mt,r[12]=o*E+a*G+l*ot+c*mt,r[1]=u*S+h*M+f*O+d*Y,r[5]=u*C+h*N+f*K+d*Z,r[9]=u*U+h*W+f*$+d*Mt,r[13]=u*E+h*G+f*ot+d*mt,r[2]=g*S+x*M+m*O+p*Y,r[6]=g*C+x*N+m*K+p*Z,r[10]=g*U+x*W+m*$+p*Mt,r[14]=g*E+x*G+m*ot+p*mt,r[3]=v*S+y*M+_*O+A*Y,r[7]=v*C+y*N+_*K+A*Z,r[11]=v*U+y*W+_*$+A*Mt,r[15]=v*E+y*G+_*ot+A*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+m*(+e*c*h-e*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+p*(-s*a*u-e*l*h+e*a*f+s*o*h-n*o*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=h*m*c-x*f*c+x*l*d-a*m*d-h*l*p+a*f*p,y=g*f*c-u*m*c-g*l*d+o*m*d+u*l*p-o*f*p,_=u*x*c-g*h*c+g*a*d-o*x*d-u*a*p+o*h*p,A=g*h*l-u*x*l-g*a*f+o*x*f+u*a*m-o*h*m,S=e*v+n*y+s*_+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/S;return t[0]=v*C,t[1]=(x*f*r-h*m*r-x*s*d+n*m*d+h*s*p-n*f*p)*C,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*C,t[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*d-n*l*d)*C,t[4]=y*C,t[5]=(u*m*r-g*f*r+g*s*d-e*m*d-u*s*p+e*f*p)*C,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*C,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*d+e*l*d)*C,t[8]=_*C,t[9]=(g*h*r-u*x*r-g*n*d+e*x*d+u*n*p-e*h*p)*C,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*C,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*d-e*a*d)*C,t[12]=A*C,t[13]=(u*x*s-g*h*s+g*n*f-e*x*f-u*n*m+e*h*m)*C,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*C,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*f+e*a*f)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,x=o*u,m=o*h,p=a*h,v=l*c,y=l*u,_=l*h,A=n.x,S=n.y,C=n.z;return s[0]=(1-(x+p))*A,s[1]=(d+_)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(f+p))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(g+y)*C,s[9]=(m-v)*C,s[10]=(1-(f+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Xs.set(s[0],s[1],s[2]).length(),o=Xs.set(s[4],s[5],s[6]).length(),a=Xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ei.copy(this);let c=1/r,u=1/o,h=1/a;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,e.setFromRotationMatrix(ei),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ri){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(a===ri)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Zr)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ri){let l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(o-r),f=(e+t)*c,d=(n+s)*u,g,x;if(a===ri)g=(o+r)*h,x=-2*h;else if(a===Zr)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xs=new F,ei=new me,Md=new F(0,0,0),Sd=new F(1,1,1),Oi=new F,Go=new F,Ln=new F,Oh=new me,zh=new xn,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zh.setFromEuler(this),this.setFromQuaternion(zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bd=0,kh=new F,qs=new xn,yi=new me,Ho=new F,Br=new F,Td=new F,wd=new xn,Vh=new F(1,0,0),Gh=new F(0,1,0),Hh=new F(0,0,1),Wh={type:"added"},Ed={type:"removed"},Ys={type:"childadded",child:null},jl={type:"childremoved",child:null},Ye=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new un,n=new xn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Kt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(Vh,t)}rotateY(t){return this.rotateOnAxis(Gh,t)}rotateZ(t){return this.rotateOnAxis(Hh,t)}translateOnAxis(t,e){return kh.copy(t).applyQuaternion(this.quaternion),this.position.add(kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vh,t)}translateY(t){return this.translateOnAxis(Gh,t)}translateZ(t){return this.translateOnAxis(Hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ho.copy(t):Ho.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Br,Ho,this.up):yi.lookAt(Ho,Br,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(yi),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wh),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ed),jl.child=t,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wh),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,Td),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new F(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new F,vi=new F,tc=new F,Mi=new F,Zs=new F,Js=new F,Xh=new F,ec=new F,nc=new F,ic=new F,sc=new Se,rc=new Se,oc=new Se,Vi=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),vi.subVectors(n,e),tc.subVectors(t,e);let o=ni.dot(ni),a=ni.dot(vi),l=ni.dot(tc),c=vi.dot(vi),u=vi.dot(tc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return sc.setScalar(0),rc.setScalar(0),oc.setScalar(0),sc.fromBufferAttribute(t,e),rc.fromBufferAttribute(t,n),oc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sc,r.x),o.addScaledVector(rc,r.y),o.addScaledVector(oc,r.z),o}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),vi.subVectors(t,e),ni.cross(vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),ni.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Zs.subVectors(s,n),Js.subVectors(r,n),ec.subVectors(t,n);let l=Zs.dot(ec),c=Js.dot(ec);if(l<=0&&c<=0)return e.copy(n);nc.subVectors(t,s);let u=Zs.dot(nc),h=Js.dot(nc);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Zs,o);ic.subVectors(t,r);let d=Zs.dot(ic),g=Js.dot(ic);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Js,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Xh.subVectors(r,s),a=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(Xh,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(Zs,o).addScaledVector(Js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function ac(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=Yc(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ac(o,r,t+1/3),this.g=ac(o,r,t),this.b=ac(o,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=Ku[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return ce.fromWorkingColorSpace(hn.copy(this),t),Math.round(te(hn.r*255,0,255))*65536+Math.round(te(hn.g*255,0,255))*256+Math.round(te(hn.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=Fe){ce.fromWorkingColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Wo);let n=Hr(zi.h,Wo.h,e),s=Hr(zi.s,Wo.s,e),r=Hr(zi.l,Wo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Ht;Ht.NAMES=Ku;var Ad=0,wi=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=hs,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=aa,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oa&&(n.blendSrc=this.blendSrc),this.blendDst!==aa&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Nn=class extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ge=new F,Xo=new Tt,Cd=0,Ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vc,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xo.fromBufferAttribute(this,e),Xo.applyMatrix3(t),this.setXY(e,Xo.x,Xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=tr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=gn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=tr(e,this.array)),e}setX(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=tr(e,this.array)),e}setY(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=tr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=tr(e,this.array)),e}setW(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array),s=gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array),s=gn(s,this.array),r=gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vc&&(t.usage=this.usage),t}};var Kr=class extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qr=class extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rd=0,Wn=new me,lc=new Ye,$s=new F,Dn=new ci,Or=new ci,$e=new F,je=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zc(t)?Qr:Kr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return lc.lookAt(t),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Or.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(Dn.min,Or.min),Dn.expandByPoint($e),$e.addVectors(Dn.max,Or.max),Dn.expandByPoint($e)):(Dn.expandByPoint(Or.min),Dn.expandByPoint(Or.max))}Dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)$e.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(t,c),$e.add($s)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new F,l[U]=new F;let c=new F,u=new F,h=new F,f=new Tt,d=new Tt,g=new Tt,x=new F,m=new F;function p(U,E,M){c.fromBufferAttribute(n,U),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,M),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let N=1/(d.x*g.y-g.x*d.y);isFinite(N)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(N),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(N),a[U].add(x),a[E].add(x),a[M].add(x),l[U].add(m),l[E].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let U=0,E=v.length;U<E;++U){let M=v[U],N=M.start,W=M.count;for(let G=N,O=N+W;G<O;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let y=new F,_=new F,A=new F,S=new F;function C(U){A.fromBufferAttribute(s,U),S.copy(A);let E=a[U];y.copy(E),y.sub(A.multiplyScalar(A.dot(E))).normalize(),_.crossVectors(S,E);let N=_.dot(l[U])<0?-1:1;o.setXYZW(U,y.x,y.y,y.z,N)}for(let U=0,E=v.length;U<E;++U){let M=v[U],N=M.start,W=M.count;for(let G=N,O=N+W;G<O;G+=3)C(t.getX(G+0)),C(t.getX(G+1)),C(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,u=new F,h=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new Ke(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qh=new me,os=new $r,qo=new Wi,Yh=new F,Yo=new F,Zo=new F,Jo=new F,cc=new F,$o=new F,Zh=new F,Ko=new F,he=class extends Ye{constructor(t=new je,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){$o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(cc.fromBufferAttribute(h,t),o?$o.addScaledVector(cc,u):$o.addScaledVector(cc.sub(e),u))}e.add($o)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(qo.containsPoint(os.origin)===!1&&(os.intersectSphere(qo,Yh)===null||os.origin.distanceToSquared(Yh)>(t.far-t.near)**2))&&(qh.copy(r).invert(),os.copy(t.ray).applyMatrix4(qh),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,A=y;_<A;_+=3){let S=a.getX(_),C=a.getX(_+1),U=a.getX(_+2);s=Qo(this,p,t,n,c,u,h,S,C,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=Qo(this,o,t,n,c,u,h,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,A=y;_<A;_+=3){let S=_,C=_+1,U=_+2;s=Qo(this,p,t,n,c,u,h,S,C,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,y=m+1,_=m+2;s=Qo(this,o,t,n,c,u,h,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Id(i,t,e,n,s,r,o,a){let l;if(t.side===en?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===bi,a),l===null)return null;Ko.copy(a),Ko.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ko);return c<e.near||c>e.far?null:{distance:c,point:Ko.clone(),object:i}}function Qo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Yo),i.getVertexPosition(l,Zo),i.getVertexPosition(c,Jo);let u=Id(i,t,e,n,Yo,Zo,Jo,Zh);if(u){let h=new F;Vi.getBarycoord(Zh,Yo,Zo,Jo,h),s&&(u.uv=Vi.getInterpolatedAttribute(s,a,l,c,h,new Tt)),r&&(u.uv1=Vi.getInterpolatedAttribute(r,a,l,c,h,new Tt)),o&&(u.normal=Vi.getInterpolatedAttribute(o,a,l,c,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};Vi.getNormal(Yo,Zo,Jo,f.normal),u.face=f,u.barycoord=h}return u}var Xi=class i extends je{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(h,2));function g(x,m,p,v,y,_,A,S,C,U,E){let M=_/C,N=A/U,W=_/2,G=A/2,O=S/2,K=C+1,$=U+1,ot=0,Y=0,Z=new F;for(let Mt=0;Mt<$;Mt++){let mt=Mt*N-G;for(let yt=0;yt<K;yt++){let ht=yt*M-W;Z[x]=ht*v,Z[m]=mt*y,Z[p]=O,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[p]=S>0?1:-1,u.push(Z.x,Z.y,Z.z),h.push(yt/C),h.push(1-Mt/U),ot+=1}}for(let Mt=0;Mt<U;Mt++)for(let mt=0;mt<C;mt++){let yt=f+mt+K*Mt,ht=f+mt+K*(Mt+1),tt=f+(mt+1)+K*(Mt+1),_t=f+(mt+1)+K*Mt;l.push(yt,ht,_t),l.push(ht,tt,_t),Y+=6}a.addGroup(d,Y,E),d+=Y,f+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let s in n)t[s]=n[s]}return t}function Pd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Qu={clone:Es,merge:dn},Ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ld,this.fragmentShader=Dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},jr=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new F,Jh=new Tt,$h=new Tt,qe=class extends jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,Jh,$h),e.subVectors($h,Jh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ks=-90,Qs=1,lr=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(Ks,Qs,t,e);s.layers=this.layers,this.add(s);let r=new qe(Ks,Qs,t,e);r.layers=this.layers,this.add(r);let o=new qe(Ks,Qs,t,e);o.layers=this.layers,this.add(o);let a=new qe(Ks,Qs,t,e);a.layers=this.layers,this.add(a);let l=new qe(Ks,Qs,t,e);l.layers=this.layers,this.add(l);let c=new qe(Ks,Qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},to=class extends Qe{constructor(t,e,n,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Ss,super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cr=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new to(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Ei});r.uniforms.tEquirect.value=e;let o=new he(s,r),a=e.minFilter;return e.minFilter===ii&&(e.minFilter=Un),new lr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},oi=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ud={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ud)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},eo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ps=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ur=class extends Qe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=An,u=An,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fr=class extends Ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new me,Kh=new me,jo=[],Qh=new ci,Nd=new me,zr=new he,kr=new Wi,ms=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Qh.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Qh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),kr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),Kh.multiplyMatrices(n,js),zr.matrixWorld=Kh,zr.raycast(t,jo);for(let o=0,a=jo.length;o<a;o++){let l=jo[o];l.instanceId=r,l.object=this,e.push(l)}jo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ur(new Float32Array(s*this.count),s,this.count,qa,si));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hc=new F,Fd=new F,Bd=new Kt,_n=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hc.subVectors(n,e).cross(Fd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(hc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bd.getNormalMatrix(t),s=this.coplanarPoint(hc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new Wi,ta=new F,dr=class{constructor(t=new _n,e=new _n,n=new _n,s=new _n,r=new _n,o=new _n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,m-d,_-p).normalize(),n[1].setComponents(l+r,f+c,m+d,_+p).normalize(),n[2].setComponents(l+o,f+u,m+g,_+v).normalize(),n[3].setComponents(l-o,f-u,m-g,_-v).normalize(),n[4].setComponents(l-a,f-h,m-x,_-y).normalize(),e===ri)n[5].setComponents(l+a,f+h,m+x,_+y).normalize();else if(e===Zr)n[5].setComponents(a,h,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ta.x=s.normal.x>0?t.max.x:t.min.x,ta.y=s.normal.y>0?t.max.y:t.min.y,ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var yn=class extends Qe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},no=class extends Qe{constructor(t,e,n,s,r,o,a,l,c,u=cs){if(u!==cs&&u!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===cs&&(n=$i),n===void 0&&u===fs&&(n=Ts),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:An,this.minFilter=l!==void 0?l:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Tt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new me;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(te(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(te(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},pr=class extends Bn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},da=class extends pr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $c(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ea=new F,uc=new $c,fc=new $c,dc=new $c,mr=class extends Bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(ea.subVectors(s[0],s[1]).add(s[0]),c=ea);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ea.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ea),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),uc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,m),fc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,m),dc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(uc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),fc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),dc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(uc.calc(l),fc.calc(l),dc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function jh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Od(i,t){let e=1-i;return e*e*t}function zd(i,t){return 2*(1-i)*i*t}function kd(i,t){return i*i*t}function Wr(i,t,e,n){return Od(i,t)+zd(i,e)+kd(i,n)}function Vd(i,t){let e=1-i;return e*e*e*t}function Gd(i,t){let e=1-i;return 3*e*e*i*t}function Hd(i,t){return 3*(1-i)*i*i*t}function Wd(i,t){return i*i*i*t}function Xr(i,t,e,n,s){return Vd(i,t)+Gd(i,e)+Hd(i,n)+Wd(i,s)}var io=class extends Bn{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xr(t,s.x,r.x,o.x,a.x),Xr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gr=class extends Bn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xr(t,s.x,r.x,o.x,a.x),Xr(t,s.y,r.y,o.y,a.y),Xr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},so=class extends Bn{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends Bn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends Bn{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Wr(t,s.x,r.x,o.x),Wr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends Bn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Wr(t,s.x,r.x,o.x),Wr(t,s.y,r.y,o.y),Wr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(jh(a,l.x,c.x,u.x,h.x),jh(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},Mc=Object.freeze({__proto__:null,ArcCurve:da,CatmullRomCurve3:mr,CubicBezierCurve:io,CubicBezierCurve3:gr,EllipseCurve:pr,LineCurve:so,LineCurve3:pa,QuadraticBezierCurve:ro,QuadraticBezierCurve3:ma,SplineCurve:oo}),ga=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Mc[s.type]().fromJSON(s))}return this}},ao=class extends ga{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new so(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ro(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new io(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new oo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new pr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},lo=class i extends je{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=te(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new F,f=new Tt,d=new F,g=new F,x=new F,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=e;v++){let y=n+v*u*s,_=Math.sin(y),A=Math.cos(y);for(let S=0;S<=t.length-1;S++){h.x=t[S].x*_,h.y=t[S].y,h.z=t[S].x*A,o.push(h.x,h.y,h.z),f.x=v/e,f.y=S/(t.length-1),a.push(f.x,f.y);let C=l[3*S+0]*_,U=l[3*S+1],E=l[3*S+0]*A;c.push(C,U,E)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let _=y+v*t.length,A=_,S=_+t.length,C=_+t.length+1,U=_+1;r.push(A,S,U),r.push(C,U,S)}this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ye=class i extends je{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new oe(h,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(d,2));function v(){let _=new F,A=new F,S=0,C=(e-t)/n;for(let U=0;U<=r;U++){let E=[],M=U/r,N=M*(e-t)+t;for(let W=0;W<=s;W++){let G=W/s,O=G*l+a,K=Math.sin(O),$=Math.cos(O);A.x=N*K,A.y=-M*n+m,A.z=N*$,h.push(A.x,A.y,A.z),_.set(K,C,$).normalize(),f.push(_.x,_.y,_.z),d.push(G,1-M),E.push(g++)}x.push(E)}for(let U=0;U<s;U++)for(let E=0;E<r;E++){let M=x[E][U],N=x[E+1][U],W=x[E+1][U+1],G=x[E][U+1];(t>0||E!==0)&&(u.push(M,N,G),S+=3),(e>0||E!==r-1)&&(u.push(N,W,G),S+=3)}c.addGroup(p,S,0),p+=S}function y(_){let A=g,S=new Tt,C=new F,U=0,E=_===!0?t:e,M=_===!0?1:-1;for(let W=1;W<=s;W++)h.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let N=g;for(let W=0;W<=s;W++){let O=W/s*l+a,K=Math.cos(O),$=Math.sin(O);C.x=E*$,C.y=m*M,C.z=E*K,h.push(C.x,C.y,C.z),f.push(0,M,0),S.x=K*.5+.5,S.y=$*.5*M+.5,d.push(S.x,S.y),g++}for(let W=0;W<s;W++){let G=A+W,O=N+W;_===!0?u.push(O,O+1,G):u.push(O+1,O,G),U+=3}c.addGroup(p,U,_===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_r=class i extends ye{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_a=class i extends je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new F,_=new F,A=new F;for(let S=0;S<e.length;S+=3)d(e[S+0],y),d(e[S+1],_),d(e[S+2],A),l(y,_,A,v)}function l(v,y,_,A){let S=A+1,C=[];for(let U=0;U<=S;U++){C[U]=[];let E=v.clone().lerp(_,U/S),M=y.clone().lerp(_,U/S),N=S-U;for(let W=0;W<=N;W++)W===0&&U===S?C[U][W]=E:C[U][W]=E.clone().lerp(M,W/N)}for(let U=0;U<S;U++)for(let E=0;E<2*(S-U)-1;E++){let M=Math.floor(E/2);E%2===0?(f(C[U][M+1]),f(C[U+1][M]),f(C[U][M])):(f(C[U][M+1]),f(C[U+1][M+1]),f(C[U+1][M]))}}function c(v){let y=new F;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){let v=new F;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=m(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;o.push(_,1-A)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],A=o[v+4],S=Math.max(y,_,A),C=Math.min(y,_,A);S>.9&&C<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){let v=new F,y=new F,_=new F,A=new F,S=new Tt,C=new Tt,U=new Tt;for(let E=0,M=0;E<r.length;E+=9,M+=6){v.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),S.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),U.set(o[M+4],o[M+5]),A.copy(v).add(y).add(_).divideScalar(3);let N=m(A);x(S,M+0,v,N),x(C,M+2,y,N),x(U,M+4,_,N)}}function x(v,y,_,A){A<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var gs=class extends ao{constructor(t){super(t),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ao().fromJSON(s))}return this}},Sc=class{static triangulate(t,e,n=2){let s=e&&e.length,r=s?e[0]*n:t.length,o=ju(t,0,r,n,!0),a=[];if(!o||o.next===o.prev)return a;let l,c,u,h,f,d,g;if(s&&(o=Jd(t,e,o,n)),t.length>80*n){l=u=t[0],c=h=t[1];for(let x=n;x<r;x+=n)f=t[x],d=t[x+1],f<l&&(l=f),d<c&&(c=d),f>u&&(u=f),d>h&&(h=d);g=Math.max(u-l,h-c),g=g!==0?32767/g:0}return co(o,a,n,l,c,g,0),a}};function ju(i,t,e,n,s){let r,o;if(s===op(i,t,e,n)>0)for(r=t;r<e;r+=n)o=tu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=tu(r,i[r],i[r+1],o);return o&&bl(o,o.next)&&(uo(o),o=o.next),o}function _s(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(bl(e,e.next)||Le(e.prev,e,e.next)===0)){if(uo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function co(i,t,e,n,s,r,o){if(!i)return;!o&&r&&tp(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?qd(i,n,s,r):Xd(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),uo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Yd(_s(i),t,e),co(i,t,e,n,s,r,2)):o===2&&Zd(i,t,e,n,s,r):co(_s(i),t,e,n,s,r,1);break}}}function Xd(i){let t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&er(s,a,r,l,o,c,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Le(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=u<h?u<f?u:f:h<f?h:f,x=a>l?a>c?a:c:l>c?l:c,m=u>h?u>f?u:f:h>f?h:f,p=bc(d,g,t,e,n),v=bc(x,m,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&er(a,u,l,h,c,f,y.x,y.y)&&Le(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&er(a,u,l,h,c,f,_.x,_.y)&&Le(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&er(a,u,l,h,c,f,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&er(a,u,l,h,c,f,_.x,_.y)&&Le(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Yd(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!bl(s,r)&&tf(s,n,n.next,r)&&ho(s,r)&&ho(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),uo(n),uo(n.next),n=i=r),n=n.next}while(n!==i);return _s(n)}function Zd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ip(o,a)){let l=ef(o,a);o=_s(o,o.next),l=_s(l,l.next),co(o,t,e,n,s,r,0),co(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Jd(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=ju(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(np(c));for(s.sort($d),r=0;r<s.length;r++)e=Kd(s[r],e);return e}function $d(i,t){return i.x-t.x}function Kd(i,t){let e=Qd(i,t);if(!e)return t;let n=ef(e,i);return _s(n,n.next),_s(e,e.next)}function Qd(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&er(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),ho(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&jd(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function jd(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function tp(i,t,e,n){let s=i;do s.z===0&&(s.z=bc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ep(s)}function ep(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function bc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function np(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function er(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ip(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!sp(i,t)&&(ho(i,t)&&ho(t,i)&&rp(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||bl(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function bl(i,t){return i.x===t.x&&i.y===t.y}function tf(i,t,e,n){let s=ia(Le(i,t,e)),r=ia(Le(i,t,n)),o=ia(Le(e,n,i)),a=ia(Le(e,n,t));return!!(s!==r&&o!==a||s===0&&na(i,e,t)||r===0&&na(i,n,t)||o===0&&na(e,i,n)||a===0&&na(e,t,n))}function na(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ia(i){return i>0?1:i<0?-1:0}function sp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&tf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ho(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function rp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ef(i,t){let e=new Tc(i.i,i.x,i.y),n=new Tc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function tu(i,t,e,n){let s=new Tc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function op(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ir=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];eu(t),nu(n,t);let o=t.length;e.forEach(eu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,nu(n,e[l]);let a=Sc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function eu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function nu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var xr=class i extends je{constructor(t=new gs([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:ap,y,_=!1,A,S,C,U;p&&(y=p.getSpacedPoints(u),_=!0,f=!1,A=p.computeFrenetFrames(u,!1),S=new F,C=new F,U=new F),f||(m=0,d=0,g=0,x=0);let E=a.extractPoints(c),M=E.shape,N=E.holes;if(!ir.isClockWise(M)){M=M.reverse();for(let at=0,lt=N.length;at<lt;at++){let P=N[at];ir.isClockWise(P)&&(N[at]=P.reverse())}}let G=ir.triangulateShape(M,N),O=M;for(let at=0,lt=N.length;at<lt;at++){let P=N[at];M=M.concat(P)}function K(at,lt,P){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(lt,P)}let $=M.length,ot=G.length;function Y(at,lt,P){let pt,w,D,L=at.x-lt.x,k=at.y-lt.y,B=P.x-at.x,T=P.y-at.y,b=L*L+k*k,V=L*T-k*B;if(Math.abs(V)>Number.EPSILON){let J=Math.sqrt(b),st=Math.sqrt(B*B+T*T),it=lt.x-k/J,wt=lt.y+L/J,bt=P.x-T/st,At=P.y+B/st,qt=((bt-it)*T-(At-wt)*B)/(L*T-k*B);pt=it+L*qt-at.x,w=wt+k*qt-at.y;let gt=pt*pt+w*w;if(gt<=2)return new Tt(pt,w);D=Math.sqrt(gt/2)}else{let J=!1;L>Number.EPSILON?B>Number.EPSILON&&(J=!0):L<-Number.EPSILON?B<-Number.EPSILON&&(J=!0):Math.sign(k)===Math.sign(T)&&(J=!0),J?(pt=-k,w=L,D=Math.sqrt(b)):(pt=L,w=k,D=Math.sqrt(b/2))}return new Tt(pt/D,w/D)}let Z=[];for(let at=0,lt=O.length,P=lt-1,pt=at+1;at<lt;at++,P++,pt++)P===lt&&(P=0),pt===lt&&(pt=0),Z[at]=Y(O[at],O[P],O[pt]);let Mt=[],mt,yt=Z.concat();for(let at=0,lt=N.length;at<lt;at++){let P=N[at];mt=[];for(let pt=0,w=P.length,D=w-1,L=pt+1;pt<w;pt++,D++,L++)D===w&&(D=0),L===w&&(L=0),mt[pt]=Y(P[pt],P[D],P[L]);Mt.push(mt),yt=yt.concat(mt)}for(let at=0;at<m;at++){let lt=at/m,P=d*Math.cos(lt*Math.PI/2),pt=g*Math.sin(lt*Math.PI/2)+x;for(let w=0,D=O.length;w<D;w++){let L=K(O[w],Z[w],pt);ut(L.x,L.y,-P)}for(let w=0,D=N.length;w<D;w++){let L=N[w];mt=Mt[w];for(let k=0,B=L.length;k<B;k++){let T=K(L[k],mt[k],pt);ut(T.x,T.y,-P)}}}let ht=g+x;for(let at=0;at<$;at++){let lt=f?K(M[at],yt[at],ht):M[at];_?(C.copy(A.normals[0]).multiplyScalar(lt.x),S.copy(A.binormals[0]).multiplyScalar(lt.y),U.copy(y[0]).add(C).add(S),ut(U.x,U.y,U.z)):ut(lt.x,lt.y,0)}for(let at=1;at<=u;at++)for(let lt=0;lt<$;lt++){let P=f?K(M[lt],yt[lt],ht):M[lt];_?(C.copy(A.normals[at]).multiplyScalar(P.x),S.copy(A.binormals[at]).multiplyScalar(P.y),U.copy(y[at]).add(C).add(S),ut(U.x,U.y,U.z)):ut(P.x,P.y,h/u*at)}for(let at=m-1;at>=0;at--){let lt=at/m,P=d*Math.cos(lt*Math.PI/2),pt=g*Math.sin(lt*Math.PI/2)+x;for(let w=0,D=O.length;w<D;w++){let L=K(O[w],Z[w],pt);ut(L.x,L.y,h+P)}for(let w=0,D=N.length;w<D;w++){let L=N[w];mt=Mt[w];for(let k=0,B=L.length;k<B;k++){let T=K(L[k],mt[k],pt);_?ut(T.x,T.y+y[u-1].y,y[u-1].x+P):ut(T.x,T.y,h+P)}}}tt(),_t();function tt(){let at=s.length/3;if(f){let lt=0,P=$*lt;for(let pt=0;pt<ot;pt++){let w=G[pt];Ut(w[2]+P,w[1]+P,w[0]+P)}lt=u+m*2,P=$*lt;for(let pt=0;pt<ot;pt++){let w=G[pt];Ut(w[0]+P,w[1]+P,w[2]+P)}}else{for(let lt=0;lt<ot;lt++){let P=G[lt];Ut(P[2],P[1],P[0])}for(let lt=0;lt<ot;lt++){let P=G[lt];Ut(P[0]+$*u,P[1]+$*u,P[2]+$*u)}}n.addGroup(at,s.length/3-at,0)}function _t(){let at=s.length/3,lt=0;Et(O,lt),lt+=O.length;for(let P=0,pt=N.length;P<pt;P++){let w=N[P];Et(w,lt),lt+=w.length}n.addGroup(at,s.length/3-at,1)}function Et(at,lt){let P=at.length;for(;--P>=0;){let pt=P,w=P-1;w<0&&(w=at.length-1);for(let D=0,L=u+m*2;D<L;D++){let k=$*D,B=$*(D+1),T=lt+pt+k,b=lt+w+k,V=lt+w+B,J=lt+pt+B;St(T,b,V,J)}}}function ut(at,lt,P){l.push(at),l.push(lt),l.push(P)}function Ut(at,lt,P){Pt(at),Pt(lt),Pt(P);let pt=s.length/3,w=v.generateTopUV(n,s,pt-3,pt-2,pt-1);Wt(w[0]),Wt(w[1]),Wt(w[2])}function St(at,lt,P,pt){Pt(at),Pt(lt),Pt(pt),Pt(lt),Pt(P),Pt(pt);let w=s.length/3,D=v.generateSideWallUV(n,s,w-6,w-3,w-2,w-1);Wt(D[0]),Wt(D[1]),Wt(D[3]),Wt(D[1]),Wt(D[2]),Wt(D[3])}function Pt(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function Wt(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return lp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Mc[s.type]().fromJSON(s)),new i(n,t.options)}},ap={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new Tt(r,o),new Tt(a,l),new Tt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Tt(o,1-l),new Tt(c,1-h),new Tt(f,1-g),new Tt(x,1-p)]:[new Tt(a,1-l),new Tt(u,1-h),new Tt(d,1-g),new Tt(m,1-p)]}};function lp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fo=class i extends _a{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Oe=class i extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*f-o;for(let y=0;y<c;y++){let _=y*h-r;g.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let y=v+c*p,_=v+c*(p+1),A=v+1+c*(p+1),S=v+1+c*p;d.push(y,_,S),d.push(_,A,S)}this.setIndex(d),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var fn=class i extends je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new F,f=new F,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let S=A/e;h.x=-t*Math.cos(s+S*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+S*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(S+_,1-y),v.push(c++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let y=u[p][v+1],_=u[p][v],A=u[p+1][v],S=u[p+1][v+1];(p!==0||o>0)&&d.push(y,_,S),(p!==n-1||l<Math.PI)&&d.push(_,A,S)}this.setIndex(d),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xn=class i extends je{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new F,h=new F,f=new F;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(x),h.y=(t+e*Math.cos(m))*Math.sin(x),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var qi=class extends wi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ht(16777215),this.specular=new Ht(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var tn=class extends wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xa=class extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ya=class extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},va=class extends xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gc,endingEnd:gc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _c:r=t,a=2*e-n;break;case xc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _c:o=t,l=2*n-e;break;case xc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let A=0;A!==a;++A)r[A]=p*o[u+A]+v*o[c+A]+y*o[l+A]+_*o[h+A];return r}},Ma=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Sa=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sa(e,this.TimeBufferType),this.values=sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sa(t.times,Array),values:sa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new va(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qr:e=this.InterpolantFactoryMethodDiscrete;break;case ca:e=this.InterpolantFactoryMethodLinear;break;case ra:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return ra}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&cp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ra,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=e[h+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=ca;var Yi=class extends qn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=qr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends qn{};ba.prototype.ValueTypeName="color";var Ta=class extends qn{};Ta.prototype.ValueTypeName="number";var wa=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)xn.slerpFlat(r,0,o,c-a,o,c,l);return r}},po=class extends qn{InterpolantFactoryMethodLinear(t){return new wa(this.times,this.values,this.getValueSize(),t)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends qn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=qr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends qn{};Ea.prototype.ValueTypeName="vector";var wc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Aa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},nf=new Aa,yr=class{constructor(t){this.manager=t!==void 0?t:nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ca=class extends yr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=wc.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=rr("img");function l(){u(),wc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var mo=class extends yr{constructor(t){super(t)}load(t,e,n,s){let r=new Qe,o=new Ca(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},vr=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ys=class extends vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},pc=new me,iu=new F,su=new F,Ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(iu),su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(su),e.updateMatrixWorld(),pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ru=new me,Vr=new F,mc=new F,Ec=class extends Ra{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Tt(4,2),this._viewportCount=6,this._viewports=[new Se(2,1,1,1),new Se(0,1,1,1),new Se(3,1,1,1),new Se(1,1,1,1),new Se(3,0,1,1),new Se(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Vr),mc.copy(n.position),mc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(mc),n.updateMatrixWorld(),s.makeTranslation(-Vr.x,-Vr.y,-Vr.z),ru.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ru)}},vs=class extends vr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ec}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},go=class extends jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ac=class extends Ra{constructor(){super(new go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ms=class extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Ac}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ia=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}};var Kc="\\[\\]\\.:\\/",hp=new RegExp("["+Kc+"]","g"),Qc="[^"+Kc+"]",up="[^"+Kc.replace("\\.","")+"]",fp=/((?:WC+[\/:])*)/.source.replace("WC",Qc),dp=/(WCOD+)?/.source.replace("WCOD",up),pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),gp=new RegExp("^"+fp+dp+pp+mp+"$"),_p=["material","materials","bones","map"],Cc=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hp,"")}static parseTrackName(t){let e=gp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_p.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Cc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);var ou=new me,Ji=class{constructor(t,e,n=0,s=1/0){this.ray=new $r(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ou.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ou),this}intersectObject(t,e=!0,n=[]){return Rc(t,this,n,e),n.sort(au),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Rc(t[s],this,n,e);return n.sort(au),n}};function au(i,t){return i.distance-t.distance}function Rc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Rc(r[o],t,e,!0)}}function jc(i,t,e,n){let s=xp(n);switch(e){case Oc:return i*t;case kc:return i*t;case Vc:return i*t*2;case qa:return i*t/s.components*s.byteLength;case Ya:return i*t/s.components*s.byteLength;case Gc:return i*t*2/s.components*s.byteLength;case Za:return i*t*2/s.components*s.byteLength;case zc:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case Ja:return i*t*4/s.components*s.byteLength;case Mo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:case ja:return Math.max(i,16)*Math.max(t,8)/4;case $a:case Qa:return Math.max(i,8)*Math.max(t,8)/2;case tl:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wo:case _l:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hc:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case vl:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xp(i){switch(i){case ui:case Nc:return{byteLength:1,components:1};case Mr:case Fc:case Sr:return{byteLength:2,components:1};case Wa:case Xa:return{byteLength:2,components:4};case $i:case Ha:case si:return{byteLength:4,components:1};case Bc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function Af(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wp(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ap=`#ifdef USE_ALPHAHASH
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
#endif`,Cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lp=`#ifdef USE_AOMAP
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
#endif`,Dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Up=`#ifdef USE_BATCHING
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
#endif`,Np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zp=`#ifdef USE_IRIDESCENCE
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
#endif`,kp=`#ifdef USE_BUMPMAP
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jp=`#define PI 3.141592653589793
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
} // validated`,$p=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_m=`uniform bool receiveShadow;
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
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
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
#endif`,Tm=`struct PhysicalMaterial {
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
}`,wm=`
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nm=`#if defined( USE_POINTS_UV )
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
#endif`,Fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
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
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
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
#endif`,Jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h0=`float getShadowMask() {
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
}`,u0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,d0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E0=`uniform sampler2D t2D;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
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
}`,L0=`#if DEPTH_PACKING == 3200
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
}`,D0=`#define DISTANCE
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
}`,U0=`#define DISTANCE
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`uniform float scale;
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
}`,O0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,V0=`#define LAMBERT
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
}`,G0=`#define LAMBERT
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
}`,H0=`#define MATCAP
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
}`,W0=`#define MATCAP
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
}`,X0=`#define NORMAL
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
}`,q0=`#define NORMAL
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
}`,Y0=`#define PHONG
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
}`,Z0=`#define PHONG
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
}`,J0=`#define STANDARD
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
}`,$0=`#define STANDARD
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
}`,K0=`#define TOON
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
}`,Q0=`#define TOON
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
}`,j0=`uniform float size;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 color;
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
}`,ig=`uniform float rotation;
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
}`,sg=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Ep,alphahash_pars_fragment:Ap,alphamap_fragment:Cp,alphamap_pars_fragment:Rp,alphatest_fragment:Ip,alphatest_pars_fragment:Pp,aomap_fragment:Lp,aomap_pars_fragment:Dp,batching_pars_vertex:Up,batching_vertex:Np,begin_vertex:Fp,beginnormal_vertex:Bp,bsdfs:Op,iridescence_fragment:zp,bumpmap_pars_fragment:kp,clipping_planes_fragment:Vp,clipping_planes_pars_fragment:Gp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Wp,color_fragment:Xp,color_pars_fragment:qp,color_pars_vertex:Yp,color_vertex:Zp,common:Jp,cube_uv_reflection_fragment:$p,defaultnormal_vertex:Kp,displacementmap_pars_vertex:Qp,displacementmap_vertex:jp,emissivemap_fragment:tm,emissivemap_pars_fragment:em,colorspace_fragment:nm,colorspace_pars_fragment:im,envmap_fragment:sm,envmap_common_pars_fragment:rm,envmap_pars_fragment:om,envmap_pars_vertex:am,envmap_physical_pars_fragment:xm,envmap_vertex:lm,fog_vertex:cm,fog_pars_vertex:hm,fog_fragment:um,fog_pars_fragment:fm,gradientmap_pars_fragment:dm,lightmap_pars_fragment:pm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:_m,lights_toon_fragment:ym,lights_toon_pars_fragment:vm,lights_phong_fragment:Mm,lights_phong_pars_fragment:Sm,lights_physical_fragment:bm,lights_physical_pars_fragment:Tm,lights_fragment_begin:wm,lights_fragment_maps:Em,lights_fragment_end:Am,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Im,logdepthbuf_vertex:Pm,map_fragment:Lm,map_pars_fragment:Dm,map_particle_fragment:Um,map_particle_pars_fragment:Nm,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:Bm,morphinstance_vertex:Om,morphcolor_vertex:zm,morphnormal_vertex:km,morphtarget_pars_vertex:Vm,morphtarget_vertex:Gm,normal_fragment_begin:Hm,normal_fragment_maps:Wm,normal_pars_fragment:Xm,normal_pars_vertex:qm,normal_vertex:Ym,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:Jm,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Km,iridescence_pars_fragment:Qm,opaque_fragment:jm,packing:t0,premultiplied_alpha_fragment:e0,project_vertex:n0,dithering_fragment:i0,dithering_pars_fragment:s0,roughnessmap_fragment:r0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:a0,shadowmap_pars_vertex:l0,shadowmap_vertex:c0,shadowmask_pars_fragment:h0,skinbase_vertex:u0,skinning_pars_vertex:f0,skinning_vertex:d0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:g0,tonemapping_fragment:_0,tonemapping_pars_fragment:x0,transmission_fragment:y0,transmission_pars_fragment:v0,uv_pars_fragment:M0,uv_pars_vertex:S0,uv_vertex:b0,worldpos_vertex:T0,background_vert:w0,background_frag:E0,backgroundCube_vert:A0,backgroundCube_frag:C0,cube_vert:R0,cube_frag:I0,depth_vert:P0,depth_frag:L0,distanceRGBA_vert:D0,distanceRGBA_frag:U0,equirect_vert:N0,equirect_frag:F0,linedashed_vert:B0,linedashed_frag:O0,meshbasic_vert:z0,meshbasic_frag:k0,meshlambert_vert:V0,meshlambert_frag:G0,meshmatcap_vert:H0,meshmatcap_frag:W0,meshnormal_vert:X0,meshnormal_frag:q0,meshphong_vert:Y0,meshphong_frag:Z0,meshphysical_vert:J0,meshphysical_frag:$0,meshtoon_vert:K0,meshtoon_frag:Q0,points_vert:j0,points_frag:tg,shadow_vert:eg,shadow_frag:ng,sprite_vert:ig,sprite_frag:sg},Rt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},fi={basic:{uniforms:dn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:dn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:dn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:dn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:dn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:dn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:dn([Rt.points,Rt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:dn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:dn([Rt.common,Rt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:dn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:dn([Rt.sprite,Rt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:dn([Rt.common,Rt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:dn([Rt.lights,Rt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};fi.physical={uniforms:dn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Tl={r:0,b:0,g:0},As=new un,rg=new me;function og(i,t,e,n,s,r,o){let a=new Ht(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,A=g(y);A===null?p(a,l):A&&A.isColor&&(p(A,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let A=g(_);A&&(A.isCubeTexture||A.mapping===yo)?(u===void 0&&(u=new he(new Xi(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Es(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),As.copy(_.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(rg.makeRotationFromEuler(As)),u.material.toneMapped=ce.getTransfer(A.colorSpace)!==be,(h!==A||f!==A.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=A,f=A.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new he(new Oe(2,2),new Fn({name:"BackgroundMaterial",uniforms:Es(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ce.getTransfer(A.colorSpace)!==be,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,f=A.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Tl,Jc(i)),n.buffers.color.setClear(Tl.r,Tl.g,Tl.b,_,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:v}}function ag(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,N,W,G,O){let K=!1,$=h(G,W,N);r!==$&&(r=$,c(r.object)),K=d(M,G,W,O),K&&g(M,G,W,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,_(M,N,W,G),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,N,W){let G=W.wireframe===!0,O=n[M.id];O===void 0&&(O={},n[M.id]=O);let K=O[N.id];K===void 0&&(K={},O[N.id]=K);let $=K[G];return $===void 0&&($=f(l()),K[G]=$),$}function f(M){let N=[],W=[],G=[];for(let O=0;O<e;O++)N[O]=0,W[O]=0,G[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:W,attributeDivisors:G,object:M,attributes:{},index:null}}function d(M,N,W,G){let O=r.attributes,K=N.attributes,$=0,ot=W.getAttributes();for(let Y in ot)if(ot[Y].location>=0){let Mt=O[Y],mt=K[Y];if(mt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor)),Mt===void 0||Mt.attribute!==mt||mt&&Mt.data!==mt.data)return!0;$++}return r.attributesNum!==$||r.index!==G}function g(M,N,W,G){let O={},K=N.attributes,$=0,ot=W.getAttributes();for(let Y in ot)if(ot[Y].location>=0){let Mt=K[Y];Mt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Mt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Mt=M.instanceColor));let mt={};mt.attribute=Mt,Mt&&Mt.data&&(mt.data=Mt.data),O[Y]=mt,$++}r.attributes=O,r.attributesNum=$,r.index=G}function x(){let M=r.newAttributes;for(let N=0,W=M.length;N<W;N++)M[N]=0}function m(M){p(M,0)}function p(M,N){let W=r.newAttributes,G=r.enabledAttributes,O=r.attributeDivisors;W[M]=1,G[M]===0&&(i.enableVertexAttribArray(M),G[M]=1),O[M]!==N&&(i.vertexAttribDivisor(M,N),O[M]=N)}function v(){let M=r.newAttributes,N=r.enabledAttributes;for(let W=0,G=N.length;W<G;W++)N[W]!==M[W]&&(i.disableVertexAttribArray(W),N[W]=0)}function y(M,N,W,G,O,K,$){$===!0?i.vertexAttribIPointer(M,N,W,O,K):i.vertexAttribPointer(M,N,W,G,O,K)}function _(M,N,W,G){x();let O=G.attributes,K=W.getAttributes(),$=N.defaultAttributeValues;for(let ot in K){let Y=K[ot];if(Y.location>=0){let Z=O[ot];if(Z===void 0&&(ot==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),ot==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){let Mt=Z.normalized,mt=Z.itemSize,yt=t.get(Z);if(yt===void 0)continue;let ht=yt.buffer,tt=yt.type,_t=yt.bytesPerElement,Et=tt===i.INT||tt===i.UNSIGNED_INT||Z.gpuType===Ha;if(Z.isInterleavedBufferAttribute){let ut=Z.data,Ut=ut.stride,St=Z.offset;if(ut.isInstancedInterleavedBuffer){for(let Pt=0;Pt<Y.locationSize;Pt++)p(Y.location+Pt,ut.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Pt=0;Pt<Y.locationSize;Pt++)m(Y.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Pt=0;Pt<Y.locationSize;Pt++)y(Y.location+Pt,mt/Y.locationSize,tt,Mt,Ut*_t,(St+mt/Y.locationSize*Pt)*_t,Et)}else{if(Z.isInstancedBufferAttribute){for(let ut=0;ut<Y.locationSize;ut++)p(Y.location+ut,Z.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ut=0;ut<Y.locationSize;ut++)m(Y.location+ut);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let ut=0;ut<Y.locationSize;ut++)y(Y.location+ut,mt/Y.locationSize,tt,Mt,mt*_t,mt/Y.locationSize*ut*_t,Et)}}else if($!==void 0){let Mt=$[ot];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(Y.location,Mt);break;case 3:i.vertexAttrib3fv(Y.location,Mt);break;case 4:i.vertexAttrib4fv(Y.location,Mt);break;default:i.vertexAttrib1fv(Y.location,Mt)}}}}v()}function A(){U();for(let M in n){let N=n[M];for(let W in N){let G=N[W];for(let O in G)u(G[O].object),delete G[O];delete N[W]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let N=n[M.id];for(let W in N){let G=N[W];for(let O in G)u(G[O].object),delete G[O];delete N[W]}delete n[M.id]}function C(M){for(let N in n){let W=n[N];if(W[M.id]===void 0)continue;let G=W[M.id];for(let O in G)u(G[O].object),delete G[O];delete W[M.id]}}function U(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function lg(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function cg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Yn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let U=C===Sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ui&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==si&&!U)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:A,maxSamples:S}}function hg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new _n,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,y=v*4,_=p.clippingState||null;l.value=_,_=u(g,f,y,d);for(let A=0;A!==y;++A)_[A]=e[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function ug(i){let t=new WeakMap;function e(o,a){return a===ka?o.mapping=Ss:a===Va&&(o.mapping=bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ka||a===Va)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new cr(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Tr=4,sf=[.125,.215,.35,.446,.526,.582],Is=20,th=new go,rf=new Ht,eh=null,nh=0,ih=0,sh=!1,Rs=(1+Math.sqrt(5))/2,br=1/Rs,of=[new F(-Rs,br,0),new F(Rs,br,0),new F(-br,0,Rs),new F(br,0,Rs),new F(0,Rs,-br),new F(0,Rs,br),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],fg=new F,Al=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=fg}=r;eh=this._renderer.getRenderTarget(),nh=this._renderer.getActiveCubeFace(),ih=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(eh,nh,ih),this._renderer.xr.enabled=sh,t.scissorTest=!1,wl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),eh=this._renderer.getRenderTarget(),nh=this._renderer.getActiveCubeFace(),ih=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Sr,format:Yn,colorSpace:ds,depthBuffer:!1},s=af(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=af(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dg(r)),this._blurMaterial=pg(r,t,e)}return s}_compileMaterial(t){let e=new he(this._lodPlanes[0],t);this._renderer.compile(e,th)}_sceneToCubeUV(t,e,n,s,r){let l=new qe(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(rf),h.toneMapping=Ai,h.autoClear=!1;let g=new Nn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),x=new he(new Xi,g),m=!1,p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(rf),m=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let _=this._cubeSize;wl(s,y*_,v>2?_:0,_,_),h.setRenderTarget(s),m&&h.render(x,l),h.render(t,l)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ss||t.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new he(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;wl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,th)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=of[(s-r-1)%of.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new he(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Is-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Is;m>Is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Is}`);let p=[],v=0;for(let C=0;C<Is;++C){let U=C/x,E=Math.exp(-U*U/2);p.push(E),C===0?v+=E:C<m&&(v+=2*E)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[s],A=3*_*(s>y-Tr?s-y+Tr:0),S=4*(this._cubeSize-_);wl(e,A,S,3*_,2*_),l.setRenderTarget(e),l.render(h,th)}};function dg(i){let t=[],e=[],n=[],s=i,r=i-Tr+1+sf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Tr?l=sf[o-i+Tr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let S=0;S<d;S++){let C=S%3*2/3-1,U=S>2?0:-1,E=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];v.set(E,x*g*S),y.set(f,m*g*S);let M=[S,S,S,S,S,S];_.set(M,p*g*S)}let A=new je;A.setAttribute("position",new Ke(v,x)),A.setAttribute("uv",new Ke(y,m)),A.setAttribute("faceIndex",new Ke(_,p)),t.push(A),s>Tr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function af(i,t,e){let n=new li(i,t,e);return n.texture.mapping=yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function pg(i,t,e){let n=new Float32Array(Is),s=new F(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ph(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function lf(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ph(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function cf(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function ph(){return`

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
	`}function mg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ka||l===Va,u=l===Ss||l===bs;if(c||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Al(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Al(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function gg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ki("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function _g(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let A=v[y+0],S=v[y+1],C=v[y+2];f.push(A,S,S,C,C,A)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let A=y+0,S=y+1,C=y+2;f.push(A,S,S,C,C,A)}}else return;let m=new(Zc(f)?Qr:Kr)(f,1);m.version=x;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function xg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function h(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function yg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function vg(i,t,e){let n=new WeakMap,s=new Se;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let E=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*A*4*h),C=new Jr(S,_,A,h);C.type=si,C.needsUpdate=!0;let U=y*4;for(let M=0;M<h;M++){let N=m[M],W=p[M],G=v[M],O=_*A*4*M;for(let K=0;K<N.count;K++){let $=K*U;d===!0&&(s.fromBufferAttribute(N,K),S[O+$+0]=s.x,S[O+$+1]=s.y,S[O+$+2]=s.z,S[O+$+3]=0),g===!0&&(s.fromBufferAttribute(W,K),S[O+$+4]=s.x,S[O+$+5]=s.y,S[O+$+6]=s.z,S[O+$+7]=0),x===!0&&(s.fromBufferAttribute(G,K),S[O+$+8]=s.x,S[O+$+9]=s.y,S[O+$+10]=s.z,S[O+$+11]=G.itemSize===4?s.w:1)}}f={count:h,texture:C,size:new Tt(_,A)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Mg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Cf=new Qe,hf=new no(1,1),Rf=new Jr,If=new fa,Pf=new to,uf=[],ff=[],df=new Float32Array(16),pf=new Float32Array(9),mf=new Float32Array(4);function Er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=uf[s];if(r===void 0&&(r=new Float32Array(s),uf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Rl(i,t){let e=ff[t];e===void 0&&(e=new Int32Array(t),ff[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function Eg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;mf.set(n),i.uniformMatrix2fv(this.addr,!1,mf),Je(e,n)}}function Ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;pf.set(n),i.uniformMatrix3fv(this.addr,!1,pf),Je(e,n)}}function Cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;df.set(n),i.uniformMatrix4fv(this.addr,!1,df),Je(e,n)}}function Rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function Dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function Bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hf.compareFunction=Wc,r=hf):r=Cf,e.setTexture2D(t||r,s)}function Og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||If,s)}function zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Pf,s)}function kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rf,s)}function Vg(i){switch(i){case 5126:return Sg;case 35664:return bg;case 35665:return Tg;case 35666:return wg;case 35674:return Eg;case 35675:return Ag;case 35676:return Cg;case 5124:case 35670:return Rg;case 35667:case 35671:return Ig;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Dg;case 36294:return Ug;case 36295:return Ng;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return kg}}function Gg(i,t){i.uniform1fv(this.addr,t)}function Hg(i,t){let e=Er(t,this.size,2);i.uniform2fv(this.addr,e)}function Wg(i,t){let e=Er(t,this.size,3);i.uniform3fv(this.addr,e)}function Xg(i,t){let e=Er(t,this.size,4);i.uniform4fv(this.addr,e)}function qg(i,t){let e=Er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Yg(i,t){let e=Er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Zg(i,t){let e=Er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Jg(i,t){i.uniform1iv(this.addr,t)}function $g(i,t){i.uniform2iv(this.addr,t)}function Kg(i,t){i.uniform3iv(this.addr,t)}function Qg(i,t){i.uniform4iv(this.addr,t)}function jg(i,t){i.uniform1uiv(this.addr,t)}function t1(i,t){i.uniform2uiv(this.addr,t)}function e1(i,t){i.uniform3uiv(this.addr,t)}function n1(i,t){i.uniform4uiv(this.addr,t)}function i1(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Cf,r[o])}function s1(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||If,r[o])}function r1(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Pf,r[o])}function o1(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rf,r[o])}function a1(i){switch(i){case 5126:return Gg;case 35664:return Hg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return Zg;case 5124:case 35670:return Jg;case 35667:case 35671:return $g;case 35668:case 35672:return Kg;case 35669:case 35673:return Qg;case 5125:return jg;case 36294:return t1;case 36295:return e1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return o1}}var oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vg(e.type)}},ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a1(e.type)}},lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},rh=/(\w+)(\])?(\[|\.)?/g;function gf(i,t){i.seq.push(t),i.map[t.id]=t}function l1(i,t,e){let n=i.name,s=n.length;for(rh.lastIndex=0;;){let r=rh.exec(n),o=rh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){gf(e,c===void 0?new oh(a,i,t):new ah(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new lh(a),gf(e,h)),e=h}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);l1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function _f(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var c1=37297,h1=0;function u1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var xf=new Kt;function f1(i){ce._getMatrix(xf,ce.workingColorSpace,i);let t=`mat3( ${xf.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Yr:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+u1(i.getShaderSource(t),o)}else return s}function d1(i,t){let e=f1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function p1(i,t){let e;switch(t){case Ru:e="Linear";break;case Iu:e="Reinhard";break;case Pu:e="Cineon";break;case Lu:e="ACESFilmic";break;case Uu:e="AgX";break;case Nu:e="Neutral";break;case Du:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var El=new F;function m1(){ce.getLuminanceCoefficients(El);let i=El.x.toFixed(4),t=El.y.toFixed(4),e=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function _1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function x1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Eo(i){return i!==""}function vf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(i){return i.replace(y1,M1)}var v1=new Map;function M1(i,t){let e=jt[t];if(e===void 0){let n=v1.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ch(e)}var S1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sf(i){return i.replace(S1,b1)}function b1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function T1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Pc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pa?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function w1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case bs:t="ENVMAP_TYPE_CUBE";break;case yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function E1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===bs&&(t="ENVMAP_MODE_REFRACTION"),t}function A1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xo:t="ENVMAP_BLENDING_MULTIPLY";break;case za:t="ENVMAP_BLENDING_MIX";break;case Cu:t="ENVMAP_BLENDING_ADD";break}return t}function C1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function R1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=T1(e),c=w1(e),u=E1(e),h=A1(e),f=C1(e),d=g1(e),g=_1(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Eo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Eo).join(`
`),p.length>0&&(p+=`
`)):(m=[bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),p=[bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?jt.tonemapping_pars_fragment:"",e.toneMapping!==Ai?p1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,d1("linearToOutputTexel",e.outputColorSpace),m1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Eo).join(`
`)),o=ch(o),o=vf(o,e),o=Mf(o,e),a=ch(a),a=vf(a,e),a=Mf(a,e),o=Sf(o),a=Sf(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+o,_=v+p+a,A=_f(s,s.VERTEX_SHADER,y),S=_f(s,s.FRAGMENT_SHADER,_);s.attachShader(x,A),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(N){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(x).trim(),G=s.getShaderInfoLog(A).trim(),O=s.getShaderInfoLog(S).trim(),K=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,S);else{let ot=yf(s,A,"vertex"),Y=yf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+W+`
`+ot+`
`+Y)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(G===""||O==="")&&($=!1);$&&(N.diagnostics={runnable:K,programLog:W,vertexShader:{log:G,prefix:m},fragmentShader:{log:O,prefix:p}})}s.deleteShader(A),s.deleteShader(S),U=new wr(s,x),E=x1(s,x)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,c1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=S,this}var I1=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uh(t),e.set(t,n)),n}},uh=class{constructor(t){this.id=I1++,this.code=t,this.usedTimes=0}};function P1(i,t,e,n,s,r,o){let a=new ar,l=new hh,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,M,N,W,G){let O=W.fog,K=G.geometry,$=E.isMeshStandardMaterial?W.environment:null,ot=(E.isMeshStandardMaterial?e:t).get(E.envMap||$),Y=ot&&ot.mapping===yo?ot.image.height:null,Z=g[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let Mt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,mt=Mt!==void 0?Mt.length:0,yt=0;K.morphAttributes.position!==void 0&&(yt=1),K.morphAttributes.normal!==void 0&&(yt=2),K.morphAttributes.color!==void 0&&(yt=3);let ht,tt,_t,Et;if(Z){let dt=fi[Z];ht=dt.vertexShader,tt=dt.fragmentShader}else ht=E.vertexShader,tt=E.fragmentShader,l.update(E),_t=l.getVertexShaderID(E),Et=l.getFragmentShaderID(E);let ut=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),St=G.isInstancedMesh===!0,Pt=G.isBatchedMesh===!0,Wt=!!E.map,at=!!E.matcap,lt=!!ot,P=!!E.aoMap,pt=!!E.lightMap,w=!!E.bumpMap,D=!!E.normalMap,L=!!E.displacementMap,k=!!E.emissiveMap,B=!!E.metalnessMap,T=!!E.roughnessMap,b=E.anisotropy>0,V=E.clearcoat>0,J=E.dispersion>0,st=E.iridescence>0,it=E.sheen>0,wt=E.transmission>0,bt=b&&!!E.anisotropyMap,At=V&&!!E.clearcoatMap,qt=V&&!!E.clearcoatNormalMap,gt=V&&!!E.clearcoatRoughnessMap,Dt=st&&!!E.iridescenceMap,Vt=st&&!!E.iridescenceThicknessMap,Xt=it&&!!E.sheenColorMap,Lt=it&&!!E.sheenRoughnessMap,ne=!!E.specularMap,Jt=!!E.specularColorMap,ge=!!E.specularIntensityMap,H=wt&&!!E.transmissionMap,Ct=wt&&!!E.thicknessMap,rt=!!E.gradientMap,R=!!E.alphaMap,z=E.alphaTest>0,et=!!E.alphaHash,ct=!!E.extensions,vt=Ai;E.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(vt=i.toneMapping);let Bt={shaderID:Z,shaderType:E.type,shaderName:E.name,vertexShader:ht,fragmentShader:tt,defines:E.defines,customVertexShaderID:_t,customFragmentShaderID:Et,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Pt,batchingColor:Pt&&G._colorsTexture!==null,instancing:St,instancingColor:St&&G.instanceColor!==null,instancingMorph:St&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:ds,alphaToCoverage:!!E.alphaToCoverage,map:Wt,matcap:at,envMap:lt,envMapMode:lt&&ot.mapping,envMapCubeUVHeight:Y,aoMap:P,lightMap:pt,bumpMap:w,normalMap:D,displacementMap:f&&L,emissiveMap:k,normalMapObjectSpace:D&&E.normalMapType===zu,normalMapTangentSpace:D&&E.normalMapType===Sl,metalnessMap:B,roughnessMap:T,anisotropy:b,anisotropyMap:bt,clearcoat:V,clearcoatMap:At,clearcoatNormalMap:qt,clearcoatRoughnessMap:gt,dispersion:J,iridescence:st,iridescenceMap:Dt,iridescenceThicknessMap:Vt,sheen:it,sheenColorMap:Xt,sheenRoughnessMap:Lt,specularMap:ne,specularColorMap:Jt,specularIntensityMap:ge,transmission:wt,transmissionMap:H,thicknessMap:Ct,gradientMap:rt,opaque:E.transparent===!1&&E.blending===hs&&E.alphaToCoverage===!1,alphaMap:R,alphaTest:z,alphaHash:et,combine:E.combine,mapUv:Wt&&x(E.map.channel),aoMapUv:P&&x(E.aoMap.channel),lightMapUv:pt&&x(E.lightMap.channel),bumpMapUv:w&&x(E.bumpMap.channel),normalMapUv:D&&x(E.normalMap.channel),displacementMapUv:L&&x(E.displacementMap.channel),emissiveMapUv:k&&x(E.emissiveMap.channel),metalnessMapUv:B&&x(E.metalnessMap.channel),roughnessMapUv:T&&x(E.roughnessMap.channel),anisotropyMapUv:bt&&x(E.anisotropyMap.channel),clearcoatMapUv:At&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:qt&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&x(E.sheenRoughnessMap.channel),specularMapUv:ne&&x(E.specularMap.channel),specularColorMapUv:Jt&&x(E.specularColorMap.channel),specularIntensityMapUv:ge&&x(E.specularIntensityMap.channel),transmissionMapUv:H&&x(E.transmissionMap.channel),thicknessMapUv:Ct&&x(E.thicknessMap.channel),alphaMapUv:R&&x(E.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(D||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!K.attributes.uv&&(Wt||R),fog:!!O,useFog:E.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ut,skinning:G.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:yt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:Wt&&E.map.isVideoTexture===!0&&ce.getTransfer(E.map.colorSpace)===be,decodeVideoTextureEmissive:k&&E.emissiveMap.isVideoTexture===!0&&ce.getTransfer(E.emissiveMap.colorSpace)===be,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Be,flipSided:E.side===en,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ct&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&E.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt}function p(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let N in E.defines)M.push(N),M.push(E.defines[N]);return E.isRawShaderMaterial===!1&&(v(M,E),y(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function v(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function y(E,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),E.push(a.mask)}function _(E){let M=g[E.type],N;if(M){let W=fi[M];N=Qu.clone(W.uniforms)}else N=E.uniforms;return N}function A(E,M){let N;for(let W=0,G=u.length;W<G;W++){let O=u[W];if(O.cacheKey===M){N=O,++N.usedTimes;break}}return N===void 0&&(N=new R1(i,M,E,r),u.push(N)),N}function S(E){if(--E.usedTimes===0){let M=u.indexOf(E);u[M]=u[u.length-1],u.pop(),E.destroy()}}function C(E){l.remove(E)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:U}}function L1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function D1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Tf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function wf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),t++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||D1),n.length>1&&n.sort(f||Tf),s.length>1&&s.sort(f||Tf)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function U1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new wf,i.set(n,[o])):s>=r.length?(o=new wf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function N1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Ht};break;case"SpotLight":e={position:new F,direction:new F,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function F1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var B1=0;function O1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function z1(i){let t=new N1,e=F1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new me,o=new me;function a(c){let u=0,h=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,y=0,_=0,A=0,S=0,C=0;c.sort(O1);for(let E=0,M=c.length;E<M;E++){let N=c[E],W=N.color,G=N.intensity,O=N.distance,K=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=W.r*G,h+=W.g*G,f+=W.b*G;else if(N.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(N.sh.coefficients[$],G);C++}else if(N.isDirectionalLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ot=N.shadow,Y=e.get(N);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=N.shadow.matrix,v++}n.directional[d]=$,d++}else if(N.isSpotLight){let $=t.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(W).multiplyScalar(G),$.distance=O,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,n.spot[x]=$;let ot=N.shadow;if(N.map&&(n.spotLightMap[A]=N.map,A++,ot.updateMatrices(N),N.castShadow&&S++),n.spotLightMatrix[x]=ot.matrix,N.castShadow){let Y=e.get(N);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,n.spotShadow[x]=Y,n.spotShadowMap[x]=K,_++}x++}else if(N.isRectAreaLight){let $=t.get(N);$.color.copy(W).multiplyScalar(G),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=$,m++}else if(N.isPointLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){let ot=N.shadow,Y=e.get(N);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,Y.shadowCameraNear=ot.camera.near,Y.shadowCameraFar=ot.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=N.shadow.matrix,y++}n.point[g]=$,g++}else if(N.isHemisphereLight){let $=t.get(N);$.skyColor.copy(N.color).multiplyScalar(G),$.groundColor.copy(N.groundColor).multiplyScalar(G),n.hemi[p]=$,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let U=n.hash;(U.directionalLength!==d||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==v||U.numPointShadows!==y||U.numSpotShadows!==_||U.numSpotMaps!==A||U.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,U.directionalLength=d,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=v,U.numPointShadows=y,U.numSpotShadows=_,U.numSpotMaps=A,U.numLightProbes=C,n.version=B1++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Ef(i){let t=new z1(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function k1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ef(i),t.set(s,[a])):r>=o.length?(a=new Ef(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var V1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G1=`uniform sampler2D shadow_pass;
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
}`;function H1(i,t,e){let n=new dr,s=new Tt,r=new Tt,o=new Se,a=new xa({depthPacking:Ou}),l=new ya,c={},u=e.maxTextureSize,h={[bi]:en,[en]:bi,[Be]:Be},f=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:V1,fragmentShader:G1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new je;g.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new he(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pc;let p=this.type;this.render=function(S,C,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let E=i.getRenderTarget(),M=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Ei),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let G=p!==hi&&this.type===hi,O=p===hi&&this.type!==hi;for(let K=0,$=S.length;K<$;K++){let ot=S[K],Y=ot.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let Z=Y.getFrameExtents();if(s.multiply(Z),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,Y.mapSize.y=r.y)),Y.map===null||G===!0||O===!0){let mt=this.type!==hi?{minFilter:An,magFilter:An}:{};Y.map!==null&&Y.map.dispose(),Y.map=new li(s.x,s.y,mt),Y.map.texture.name=ot.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let Mt=Y.getViewportCount();for(let mt=0;mt<Mt;mt++){let yt=Y.getViewport(mt);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),W.viewport(o),Y.updateMatrices(ot,mt),n=Y.getFrustum(),_(C,U,Y.camera,ot,this.type)}Y.isPointLightShadow!==!0&&this.type===hi&&v(Y,U),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,M,N)};function v(S,C){let U=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new li(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(C,null,U,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(C,null,U,d,x,null)}function y(S,C,U,E){let M=null,N=U.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)M=N;else if(M=U.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let W=M.uuid,G=C.uuid,O=c[W];O===void 0&&(O={},c[W]=O);let K=O[G];K===void 0&&(K=M.clone(),O[G]=K,C.addEventListener("dispose",A)),M=K}if(M.visible=C.visible,M.wireframe=C.wireframe,E===hi?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:h[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let W=i.properties.get(M);W.light=U}return M}function _(S,C,U,E,M){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===hi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,S.matrixWorld);let G=t.update(S),O=S.material;if(Array.isArray(O)){let K=G.groups;for(let $=0,ot=K.length;$<ot;$++){let Y=K[$],Z=O[Y.materialIndex];if(Z&&Z.visible){let Mt=y(S,Z,E,M);S.onBeforeShadow(i,S,C,U,G,Mt,Y),i.renderBufferDirect(U,null,G,Mt,S,Y),S.onAfterShadow(i,S,C,U,G,Mt,Y)}}}else if(O.visible){let K=y(S,O,E,M);S.onBeforeShadow(i,S,C,U,G,K,null),i.renderBufferDirect(U,null,G,K,S,null),S.onAfterShadow(i,S,C,U,G,K,null)}}let W=S.children;for(let G=0,O=W.length;G<O;G++)_(W[G],C,U,E,M)}function A(S){S.target.removeEventListener("dispose",A);for(let U in c){let E=c[U],M=S.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}var W1={[La]:Da,[Ua]:Ba,[Na]:Oa,[us]:Fa,[Da]:La,[Ba]:Ua,[Oa]:Na,[Fa]:us};function X1(i,t){function e(){let H=!1,Ct=new Se,rt=null,R=new Se(0,0,0,0);return{setMask:function(z){rt!==z&&!H&&(i.colorMask(z,z,z,z),rt=z)},setLocked:function(z){H=z},setClear:function(z,et,ct,vt,Bt){Bt===!0&&(z*=vt,et*=vt,ct*=vt),Ct.set(z,et,ct,vt),R.equals(Ct)===!1&&(i.clearColor(z,et,ct,vt),R.copy(Ct))},reset:function(){H=!1,rt=null,R.set(-1,0,0,0)}}}function n(){let H=!1,Ct=!1,rt=null,R=null,z=null;return{setReversed:function(et){if(Ct!==et){let ct=t.get("EXT_clip_control");Ct?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT);let vt=z;z=null,this.setClear(vt)}Ct=et},getReversed:function(){return Ct},setTest:function(et){et?ut(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(et){rt!==et&&!H&&(i.depthMask(et),rt=et)},setFunc:function(et){if(Ct&&(et=W1[et]),R!==et){switch(et){case La:i.depthFunc(i.NEVER);break;case Da:i.depthFunc(i.ALWAYS);break;case Ua:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Ba:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}R=et}},setLocked:function(et){H=et},setClear:function(et){z!==et&&(Ct&&(et=1-et),i.clearDepth(et),z=et)},reset:function(){H=!1,rt=null,R=null,z=null,Ct=!1}}}function s(){let H=!1,Ct=null,rt=null,R=null,z=null,et=null,ct=null,vt=null,Bt=null;return{setTest:function(dt){H||(dt?ut(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(dt){Ct!==dt&&!H&&(i.stencilMask(dt),Ct=dt)},setFunc:function(dt,ie,Te){(rt!==dt||R!==ie||z!==Te)&&(i.stencilFunc(dt,ie,Te),rt=dt,R=ie,z=Te)},setOp:function(dt,ie,Te){(et!==dt||ct!==ie||vt!==Te)&&(i.stencilOp(dt,ie,Te),et=dt,ct=ie,vt=Te)},setLocked:function(dt){H=dt},setClear:function(dt){Bt!==dt&&(i.clearStencil(dt),Bt=dt)},reset:function(){H=!1,Ct=null,rt=null,R=null,z=null,et=null,ct=null,vt=null,Bt=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,A=null,S=null,C=new Ht(0,0,0),U=0,E=!1,M=null,N=null,W=null,G=null,O=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ot=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Y)[1]),$=ot>=1):Y.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),$=ot>=2);let Z=null,Mt={},mt=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),ht=new Se().fromArray(mt),tt=new Se().fromArray(yt);function _t(H,Ct,rt,R){let z=new Uint8Array(4),et=i.createTexture();i.bindTexture(H,et),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<rt;ct++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,R,0,i.RGBA,i.UNSIGNED_BYTE,z):i.texImage2D(Ct+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,z);return et}let Et={};Et[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(us),w(!1),D(Ic),ut(i.CULL_FACE),P(Ei);function ut(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function Ut(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function St(H,Ct){return h[H]!==Ct?(i.bindFramebuffer(H,Ct),h[H]=Ct,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ct),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ct),!0):!1}function Pt(H,Ct){let rt=d,R=!1;if(H){rt=f.get(Ct),rt===void 0&&(rt=[],f.set(Ct,rt));let z=H.textures;if(rt.length!==z.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let et=0,ct=z.length;et<ct;et++)rt[et]=i.COLOR_ATTACHMENT0+et;rt.length=z.length,R=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,R=!0);R&&i.drawBuffers(rt)}function Wt(H){return g!==H?(i.useProgram(H),g=H,!0):!1}let at={[Hi]:i.FUNC_ADD,[uu]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};at[du]=i.MIN,at[pu]=i.MAX;let lt={[mu]:i.ZERO,[gu]:i.ONE,[_u]:i.SRC_COLOR,[oa]:i.SRC_ALPHA,[bu]:i.SRC_ALPHA_SATURATE,[Mu]:i.DST_COLOR,[yu]:i.DST_ALPHA,[xu]:i.ONE_MINUS_SRC_COLOR,[aa]:i.ONE_MINUS_SRC_ALPHA,[Su]:i.ONE_MINUS_DST_COLOR,[vu]:i.ONE_MINUS_DST_ALPHA,[Tu]:i.CONSTANT_COLOR,[wu]:i.ONE_MINUS_CONSTANT_COLOR,[Eu]:i.CONSTANT_ALPHA,[Au]:i.ONE_MINUS_CONSTANT_ALPHA};function P(H,Ct,rt,R,z,et,ct,vt,Bt,dt){if(H===Ei){x===!0&&(Ut(i.BLEND),x=!1);return}if(x===!1&&(ut(i.BLEND),x=!0),H!==hu){if(H!==m||dt!==E){if((p!==Hi||_!==Hi)&&(i.blendEquation(i.FUNC_ADD),p=Hi,_=Hi),dt)switch(H){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFunc(i.ONE,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}v=null,y=null,A=null,S=null,C.set(0,0,0),U=0,m=H,E=dt}return}z=z||Ct,et=et||rt,ct=ct||R,(Ct!==p||z!==_)&&(i.blendEquationSeparate(at[Ct],at[z]),p=Ct,_=z),(rt!==v||R!==y||et!==A||ct!==S)&&(i.blendFuncSeparate(lt[rt],lt[R],lt[et],lt[ct]),v=rt,y=R,A=et,S=ct),(vt.equals(C)===!1||Bt!==U)&&(i.blendColor(vt.r,vt.g,vt.b,Bt),C.copy(vt),U=Bt),m=H,E=!1}function pt(H,Ct){H.side===Be?Ut(i.CULL_FACE):ut(i.CULL_FACE);let rt=H.side===en;Ct&&(rt=!rt),w(rt),H.blending===hs&&H.transparent===!1?P(Ei):P(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let R=H.stencilWrite;a.setTest(R),R&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),k(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function w(H){M!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),M=H)}function D(H){H!==lu?(ut(i.CULL_FACE),H!==N&&(H===Ic?i.cullFace(i.BACK):H===cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),N=H}function L(H){H!==W&&($&&i.lineWidth(H),W=H)}function k(H,Ct,rt){H?(ut(i.POLYGON_OFFSET_FILL),(G!==Ct||O!==rt)&&(i.polygonOffset(Ct,rt),G=Ct,O=rt)):Ut(i.POLYGON_OFFSET_FILL)}function B(H){H?ut(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function T(H){H===void 0&&(H=i.TEXTURE0+K-1),Z!==H&&(i.activeTexture(H),Z=H)}function b(H,Ct,rt){rt===void 0&&(Z===null?rt=i.TEXTURE0+K-1:rt=Z);let R=Mt[rt];R===void 0&&(R={type:void 0,texture:void 0},Mt[rt]=R),(R.type!==H||R.texture!==Ct)&&(Z!==rt&&(i.activeTexture(rt),Z=rt),i.bindTexture(H,Ct||Et[H]),R.type=H,R.texture=Ct)}function V(){let H=Mt[Z];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function J(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function it(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function wt(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bt(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function qt(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function gt(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Dt(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Vt(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Xt(H){ht.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),ht.copy(H))}function Lt(H){tt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),tt.copy(H))}function ne(H,Ct){let rt=c.get(Ct);rt===void 0&&(rt=new WeakMap,c.set(Ct,rt));let R=rt.get(H);R===void 0&&(R=i.getUniformBlockIndex(Ct,H.name),rt.set(H,R))}function Jt(H,Ct){let R=c.get(Ct).get(H);l.get(Ct)!==R&&(i.uniformBlockBinding(Ct,R,H.__bindingPointIndex),l.set(Ct,R))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Z=null,Mt={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,A=null,S=null,C=new Ht(0,0,0),U=0,E=!1,M=null,N=null,W=null,G=null,O=null,ht.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Ut,bindFramebuffer:St,drawBuffers:Pt,useProgram:Wt,setBlending:P,setMaterial:pt,setFlipSided:w,setCullFace:D,setLineWidth:L,setPolygonOffset:k,setScissorTest:B,activeTexture:T,bindTexture:b,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:st,texImage2D:Dt,texImage3D:Vt,updateUBOMapping:ne,uniformBlockBinding:Jt,texStorage2D:qt,texStorage3D:gt,texSubImage2D:it,texSubImage3D:wt,compressedTexSubImage2D:bt,compressedTexSubImage3D:At,scissor:Xt,viewport:Lt,reset:ge}}function q1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return d?new OffscreenCanvas(T,b):rr("canvas")}function x(T,b,V){let J=1,st=B(T);if((st.width>V||st.height>V)&&(J=V/Math.max(st.width,st.height)),J<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let it=Math.floor(J*st.width),wt=Math.floor(J*st.height);h===void 0&&(h=g(it,wt));let bt=b?g(it,wt):h;return bt.width=it,bt.height=wt,bt.getContext("2d").drawImage(T,0,0,it,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+it+"x"+wt+")."),bt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function v(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,b,V,J,st=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let it=b;if(b===i.RED&&(V===i.FLOAT&&(it=i.R32F),V===i.HALF_FLOAT&&(it=i.R16F),V===i.UNSIGNED_BYTE&&(it=i.R8)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(it=i.R8UI),V===i.UNSIGNED_SHORT&&(it=i.R16UI),V===i.UNSIGNED_INT&&(it=i.R32UI),V===i.BYTE&&(it=i.R8I),V===i.SHORT&&(it=i.R16I),V===i.INT&&(it=i.R32I)),b===i.RG&&(V===i.FLOAT&&(it=i.RG32F),V===i.HALF_FLOAT&&(it=i.RG16F),V===i.UNSIGNED_BYTE&&(it=i.RG8)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(it=i.RG8UI),V===i.UNSIGNED_SHORT&&(it=i.RG16UI),V===i.UNSIGNED_INT&&(it=i.RG32UI),V===i.BYTE&&(it=i.RG8I),V===i.SHORT&&(it=i.RG16I),V===i.INT&&(it=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(it=i.RGB8UI),V===i.UNSIGNED_SHORT&&(it=i.RGB16UI),V===i.UNSIGNED_INT&&(it=i.RGB32UI),V===i.BYTE&&(it=i.RGB8I),V===i.SHORT&&(it=i.RGB16I),V===i.INT&&(it=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),V===i.UNSIGNED_INT&&(it=i.RGBA32UI),V===i.BYTE&&(it=i.RGBA8I),V===i.SHORT&&(it=i.RGBA16I),V===i.INT&&(it=i.RGBA32I)),b===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),b===i.RGBA){let wt=st?Yr:ce.getTransfer(J);V===i.FLOAT&&(it=i.RGBA32F),V===i.HALF_FLOAT&&(it=i.RGBA16F),V===i.UNSIGNED_BYTE&&(it=wt===be?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(T,b){let V;return T?b===null||b===$i||b===Ts?V=i.DEPTH24_STENCIL8:b===si?V=i.DEPTH32F_STENCIL8:b===Mr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===$i||b===Ts?V=i.DEPTH_COMPONENT24:b===si?V=i.DEPTH_COMPONENT32F:b===Mr&&(V=i.DEPTH_COMPONENT16),V}function A(T,b){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==An&&T.minFilter!==Un?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function S(T){let b=T.target;b.removeEventListener("dispose",S),U(b),b.isVideoTexture&&u.delete(b)}function C(T){let b=T.target;b.removeEventListener("dispose",C),M(b)}function U(T){let b=n.get(T);if(b.__webglInit===void 0)return;let V=T.source,J=f.get(V);if(J){let st=J[b.__cacheKey];st.usedTimes--,st.usedTimes===0&&E(T),Object.keys(J).length===0&&f.delete(V)}n.remove(T)}function E(T){let b=n.get(T);i.deleteTexture(b.__webglTexture);let V=T.source,J=f.get(V);delete J[b.__cacheKey],o.memory.textures--}function M(T){let b=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let st=0;st<b.__webglFramebuffer[J].length;st++)i.deleteFramebuffer(b.__webglFramebuffer[J][st]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let V=T.textures;for(let J=0,st=V.length;J<st;J++){let it=n.get(V[J]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(T)}let N=0;function W(){N=0}function G(){let T=N;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),N+=1,T}function O(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function K(T,b){let V=n.get(T);if(T.isVideoTexture&&L(T),T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){let J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(V,T,b);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function $(T,b){let V=n.get(T);if(T.version>0&&V.__version!==T.version){tt(V,T,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function ot(T,b){let V=n.get(T);if(T.version>0&&V.__version!==T.version){tt(V,T,b);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function Y(T,b){let V=n.get(T);if(T.version>0&&V.__version!==T.version){_t(V,T,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}let Z={[ai]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[la]:i.MIRRORED_REPEAT},Mt={[An]:i.NEAREST,[Fu]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[Ga]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},mt={[ku]:i.NEVER,[qu]:i.ALWAYS,[Vu]:i.LESS,[Wc]:i.LEQUAL,[Gu]:i.EQUAL,[Xu]:i.GEQUAL,[Hu]:i.GREATER,[Wu]:i.NOTEQUAL};function yt(T,b){if(b.type===si&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Un||b.magFilter===Ga||b.magFilter===vo||b.magFilter===ii||b.minFilter===Un||b.minFilter===Ga||b.minFilter===vo||b.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Z[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Z[b.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Z[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Mt[b.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Mt[b.minFilter]),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,mt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===An||b.minFilter!==vo&&b.minFilter!==ii||b.type===si&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ht(T,b){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",S));let J=b.source,st=f.get(J);st===void 0&&(st={},f.set(J,st));let it=O(b);if(it!==T.__cacheKey){st[it]===void 0&&(st[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),st[it].usedTimes++;let wt=st[T.__cacheKey];wt!==void 0&&(st[T.__cacheKey].usedTimes--,wt.usedTimes===0&&E(b)),T.__cacheKey=it,T.__webglTexture=st[it].texture}return V}function tt(T,b,V){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);let st=ht(T,b),it=b.source;e.bindTexture(J,T.__webglTexture,i.TEXTURE0+V);let wt=n.get(it);if(it.version!==wt.__version||st===!0){e.activeTexture(i.TEXTURE0+V);let bt=ce.getPrimaries(ce.workingColorSpace),At=b.colorSpace===Ci?null:ce.getPrimaries(b.colorSpace),qt=b.colorSpace===Ci||bt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let gt=x(b.image,!1,s.maxTextureSize);gt=k(b,gt);let Dt=r.convert(b.format,b.colorSpace),Vt=r.convert(b.type),Xt=y(b.internalFormat,Dt,Vt,b.colorSpace,b.isVideoTexture);yt(J,b);let Lt,ne=b.mipmaps,Jt=b.isVideoTexture!==!0,ge=wt.__version===void 0||st===!0,H=it.dataReady,Ct=A(b,gt);if(b.isDepthTexture)Xt=_(b.format===fs,b.type),ge&&(Jt?e.texStorage2D(i.TEXTURE_2D,1,Xt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Xt,gt.width,gt.height,0,Dt,Vt,null));else if(b.isDataTexture)if(ne.length>0){Jt&&ge&&e.texStorage2D(i.TEXTURE_2D,Ct,Xt,ne[0].width,ne[0].height);for(let rt=0,R=ne.length;rt<R;rt++)Lt=ne[rt],Jt?H&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Lt.width,Lt.height,Dt,Vt,Lt.data):e.texImage2D(i.TEXTURE_2D,rt,Xt,Lt.width,Lt.height,0,Dt,Vt,Lt.data);b.generateMipmaps=!1}else Jt?(ge&&e.texStorage2D(i.TEXTURE_2D,Ct,Xt,gt.width,gt.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,Dt,Vt,gt.data)):e.texImage2D(i.TEXTURE_2D,0,Xt,gt.width,gt.height,0,Dt,Vt,gt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Jt&&ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Xt,ne[0].width,ne[0].height,gt.depth);for(let rt=0,R=ne.length;rt<R;rt++)if(Lt=ne[rt],b.format!==Yn)if(Dt!==null)if(Jt){if(H)if(b.layerUpdates.size>0){let z=jc(Lt.width,Lt.height,b.format,b.type);for(let et of b.layerUpdates){let ct=Lt.data.subarray(et*z/Lt.data.BYTES_PER_ELEMENT,(et+1)*z/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,et,Lt.width,Lt.height,1,Dt,ct)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Lt.width,Lt.height,gt.depth,Dt,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,Xt,Lt.width,Lt.height,gt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Lt.width,Lt.height,gt.depth,Dt,Vt,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,Xt,Lt.width,Lt.height,gt.depth,0,Dt,Vt,Lt.data)}else{Jt&&ge&&e.texStorage2D(i.TEXTURE_2D,Ct,Xt,ne[0].width,ne[0].height);for(let rt=0,R=ne.length;rt<R;rt++)Lt=ne[rt],b.format!==Yn?Dt!==null?Jt?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,Lt.width,Lt.height,Dt,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,Xt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?H&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Lt.width,Lt.height,Dt,Vt,Lt.data):e.texImage2D(i.TEXTURE_2D,rt,Xt,Lt.width,Lt.height,0,Dt,Vt,Lt.data)}else if(b.isDataArrayTexture)if(Jt){if(ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Xt,gt.width,gt.height,gt.depth),H)if(b.layerUpdates.size>0){let rt=jc(gt.width,gt.height,b.format,b.type);for(let R of b.layerUpdates){let z=gt.data.subarray(R*rt/gt.data.BYTES_PER_ELEMENT,(R+1)*rt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,R,gt.width,gt.height,1,Dt,Vt,z)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Dt,Vt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,gt.width,gt.height,gt.depth,0,Dt,Vt,gt.data);else if(b.isData3DTexture)Jt?(ge&&e.texStorage3D(i.TEXTURE_3D,Ct,Xt,gt.width,gt.height,gt.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Dt,Vt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,gt.width,gt.height,gt.depth,0,Dt,Vt,gt.data);else if(b.isFramebufferTexture){if(ge)if(Jt)e.texStorage2D(i.TEXTURE_2D,Ct,Xt,gt.width,gt.height);else{let rt=gt.width,R=gt.height;for(let z=0;z<Ct;z++)e.texImage2D(i.TEXTURE_2D,z,Xt,rt,R,0,Dt,Vt,null),rt>>=1,R>>=1}}else if(ne.length>0){if(Jt&&ge){let rt=B(ne[0]);e.texStorage2D(i.TEXTURE_2D,Ct,Xt,rt.width,rt.height)}for(let rt=0,R=ne.length;rt<R;rt++)Lt=ne[rt],Jt?H&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Dt,Vt,Lt):e.texImage2D(i.TEXTURE_2D,rt,Xt,Dt,Vt,Lt);b.generateMipmaps=!1}else if(Jt){if(ge){let rt=B(gt);e.texStorage2D(i.TEXTURE_2D,Ct,Xt,rt.width,rt.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,Vt,gt)}else e.texImage2D(i.TEXTURE_2D,0,Xt,Dt,Vt,gt);m(b)&&p(J),wt.__version=it.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function _t(T,b,V){if(b.image.length!==6)return;let J=ht(T,b),st=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+V);let it=n.get(st);if(st.version!==it.__version||J===!0){e.activeTexture(i.TEXTURE0+V);let wt=ce.getPrimaries(ce.workingColorSpace),bt=b.colorSpace===Ci?null:ce.getPrimaries(b.colorSpace),At=b.colorSpace===Ci||wt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let qt=b.isCompressedTexture||b.image[0].isCompressedTexture,gt=b.image[0]&&b.image[0].isDataTexture,Dt=[];for(let R=0;R<6;R++)!qt&&!gt?Dt[R]=x(b.image[R],!0,s.maxCubemapSize):Dt[R]=gt?b.image[R].image:b.image[R],Dt[R]=k(b,Dt[R]);let Vt=Dt[0],Xt=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type),ne=y(b.internalFormat,Xt,Lt,b.colorSpace),Jt=b.isVideoTexture!==!0,ge=it.__version===void 0||J===!0,H=st.dataReady,Ct=A(b,Vt);yt(i.TEXTURE_CUBE_MAP,b);let rt;if(qt){Jt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,ne,Vt.width,Vt.height);for(let R=0;R<6;R++){rt=Dt[R].mipmaps;for(let z=0;z<rt.length;z++){let et=rt[z];b.format!==Yn?Xt!==null?Jt?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+R,z,0,0,et.width,et.height,Xt,et.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+R,z,ne,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+R,z,0,0,et.width,et.height,Xt,Lt,et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+R,z,ne,et.width,et.height,0,Xt,Lt,et.data)}}}else{if(rt=b.mipmaps,Jt&&ge){rt.length>0&&Ct++;let R=B(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,ne,R.width,R.height)}for(let R=0;R<6;R++)if(gt){Jt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,0,0,Dt[R].width,Dt[R].height,Xt,Lt,Dt[R].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,ne,Dt[R].width,Dt[R].height,0,Xt,Lt,Dt[R].data);for(let z=0;z<rt.length;z++){let ct=rt[z].image[R].image;Jt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+R,z+1,0,0,ct.width,ct.height,Xt,Lt,ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+R,z+1,ne,ct.width,ct.height,0,Xt,Lt,ct.data)}}else{Jt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,0,0,Xt,Lt,Dt[R]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,ne,Xt,Lt,Dt[R]);for(let z=0;z<rt.length;z++){let et=rt[z];Jt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+R,z+1,0,0,Xt,Lt,et.image[R]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+R,z+1,ne,Xt,Lt,et.image[R])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),it.__version=st.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Et(T,b,V,J,st,it){let wt=r.convert(V.format,V.colorSpace),bt=r.convert(V.type),At=y(V.internalFormat,wt,bt,V.colorSpace),qt=n.get(b),gt=n.get(V);if(gt.__renderTarget=b,!qt.__hasExternalTextures){let Dt=Math.max(1,b.width>>it),Vt=Math.max(1,b.height>>it);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,it,At,Dt,Vt,b.depth,0,wt,bt,null):e.texImage2D(st,it,At,Dt,Vt,0,wt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),D(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,st,gt.__webglTexture,0,w(b)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,st,gt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(T,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer){let J=b.depthTexture,st=J&&J.isDepthTexture?J.type:null,it=_(b.stencilBuffer,st),wt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=w(b);D(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,it,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,it,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,it,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,T)}else{let J=b.textures;for(let st=0;st<J.length;st++){let it=J[st],wt=r.convert(it.format,it.colorSpace),bt=r.convert(it.type),At=y(it.internalFormat,wt,bt,it.colorSpace),qt=w(b);V&&D(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,At,b.width,b.height):D(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,At,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,At,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),K(b.depthTexture,0);let st=J.__webglTexture,it=w(b);if(b.depthTexture.format===cs)D(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(b.depthTexture.format===fs)D(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function St(T){let b=n.get(T),V=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let J=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let st=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",st)};J.addEventListener("dispose",st),b.__depthDisposeCallback=st}b.__boundDepthTexture=J}if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ut(b.__webglFramebuffer,T)}else if(V){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),ut(b.__webglDepthbuffer[J],T,!1);else{let st=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ut(b.__webglDepthbuffer,T,!1);else{let J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(T,b,V){let J=n.get(T);b!==void 0&&Et(J.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&St(T)}function Wt(T){let b=T.texture,V=n.get(T),J=n.get(b);T.addEventListener("dispose",C);let st=T.textures,it=T.isWebGLCubeRenderTarget===!0,wt=st.length>1;if(wt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,o.memory.textures++),it){V.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[bt]=[];for(let At=0;At<b.mipmaps.length;At++)V.__webglFramebuffer[bt][At]=i.createFramebuffer()}else V.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let bt=0;bt<b.mipmaps.length;bt++)V.__webglFramebuffer[bt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(wt)for(let bt=0,At=st.length;bt<At;bt++){let qt=n.get(st[bt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&D(T)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let bt=0;bt<st.length;bt++){let At=st[bt];V.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[bt]);let qt=r.convert(At.format,At.colorSpace),gt=r.convert(At.type),Dt=y(At.internalFormat,qt,gt,At.colorSpace,T.isXRRenderTarget===!0),Vt=w(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Dt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,V.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(V.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),yt(i.TEXTURE_CUBE_MAP,b);for(let bt=0;bt<6;bt++)if(b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)Et(V.__webglFramebuffer[bt][At],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,At);else Et(V.__webglFramebuffer[bt],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let bt=0,At=st.length;bt<At;bt++){let qt=st[bt],gt=n.get(qt);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),yt(i.TEXTURE_2D,qt),Et(V.__webglFramebuffer,T,qt,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),m(qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(bt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,J.__webglTexture),yt(bt,b),b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)Et(V.__webglFramebuffer[At],T,b,i.COLOR_ATTACHMENT0,bt,At);else Et(V.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,bt,0);m(b)&&p(bt),e.unbindTexture()}T.depthBuffer&&St(T)}function at(T){let b=T.textures;for(let V=0,J=b.length;V<J;V++){let st=b[V];if(m(st)){let it=v(T),wt=n.get(st).__webglTexture;e.bindTexture(it,wt),p(it),e.unbindTexture()}}}let lt=[],P=[];function pt(T){if(T.samples>0){if(D(T)===!1){let b=T.textures,V=T.width,J=T.height,st=i.COLOR_BUFFER_BIT,it=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(T),bt=b.length>1;if(bt)for(let At=0;At<b.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let At=0;At<b.length;At++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[At]);let qt=n.get(b[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,st,i.NEAREST),l===!0&&(lt.length=0,P.length=0,lt.push(i.COLOR_ATTACHMENT0+At),T.depthBuffer&&T.resolveDepthBuffer===!1&&(lt.push(it),P.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let At=0;At<b.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,wt.__webglColorRenderbuffer[At]);let qt=n.get(b[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let b=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function w(T){return Math.min(s.maxSamples,T.samples)}function D(T){let b=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function L(T){let b=o.render.frame;u.get(T)!==b&&(u.set(T,b),T.update())}function k(T,b){let V=T.colorSpace,J=T.format,st=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==ds&&V!==Ci&&(ce.getTransfer(V)===be?(J!==Yn||st!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function B(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=W,this.setTexture2D=K,this.setTexture2DArray=$,this.setTexture3D=ot,this.setTextureCube=Y,this.rebindTextures=Pt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=D}function Y1(i,t){function e(n,s=Ci){let r,o=ce.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===Wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nc)return i.BYTE;if(n===Fc)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===Ha)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===Sr)return i.HALF_FLOAT;if(n===Oc)return i.ALPHA;if(n===zc)return i.RGB;if(n===Yn)return i.RGBA;if(n===kc)return i.LUMINANCE;if(n===Vc)return i.LUMINANCE_ALPHA;if(n===cs)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===qa)return i.RED;if(n===Ya)return i.RED_INTEGER;if(n===Gc)return i.RG;if(n===Za)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===Mo||n===So||n===bo||n===To)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Ka||n===Qa||n===ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===el||n===nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tl||n===el)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===il)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===al)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ul)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===_l||n===xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wo)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hc||n===yl||n===vl||n===Ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J1=`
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

}`,fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fn({vertexShader:Z1,fragmentShader:J1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new Oe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,x=new fh,m=e.getContextAttributes(),p=null,v=null,y=[],_=[],A=new Tt,S=null,C=new qe;C.viewport=new Se;let U=new qe;U.viewport=new Se;let E=[C,U],M=new Ia,N=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let _t=y[tt];return _t===void 0&&(_t=new hr,y[tt]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(tt){let _t=y[tt];return _t===void 0&&(_t=new hr,y[tt]=_t),_t.getGripSpace()},this.getHand=function(tt){let _t=y[tt];return _t===void 0&&(_t=new hr,y[tt]=_t),_t.getHandSpace()};function G(tt){let _t=_.indexOf(tt.inputSource);if(_t===-1)return;let Et=y[_t];Et!==void 0&&(Et.update(tt.inputSource,tt.frame,c||o),Et.dispatchEvent({type:tt.type,data:tt.inputSource}))}function O(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",K);for(let tt=0;tt<y.length;tt++){let _t=_[tt];_t!==null&&(_[tt]=null,y[tt].disconnect(_t))}N=null,W=null,x.reset(),t.setRenderTarget(p),d=null,f=null,h=null,s=null,v=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",O),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,ut=null,Ut=null;m.depth&&(Ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=m.stencil?fs:cs,ut=m.stencil?Ts:$i);let St={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(St),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new li(f.textureWidth,f.textureHeight,{format:Yn,type:ui,depthTexture:new no(f.textureWidth,f.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new li(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(tt){for(let _t=0;_t<tt.removed.length;_t++){let Et=tt.removed[_t],ut=_.indexOf(Et);ut>=0&&(_[ut]=null,y[ut].disconnect(Et))}for(let _t=0;_t<tt.added.length;_t++){let Et=tt.added[_t],ut=_.indexOf(Et);if(ut===-1){for(let St=0;St<y.length;St++)if(St>=_.length){_.push(Et),ut=St;break}else if(_[St]===null){_[St]=Et,ut=St;break}if(ut===-1)break}let Ut=y[ut];Ut&&Ut.connect(Et)}}let $=new F,ot=new F;function Y(tt,_t,Et){$.setFromMatrixPosition(_t.matrixWorld),ot.setFromMatrixPosition(Et.matrixWorld);let ut=$.distanceTo(ot),Ut=_t.projectionMatrix.elements,St=Et.projectionMatrix.elements,Pt=Ut[14]/(Ut[10]-1),Wt=Ut[14]/(Ut[10]+1),at=(Ut[9]+1)/Ut[5],lt=(Ut[9]-1)/Ut[5],P=(Ut[8]-1)/Ut[0],pt=(St[8]+1)/St[0],w=Pt*P,D=Pt*pt,L=ut/(-P+pt),k=L*-P;if(_t.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(k),tt.translateZ(L),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Ut[10]===-1)tt.projectionMatrix.copy(_t.projectionMatrix),tt.projectionMatrixInverse.copy(_t.projectionMatrixInverse);else{let B=Pt+L,T=Wt+L,b=w-k,V=D+(ut-k),J=at*Wt/T*B,st=lt*Wt/T*B;tt.projectionMatrix.makePerspective(b,V,J,st,B,T),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function Z(tt,_t){_t===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(_t.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let _t=tt.near,Et=tt.far;x.texture!==null&&(x.depthNear>0&&(_t=x.depthNear),x.depthFar>0&&(Et=x.depthFar)),M.near=U.near=C.near=_t,M.far=U.far=C.far=Et,(N!==M.near||W!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,W=M.far),C.layers.mask=tt.layers.mask|2,U.layers.mask=tt.layers.mask|4,M.layers.mask=C.layers.mask|U.layers.mask;let ut=tt.parent,Ut=M.cameras;Z(M,ut);for(let St=0;St<Ut.length;St++)Z(Ut[St],ut);Ut.length===2?Y(M,C,U):M.projectionMatrix.copy(C.projectionMatrix),Mt(tt,M,ut)};function Mt(tt,_t,Et){Et===null?tt.matrix.copy(_t.matrixWorld):(tt.matrix.copy(Et.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(_t.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(_t.projectionMatrix),tt.projectionMatrixInverse.copy(_t.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=sr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let mt=null;function yt(tt,_t){if(u=_t.getViewerPose(c||o),g=_t,u!==null){let Et=u.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let ut=!1;Et.length!==M.cameras.length&&(M.cameras.length=0,ut=!0);for(let Pt=0;Pt<Et.length;Pt++){let Wt=Et[Pt],at=null;if(d!==null)at=d.getViewport(Wt);else{let P=h.getViewSubImage(f,Wt);at=P.viewport,Pt===0&&(t.setRenderTargetTextures(v,P.colorTexture,f.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(v))}let lt=E[Pt];lt===void 0&&(lt=new qe,lt.layers.enable(Pt),lt.viewport=new Se,E[Pt]=lt),lt.matrix.fromArray(Wt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Wt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(at.x,at.y,at.width,at.height),Pt===0&&(M.matrix.copy(lt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ut===!0&&M.cameras.push(lt)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let Pt=h.getDepthInformation(Et[0]);Pt&&Pt.isValid&&Pt.texture&&x.init(t,Pt,s.renderState)}}for(let Et=0;Et<y.length;Et++){let ut=_[Et],Ut=y[Et];ut!==null&&Ut!==void 0&&Ut.update(ut,_t,c||o)}mt&&mt(tt,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),g=null}let ht=new Af;ht.setAnimationLoop(yt),this.setAnimationLoop=function(tt){mt=tt},this.dispose=function(){}}},Cs=new un,$1=new me;function K1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Jc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,Cs.copy(_),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),m.envMapRotation.value.setFromMatrix4($1.makeRotationFromEuler(Cs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(g(v),_=u(v),s[v.id]=_,v.addEventListener("dispose",m));let A=y.program;n.updateUBOMapping(v,A);let S=t.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function u(v){let y=h();v.__bindingPointIndex=y;let _=i.createBuffer(),A=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,C=_.length;S<C;S++){let U=Array.isArray(_[S])?_[S]:[_[S]];for(let E=0,M=U.length;E<M;E++){let N=U[E];if(d(N,S,E,A)===!0){let W=N.__offset,G=Array.isArray(N.value)?N.value:[N.value],O=0;for(let K=0;K<G.length;K++){let $=G[K],ot=x($);typeof $=="number"||typeof $=="boolean"?(N.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,W+O,N.__data)):$.isMatrix3?(N.__data[0]=$.elements[0],N.__data[1]=$.elements[1],N.__data[2]=$.elements[2],N.__data[3]=0,N.__data[4]=$.elements[3],N.__data[5]=$.elements[4],N.__data[6]=$.elements[5],N.__data[7]=0,N.__data[8]=$.elements[6],N.__data[9]=$.elements[7],N.__data[10]=$.elements[8],N.__data[11]=0):($.toArray(N.__data,O),O+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,_,A){let S=v.value,C=y+"_"+_;if(A[C]===void 0)return typeof S=="number"||typeof S=="boolean"?A[C]=S:A[C]=S.clone(),!0;{let U=A[C];if(typeof S=="number"||typeof S=="boolean"){if(U!==S)return A[C]=S,!0}else if(U.equals(S)===!1)return U.copy(S),!0}return!1}function g(v){let y=v.uniforms,_=0,A=16;for(let C=0,U=y.length;C<U;C++){let E=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,N=E.length;M<N;M++){let W=E[M],G=Array.isArray(W.value)?W.value:[W.value];for(let O=0,K=G.length;O<K;O++){let $=G[O],ot=x($),Y=_%A,Z=Y%ot.boundary,Mt=Y+Z;_+=Z,Mt!==0&&A-Mt<ot.storage&&(_+=A-Mt),W.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=_,_+=ot.storage}}}let S=_%A;return S>0&&(_+=A-S),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Cl=class{constructor(t={}){let{canvas:e=Yu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this.toneMapping=Ai,this.toneMappingExposure=1;let _=this,A=!1,S=0,C=0,U=null,E=-1,M=null,N=new Se,W=new Se,G=null,O=new Ht(0),K=0,$=e.width,ot=e.height,Y=1,Z=null,Mt=null,mt=new Se(0,0,$,ot),yt=new Se(0,0,$,ot),ht=!1,tt=new dr,_t=!1,Et=!1;this.transmissionResolutionScale=1;let ut=new me,Ut=new me,St=new F,Pt=new Se,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function lt(){return U===null?Y:1}let P=n;function pt(I,X){return e.getContext(I,X)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"174"}`),e.addEventListener("webglcontextlost",R,!1),e.addEventListener("webglcontextrestored",z,!1),e.addEventListener("webglcontextcreationerror",et,!1),P===null){let X="webgl2";if(P=pt(X,I),P===null)throw pt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let w,D,L,k,B,T,b,V,J,st,it,wt,bt,At,qt,gt,Dt,Vt,Xt,Lt,ne,Jt,ge,H;function Ct(){w=new gg(P),w.init(),Jt=new Y1(P,w),D=new cg(P,w,t,Jt),L=new X1(P,w),D.reverseDepthBuffer&&f&&L.buffers.depth.setReversed(!0),k=new yg(P),B=new L1,T=new q1(P,w,L,B,D,Jt,k),b=new ug(_),V=new mg(_),J=new wp(P),ge=new ag(P,J),st=new _g(P,J,k,ge),it=new Mg(P,st,J,k),Xt=new vg(P,D,T),gt=new hg(B),wt=new P1(_,b,V,w,D,ge,gt),bt=new K1(_,B),At=new U1,qt=new k1(w),Vt=new og(_,b,V,L,it,d,l),Dt=new H1(_,it,D),H=new Q1(P,k,D,L),Lt=new lg(P,w,k),ne=new xg(P,w,k),k.programs=wt.programs,_.capabilities=D,_.extensions=w,_.properties=B,_.renderLists=At,_.shadowMap=Dt,_.state=L,_.info=k}Ct();let rt=new dh(_,P);this.xr=rt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let I=w.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=w.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(I){I!==void 0&&(Y=I,this.setSize($,ot,!1))},this.getSize=function(I){return I.set($,ot)},this.setSize=function(I,X,Q=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=I,ot=X,e.width=Math.floor(I*Y),e.height=Math.floor(X*Y),Q===!0&&(e.style.width=I+"px",e.style.height=X+"px"),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set($*Y,ot*Y).floor()},this.setDrawingBufferSize=function(I,X,Q){$=I,ot=X,Y=Q,e.width=Math.floor(I*Q),e.height=Math.floor(X*Q),this.setViewport(0,0,I,X)},this.getCurrentViewport=function(I){return I.copy(N)},this.getViewport=function(I){return I.copy(mt)},this.setViewport=function(I,X,Q,j){I.isVector4?mt.set(I.x,I.y,I.z,I.w):mt.set(I,X,Q,j),L.viewport(N.copy(mt).multiplyScalar(Y).round())},this.getScissor=function(I){return I.copy(yt)},this.setScissor=function(I,X,Q,j){I.isVector4?yt.set(I.x,I.y,I.z,I.w):yt.set(I,X,Q,j),L.scissor(W.copy(yt).multiplyScalar(Y).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(I){L.setScissorTest(ht=I)},this.setOpaqueSort=function(I){Z=I},this.setTransparentSort=function(I){Mt=I},this.getClearColor=function(I){return I.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,Q=!0){let j=0;if(I){let q=!1;if(U!==null){let xt=U.texture.format;q=xt===Ja||xt===Za||xt===Ya}if(q){let xt=U.texture.type,It=xt===ui||xt===$i||xt===Mr||xt===Ts||xt===Wa||xt===Xa,Nt=Vt.getClearColor(),Ft=Vt.getClearAlpha(),Yt=Nt.r,Zt=Nt.g,zt=Nt.b;It?(g[0]=Yt,g[1]=Zt,g[2]=zt,g[3]=Ft,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Yt,x[1]=Zt,x[2]=zt,x[3]=Ft,P.clearBufferiv(P.COLOR,0,x))}else j|=P.COLOR_BUFFER_BIT}X&&(j|=P.DEPTH_BUFFER_BIT),Q&&(j|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",R,!1),e.removeEventListener("webglcontextrestored",z,!1),e.removeEventListener("webglcontextcreationerror",et,!1),Vt.dispose(),At.dispose(),qt.dispose(),B.dispose(),b.dispose(),V.dispose(),it.dispose(),ge.dispose(),H.dispose(),wt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",$t),rt.removeEventListener("sessionend",se),Ce.stop()};function R(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let I=k.autoReset,X=Dt.enabled,Q=Dt.autoUpdate,j=Dt.needsUpdate,q=Dt.type;Ct(),k.autoReset=I,Dt.enabled=X,Dt.autoUpdate=Q,Dt.needsUpdate=j,Dt.type=q}function et(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ct(I){let X=I.target;X.removeEventListener("dispose",ct),vt(X)}function vt(I){Bt(I),B.remove(I)}function Bt(I){let X=B.get(I).programs;X!==void 0&&(X.forEach(function(Q){wt.releaseProgram(Q)}),I.isShaderMaterial&&wt.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,Q,j,q,xt){X===null&&(X=Wt);let It=q.isMesh&&q.matrixWorld.determinant()<0,Nt=Gl(I,X,Q,j,q);L.setMaterial(j,It);let Ft=Q.index,Yt=1;if(j.wireframe===!0){if(Ft=st.getWireframeAttribute(Q),Ft===void 0)return;Yt=2}let Zt=Q.drawRange,zt=Q.attributes.position,le=Zt.start*Yt,_e=(Zt.start+Zt.count)*Yt;xt!==null&&(le=Math.max(le,xt.start*Yt),_e=Math.min(_e,(xt.start+xt.count)*Yt)),Ft!==null?(le=Math.max(le,0),_e=Math.min(_e,Ft.count)):zt!=null&&(le=Math.max(le,0),_e=Math.min(_e,zt.count));let Ve=_e-le;if(Ve<0||Ve===1/0)return;ge.setup(q,j,Nt,Q,Ft);let Ne,fe=Lt;if(Ft!==null&&(Ne=J.get(Ft),fe=ne,fe.setIndex(Ne)),q.isMesh)j.wireframe===!0?(L.setLineWidth(j.wireframeLinewidth*lt()),fe.setMode(P.LINES)):fe.setMode(P.TRIANGLES);else if(q.isLine){let kt=j.linewidth;kt===void 0&&(kt=1),L.setLineWidth(kt*lt()),q.isLineSegments?fe.setMode(P.LINES):q.isLineLoop?fe.setMode(P.LINE_LOOP):fe.setMode(P.LINE_STRIP)}else q.isPoints?fe.setMode(P.POINTS):q.isSprite&&fe.setMode(P.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ki("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(w.get("WEBGL_multi_draw"))fe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let kt=q._multiDrawStarts,rn=q._multiDrawCounts,xe=q._multiDrawCount,jn=Ft?J.get(Ft).bytesPerElement:1,ks=B.get(j).currentProgram.getUniforms();for(let Pn=0;Pn<xe;Pn++)ks.setValue(P,"_gl_DrawID",Pn),fe.render(kt[Pn]/jn,rn[Pn])}else if(q.isInstancedMesh)fe.renderInstances(le,Ve,q.count);else if(Q.isInstancedBufferGeometry){let kt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,rn=Math.min(Q.instanceCount,kt);fe.renderInstances(le,Ve,rn)}else fe.render(le,Ve)};function dt(I,X,Q){I.transparent===!0&&I.side===Be&&I.forceSinglePass===!1?(I.side=en,I.needsUpdate=!0,re(I,X,Q),I.side=bi,I.needsUpdate=!0,re(I,X,Q),I.side=Be):re(I,X,Q)}this.compile=function(I,X,Q=null){Q===null&&(Q=I),p=qt.get(Q),p.init(X),y.push(p),Q.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),I!==Q&&I.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let j=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let xt=q.material;if(xt)if(Array.isArray(xt))for(let It=0;It<xt.length;It++){let Nt=xt[It];dt(Nt,Q,q),j.add(Nt)}else dt(xt,Q,q),j.add(xt)}),p=y.pop(),j},this.compileAsync=function(I,X,Q=null){let j=this.compile(I,X,Q);return new Promise(q=>{function xt(){if(j.forEach(function(It){B.get(It).currentProgram.isReady()&&j.delete(It)}),j.size===0){q(I);return}setTimeout(xt,10)}w.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let ie=null;function Te(I){ie&&ie(I)}function $t(){Ce.stop()}function se(){Ce.start()}let Ce=new Af;Ce.setAnimationLoop(Te),typeof self<"u"&&Ce.setContext(self),this.setAnimationLoop=function(I){ie=I,rt.setAnimationLoop(I),I===null?Ce.stop():Ce.start()},rt.addEventListener("sessionstart",$t),rt.addEventListener("sessionend",se),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(X),X=rt.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,X,U),p=qt.get(I,y.length),p.init(X),y.push(p),Ut.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),tt.setFromProjectionMatrix(Ut),Et=this.localClippingEnabled,_t=gt.init(this.clippingPlanes,Et),m=At.get(I,v.length),m.init(),v.push(m),rt.enabled===!0&&rt.isPresenting===!0){let xt=_.xr.getDepthSensingMesh();xt!==null&&Xe(xt,X,-1/0,_.sortObjects)}Xe(I,X,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Z,Mt),at=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,at&&Vt.addToRenderList(m,I),this.info.render.frame++,_t===!0&&gt.beginShadows();let Q=p.state.shadowsArray;Dt.render(Q,I,X),_t===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,q=m.transmissive;if(p.setupLights(),X.isArrayCamera){let xt=X.cameras;if(q.length>0)for(let It=0,Nt=xt.length;It<Nt;It++){let Ft=xt[It];Vn(j,q,I,Ft)}at&&Vt.render(I);for(let It=0,Nt=xt.length;It<Nt;It++){let Ft=xt[It];In(m,I,Ft,Ft.viewport)}}else q.length>0&&Vn(j,q,I,X),at&&Vt.render(I),In(m,I,X);U!==null&&C===0&&(T.updateMultisampleRenderTarget(U),T.updateRenderTargetMipmap(U)),I.isScene===!0&&I.onAfterRender(_,I,X),ge.resetDefaultState(),E=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],_t===!0&&gt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Xe(I,X,Q,j){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)Q=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||tt.intersectsSprite(I)){j&&Pt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ut);let It=it.update(I),Nt=I.material;Nt.visible&&m.push(I,It,Nt,Q,Pt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||tt.intersectsObject(I))){let It=it.update(I),Nt=I.material;if(j&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Pt.copy(I.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Pt.copy(It.boundingSphere.center)),Pt.applyMatrix4(I.matrixWorld).applyMatrix4(Ut)),Array.isArray(Nt)){let Ft=It.groups;for(let Yt=0,Zt=Ft.length;Yt<Zt;Yt++){let zt=Ft[Yt],le=Nt[zt.materialIndex];le&&le.visible&&m.push(I,It,le,Q,Pt.z,zt)}}else Nt.visible&&m.push(I,It,Nt,Q,Pt.z,null)}}let xt=I.children;for(let It=0,Nt=xt.length;It<Nt;It++)Xe(xt[It],X,Q,j)}function In(I,X,Q,j){let q=I.opaque,xt=I.transmissive,It=I.transparent;p.setupLightsView(Q),_t===!0&&gt.setGlobalState(_.clippingPlanes,Q),j&&L.viewport(N.copy(j)),q.length>0&&gi(q,X,Q),xt.length>0&&gi(xt,X,Q),It.length>0&&gi(It,X,Q),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function Vn(I,X,Q,j){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new li(1,1,{generateMipmaps:!0,type:w.has("EXT_color_buffer_half_float")||w.has("EXT_color_buffer_float")?Sr:ui,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let xt=p.state.transmissionRenderTarget[j.id],It=j.viewport||N;xt.setSize(It.z*_.transmissionResolutionScale,It.w*_.transmissionResolutionScale);let Nt=_.getRenderTarget();_.setRenderTarget(xt),_.getClearColor(O),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),at&&Vt.render(Q);let Ft=_.toneMapping;_.toneMapping=Ai;let Yt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),_t===!0&&gt.setGlobalState(_.clippingPlanes,j),gi(I,Q,j),T.updateMultisampleRenderTarget(xt),T.updateRenderTargetMipmap(xt),w.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let zt=0,le=X.length;zt<le;zt++){let _e=X[zt],Ve=_e.object,Ne=_e.geometry,fe=_e.material,kt=_e.group;if(fe.side===Be&&Ve.layers.test(j.layers)){let rn=fe.side;fe.side=en,fe.needsUpdate=!0,Ui(Ve,Q,j,Ne,fe,kt),fe.side=rn,fe.needsUpdate=!0,Zt=!0}}Zt===!0&&(T.updateMultisampleRenderTarget(xt),T.updateRenderTargetMipmap(xt))}_.setRenderTarget(Nt),_.setClearColor(O,K),Yt!==void 0&&(j.viewport=Yt),_.toneMapping=Ft}function gi(I,X,Q){let j=X.isScene===!0?X.overrideMaterial:null;for(let q=0,xt=I.length;q<xt;q++){let It=I[q],Nt=It.object,Ft=It.geometry,Yt=j===null?It.material:j,Zt=It.group;Nt.layers.test(Q.layers)&&Ui(Nt,X,Q,Ft,Yt,Zt)}}function Ui(I,X,Q,j,q,xt){I.onBeforeRender(_,X,Q,j,q,xt),I.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(_,X,Q,j,I,xt),q.transparent===!0&&q.side===Be&&q.forceSinglePass===!1?(q.side=en,q.needsUpdate=!0,_.renderBufferDirect(Q,X,j,q,I,xt),q.side=bi,q.needsUpdate=!0,_.renderBufferDirect(Q,X,j,q,I,xt),q.side=Be):_.renderBufferDirect(Q,X,j,q,I,xt),I.onAfterRender(_,X,Q,j,q,xt)}function re(I,X,Q){X.isScene!==!0&&(X=Wt);let j=B.get(I),q=p.state.lights,xt=p.state.shadowsArray,It=q.state.version,Nt=wt.getParameters(I,q.state,xt,X,Q),Ft=wt.getProgramCacheKey(Nt),Yt=j.programs;j.environment=I.isMeshStandardMaterial?X.environment:null,j.fog=X.fog,j.envMap=(I.isMeshStandardMaterial?V:b).get(I.envMap||j.environment),j.envMapRotation=j.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,Yt===void 0&&(I.addEventListener("dispose",ct),Yt=new Map,j.programs=Yt);let Zt=Yt.get(Ft);if(Zt!==void 0){if(j.currentProgram===Zt&&j.lightsStateVersion===It)return we(I,Nt),Zt}else Nt.uniforms=wt.getUniforms(I),I.onBeforeCompile(Nt,_),Zt=wt.acquireProgram(Nt,Ft),Yt.set(Ft,Zt),j.uniforms=Nt.uniforms;let zt=j.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(zt.clippingPlanes=gt.uniform),we(I,Nt),j.needsLights=ft(I),j.lightsStateVersion=It,j.needsLights&&(zt.ambientLightColor.value=q.state.ambient,zt.lightProbe.value=q.state.probe,zt.directionalLights.value=q.state.directional,zt.directionalLightShadows.value=q.state.directionalShadow,zt.spotLights.value=q.state.spot,zt.spotLightShadows.value=q.state.spotShadow,zt.rectAreaLights.value=q.state.rectArea,zt.ltc_1.value=q.state.rectAreaLTC1,zt.ltc_2.value=q.state.rectAreaLTC2,zt.pointLights.value=q.state.point,zt.pointLightShadows.value=q.state.pointShadow,zt.hemisphereLights.value=q.state.hemi,zt.directionalShadowMap.value=q.state.directionalShadowMap,zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,zt.spotShadowMap.value=q.state.spotShadowMap,zt.spotLightMatrix.value=q.state.spotLightMatrix,zt.spotLightMap.value=q.state.spotLightMap,zt.pointShadowMap.value=q.state.pointShadowMap,zt.pointShadowMatrix.value=q.state.pointShadowMatrix),j.currentProgram=Zt,j.uniformsList=null,Zt}function ae(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=wr.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function we(I,X){let Q=B.get(I);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function Gl(I,X,Q,j,q){X.isScene!==!0&&(X=Wt),T.resetTextureUnits();let xt=X.fog,It=j.isMeshStandardMaterial?X.environment:null,Nt=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ds,Ft=(j.isMeshStandardMaterial?V:b).get(j.envMap||It),Yt=j.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Zt=!!Q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),zt=!!Q.morphAttributes.position,le=!!Q.morphAttributes.normal,_e=!!Q.morphAttributes.color,Ve=Ai;j.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ve=_.toneMapping);let Ne=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,fe=Ne!==void 0?Ne.length:0,kt=B.get(j),rn=p.state.lights;if(_t===!0&&(Et===!0||I!==M)){let mn=I===M&&j.id===E;gt.setState(j,I,mn)}let xe=!1;j.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==rn.state.version||kt.outputColorSpace!==Nt||q.isBatchedMesh&&kt.batching===!1||!q.isBatchedMesh&&kt.batching===!0||q.isBatchedMesh&&kt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&kt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&kt.instancing===!1||!q.isInstancedMesh&&kt.instancing===!0||q.isSkinnedMesh&&kt.skinning===!1||!q.isSkinnedMesh&&kt.skinning===!0||q.isInstancedMesh&&kt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&kt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&kt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&kt.instancingMorph===!1&&q.morphTexture!==null||kt.envMap!==Ft||j.fog===!0&&kt.fog!==xt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==gt.numPlanes||kt.numIntersection!==gt.numIntersection)||kt.vertexAlphas!==Yt||kt.vertexTangents!==Zt||kt.morphTargets!==zt||kt.morphNormals!==le||kt.morphColors!==_e||kt.toneMapping!==Ve||kt.morphTargetsCount!==fe)&&(xe=!0):(xe=!0,kt.__version=j.version);let jn=kt.currentProgram;xe===!0&&(jn=re(j,X,q));let ks=!1,Pn=!1,Ur=!1,Re=jn.getUniforms(),Gn=kt.uniforms;if(L.useProgram(jn.program)&&(ks=!0,Pn=!0,Ur=!0),j.id!==E&&(E=j.id,Pn=!0),ks||M!==I){L.buffers.depth.getReversed()?(ut.copy(I.projectionMatrix),Ju(ut),$u(ut),Re.setValue(P,"projectionMatrix",ut)):Re.setValue(P,"projectionMatrix",I.projectionMatrix),Re.setValue(P,"viewMatrix",I.matrixWorldInverse);let En=Re.map.cameraPosition;En!==void 0&&En.setValue(P,St.setFromMatrixPosition(I.matrixWorld)),D.logarithmicDepthBuffer&&Re.setValue(P,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Re.setValue(P,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,Pn=!0,Ur=!0)}if(q.isSkinnedMesh){Re.setOptional(P,q,"bindMatrix"),Re.setOptional(P,q,"bindMatrixInverse");let mn=q.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Re.setValue(P,"boneTexture",mn.boneTexture,T))}q.isBatchedMesh&&(Re.setOptional(P,q,"batchingTexture"),Re.setValue(P,"batchingTexture",q._matricesTexture,T),Re.setOptional(P,q,"batchingIdTexture"),Re.setValue(P,"batchingIdTexture",q._indirectTexture,T),Re.setOptional(P,q,"batchingColorTexture"),q._colorsTexture!==null&&Re.setValue(P,"batchingColorTexture",q._colorsTexture,T));let Hn=Q.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&Xt.update(q,Q,jn),(Pn||kt.receiveShadow!==q.receiveShadow)&&(kt.receiveShadow=q.receiveShadow,Re.setValue(P,"receiveShadow",q.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Gn.envMap.value=Ft,Gn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&X.environment!==null&&(Gn.envMapIntensity.value=X.environmentIntensity),Pn&&(Re.setValue(P,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&Hl(Gn,Ur),xt&&j.fog===!0&&bt.refreshFogUniforms(Gn,xt),bt.refreshMaterialUniforms(Gn,j,Y,ot,p.state.transmissionRenderTarget[I.id]),wr.upload(P,ae(kt),Gn,T)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(wr.upload(P,ae(kt),Gn,T),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Re.setValue(P,"center",q.center),Re.setValue(P,"modelViewMatrix",q.modelViewMatrix),Re.setValue(P,"normalMatrix",q.normalMatrix),Re.setValue(P,"modelMatrix",q.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let mn=j.uniformsGroups;for(let En=0,Wl=mn.length;En<Wl;En++){let is=mn[En];H.update(is,jn),H.bind(is,jn)}}return jn}function Hl(I,X){I.ambientLightColor.needsUpdate=X,I.lightProbe.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function ft(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(I,X,Q){B.get(I.texture).__webglTexture=X,B.get(I.depthTexture).__webglTexture=Q;let j=B.get(I);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Q===void 0,j.__autoAllocateDepthBuffer||w.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,X){let Q=B.get(I);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0};let Ee=P.createFramebuffer();this.setRenderTarget=function(I,X=0,Q=0){U=I,S=X,C=Q;let j=!0,q=null,xt=!1,It=!1;if(I){let Ft=B.get(I);if(Ft.__useDefaultFramebuffer!==void 0)L.bindFramebuffer(P.FRAMEBUFFER,null),j=!1;else if(Ft.__webglFramebuffer===void 0)T.setupRenderTarget(I);else if(Ft.__hasExternalTextures)T.rebindTextures(I,B.get(I.texture).__webglTexture,B.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let zt=I.depthTexture;if(Ft.__boundDepthTexture!==zt){if(zt!==null&&B.has(zt)&&(I.width!==zt.image.width||I.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(I)}}let Yt=I.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(It=!0);let Zt=B.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Zt[X])?q=Zt[X][Q]:q=Zt[X],xt=!0):I.samples>0&&T.useMultisampledRTT(I)===!1?q=B.get(I).__webglMultisampledFramebuffer:Array.isArray(Zt)?q=Zt[Q]:q=Zt,N.copy(I.viewport),W.copy(I.scissor),G=I.scissorTest}else N.copy(mt).multiplyScalar(Y).floor(),W.copy(yt).multiplyScalar(Y).floor(),G=ht;if(Q!==0&&(q=Ee),L.bindFramebuffer(P.FRAMEBUFFER,q)&&j&&L.drawBuffers(I,q),L.viewport(N),L.scissor(W),L.setScissorTest(G),xt){let Ft=B.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ft.__webglTexture,Q)}else if(It){let Ft=B.get(I.texture),Yt=X;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ft.__webglTexture,Q,Yt)}else if(I!==null&&Q!==0){let Ft=B.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ft.__webglTexture,Q)}E=-1},this.readRenderTargetPixels=function(I,X,Q,j,q,xt,It){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=B.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&It!==void 0&&(Nt=Nt[It]),Nt){L.bindFramebuffer(P.FRAMEBUFFER,Nt);try{let Ft=I.texture,Yt=Ft.format,Zt=Ft.type;if(!D.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!D.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-j&&Q>=0&&Q<=I.height-q&&P.readPixels(X,Q,j,q,Jt.convert(Yt),Jt.convert(Zt),xt)}finally{let Ft=U!==null?B.get(U).__webglFramebuffer:null;L.bindFramebuffer(P.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(I,X,Q,j,q,xt,It){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=B.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&It!==void 0&&(Nt=Nt[It]),Nt){let Ft=I.texture,Yt=Ft.format,Zt=Ft.type;if(!D.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!D.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=I.width-j&&Q>=0&&Q<=I.height-q){L.bindFramebuffer(P.FRAMEBUFFER,Nt);let zt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,zt),P.bufferData(P.PIXEL_PACK_BUFFER,xt.byteLength,P.STREAM_READ),P.readPixels(X,Q,j,q,Jt.convert(Yt),Jt.convert(Zt),0);let le=U!==null?B.get(U).__webglFramebuffer:null;L.bindFramebuffer(P.FRAMEBUFFER,le);let _e=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Zu(P,_e,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,zt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,xt),P.deleteBuffer(zt),P.deleteSync(_e),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,X=null,Q=0){I.isTexture!==!0&&(Ki("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,I=arguments[1]);let j=Math.pow(2,-Q),q=Math.floor(I.image.width*j),xt=Math.floor(I.image.height*j),It=X!==null?X.x:0,Nt=X!==null?X.y:0;T.setTexture2D(I,0),P.copyTexSubImage2D(P.TEXTURE_2D,Q,0,0,It,Nt,q,xt),L.unbindTexture()};let ke=P.createFramebuffer(),ln=P.createFramebuffer();this.copyTextureToTexture=function(I,X,Q=null,j=null,q=0,xt=null){I.isTexture!==!0&&(Ki("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,I=arguments[1],X=arguments[2],xt=arguments[3]||0,Q=null),xt===null&&(q!==0?(Ki("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=q,q=0):xt=0);let It,Nt,Ft,Yt,Zt,zt,le,_e,Ve,Ne=I.isCompressedTexture?I.mipmaps[xt]:I.image;if(Q!==null)It=Q.max.x-Q.min.x,Nt=Q.max.y-Q.min.y,Ft=Q.isBox3?Q.max.z-Q.min.z:1,Yt=Q.min.x,Zt=Q.min.y,zt=Q.isBox3?Q.min.z:0;else{let Hn=Math.pow(2,-q);It=Math.floor(Ne.width*Hn),Nt=Math.floor(Ne.height*Hn),I.isDataArrayTexture?Ft=Ne.depth:I.isData3DTexture?Ft=Math.floor(Ne.depth*Hn):Ft=1,Yt=0,Zt=0,zt=0}j!==null?(le=j.x,_e=j.y,Ve=j.z):(le=0,_e=0,Ve=0);let fe=Jt.convert(X.format),kt=Jt.convert(X.type),rn;X.isData3DTexture?(T.setTexture3D(X,0),rn=P.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(T.setTexture2DArray(X,0),rn=P.TEXTURE_2D_ARRAY):(T.setTexture2D(X,0),rn=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,X.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,X.unpackAlignment);let xe=P.getParameter(P.UNPACK_ROW_LENGTH),jn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ks=P.getParameter(P.UNPACK_SKIP_PIXELS),Pn=P.getParameter(P.UNPACK_SKIP_ROWS),Ur=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ne.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ne.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Yt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Zt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,zt);let Re=I.isDataArrayTexture||I.isData3DTexture,Gn=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){let Hn=B.get(I),mn=B.get(X),En=B.get(Hn.__renderTarget),Wl=B.get(mn.__renderTarget);L.bindFramebuffer(P.READ_FRAMEBUFFER,En.__webglFramebuffer),L.bindFramebuffer(P.DRAW_FRAMEBUFFER,Wl.__webglFramebuffer);for(let is=0;is<Ft;is++)Re&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,B.get(I).__webglTexture,q,zt+is),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,B.get(X).__webglTexture,xt,Ve+is)),P.blitFramebuffer(Yt,Zt,It,Nt,le,_e,It,Nt,P.DEPTH_BUFFER_BIT,P.NEAREST);L.bindFramebuffer(P.READ_FRAMEBUFFER,null),L.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||B.has(I)){let Hn=B.get(I),mn=B.get(X);L.bindFramebuffer(P.READ_FRAMEBUFFER,ke),L.bindFramebuffer(P.DRAW_FRAMEBUFFER,ln);for(let En=0;En<Ft;En++)Re?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Hn.__webglTexture,q,zt+En):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Hn.__webglTexture,q),Gn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,mn.__webglTexture,xt,Ve+En):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mn.__webglTexture,xt),q!==0?P.blitFramebuffer(Yt,Zt,It,Nt,le,_e,It,Nt,P.COLOR_BUFFER_BIT,P.NEAREST):Gn?P.copyTexSubImage3D(rn,xt,le,_e,Ve+En,Yt,Zt,It,Nt):P.copyTexSubImage2D(rn,xt,le,_e,Yt,Zt,It,Nt);L.bindFramebuffer(P.READ_FRAMEBUFFER,null),L.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Gn?I.isDataTexture||I.isData3DTexture?P.texSubImage3D(rn,xt,le,_e,Ve,It,Nt,Ft,fe,kt,Ne.data):X.isCompressedArrayTexture?P.compressedTexSubImage3D(rn,xt,le,_e,Ve,It,Nt,Ft,fe,Ne.data):P.texSubImage3D(rn,xt,le,_e,Ve,It,Nt,Ft,fe,kt,Ne):I.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,xt,le,_e,It,Nt,fe,kt,Ne.data):I.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,xt,le,_e,Ne.width,Ne.height,fe,Ne.data):P.texSubImage2D(P.TEXTURE_2D,xt,le,_e,It,Nt,fe,kt,Ne);P.pixelStorei(P.UNPACK_ROW_LENGTH,xe),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,jn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ks),P.pixelStorei(P.UNPACK_SKIP_ROWS,Pn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ur),xt===0&&X.generateMipmaps&&P.generateMipmap(rn),L.unbindTexture()},this.copyTextureToTexture3D=function(I,X,Q=null,j=null,q=0){return I.isTexture!==!0&&(Ki("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,j=arguments[1]||null,I=arguments[2],X=arguments[3],q=arguments[4]||0),Ki('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,X,Q,j,q)},this.initRenderTarget=function(I){B.get(I).__webglFramebuffer===void 0&&T.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?T.setTextureCube(I,0):I.isData3DTexture?T.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?T.setTexture2DArray(I,0):T.setTexture2D(I,0),L.unbindTexture()},this.resetState=function(){S=0,C=0,U=null,L.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};function On(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new je,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Lf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let g=Lf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Lf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Ke(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<e;g++){let x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var Ot=i=>document.getElementById(i),Cr=Ot("game"),Qn=new Cl({canvas:Cr,antialias:!0}),sn=new ps,Me=new qe(68,1,.155,495);Qn.setPixelRatio(Math.min(1.25,devicePixelRatio,Math.sqrt(11e5/(innerWidth*innerHeight))));sn.fog=new eo(16773080,.00242);function t_(){let i=1621;function t(){return i=i*16807%2147483647,i/2147483647}let e=512,n=new Uint8Array(e*e*4),s=o=>o*o*(3-2*o);for(let o=0;o<2;o++){let a=new Float32Array(e*e);for(let l=0;l<6;l++){let c=7<<l,u=Float32Array.from({length:c*c},t),h=.47*Math.pow(.55,l);for(let f=0;f<e;f++){let d=f*c/e,g=Math.floor(d),x=s(d-g),m=g*c,p=(g+1)%c*c;for(let v=0;v<e;v++){let y=v*c/e,_=Math.floor(y),A=s(y-_),S=(_+1)%c;a[f*e+v]+=h*((1-x)*(u[m+_]*(1-A)+u[m+S]*A)+x*(u[p+_]*(1-A)+u[p+S]*A))}}}for(let l=0;l<e*e;l++)n[4*l+o]=Math.min(255,a[l]*250),n[4*l+3]=255}let r=new ur(n,e,e);return r.wrapS=r.wrapT=ai,r.generateMipmaps=!0,r.minFilter=ii,r.magFilter=Un,r.needsUpdate=!0,r}var ji=new he(new fn(460,24,24),new Fn({uniforms:{dusk:{value:0},seconds:{value:0},cloudNoise:{value:t_()}},side:en,depthWrite:!1,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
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
 }`}));sn.add(ji);var mh=43;function Qt(){return mh=mh*16807%2147483647,mh/2147483647}var Ao=new Map,Ff=[],Os=new fo(1,0),Bf=new ye(.84,1,1,6),Ll=new fn(1,9,6),Lr=new F(0,1,0),Ol=[],Pi=new Xi,bh=new tn({vertexColors:!0,emissive:16777215,emissiveIntensity:0});function Ue(i,t,e,n,s,r=0,o=0,a=0){i.rotateX(r),i.rotateY(o),i.rotateZ(a),i.translate(e,n,-s);let l=new Ht(t),c=i.attributes.normal,u=[];for(let f=0;f<c.count;f++){let d=1;u.push(l.r*d,l.g*d,l.b*d)}let h=new Float32Array(u.length);if(["#ffec93","#ffedae","#d4a46e"].includes(t))for(let f=0;f<h.length;f+=3)h[f]=1,h[f+1]=.56,h[f+2]=.21;i.setAttribute("glow",new oe(h,3)),i.setAttribute("color",new oe(u,3)),Ol.push(i)}function nt(i,t,e,n,s,r,o,a=0){Ue(Pi.clone().scale(n,s,r),o,i,t,e,0,0,a)}function mi(i,t,e,n,s,r,o,a=0){i.colorSpace=Fe,i.anisotropy=Math.min(8,Qn.capabilities.getMaxAnisotropy());let l=new he(new Oe(s,r),new tn({map:i,side:Be}));return l.position.set(t,e,-n),l.rotation.set(o,a,0),l.receiveShadow=!0,sn.add(l),l}function Dr(i){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d");e.fillStyle=i?"#908779":"#5d534b",e.fillRect(0,0,1024,1024);let n=i?9:27,s=i?9:18,r=1024/s,o=1024/n;for(let c=0;c<n;c++)for(let u=-1;u<s;u++){let h=(u+c%2*.5)*r,f=c*o,d=(i?153:116)+Qt()*(i?29:47);e.save(),e.translate(h+r/2,f+o/2),e.rotate((Qt()-.5)*.042);let g=Qt()*10;if(e.fillStyle="rgb("+(d+g)+","+(d-4)+","+(d-g-7)+")",e.beginPath(),e.roundRect(-r/2+.75,-o/2+.9,r-1.5,o-1.8,[1+Qt()*5,2+Qt()*2,1+Qt()*3,1+Qt()*4]),e.fill(),e.strokeStyle="#28252666",e.lineWidth=1,e.stroke(),e.fillStyle="#fff4d950",e.fillRect(-r/2+4,-o/2+1.8,r-8,1.4),Qt()<.15&&(e.fillStyle="#59493591",e.beginPath(),e.moveTo(r/2-11,o/2),e.lineTo(r/2-6,o/2-6),e.lineTo(r/2,o/2-10),e.lineTo(r/2,o/2),e.fill()),Qt()<.039){e.beginPath(),e.moveTo(-r/2,o*.12);for(let x=1;x<=7;x++)e.lineTo((x/7-.5)*r,(Qt()-.6)*o*.45);e.lineWidth=1.1,e.strokeStyle="#4b403acc",e.stroke()}e.restore()}let a=e.getImageData(0,0,1024,1024);for(let c=0;c<a.data.length;c+=4){let u=Qt()*28-14+Math.sin(c/4%1024*.04)*3;for(let h=0;h<3;h++)a.data[c+h]+=u}e.putImageData(a,0,0);let l=new yn(t);return l.wrapS=l.wrapT=ai,l.repeat.set(2,70),l}function e_(i){i.material.onBeforeCompile=t=>{t.vertexShader=`varying vec3 paving;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 paving=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=`varying vec3 paving;
 float patina(vec2 uv){vec2 i=floor(uv),f=fract(uv);f=f*f*(3.-2.*f);
 vec4 v=fract(sin(vec4(0.,12.31,74.73,87.04)+dot(i,vec2(12.31,74.73)))*4131.94);
 return mix(mix(v.x,v.y,f.x),mix(v.z,v.w,f.x),f.y);}
 `+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 vec2 p=paving.xz;
 float wear=patina(p*.67)*.38+patina(p*2.7)*.14+patina(p*24.)*.12;
 float edge=smoothstep(2.27,3.18,abs(p.x));
 float wheels=1.-smoothstep(.02,.37,abs(abs(p.x)-.83-.07*sin(p.y*.65)));
 diffuseColor.rgb*=.69+wear-edge*.23+wheels*.083;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.041,.03),smoothstep(.68,.94,patina(p*1.43)+patina(p*23.)*.13)*.42);`)}}e_(mi(Dr(!1),0,0,48,7,263,-Math.PI/2));var n_=Dr(!0),Gt="#283437",Bs="#fff2d4";function Of(i,t,e,n,s,r=.008,o=0){let a=document.createElement("canvas");a.width=512,a.height=512;let l=a.getContext("2d");s(l);let c=mi(new yn(a),i,r,t,e,n,-Math.PI/2);return c.rotateZ(o),Object.assign(c.material,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),c}function i_(i){function t(e,n,s,r,o){let a=[[e,n]];for(let l=0;l<r;l++)s+=(Qt()-.5)*.92,e+=Math.cos(s)*(8+Qt()*12),n+=Math.sin(s)*(8+Qt()*12),a.push([e,n]),r>12&&Qt()<.11&&t(e,n,s+.95,7,1.4);for(let[l,c,u]of[[2,o+1,"#f7d6aa95"],[0,o,"#302a24ce"]]){i.beginPath();for(let[h,f]of a)i.lineTo(h,f+l);i.lineWidth=c,i.strokeStyle=u,i.stroke()}}t(34,218,(Qt()-.5)*.25,30,3.9)}for(let i of[118,101,83,78,66,39,12,-17,-44])Of((Qt()-.5)*4,i,1.05+Qt(),1.22,i_,.009,Qt()*2.2);for(let[i,t]of[[-1.7,116],[1.48,62],[-.68,28],[1.28,-34]])Of(i,t,.85,.85,e=>{e.translate(256,256);for(let[n,s]of[[248,"#766c5c"],[221,"#292725"],[216,"#534c44"],[191,"#282624"],[187,"#635b52"],[77,"#383533"]])e.beginPath(),e.arc(0,0,n,0,7),e.fillStyle=s,e.fill(),e.strokeStyle="#b1a28d",e.lineWidth=3,e.stroke();e.fillStyle="#332e29";for(let n=0;n<32;n++)e.rotate(Math.PI/16),e.fillRect(87,-5,84,10);e.textAlign="center",e.fillStyle="#bfac8f",e.font="bold 32px serif",e.fillText("\u041C\u0406\u041D\u0421\u041A",0,11)});for(let i of[-1,1])for(let t=-57;t<125;t+=17){nt(i*2.78,.011,t,.38,.02,.65,"#655d54");for(let e=-5;e<=5;e++)nt(i*2.78,.023,t+e*.051,.303,.008,.029,"#25262a")}for(let i=0;i<6;i++){let t=(i%2?1:-1)*(1+Qt()),e=4+i*21;for(let n=0;n<3;n++)for(let s=-1;s<2;s++)Qt()>.22&&nt(t+.191*s+.095*(n%2),.006,e+n*.14,.184,.013,.131,["#837566","#a0988b","#736d63"][Math.floor(Qt()*3)])}for(let i of[-1,1]){let t=mi(n_,i*8,.055,48,9.5,263,-Math.PI/2);t.material.onBeforeCompile=e=>{e.vertexShader=`varying vec3 surfacePoint;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surfacePoint=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=`varying vec3 surfacePoint;
`+e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 float s=-surfacePoint.z, x=surfacePoint.x;
 float wallLine=x>0.?(s<32.?5.2:(s<50.?5.55:6.)):(s>53.&&s<94.?10.:7.);
 float ao=1.-.42*exp(-max(0.,wallLine-abs(x))*2.7);
 if(x< -5.5&&s>54.&&s<91.)ao*=1.-.27*exp(-.65*pow(abs(x+7.54),2.));
 diffuseColor.rgb*=ao;`)},nt(i*3.21,.03,48,.18,.09,263,"#eadcc7"),nt(i*2.98,.005,48,.07,.01,263,"#645e55");for(let e=-64;e<125;e+=3){let n=3.46*i;if(ee(n,.43,e,.078,.753,Gt,.052),ee(n,.158,e,.114,.191,Gt,.092),ee(n,.728,e,.094,.055,"#bfa477"),Tn(n,.814,e,.083,Gt),ee(n,.278,e,.087,.05,Gt),!((e+64)%12===0||i===1&&e===-37))for(let s=0;s<5;s++){let r=s/5;nt(n,.73-.76*(r+.1)*(1-r-.1),e+3*r+.3,.024,.027,.63,Gt),Ol.at(-1).translate(-n,-(.73-.76*(r+.1)*(1-r-.1)),e+3*r+.3).rotateX(.25*(2*r-.8)).translate(n,.73-.76*(r+.1)*(1-r-.1),-e-3*r-.3)}}for(let e=i==1?-44:-52;e<126;e+=18){if(i<0&&e===74||i===1&&e===64)continue;let n=3.81*i;nt(n,2.13,e,.09,4.2,.09,Gt),nt(n,.47,e,.23,.9,.23,Gt);for(let[s,r]of[[.95,.2],[3.7,.17],[4.1,.46],[4.82,.65]])nt(n,s,e,r,.08,r,Gt);nt(n,4.45,e,.4,.7,.4,"#ffedae");for(let s of[-.21,.21])for(let r of[-.21,.21])nt(n+s,4.46,e+r,.035,.7,.035,Gt);Ue(new _r(.52,.35,4),Gt,n,5,e,0,.785),nt(n,5.22,e,.054,.2,.054,Gt)}}var s_=new mo;var Dl=0;bh.onBeforeCompile=i=>{i.vertexShader=`varying vec3 facadePos; attribute vec3 glow; varying vec3 lit;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lit=glow;facadePos=position;`),i.fragmentShader=`varying vec3 facadePos; varying vec3 lit;
`+i.fragmentShader.replace("vec3 totalEmissiveRadiance = emissive;","vec3 totalEmissiveRadiance = emissive*lit;").replace("#include <color_fragment>",`#include <color_fragment>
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
 }`)};var zn="#304448",Ri="#fff4dc",We="#ddc5a5",Co="#577c78";function ee(i,t,e,n,s,r,o=n,a=10){Ue(new ye(o,n,s,a),r,i,t,e)}function Tn(i,t,e,n,s,r=1){Ue(new fn(n,10,7).scale(1,r,1),s,i,t,e)}function es(i,t,e,n,s,r=0,o="#163d45",a=5){let l=document.createElement("canvas");l.width=512,l.height=512/a;let c=l.getContext("2d");c.fillStyle=o,c.fillRect(0,0,512,l.height),c.strokeStyle="#ffebbf",c.lineWidth=4,c.strokeRect(6,6,500,l.height-12),c.textAlign="center",c.textBaseline="middle",c.fillStyle="#fff6dd",c.font="bold "+Math.floor(l.height*.58)+"px Arial",c.fillText(n,256,l.height*.53,475),mi(new yn(l),i,t,e,s,s/a,0,r)}var zl=[],di="#452d27",ts="#ffefd3",ns="#405160";function Ns(i,t,e,n,s,r,o,a,l=!1,c=!1){let u=Math.hypot(e-i,n-t),h=(i+e)/2,f=(t+n)/2,d=Math.atan2(s,-r),g=Math.cos(d),x=Math.sin(d),m=o*3.42+.26,p=l?1:Math.round(u/(c?3.55:3.02)),v=u/p,[y,_,A,S]=[["#f3deb2","#bd9887","#fae6c3","#432f23"],["#e9e2d4","#d8c6ae","#fff4df","#624c3e"],["#c6d0a7","#acb394","#fff2d1","#404e49"],["#dfa77c","#b06a52","#f8deb6","#67412c"],["#dfb87a","#bb9172","#f6dcb4","#52342c"]][a];function C(M,N,W,G,O,K,$,ot=0){if(G<.001||O<.001)return;let Y=Pi.clone().scale(G,O,K);ot&&Y.rotateZ(ot),Ue(Y,$,h+g*M+s*W,N,f+x*M+r*W,0,d)}function U(M,N,W,G){C(0,M,W/2-.14,u+W*.65,N,W+.28,G)}let E=a===0?2:1;for(let M=0;M<o;M++){let N=.26+M*3.42,W=M<E?_:y;for(let G=0;G<p;G++){let O=(G+.5)*v-u/2,K=M===0&&(l||!c&&G===Math.floor(p/2)&&p>=5),$=!M&&!K&&a!==0&&a!==1,ot=K?1.67:$?2.02:a===0&&M<2?1.16:1.39,Y=K?.095:N+($?.32:.71),Z=N+(K?2.76:2.86),Mt=(Z+Y)/2,mt=.56,yt=(v-ot)/2;for(let ht of[-1,1])C(O+ht*(ot+yt)/2,N+1.71,-mt/2,yt,3.42,mt,W);if(C(O,(Y+N)/2,-mt/2,ot,Y-N,mt,W),C(O,(N+3.42+Z)/2,-mt/2,ot,N+3.42-Z,mt,W),C(O,Mt,-.46,ot+.03,Z-Y+.04,.11,K?di:Qt()>.64?"#d4a46e":"#283036"),!K){let ht=new Oe(ot-.08,Z-Y-.1);ht.rotateY(d),ht.translate(h+g*O-s*.285,Mt,-f-x*O+r*.285),zl.push(ht)}if(i===-10&&M===0){C(O,Mt,-.389,ot-.02,Z-Y-.03,.023,"#422521");for(let ht=0;ht<7;ht++)C(O,Z-.076-.066*ht,-.326,ot-.035,.043,.035,"#c9a274");C(O-.244,Z-.304,-.359,.019,.61,.019,Gt),C(O-.244,Z-.641,-.355,.285,.114,.101,"#d4a46e"),C(O-.244,Z-.72,-.354,.102,.084,.086,"#ffec93"),C(O,Y+.554,-.345,ot-.049,.045,.096,di);for(let ht=-2;ht<=2;ht++){let tt=.12+.084*Math.sin(ht*3.71+G);C(O+ht*.167,Y+.58+tt/2,-.348,.097,tt,.065,ht%2?"#bd7751":"#528274"),C(O+ht*.167,Y+.6+tt,-.349,.051,.066,.047,"#cfab6b")}for(let ht of[-1,1]){C(O+ht*(ot*.5+.05),Mt,.042,.106,Z-Y+.2,.151,"#e0c0a3");for(let tt=0;tt<6;tt++)C(O+ht*(ot*.5+yt*.5),.53+tt*.47,.004,yt-.009,.012,.013,"#ab8372")}C(O,Z+.083,.081,ot+.398,.125,.265,"#f2d5b2"),C(O,Z+.212,.023,.179,.205,.295,"#dfbb94")}for(let ht of[-1,1])C(O+ht*(ot/2-.048),Mt,-.244,.096,Z-Y,.118,S);if(C(O,Mt,-.235,.068,Z-Y,.12,S),C(O,Z-.54,-.221,ot,.078,.127,S),C(O,Z-.05,-.22,ot,.105,.12,S),!c){if(C(O,Y+.05,-.221,ot,.11,.13,S),(a==0&&M<2||a==2)&&C(O,Mt,-.23,ot,.052,.11,S),K){for(let ht of[-1,1]){C(O+ht*.389,1.08,-.32,.69,1.85,.19,S);for(let tt of[.67,1.49])C(O+ht*.389,tt,-.2,.55,.68,.06,"#835536"),C(O+ht*.389,tt,-.16,.443,.55,.04,di);C(O+ht*.12,1.08,-.123,.045,.29,.04,"#edbb66"),C(O+ht*.943,1.2,.1,.235,2.42,.33,A)}for(let ht=0;ht<15;ht++){let tt=(ht+.5)*Math.PI/15;C(O+Math.cos(tt)*.914,2.36+.914*Math.sin(tt),.13,.19,ht==7?.33:.22,.26,A,tt-Math.PI/2)}C(O,.135,.23,ot+.56,.15,.59,We)}else if(C(O,Y-.07,.016,ot+.35,.14,.42,A),C(O,Y-.18,.025,ot+.12,.083,.17,_),M>=E||a==1){for(let ht of[-1,1])C(O+ht*(ot+.125)/2,Mt,.055,.126,Z-Y,.155,A);if(C(O,Z+.055,.07,ot+.35,.15,.21,A),G%3==1||l){C(O,Z+.22,.125,ot+.57,.107,.36,A);for(let ht of[-1,1])C(O+ht*.49,Z+.36,.12,1.04,.105,.25,A,-ht*.25)}}if(!M&&$)for(let ht=0;ht<9;ht++){let tt=ht%2?ts:a==2?"#365b53":"#933e33";Ue(Pi.clone().scale(.262,.055,1.04).rotateX(.35),tt,h+g*(O+.26*(ht-4))+s*.48,Z+.08,f+x*(O+.26*(ht-4))+r*.48,0,d),C(O+.26*(ht-4),Z-.19,.955,.262,.2,.064,tt)}if(M===1&&!l&&(G===2||G===p-3)&&p>=5){C(O,Y-.15,.49,2.44,.21,1.14,A),C(O,Y+.82,1.01,2.36,.068,.07,Gt);for(let ht=-8;ht<=8;ht++)C(O+ht*.14,Y+.38,1,.034,.88,.035,Gt),C(O+ht*.14,Y+.43,1,.072,.07,.07,Gt);for(let ht of[-1,1])C(O+ht*1.11,Y+.82,.52,.06,.06,1,Gt),C(O+ht*.76,Y-.4,.3,.17,.38,.56,A)}}}}if(U(.163,.245,.125,"#827366"),U(.26+E*3.42,.19,.21,A),U(m-.26,.23,.16,A),U(m-.065,.14,.31,A),U(m+.06,.14,.45,ts),C(0,m+.183,.09,u+.32,.12,.86,ns),!c){for(let M=.29;M<u-.15;M+=.49)C(M-u/2,m-.43,.116,.16,.19,.273,A);for(let M of[-1,1]){C(M*(u/2-.22),m/2,.039,.33,m-.48,.141,A);for(let N=0;N<E*7;N++)C(M*(u/2-.22),.54+N*.48,.122,.4,.405,.095,_)}l||C(-u/2+.53,m*.5,.112,.102,m,.102,ns)}}function Rr(i,t,e,n,s,r,o,a){let l=[[0,a],[0,r],[s,r],[s,0],[a,0]];a||l.pop();let c=Math.min(3,Math.min(s,r)*.235),u=Math.min(s,r)*.385,h=l.map(([g,x])=>[i+e*(g*(1+.68/s)-.34),o+.22,-t-n*(x*(1+.68/r)-.34)]),f=l.map(([g,x])=>[i+e*(u+g*(s-2*u)/s),o+.22+c,-t-n*(u+x*(r-2*u)/r)]);function d(g,x,m){let p=new je;p.setAttribute("position",new oe([...g,...x,...m],3)),p.setIndex([0,1,2]),p.computeVertexNormals(),p.attributes.normal.getY(0)<0&&(p.setIndex([2,1,0]),p.computeVertexNormals()),p.setAttribute("uv",new oe([0,0,1,0,1,1],2)),Ue(p,ns,0,0,0)}for(let g=0;g<l.length;g++){let x=(g+1)%l.length;d(h[g],h[x],f[x]),d(h[g],f[x],f[g]),g>0&&x>0&&d(f[0],f[g],f[x])}for(let g of[.27,.72]){let x=i+e*s*g,m=t+n*r*.26;nt(x,o+2.42,m,.83,2.98,.81,"#aa7963"),nt(x,o+3.9,m,.99,.18,.95,We),nt(x,o+4.07,m,.78,.19,.68,ns)}}var r_={3:[[.13,.48,.034,[.048,.109,.19,.296,.371,.453,.526,.595,.678,.749,.817,.89,.958]],[.705,.996,.038,[.042,.104,.295,.375,.454,.531,.602,.682,.755,.823,.897,.96]]],4:[[.19,.47,.032,[.022,.118,.211,.319,.392,.466,.536,.617,.704,.794,.875,.957]],[.72,.995,.035,[.014,.115,.22,.318,.394,.709,.794,.887,.971]]],6:[[.113,.35,.052,[.087,.204,.324,.435,.558,.687,.797,.896]],[.63,.887,.052,[.08,.203,.32,.438,.555]],[.57,.743,.042,[.816,.914]]],8:[[.075,.173,.044,[.14,.22,.303,.46,.547,.64,.783,.865,.946]],[.34,.48,.045,[.138,.222,.306,.463,.55,.632,.787,.867,.949]],[.61,.741,.045,[.137,.221,.303,.461,.546,.63,.782,.87,.95]],[.879,.998,.075,[.476,.605,.864]]],10:[[.158,.383,.087,[.21,.404,.604,.805]],[.674,.914,.079,[.206,.407,.604,.803]]],12:[[.124,.377,.136,[.229,.529,.815]],[.59,.864,.16,[.174,.491,.794]]]};function o_(i,t,e,n,s){let r=i-.29;nt(r,n,t,.018,s,e,"#33271f");let o=["#c4673e","#bb8e47","#648078","#445774","#954040","#f4dcb1"];for(let a=0;a<4;a++){let l=n-s*.5+a*s/4;nt(r+.035,l,t,.072,.039,e,"#ae7246");let c=-e/2+.09;for(;c<e/2-.11;){let u=.043+Qt()*.087,h=s*(.11+Qt()*.099);nt(r+.013,l+.02+h*.5,t+c,.026,h,u,o[Math.floor(Qt()*6)]),nt(r+.031,l+.041+h*.7,t+c,.005,.025,u*.72,"#dac898"),c+=u+.011}}}function a_(i,t,e){let n=Math.sign(i);nt(i-n*.16,1.624,t,.067,.407,.562,"#4e3a2b"),es(i-n*.201,1.629,t,e,.51,-n*Math.PI/2,"#325650",1.59);for(let s of[-1,1])for(let r of[-1,1])Jn(Ll,i-n*.21,1.62+s*.181,t+.244*r,.018,.018,.018,"#dbac62")}function l_(i,t,e,n,s,r,o){let a=Math.sign(n),l=e-t,c=(e+t)/2,u=A=>c-a*(A-.5)*l,h=A=>s-A*(s-r),f=-a*Math.PI/2,d=s_.load("../upper/"+i+".webp",()=>{Dl++,Rn=!0,Dl===6&&P_()},void 0,()=>{Ot("note").textContent="\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F \u0444\u0430\u0441\u0430\u0434 \u2116 "+i});d.colorSpace=Fe,d.anisotropy=Math.min(8,Qn.capabilities.getMaxAnisotropy());let g=[];function x(A,S,C,U,E=0){if(C-A<1e-5||U-S<1e-5)return;let M=new Oe((C-A)*l,h(S)-h(U)),N=M.attributes.uv;for(let W=0;W<4;W++)N.setXY(W,W%2?C:A,W<2?1-S:1-U);M.rotateY(f),M.translate(n+a*E,(h(S)+h(U))/2,-u((A+C)/2)),g.push(M)}let m=i==12?"#d7a48a":i==8?"#dfc9af":"#f5e1be",p=i==6?"#ede1ce":"#4f3527",v=0;for(let[A,S,C,U]of r_[i]){x(0,v,1,A),v=S;let E=0;for(let M of U){let N=Math.max(0,M-C/2),W=Math.min(1,M+C/2);x(E,A,N,S),E=W,x(N,A,W,S,.308);let G=u((N+W)/2),O=(W-N)*l,K=h(A)-h(S),$=(h(A)+h(S))/2;for(let Y of[-1,1])nt(n+a*.155,$,G+Y*(O/2+.015),.326,K+.04,.048,o),nt(n+a*.155,$+Y*K/2,G,.326,.056,O+.05,o),nt(n-a*.04,$,G+Y*(O/2+.051),.113,K+.08,.091,m),nt(n+a*.207,$,G+Y*(O/2-.045),.09,K,.076,p);i===3&&A>.6&&M<.12&&o_(n,G,O-.06,$,K-.1);let ot=new Oe(O-.08,K-.06);ot.rotateY(f),ot.translate(n+a*.249,$,-G),zl.push(ot),nt(n+a*.194,$,G,.079,K,.049,p),nt(n+a*.185,$+K*.199,G,.081,.065,O,p),nt(n-a*.064,h(S)-.058,G,.42,.119,O+.39,m),nt(n-a*.049,h(A)+.06,G,.207,.123,O+.28,m),A<.44&&i!=6&&nt(n-a*.094,h(A)+.152,G,.328,.085,O+.44,m)}x(E,A,1,S)}x(0,v,1,1);let y=new he(On(g),new tn({map:d,side:Be}));y.receiveShadow=y.castShadow=!0,sn.add(y),nt(n+a*5.38,s/2,c,9.96,s,l,o),nt(n-a*.025,r/2,c,.16,r,l,i==8?"#905441":"#ad8066");let _={3:.55,4:.57,6:.48,8:.52,10:.55,12:.51}[i];for(let[A,S,C]of[[.16,.18,.22],[r,.17,.074],[h(_),.217,.12],[s-.22,.29,.18],[s,.48,.16],[s+.15,.63,.16]])nt(n-a*.067,A,c,S,C,l,A==.16?"#82756a":m);for(let A=t+.3;A<e;A+=.52)nt(n-a*.124,s-.39,A,.24,.2,.156,m);for(let A of[-1,1]){let S=c+A*(l/2-.22);nt(n-a*.062,s*.49,S,.17,s*.974,.37,m),ee(n-a*.19,s*.493,S-A*.21,.063,s*.98,"#665c50"),nt(n+a*.21,s*.5,c+A*(l/2-.055),.46,s,.11,o)}if(Rr(n,t,a,1,10.4,l,s,0),i===8)for(let A of[.055,.368,.704,.989])nt(n-.14,6.97,u(A),.42,13.7,.79,m),nt(n-.22,13.61,u(A),.72,.39,1.16,m);if(i===10){let A=new gs;A.moveTo(-6,0),A.lineTo(0,3.6),A.lineTo(6,0),A.closePath();let S=new he(new xr(A,{depth:1.7,bevelEnabled:!1}),new tn({color:16172650,side:Be}));S.position.set(n+1.38,s,-c),S.rotation.y=-Math.PI/2,S.castShadow=S.receiveShadow=!0,sn.add(S);for(let C of[-1,1])Ue(Pi.clone().scale(.58,.26,7.12),Bs,n-.32,s+1.8,c+C*3,C*.54);Ue(new ye(.73,.73,.16,24),zn,n-.36,s+1.15,c,0,0,Math.PI/2)}if(i==3||i==4)for(let A of i==4?[.55]:[.19,.378,.532]){let S=u(A),C=h(.549),U=i==4?5.45:2.91;nt(n-a*.55,C,S,1.19,.17,U,m);for(let E=-U/2;E<=U/2;E+=.143)nt(n-a*1.08,C+.53,S+E,.041,1,.041,Gt);for(let E of[-1,1])nt(n-a*.56,C+1.03,S+E*U*.49,1.08,.075,.066,Gt),nt(n-a*.31,C-.32,S+E*U*.369,.62,.51,.22,m);for(let E of[.19,1.03])nt(n-a*1.08,C+E,S,.077,.079,U,Gt);if(i===4)for(let E=-2;E<=2;E++){nt(n-a*1.15,C+.84,S+E,.34,.28,.91,"#8e4530");for(let M=-1;M<=1;M++)Tn(n-a*1.18,C+1.02,S+E+M*.27,.198,M?"#466c32":"#be4940")}}for(let A of{3:[.19],4:[.532],6:[.69],8:[.17,.87]}[i]||[]){let S=u(A),C=i==4?2.64:2.25;for(let U of[-1,1])nt(n-a*.143,1.48,S+U*C/2,.38,2.93,.216,m),nt(n-a*.19,2.91,S+U*C/2,.49,.18,.4,m);if(i==4)for(let U=0;U<19;U++){let E=(U+.5)*Math.PI/19;Ue(Pi.clone().scale(.44,.24,.235),"#ffe5bd",n-a*.17,2.91+Math.sin(E)*C/2,S+Math.cos(E)*C/2,E)}else nt(n-a*.21,3.078,S,.68,.238,C+.51,m)}}for(let[i,t,e,n,s,r,o]of[[12,80,89,6,8.6,.35,"#bd5d40"],[3,1,53,-7.3,10,.25,"#e6dac2"],[4,-3,32,5.2,8.6,.65,"#e6ae80"],[6,32,50,5.55,8.2,1.35,"#e9bba6"],[8,50,68,5.94,16,1.3,"#d2a58f"],[10,68,80,6,8.5,.95,"#f9cf72"]])l_(i,t,e,n,s,r,o);function Th(i,t,e,n,s){let r=Math.sign(i),o=Math.max(2,Math.round(n/3.42)),a=3.42*o+.26,l=11,c=Math.abs(i)>15,u=Math.ceil((e-t)/(c?40:25)),h=(e-t)/u;for(let f=0;f<u;f++){let d=t+f*h,g=Math.abs(Math.floor(d/6)+f+5)%5;i===-10&&(g=0),Ns(i,d,i,d+h,-r,0,o,g,!1,c),nt(i+r*(l+.72)/2,a/2,d+h/2,l-.72,a,h,s),Rr(i,d,r,1,l,h,a,0)}for(let f of[-1,1]){let d=f<0?t:e;nt(i+r*.36,a/2,d-f*.11,.72,a,.23,We);for(let g=0;g<o;g++)nt(i+r*l/2,3.42*g+.31,d+f*.021,l,.174,.23,We)}}for(let i of[[-10,53,94,20.5,"#cba88a"],[6.1,89,107,8,"#efc99c"],[-13,-56,1,14,"#dfac82"],[5.45,-68,-3,10.6,"#efd792"]])Th(...i);for(let[i,t,e,n,s,r,o,a,l]of[[1,1,6.8,144,21,20,4,0,3.2],[-1,1,6,146,19,21,4,3,1.95],[1,-1,6,125,18,23,2,2,0],[-1,-1,7,126,32,26,3,1,0]]){let c=i*e,u=o*3.42+.26;Ns(c,n+t*l,c,n+t*s,-i,0,o,a),Ns(c+i*l,n,c+i*r,n,0,-t,o,a),l&&Ns(c,n+t*l,c+i*l,n,-i*Math.SQRT1_2,-t*Math.SQRT1_2,o,a,!0),Rr(c,n,i,t,r,s,u,l),nt(c+i*(r/2+2.4),u/2,n+t*(s/2+2.4),r-4.8,u,s-4.8,We),nt(c+i*r/2,u+1.17,n+t*s/2,r-5.6,1.7,s-5.6,ns);for(let h=0;h<3;h++){let f=e+r+18*h,d=[3,2,4][(h+a)%3];Ns(i*f,n,i*(f+18),n,0,-t,d,(a+h+1)%5,!1,!0),Rr(i*f,n,i,t,18,13,d*3.42+.26,0),nt(i*(f+9),1.71*d+.25,n+t*6.6,18,3.42*d+.5,12,We)}if(t>0){Th(c,n+s,211,10.7,We);for(let h=0;h<3;h++)Ii(i*(5.2+h*2),189+h*6)}es(c+i*(l+2.1),3.55,n-t*.24,"\u041A\u0410\u041C\u0421\u0410\u041C\u041E\u041B\u042C\u0421\u041A\u0410\u042F",3.1,t===1?0:Math.PI,"#094363",6),es(c-i*.26,3.55,n+t*(l+2.1),"\u0420\u042D\u0412\u0410\u041B\u042E\u0426\u042B\u0419\u041D\u0410\u042F",3,-i*Math.PI/2,"#094363",6)}for(let i of[-1,1]){for(let t=0;t<8;t++){let e=i*(14+8*t);if(t%2===0){let n=t%4?141:129;ee(e,1.88,n,.138,3.76,"#65503e"),wh(e,n,4.07,1.71)}ee(e,2.1,135+(t%2?-6:6),.067,4.3,Gt),Tn(e,4.32,135+(t%2?-6:6),.26,"#ffedae")}for(let t=-3;t<=3;t++)Ii(i*(82+Qt()*8),135+t*4);nt(95*i,8,135,12,16,72,"#cba983");for(let t=2;t<16;t+=3.4)for(let e=105;e<165;e+=3)nt(89*i,t,e,.15,2,1.4,zn)}for(let i=0;i<5;i++){let t=(i-2)*11;nt(t,6,236,11,12,14,i%2?We:ts);for(let e of[2,5.8,9.6])for(let n of[-3,0,3])nt(t+n,e,228.96,1.5,2.31,.14,ns)}var zf=Dr(!1);zf.repeat.set(36,3);mi(zf,0,.079,135,180,11,-Math.PI/2);for(let i of[127.8,142.2])for(let t of[-1,1]){let e=Dr(!0);e.repeat.set(20,1),mi(e,t*44,.137,i,80,3.42,-Math.PI/2),nt(t*44,.085,i+(i<130?1.68:-1.68),80,.146,.18,Bs)}for(let i of[-10,10])for(let t=131;t<140;t+=1.3)nt(i,.085,t,2.7,.009,.57,"#e9ddc3");for(let[i,t,e,n]of[[-146,-275,-54,15],[177,-270,-60,22],[45,-189,-135,13],[-111,-267,-200,11],[-31,-237,-202,11],[-97,-59,-20,9],[68,-76,-31,13]])Th(i,t,e,n,We);var Ls=new he(On(zl),new qi({color:7901857,transparent:!0,opacity:.54,specular:15658734,shininess:32,side:Be,depthWrite:!1}));sn.add(Ls);for(let[i,t,e]of[[5.2,26,4],[-7.3,50,3],[5.55,48,6],[5.94,66,8],[6,79,10],[6,88,12]]){let n=Math.sign(i);es(i-n*.32,2.75,t,"\u0420\u042D\u0412\u0410\u041B\u042E\u0426\u042B\u0419\u041D\u0410\u042F  "+e,2,-n*Math.PI/2,"#134b69",6)}function Jn(i,t,e,n,s,r,o,a,l){let c=Math.round(t/25)+":"+Math.round(n/30)+":"+i.id;Ao.has(c)||Ao.set(c,{shape:i,items:[]}),Ao.get(c).items.push([new me().compose(new F(t,e,-n),l||new xn,new F(s,r,o)),a])}function vn(i=0,t=0,e=0){return new xn().setFromEuler(new un(i,t,e))}function nn(i,t,e,n,s,r,o,a){let l=new F(n-i,s-t,e-r),c=l.length();Jn(Bf,(i+n)/2,(t+s)/2,(e+r)/2,o,c,o,a,new xn().setFromUnitVectors(Lr,l.normalize()))}function c_(){for(let{shape:i,items:t}of Ao.values()){let e=new ms(i,i===Lo?kf:new tn({side:Be}),t.length);t.forEach(([n,s],r)=>{e.setMatrixAt(r,n),e.setColorAt(r,new Ht(s))}),e.computeBoundingSphere(),e.userData.range=i===Os||i===Bf?290:82,e.castShadow=i!==Lo,e.receiveShadow=!0,sn.add(e),Ff.push(e)}Ao.clear()}function h_(){let i=document.createElement("canvas");i.width=128,i.height=192;let t=i.getContext("2d");t.translate(64,188);let e=t.createLinearGradient(-61,0,61,-8);e.addColorStop(0,"#91ad68"),e.addColorStop(.46,"#f6ffbd"),e.addColorStop(.54,"#c8e199"),e.addColorStop(1,"#6a994c"),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-75,-52,-82,-108,0,-184),t.bezierCurveTo(72,-127,79,-44,0,0),t.fillStyle=e,t.fill(),t.clip(),t.strokeStyle="#f5ffbcaa",t.lineWidth=3,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-177),t.stroke();for(let s of[-1,1])for(let r=19;r<170;r+=16)t.lineWidth=1.6,t.beginPath(),t.moveTo(0,-r),t.quadraticCurveTo(s*31,-r-8,s*59,-r-50),t.stroke();let n=new yn(i);return n.colorSpace=Fe,n.anisotropy=4,n}var Lo=new Oe(1,1,2,2),u_=Lo.attributes.position;for(let i=0;i<9;i++)u_.setZ(i,(i%3===1?.075:0)-(i<3?.155:0));Lo.computeVertexNormals();var kf=new tn({map:h_(),alphaTest:.4,side:Be});kf.onBeforeCompile=i=>{i.uniforms.seconds=ji.material.uniforms.seconds,i.vertexShader=`uniform float seconds;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float wave=seconds*1.24+instanceMatrix[3].x*.72+instanceMatrix[3].z*.89+instanceMatrix[3].y*3.;
 transformed.x+=uv.y*(.034*sin(wave)+.014*sin(2.2*wave));`)};function Ar(i,t,e,n,s=!1){let r=["#224d28","#417c36","#528039","#649932","#84b638","#bfd85c"];Jn(Os,i,t,e,n*.8,n*.84,n*.83,r[0]);for(let o=0;o<46;o++){let a=Qt()*1.69-.69,l=o*2.39996,c=Math.sqrt(1-a*a),u=n*(.67+Qt()*.25),h=Math.sin(l),f=Math.cos(l),d=i+h*c*u,g=e+f*c*u,x=Math.min(5,Math.max(0,Math.floor((a+.71)*2.1+Qt()*1.6)));Jn(Os,d,t+u*a,g,n*.29,n*.18,n*.31,r[Math.max(x-1,0)],vn(a,l,Qt()));for(let m=0;m<4;m++){let p=n*(.39+.24*Qt());Jn(Lo,d+h*n*.188,t+u*a+(Qt()-.29)*n*.3,g+f*n*.188,p*.68,p,p,r[x],vn(.21+a*.76,Math.PI-l+m*1.55,Qt()*2-1))}if(s&&o%5===0&&a>.1){let m=t+u*a+.131;for(let p=0;p<5;p++)Jn(Ll,d+Math.cos(p*1.257)*.032,m,g+Math.sin(p*1.257)*.032,.026,.028,.029,o%2?"#fa5354":"#ffe7c1");Jn(Ll,d,m+.021,g,.017,.022,.017,"#fac74a")}}}function wh(i,t,e,n){for(let s=0;s<11;s++){let r=s*2.399,o=n*(.35+.48*Qt()),a=i+o*Math.sin(r),l=t+o*Math.cos(r),c=e+n*(Qt()-.36);nn(i,e-2,t,a,c,l,.083,"#5f4936"),Jn(Os,a,c,l,.64*n,.69*n,.64*n,"#405f33",vn(r,.4));for(let u=0;u<42;u++){let h=Qt()*2-1,f=Math.sqrt(1-h*h)*n*.62,d=u*2.4;Jn(Os,a+f*Math.sin(d),c+h*.59*n,l+f*Math.cos(d),.28*n,.126*n,.199*n,["#344e2c","#476932","#618335","#84a244","#a4b34d"][Math.min(4,Math.floor((h+1)*1.55+Qt()*2))],vn(h,d,r))}}}function Eh(i,t){nt(i,.32,t,.69,.48,1.49,"#523325");for(let e of[-1,1])for(let n=0;n<4;n++)nt(i+e*.347,.165+.112*n,t,.048,.096,1.49,n%2?"#ad6741":"#985436");for(let e of[-1,1])nt(i,.34,t+e*.67,.774,.635,.074,zn);for(let e=-1;e<=1;e++)Ar(i,.71,t+e*.49,.35,!0)}function Ah(i,t,e){for(let n=0;n<6;n++)nt(i+(n-2.5)*.091,.51,t,.078,.066,2.01,n%2?"#aa633c":"#bb7642");for(let n=0;n<4;n++)nt(i+e*(.25+n*.02),.67+.105*n,t,.066,.085,2.01,n%2?"#b26839":"#d18a53",-e*.17);for(let n of[-1,1]){let s=t+n*.799;for(let r of[-1,1])nn(i+r*.236,.055,s,i+r*.142,.477,s,.047,Gt),Jn(Ll,i+e*.208,.76,s,.024,.024,.024,"#b9914c");nt(i,.442,s,.57,.063,.079,Gt),nn(i+e*.174,.402,s,i+e*.337,1.07,s,.04,Gt),nn(i-e*.188,.5,s,i-e*.188,.756,s,.027,Gt),nn(i-e*.19,.75,s,i+e*.27,.75,s,.031,Gt)}}function f_(i,t,e,n,s=Math.PI/2){let r=Math.sin(s),o=Math.cos(s);for(let c of[-1,1])for(let u of[-1,1])nn(i+c*.275*o+u*.23*r,.062,t+c*.275*r-u*.23*o,i+c*.275*o,1.14,t+c*.275*r,.029,"#97512a");let a=document.createElement("canvas");a.width=320,a.height=460;let l=a.getContext("2d");l.fillStyle="#1c3531",l.fillRect(0,0,320,460),l.strokeStyle="#d5a878",l.lineWidth=9,l.strokeRect(5,5,310,450),l.textAlign="center",l.fillStyle="#f2e7ca",l.font="italic bold 43px serif",l.fillText(e,160,77,270),l.fillStyle=n,l.font="bold 27px serif",l.fillText("\u2727   \u2727   \u2727",160,121),l.strokeStyle="#ffefce",l.lineWidth=4,l.beginPath(),l.arc(151,183,47,0,Math.PI),l.closePath(),l.stroke(),l.beginPath(),l.arc(206,197,15,-Math.PI/2,Math.PI/2),l.stroke();for(let c of[-1,0,1])l.beginPath(),l.moveTo(150+c*19,174),l.bezierCurveTo(138+c*19,156,165+c*19,154,152+c*19,137),l.stroke();l.font="italic 32px serif",["\u042D\u0441\u043F\u0440\u044D\u0441\u0430","\u041A\u0430\u043F\u0443\u0447\u044B\u043D\u0430","\u041A\u0440\u0443\u0430\u0441\u0430\u043D\u044B"].forEach((c,u)=>l.fillText(c,160,296+u*55)),mi(new yn(a),i+r*.16,.673,t-o*.16,.55,.842,0,s)}function d_(i,t,e,n){for(let s of[-1,1])nn(i+s*.24,.058,t-e*.208,i+s*.183,.478,t+e*.157,.022,Gt),nn(i+s*.236,.058,t+e*.21,i+s*.19,.474,t-e*.148,.022,Gt),nn(i+s*.185,.45,t+e*.16,i+s*.19,.977,t+e*.23,.021,Gt);for(let s=0;s<4;s++)nt(i,.49,t+(s-1.5)*.089,.455,.047,.082,n);for(let s=0;s<3;s++)nt(i,.74+s*.092,t+e*(.193+.011*s),.452,.073,.039,n)}function p_(){let i=document.createElement("canvas");i.width=1024,i.height=256;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#570e22"),e.addColorStop(.08,"#8f1628"),e.addColorStop(.81,"#aa2430"),e.addColorStop(1,"#6d0b1d"),t.fillStyle=e,t.fillRect(0,0,1024,256),t.fillStyle="#f1c577",t.fillRect(0,12,1024,6),t.fillRect(0,234,1024,6),t.font='bold 167px Georgia, "Times New Roman", serif',t.textAlign="center",t.textBaseline="middle",t.fillStyle="#531328",t.fillText("\u0410\u043B\u0438\u0432\u0430\u0440\u0438\u044F",516,139,827),t.fillStyle="#fff6d8",t.fillText("\u0410\u043B\u0438\u0432\u0430\u0440\u0438\u044F",512,133,827);for(let s of[55,969])t.fillStyle="#ebc56a",t.beginPath(),t.moveTo(s,90),t.lineTo(s+21,128),t.lineTo(s,166),t.lineTo(s-21,128),t.fill();for(let s=0;s<1024;s+=3)t.fillStyle=s%2?"#00000009":"#ffffff0c",t.fillRect(s,0,1,256);let n=new yn(i);return n.colorSpace=Fe,n.anisotropy=8,n}var Vf=[],Gf=[[19,59,1],[20,59,-1],[21,72,1],[22,82,-1],[23,85,1],[27,75,-1],[28,88,1]];function m_(i,t){let n=Math.PI/4,s=1.422*Math.cos(n/2);for(let r=0;r<8;r++){let o=r*n,a=o-n/2,l=r%2?"#a1192c":"#bd2632";Ue(new ye(.048,1.422,.595,1,1,!0,a,n),l,i,2.856,t);let c=new ye(.048,1.422,.595,1,1,!0,a,n),u=c.index.array;for(let f=0;f<u.length;f+=3){let d=u[f];u[f]=u[f+1],u[f+1]=d}c.computeVertexNormals(),Ue(c,"#a93037",i,2.848,t),nn(i,3.11,t,i+1.422*Math.sin(a),2.544,t-1.422*Math.cos(a),.018,"#ecd49a"),nn(i,2.13,t,i+.846*Math.sin(a),2.758,t-.846*Math.cos(a),.014,"#72543b");let h=new Oe(2*1.422*Math.sin(n/2)+.002,.263);h.rotateY(o),h.translate(i+s*Math.sin(o),2.432,-t+s*Math.cos(o)),Vf.push(h)}ee(i,2.167,t,.068,.136,"#694932")}function g_(){let i=new he(On(Vf),new Nn({map:p_()}));i.castShadow=!0,sn.add(i),sn.add(new he(i.geometry,new tn({side:en,color:"#831b29"})))}function __(i,t,e){for(let s of[-1,1])nt(-9.42,3.866,i+s*1.45,1.23,.064,.067,Gt);nt(-8.772,3.866,i,.139,.596,3.76,"#543421"),es(-8.689,3.866,i,e,3.71,Math.PI/2,t,6.4);for(let s of[-3,0,3]){let r=i+s;ee(-7.54,1.478,r,.036,2.84,"#795130"),ee(-7.54,.427,r,.052,.79,Gt),ee(-7.54,.109,r,.29,.092,Gt),ee(-7.54,.829,r,.56,.065,"#ad734c",.56,24),m_(-7.54,r),Tn(-7.54,3.16,r,.064,"#b48144");for(let o of[-1,1]){d_(-7.54,r+o*.865,o,s===0?"#be7a4c":t);let a=-7.54+o*.129,l=r+o*.332;ee(a,.884,l,.104,.019,"#f7ead5"),Gf.some(([,c,u])=>c===r&&u===o)||(ee(a,.936,l,.053,.089,"#ffefd8",.068),ee(a,.982,l,.058,.005,"#542512"),Ue(new Xn(.036,.009,5,10),"#f8ead3",a+.063,.939,l))}ee(-7.54+.257,.956,r,.052,.196,"#498485",.036);for(let o=0;o<3;o++)nn(-7.54+.257,1.01,r,-7.54+.211+o*.043,1.184,r,.008,"#607832");Tn(-7.54+.263,1.19,r,.055,"#ffbd4f")}f_(-5.89,i+2.61,"\u041A\u0430\u0432\u0430",t,2.36)}for(let[i,t,e]of[[59,"#9a402a","\u041A\u0410\u0412\u042F\u0420\u041D\u042F"],[72,"#1f665b","\u0417\u042F\u041B\u0401\u041D\u042B \u0414\u0412\u041E\u0420"],[85,"#354e65","\u041F\u042F\u041A\u0410\u0420\u041D\u042F"]])__(i,t,e);g_();for(let i of[20,32,48,55,64,78,90,95,112,122])Eh(-5.86,i);for(let i of[96,116,56])Eh(5.12,i);for(let i of[4,24,42,102,118,-32,-54])Ah(-6.02,i,-1);for(let i of[94,112,-44])Ah(5.25,i,1);for(let[i,t]of[[-5.95,8],[-5.8,38],[-6,108],[5.36,100],[5.45,119],[-5.8,-28],[-6,-46]])ee(i,.39,t,.3,.65,"#905439",.46),ee(i,.71,t,.49,.08,"#ae6845"),Ar(i,1.054,t,.541),Ar(i,1.54,t,.38),Ar(i,1.893,t,.257);function Hf(i,t,e,n){let s=document.createElement("canvas");s.width=512,s.height=704;let r=s.getContext("2d");r.fillStyle=e,r.fillRect(0,0,512,704),r.strokeStyle="#f5ce87",r.lineWidth=5,r.strokeRect(12,12,488,680),r.fillStyle="#f2b35d",r.beginPath(),r.arc(338,206,116,0,7),r.fill();for(let o=0;o<10;o++){let a=21+o*53,l=390+Math.sin(o*7)*48;r.fillStyle=["#d27852","#b0c1ac","#fff0c9"][o%3],r.fillRect(a,l,54,157),r.beginPath(),r.moveTo(a,l),r.lineTo(a+26,l-39),r.lineTo(a+54,l),r.fill(),r.fillStyle="#273847";for(let c=0;c<4;c++)r.fillRect(a+9+c%2*23,l+13+(c>>1)*42,10,21)}r.fillStyle="#fff4d3",r.fillRect(151,271,81,236),r.beginPath(),r.moveTo(144,271),r.lineTo(191,122),r.lineTo(239,271),r.fill(),r.fillStyle="#274150",r.beginPath(),r.arc(192,310,26,0,7),r.fill(),r.strokeStyle="#fff6d4",r.beginPath(),r.moveTo(191,288),r.lineTo(191,311),r.lineTo(209,316),r.stroke();for(let o=0;o<4;o++){let a=61+o*104,l=96+Math.cos(o*4)*38;r.beginPath(),r.moveTo(a-35,l-12),r.quadraticCurveTo(a-14,l-21,a,l),r.quadraticCurveTo(a+11,l-21,a+37,l-17),r.stroke()}r.fillStyle=e,r.fillRect(0,521,512,160),r.fillStyle="#ffeac5",r.textAlign="center",r.font="bold 62px serif",r.fillText(n,256,603,442),r.font="28px serif",r.fillText("\u0412\u0415\u0420\u0425\u041D\u0406 \u0413\u041E\u0420\u0410\u0414",256,651),mi(new yn(s),i,1.94,t,1.24,1.71,0,i<0?Math.PI/2:-Math.PI/2)}Hf(-9.76,73.5,"#285053","\u041C\u0406\u041D\u0421\u041A");Hf(-9.76,88.5,"#84432e","\u041C\u0406\u041D\u0421\u041A");for(let[i,t,e,n]of[[-7.3,6,"\u041A\u041D\u0406\u0413\u0406","#624b3c"],[-7.3,45,"\u041A\u0412\u0415\u0422\u041A\u0406","#32574c"],[6.1,102,"\u041A\u0410\u0412\u0410","#844838"],[-7,115,"\u0427\u0410\u0419","#5a5236"],[5.94,63,"\u041C\u0410\u0421\u0422\u0410\u0426\u0422\u0412\u0410","#394761"],[5.45,-16,"\u041A\u0420\u0410\u041C\u0410","#924933"],[-13,-31,"\u0425\u041B\u0415\u0411","#854836"]]){let s=Math.sign(i);nt(i-s*.85,3.65,t,1.77,.063,.062,Gt);for(let r of[.49,1.47])nt(i-s*r,3.51,t,.034,.34,.034,Gt);nt(i-s*.98,3.05,t,1.36,.67,.123,di);for(let r of[-1,1])es(i-s*.98,3.05,t+r*.07,e,1.32,r===1?Math.PI:0,n,2.15)}for(let[i,t]of[[-7.3,18],[5.55,37.5],[5.94,52.55],[6,86]]){let e=Math.sign(i);for(let n=0;n<3;n++)nt(i-e*(.47-n*.109),.106+.102*n,t,1.08-n*.235,.113,2.17-n*.084,"#a89780");for(let n of[-1,1]){nt(i-e*.11,1.462,t+n*.414,.151,2.37,.784,di),nt(i-e*.206,1.824,t+n*.414,.07,1.399,.604,"#35505b");for(let s of[1.26,1.83,2.37])nt(i-e*.259,s,t+n*.414,.041,.057,.633,"#a77143");nt(i-e*.238,1.816,t+n*.414,.052,1.43,.045,di),nt(i-e*.221,.729,t+n*.414,.075,.57,.643,"#925832"),nt(i-e*.265,.729,t+n*.414,.044,.436,.516,di),nt(i-e*.316,1.136,t+n*.136,.058,.348,.049,"#deb365")}}for(let i=-54;i<127;i+=9)for(let t=i<0?-25:-10;t<=10;t++){let e=i<0?t+7.5:t,n=i<0?.004:.012,s=7.1+n*e**2;nt(t*.52,s,i,.55,.025,.025,Gt,e*n*3.8),t%2==0&&nt(t*.52,s-.09,i,.094,.16,.094,"#ffec93")}var Wf=Dr(!0);Wf.repeat.set(105,80);mi(Wf,0,-.16,-45,450,500,-Math.PI/2);nt(157,-.13,-190,24,.11,280,"#6c777a");for(let i=-315;i<-60;i+=7)nt(157,-.064,i,.19,.04,4,Bs);function Ii(i,t){ee(i,2,t,.174,4.2,"#584534"),wh(i,t,4.56,1.95)}for(let i=0;i<15;i++)i!==12&&i!==13&&Ii(127,-80-i*11),Ii(-134,-70-i*13),Ii(-100+i*12,-285);for(let i=0;i<8;i++)i!==3&&i!==4&&Ii(-105+i*10,-191),Ii(74,-102-i*10);function Ul(i,t,e){nt(i,t,e,.15,2,.15,"#bc9038"),nt(i,t+.25,e,1.16,.14,.15,"#bc9038")}function x_(i,t,e,n){nt(i,7,t,22,14,32,Ri),nt(i,14,t,22.64,.45,33,We);for(let r of[-1,1])nt(i+r*5.52,16.09,t,12,.39,33,n,-r*.34);for(let r of[-1,1])for(let o of[-14,-10,-6,-2,2,6,10,14])nt(i+r*11.08,6.68,t+o,.47,13.4,.56,ts),nt(i+r*11.12,12.93,t+o,.75,.45,.92,We),nt(i+r*11.12,.69,t+o,.78,1.53,.97,We);let s=t+e*16;for(let r of[-8,8]){for(let o=0;o<3;o++){let a=9+o*6,l=6-o*.55;nt(i+r,a,s,l,6,l,Ri),nt(i+r,a+3,s,l+.55,.48,l+.55,We);for(let c of[-1,1])nt(i+r,a,s+c*(l/2+.05),1.6,3,.16,zn),Tn(i+r,a+1.48,s+c*l/2,.8,zn),nt(i+r+c*l/2,a,s,.19,3,1.65,zn)}ee(i+r,25,s,3.7,2.25,n,1.3,8),Tn(i+r,26.6,s,1.5,n,1.2),ee(i+r,29,s,1.1,3,n,.1),Ul(i+r,31,s)}for(let r of[-4,-2,2,4])ee(i+r,6.2,s+e*.52,.46,12.4,Ri);for(let[r,o]of[[13,12],[15,9],[17,6],[19,3]])nt(i,r,s,o,2.2,2,Ri),nt(i,r+1,s,o+.8,.24,2.3,We);Ul(i,21,s),nt(i,2.8,s+e*1.1,3.4,5.6,.4,"#664735"),Tn(i,5.5,s+e*1.2,1.67,"#664735"),Tn(i,10.2,s+e*1.12,1.3,"#af883b");for(let r=-12;r<=12;r+=4)for(let o of[-1,1]){nt(i+o*11,8,t+r,.3,6,1.95,zn),Ue(new ye(.98,.98,.28,16),zn,i+o*11,11,t+r,0,0,Math.PI/2),nt(i+o*11.18,8,t+r,.066,6,.096,Co);for(let a of[6.5,8.5,10.5])nt(i+o*11.18,a,t+r,.066,.094,1.95,Co)}}Ns(-56,-56,-13,-56,0,-1,3,1);nt(-40,5.17,-49.5,32,10.64,11.9,"#f2d8ae");Rr(-56,-56,1,1,32,12,10.52,0);Ns(5.45,-68,26,-68,0,-1,3,0);nt(21.56,5.24,-61.84,9,10.64,11.52,"#e6d6b5");Rr(16.45,-68,1,1,9.55,12,10.52,0);function y_(){let i="#ffefd0",t="#fff9ec",e="#d3b798",n="#384452",s="#d5a34d",r="#293142",o=(h,f,d,g,x,m,p,v=0)=>nt(-68+h,f,-55-d,g,x,m,p,v),a=(h,f,d,g,x,m,p=Math.PI)=>Ue(new Xn(g,x,6,32,p),m,h-68,f,-55-d),l=(h,f,d,g,x,m,p=g)=>ee(h-68,f,-55-d,g,x,m,p,16);function c(h,f,d,g,x=.34){o(h,f,d,g,x,.52,e),o(h,f+x*.54,d+.06,g+.27,x*.46,.72,t),o(h,f-x*.51,d,g-.14,.09,.64,t)}function u(h,f,d,g,x,m=!0,p=!1){let v=g/2,y=f+x;o(h,f+x/2,d,g,x,.16,r),m&&(Ue(new ye(v,v,.15,24),r,h-68,y,-55-d,Math.PI/2),a(h,y,d+.12,v+.05,.113,t));for(let _ of[-1,1])o(h+_*(v+.06),f+x/2,d+.1,.17,x,.23,t);if(o(h,f,d+.12,g+.46,.14,.36,t),p)l(h,f+x*.48,d+.17,.5,.83,"#55483d",.21),l(h,f+x*.48+.72,d+.15,.055,.8,n),l(h,f+x*.48-.43,d+.17,.52,.08,s);else{for(let _=-1;_<=1;_++)o(h+_*g*.25,f+x/2,d+.11,.077,x,.08,"#604536");for(let _=1;_<=5;_++)o(h,f+_*x/5,d+.12,g,.068,.084,"#604536")}}o(0,8,-19,22,16,38,i);for(let h of[-1,1])o(h*5.46,17.74,-19,11.78,.48,38,n,-h*.33);for(let h of[.64,8.9,16.4])c(0,h,.24,22.25);for(let h of[-1,1]){let f=h*8.24;o(f,8.2,.12,5.4,16.4,.32,i);for(let d of[11.7,14.4])o(f,d,.38,1.72,1.52,.19,"#f7e2c0");a(f,11.98,.55,.88,.11,t),a(f,6.16,.48,.8,.145,e,Math.PI*2),Ue(new ye(.76,.76,.17,20),r,f-68,6.16,-55.46,Math.PI/2);for(let d of[-1,1])for(let g of[0,.55]){let x=f+d*(2.43-g);o(x,8.47,.46,.46,15.35,.61,t),c(x,15.63,.67,.66,.21)}for(let[d,g,x]of[[16.8,6.18,5.36],[23,4.44,4.42],[27.44,2.42,3.41]]){o(f,d+g/2,-2.18,x,g,5.12,i);for(let m of[-1,1])o(f+m*(x/2-.35),d+g/2,.49,.46,g,.46,t),l(f+m*(x/2-.31),d+g+.64,.39,.193,.72,n,.044);c(f,d+g,.52,x+.39),o(f,d+g,-2.3,x+.37,.32,5.49,t)}u(f,17.56,.52,1.7,3.27,!0,!0),u(f,23.73,.52,1.15,2.37,!0,!0),a(f,28.77,.53,.61,.1,t,Math.PI*2),Ue(new ye(.58,.58,.13,20),r,f-68,28.77,-55.46,Math.PI/2),Tn(f-68,30.93,-54.08,1.72,n,1.34),l(f,33.35,-.92,.23,.62,s,.1),Ul(f-68,34.45,-54.08);for(let d=0;d<42;d++){let g=d/41,x=h*(1.87+3.6*g),m=3.58*(1-g)**2+.42;o(x,16.49+m/2,-.33,.101,m,.8,i),o(x,16.49+m,.084,.119,.22,.44,t)}}o(0,18.55,-.18,3.88,4.36,1.12,i),Ue(new ye(1.96,1.96,1.09,28),i,-68,20.66,-54.82,Math.PI/2),a(0,20.63,.46,1.94,.22,t),Ul(-68,23.44,-54.7);for(let h of[-1,1]){for(let f=0;f<3;f++)o(h*(1.85-f*.24),20.42+f*.25,.4,.31,.166,.53,t);l(h*2.06,21.11,.4,.25,.65,n,.031),o(h*.232,18.45,.827,.125,.91,.172,t,h*.47)}o(0,18.18,.45,1.47,2.1,.2,e),a(0,19.2,.58,.75,.137,t),l(0,18.07,.69,.5,1.76,t,.2),Tn(-68,19.12,-55.69,.224,t);for(let h of[-5.2,-4.3,-2.61,-1.95,1.95,2.61,4.3,5.2])l(h,12.6,.66,.291,6.48,t),c(h,15.56,.69,.71,.27);a(0,14.93,.66,3.43,.192,t),u(0,10.11,.36,2.68,3.27,!1),o(0,4.61,1.28,10,9.21,2.42,i);for(let h of[-4.73,-2.39,2.39,4.73])l(h,4.45,2.61,.33,8,t),c(h,8.25,2.67,.8),o(h,.55,2.59,.86,1.15,.94,e);c(0,9.11,2.64,10.7,.57);for(let h of[-3.56,3.56])u(h,4.75,2.55,1.3,2.84,!1);u(0,5.04,2.55,2.18,2.02);for(let h=-18;h<=18;h++)o(h*.25,9.96,2.74,.047,1,.05,n);o(0,10.51,2.74,9.18,.089,.1,n),o(0,2.13,2.59,3.19,3.46,.21,"#4c3024");for(let h of[-1,1]){o(h*.81,2.09,2.71,1.43,3.18,.1,"#784431");for(let f of[1.34,2.84])o(h*.81,f,2.79,1.16,1.19,.075,"#563323");o(h*.14,2.06,2.87,.061,.49,.065,s),o(h*.83,4.51,2.68,2.07,.195,.45,t,-h*.34)}c(0,3.98,2.72,3.81);for(let h=0;h<4;h++)o(0,.05+.109*h,4.52-.45*h,6.1-.33*h,.19+.102*h,.55,"#ae9c92");for(let h of[-1,1]){for(let f=0;f<3;f++){let d=h*(3.43+3.46*f);if(o(d,1.51,4.04,.6,3.08,.6,i),c(d,3,4.04,.75,.2),f<2)for(let g=1;g<15;g++)o(d+h*.23*g,1.18,4.03,.056,2.35,.061,n)}for(let f of[.37,1.98])o(h*6.87,f,4.04,7,.087,.08,n)}o(-19,6.3,-5,16,12.6,14,"#d68959");for(let h=0;h<5;h++)for(let f of[1,5,9])u(-12.84-3*h,f,2.05,1.51,2.29,f===1);c(-19,12.61,2.15,16.17),o(-19,13.55,-5,16,1.71,14,"#714233");for(let h of[-9.3,9.47]){l(h,2.39,6,.18,4.8,"#634e41");for(let f=0;f<15;f++){let d=1.66-f*.103;l(h,2.14+f*.55,6,d,2.21,"#30533a",.028);for(let g=0;g<10;g++){let x=g*.628+f*3.21;Ue(new _r(d*.255,1.42,5),["#294535","#3b5a38","#49633f"][(g+f)%3],h-68+.72*d*Math.cos(x),1.72+f*.55+.18*Math.sin(f+g),-61-.72*d*Math.sin(x),-.51*Math.sin(x),0,.51*Math.cos(x))}}}}y_();x_(33,-242,1,"#538b77");function v_(){let i=-90,t=-135;for(let e=-12;e<=12;e+=4)for(let n of[-1,1])for(let s of[2.5,7])nt(i+n*9.69,s,t+e,.088,2.86,.097,"#bfa990"),nt(i+n*9.69,s+.43,t+e,.088,.123,1.54,"#bfa990"),nt(i+n*9.64,s-1.54,t+e,.44,.158,1.98,We),nt(i+n*9.64,s+1.54,t+e,.42,.15,1.92,ts);for(let e of[-1,1])for(let n=-14;n<=14;n+=4)nt(i+e*9.58,5,t+n,.38,9.85,.59,ts);nt(i,5,t,19,10,30,Ri),nt(i,10.25,t,20,.6,31,We),nt(i,11,t,19,1,30,Co);for(let e=-12;e<=12;e+=4)for(let n of[-1,1])for(let s of[2.5,7])nt(i+n*9.55,s,t+e,.17,2.9,1.52,zn);for(let e of[-6,-2,2,6])ee(i+e,4.77,-116,.58,9.6,Ri),nt(i+e,9.27,-116,1.65,.57,1.65,We);nt(i,10,-118,16,.9,7,Ri),nt(i,3,-119.9,4,6,.35,"#674333");for(let e=0;e<12;e++)nt(i,10.6+e*.22,-118,16-e*1.3,.24,6,Ri);nt(i,15,-122,6,12,6,Ri),nt(i,20.7,-122,7,.8,7,We);for(let e=0;e<4;e++){let n=e*Math.PI/2,s=Math.sin(n),r=Math.cos(n);Ue(new ye(1.64,1.64,.18,32),ts,i+s*3,17,-122-r*3,Math.PI/2,n)}ee(i,22.8,-122,3.8,4.2,Co,1.1,8),ee(i,26,-122,1.06,4,Co,.1),Tn(i,28,-122,.56,"#dba345")}v_();for(let[i,t,e]of[[-47,-66,"\u041F\u041B\u041E\u0428\u0427\u0410 \u0421\u0412\u0410\u0411\u041E\u0414\u042B"],[-4,-193,"\u0412\u0415\u0420\u0425\u041D\u0406 \u0413\u041E\u0420\u0410\u0414"],[137,-205,"\u041C   \u041D\u042F\u041C\u0406\u0413\u0410"]]){ee(i,1.65,t,.076,3.6,Gt),nt(i,3.3,t,4.79,1.02,.15,Gt);for(let n of[-1,1])es(i,3.3,t+n*.082,e,4.7,n===1?Math.PI:0,"#186081")}for(let[i,t,e,n]of[[-108,-136,12,68],[37,-138,11,38],[-51,-114,12,8],[91,-169,17,51],[96,-247,52,16],[-9,-253,23,8]]){nt(i,-.04,t,e,.22,n,We),nt(i,.08,t,e-.55,.21,n-.55,"#749648");for(let s of[-1,1])Ii(i,t+s*(n/2-3))}for(let[i,t]of[[-63,-122],[-64,-132],[-52,-119],[-37,-116],[5,-174],[33,-186],[67,-198],[109,-200],[124,-231]])ee(i,2.1,t,.08,4.3,Gt),Tn(i,4.45,t,.36,"#ffedae"),Eh(i,t+2),Ah(i,t-2,1);function M_(){let i=[23.7,142.9],t=[-31,133],e=-Math.atan2(i[1]-t[1],i[0]-t[0]),n=Math.cos(e),s=Math.sin(e),r=(y,_)=>-3.65+n*y+s*_,o=(y,_)=>-137.95+s*y-n*_,a="#f3f0e8",l="#fffaf0",c="#c2d0d7",u="#554447",h="#4c3128",f="#465964";function d(y,_,A,S,C){y.index||y.setIndex(Array.from({length:y.attributes.position.count},(U,E)=>E)),Ue(y,C,r(_,S),A,o(_,S),0,e)}function g(y,_,A,S,C,U,E,M=0){d(Pi.clone().scale(S,C,U).rotateZ(M),y,_,A,E)}function x(y,_,A,S,C,U,E=.13){g(y,_,-C,A,S,E,U)}function m(y,_,A){x(y,_,A+.3,.19,.81,l,1.53);for(let S of[.19,1.04])x(y,_+S,A,.133,1.51,h,.14);for(let S=0;S<=10;S++)x(y+A*(S/10-.5),_+.59,.072,.93,1.51,h,.09);for(let S of[-1,1]){x(y+S*A*.49,_+.57,.17,1.04,1.47,h,.19);for(let C of[.2,1.04])x(y+S*A*.49,_+C,.128,.12,.85,h,1.36)}}function p(y,_,A,S,C){x(y,_,A+.24,2.65+.21,S,l,.22),x(y,_,A+.085,2.65+.08,S+.119,h),x(y,_,A-.126,2.65-.14,S+.166,C?"#d4a46e":f),x(y,_+.96,A-.13,.6,S+.231,C?"#bca886":"#698192",.048),x(y,_,.062,2.65,S+.244,h,.056),x(y,_+.595,A,.105,S+.244,h,.055),x(y,_-1.42,A+.31,.136,S+.217,l,.3)}g(0,8.14,11.4,55.58,16.6,22.8,a),g(0,17.37,11.4,55.9,2,22.95,u),g(0,18.45,11.4,53,.26,21,u),g(0,17.48,1.43,55.72,.27,4.15,u);for(let y of[-19,-8,8,16])g(y,18.81,4,1.08,2.14,1.26,a),g(y,19.9,4,1.32,.18,1.49,u);for(let y=-9;y<=9;y++){let _=y*2.42,A=Math.abs(y)<=2?.5:.13;x(_,10.7,1.69,11.1,A,c,.22);for(let S of[7.96,13.42])p(_,S,1.3,A+.12,(y*7+Math.floor(S))%5===0);for(let S of[-1,1])x(_+.91*S,10.62,.24,10.98,A+.085,l,.28);for(let S=-1;S<=1;S++)x(_+S*.32,10.7,.18,1.96,A+.16,a);x(_,3.11,2.29,3.97,.14,h,.3),x(_,3.1,1.94,3.52,.32,y%4===0?"#715147":f),x(_,3.1,.085,3.57,.43,h),x(_,4.04,2.12,.093,.43,h),y%2===0&&(d(new fn(.41,10,6).scale(1,.6,1),_,16.94,-.055,"#864d38"),x(_,16.9,.43,.18,.43,f))}for(let y of[1.05,5.19,15.8,16.35])x(0,y,55.92,.22,.25,l,.65);for(let y of[-1,1]){let _=y*25.47;x(_,8.75,4.12,16.67,.32,c,.87);for(let A of[-1,1])x(_+1.75*A,8.74,.42,16.7,.81,l,.31);x(_,3.1,2.67,3.91,.82,h);for(let A of[7.96,13.42])p(_,A,1.51,.85,!1);x(_,17.23,4.67,.46,.57,l,1.39),d(new ye(2.05,2.12,.91,16),_,17.88,1.28,u),d(new fn(2.06,16,10,0,Math.PI*2,0,Math.PI/2).scale(1,.89,1),_,18.31,1.28,u),d(new ye(.054,.158,3.67,8),_,21.46,1.28,u),d(new fn(.21,8,6),_,20.36,1.28,"#aa8551");for(let A of[4,8])m(y*A*2.42,11.66,2.83);m(y*14.52,5.3,3.08),d(Pi.clone().scale(6.63,.15,3.04).rotateX(-.242),y*4.6,4.57,-1.69,"#49b7c8"),x(y*4.6,4.156,6.65,.36,3.18,"#398695");for(let A of[-1,1])x(y*4.6+3.19*A,2.78,.063,3.29,3,Gt,.064)}let v=new gs;v.moveTo(-6.26,15.65),v.lineTo(-6.17,17.33),v.quadraticCurveTo(-6.1,18,-5.42,18.36),v.lineTo(-.73,20.69),v.quadraticCurveTo(0,21.05,.73,20.69),v.lineTo(5.42,18.36),v.quadraticCurveTo(6.1,18,6.17,17.33),v.lineTo(6.26,15.65),v.closePath(),d(new xr(v,{depth:2.28,bevelEnabled:!1}),0,0,-.78,l);for(let y of[-1,1])g(y*3.03,19.44,-.69,6.6,.17,.37,u,-y*.452);for(let y of[-1,0,1]){let _=y===0?1.11:.54;x(y*1.36,17.39,_,1.64,.89,h),d(new ye(_/2,_/2,.16,16).rotateX(Math.PI/2),y*1.36,18.21,-.89,h),x(y*1.36,17.51,_-.17,1.42,.98,f,.064)}m(0,5.32,5.24),g(-37.15,6.02,10.4,18.7,12.32,20.8,"#f2d6a5"),g(-37.15,12.87,10.35,18.94,1.47,21.37,"#a15038");for(let y of[4.2,11.88])x(-37.15,y,18.87,.31,.15,l,.51);for(let y=0;y<6;y++)for(let _ of[2.14,6.35,10.13])p(-29.53-y*3.02,_,1.41,.12,!1);for(let y of[-1,1]){let _=y<0?-46.5:27.79,A=y<0?12:16.3;for(let S=1.6;S<20.5;S+=2.9){g(_+y*.12,A*.49,S+1.32,.24,A,.32,l);for(let C of[2.38,6.45,10.29])g(_+y*.045,C,S,.16,2.77,1.65,l),g(_+y*.149,C,S,.1,2.54,1.4,f),g(_+y*.228,C,S,.09,2.6,.085,h),g(_+y*.228,C+.59,S,.09,.09,1.48,h)}}for(let y=0;y<2;y++){let _=y?20.8:22.8,A=y?-46.5:-27.79,S=y?-27.79:27.79,C=y?3:4;g((A+S)/2,2*C,_+.06,S-A,4*C,.18,y?"#efd5ac":"#e3d6bd");for(let U=0;U<C;U++){let E=2+4*U;g((A+S)/2,E+1.86,_+.18,S-A,.23,.42,l);for(let M=A+1.55;M<S-.66;M+=3.08)g(M,E,_+.19,1.71,2.69,.24,l),g(M,E,_+.35,1.43,2.47,.1,(U+Math.round(M))%6===0?"#d4a46e":"#394952"),g(M,E,_+.44,.075,2.46,.084,h),g(M,E+.54,_+.44,1.47,.077,.083,h),g(M,E-1.41,_+.37,2,.14,.43,l)}}g(-8.5,.39,-5.7,76.3,1.07,11.4,"#c4aea1");for(let y of[-1,1]){g(y*18,.65,-10.52,19.6,.62,2.72,"#8a9750"),g(y*18,1.54,-10.53,19.51,1.31,1.7,"#435f2a");for(let _=0;_<44;_++){let A=y*(8.52+_*.443),S=-10.76+.22*Math.sin(_);Jn(Os,r(A,S),1.83,o(A,S),.68,.42+.14*Math.sin(_*5),.84,_%3?"#547130":"#6f8a35")}for(let _=0;_<3;_++){let A=y*(7.65+_*.45),S=-14.3+_*1.46;g(A,.54+_*.14,S,.76,1.34+_*.25,.76,"#c1aa8e"),d(new fn(.357,10,7),A,1.59+_*.27,S,"#ffedae")}}for(let y=0;y<8;y++)g(0,-.062+y*.07,-15.64+y*.565,14.87,.18+.14*y,.583,"#bd8d72");for(let y of[-13,23]){let _=r(y,-9.5),A=o(y,-9.5);ee(_,3.69,A,.202,6.64,"#6d5644",.13),wh(_,A,7.3,3.28)}}M_();function S_(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=[],n=(h,f,d,g,x)=>{t.fillStyle=x,t.fillRect(h,f,d,g)};n(0,0,256,256,"#f4ecdd"),n(0,235,256,10,"#fff9ef"),n(0,245,256,9,"#beb9ae"),n(59,38,138,180,"#fff9e8"),n(69,49,118,153,"#3e4343"),n(77,60,103,137,"#607182"),n(76,59,105,26,"#404b56"),n(125,50,6,150,"#342e2e"),n(69,98,117,8,"#403832"),n(48,204,160,11,"#fffaec"),n(52,215,152,7,"#a79f93");let s=new yn(i);s.wrapS=s.wrapT=ai,s.colorSpace=Fe,s.anisotropy=4;function r(h,f,d,g,x,m,p="#64595a"){let v=3.55*x;nt(h,v/2-.18,-f,d-.3,v+.1,g-.3,m);for(let y of[-1,1])for(let _ of[!1,!0]){let A=_?g:d,S=new Oe(A,v),C=S.attributes.uv,U=[],E=new Ht(m);for(let M=0;M<4;M++)C.setXY(M,C.getX(M)*Math.max(2,Math.round(A/3.2)),C.getY(M)*x),U.push(E.r,E.g,E.b);S.setAttribute("color",new oe(U,3)),S.rotateY(_?y*Math.PI/2:y>0?0:Math.PI),S.translate(h+(_?y*d/2:0),v/2-.14,f+(_?0:y*g/2)),e.push(S)}nt(h,v,-f,d+.48,.47,g+.48,Bs),nt(h,v+1,-f,d+.24,1.63,g+.24,p),nt(h,v+2,-f,d-.89,.84,g-1.68,p);for(let y of[-1,1])nt(h+y*d*.28,v+2.28,-f,1.38,2.53,1.28,"#bfa28a")}let o="#ffdfa3",a="#fff4e5",l="#ebb79d",c="#d1decd";for(let h of[[-43,242,28,14,2,o],[-25,262,29,21,3,a],[-98,271,59,21,3,l],[2,298,33,38,4,a],[64,279,28,21,3,o],[91,302,24,43,3,c],[121,302,30,46,3,l],[-76,332,29,51,3,o],[-47,334,26,19,2,l],[-128,312,36,53,3,c],[50,335,57,29,3,a],[118,66,67,23,8,a],[199,249,38,85,6,o],[195,304,54,25,5,c],[33,369,72,21,6,a],[-71,368,82,18,5,l],[-163,261,25,93,5,a]])r(...h);let u=new he(On(e),new tn({map:s,vertexColors:!0}));u.receiveShadow=!0,sn.add(u)}S_();function b_(){let e="#fff6e2",n="#fffbed",s="#c7b6a3",r="#9d5046";function o(a,l,c,u,h,f,d,g=0){nt(-72+a,l,-193-c,u,h,f,d,g)}o(0,6.74,15,18.5,13.84,30,e),o(-15.6,4.36,18,12.7,9.12,34,"#f3e1c9");for(let a of[-1,1]){o(4.7*a,15.6,15.6,10.55,.34,29.5,r,-a*.41);for(let l=0;l<6;l++)o(a*9.31,6.57,2+l*4.94,.41,13.25,.51,n),o(a*9.31,7.59,4+l*4.94,.18,5.55,1.62,"#4e5758")}for(let a=0;a<5;a++)o(-20.74+2.52*a,5.25,.87,1.37,2.93,.39,ns),o(-20.74+2.52*a,1.84,.87,1.37,2.93,.39,ns);o(-15.6,9.46,18,13.04,1.77,34.56,r);for(let[a,l,c]of[[14.35,17,1.43],[15.6,14.8,1.26],[17.33,11.3,2.56],[19.37,9.62,1.7],[21,7.1,1.74],[22.39,5.65,1.09],[23.58,3.18,1.39],[24.55,1.4,.66]]){o(0,a,.27,l,c+.16,1.23,e);for(let u of[-1,1])o(u*(l/2-.28),a,-.39,.41,c+.16,.41,n)}for(let[a,l]of[[12.55,19.25],[13.17,19.56],[18.39,11.97],[21.97,7.34],[23.06,5.82]])o(0,a,-.54,l,.33,.61,n),o(0,a+.23,-.56,l+.12,.16,.7,a===13.17?r:s);for(let a of[15.63,19.63]){o(0,a,-.41,1.51,2.18,.29,di),Ue(new ye(.75,.75,.29,14),di,-72,a+1.09,-193+.41,Math.PI/2);for(let l of[-1,1])for(let c of[1.34,2.2,3.14])o(c*l,a,-.5,.25,3.38,.245,n),o(c*l+.2,a,-.422,.18,3.38,.146,s)}for(let a of[-8,-5.2,-2.65,0,2.65,5.2,8])o(a,6.58,-.33,2.16,10.72,.73,n),o(a,6.58,-.725,1.62,9.97,.12,s),o(a,6.58,-.793,1.4,9.65,.08,e);o(0,3.1,-.89,3.84,6.29,.47,di),o(0,6.5,-.9,5.74,.58,.9,We);for(let a of[-1,1])o(a*2.24,3.28,-.87,.67,6.46,.83,n);for(let a=0;a<5;a++)o(0,.03+a*.086,-3.4+a*.45,7.39-a*.26,.28+a*.17,.48,"#bda590")}b_();for(let[i,t]of[[-35,110],[-50,111],[31,118],[36,130],[37,144],[-53,184],[-42,187],[-30,190],[4,220],[16,216],[57,232],[67,231],[90,242],[116,244]])nt(i,-.039,-t,4,.22,4,"#c7b79c"),nt(i,.083,-t,3.69,.14,3.69,"#749047"),Ii(i,-t);for(let[i,t]of[[-22,114],[15,116],[-57,121],[-56,134],[-54,175],[-37,184],[-23,187],[10,205],[49,193],[57,216]]){ee(i,2.29,-t,.108,4.7,Gt,.07),ee(i,.36,-t,.25,.82,Gt,.157),ee(i,4.5,-t,.18,.13,"#b89660");for(let e of[-1,1])nn(i,3.76,-t,i+e*.59,4.21,-t,.059,Gt),Tn(i+.59*e,4.44,-t,.249,"#ffedae");Tn(i,4.89,-t,.314,"#ffedae")}for(let i of[-90,-99])nt(0,-.087,i,220,.08,8.96,"#787676");for(let i=-106;i<110;i+=6)for(let t of[-90,-94.5,-99])Math.abs(i+70)>6&&nt(i,-.042,t,3.4,.009,.137,"#fff2cd");for(let i=0;i<13;i++)nt(-5.7,-.04,-86.5-i*1.31,3.44,.01,.72,"#faf1df");for(let i of[-43,-10,17,47])for(let t of[-85.8,-104.1]){ee(i,4.92,t,.151,10.07,"#696463",.084);for(let e of[-1,1])nn(i,8.25,t,i+e*1.68,10.15,t,.057,Gt),nt(i+e*1.68,10.21,t,.87,.19,.42,"#585554"),nt(i+e*1.68,10.09,t,.79,.08,.35,"#ffedae")}for(let i=-260;i<-150;i+=10)nt(166,1.3,i,.25,2.8,.25,zn),nt(164,3.1,i,4.5,.23,.35,zn);for(let i=0;i<4;i++){let t=-90,e=-122,n=i*Math.PI/2,s=Math.sin(n),r=Math.cos(n),o=document.createElement("canvas");o.width=o.height=256;let a=o.getContext("2d");a.translate(128,128),a.fillStyle="#263338",a.beginPath(),a.arc(0,0,125,0,Math.PI*2),a.fill(),a.fillStyle="#ffe6a8";for(let c=0;c<12;c++)a.fillRect(-4,-114,8,19),a.rotate(Math.PI/6);a.rotate(.93),a.fillRect(-5,-91,10,93),a.rotate(-1.9),a.fillRect(-7,-67,14,70);let l=mi(new yn(o),t+s*3.14,17,e-r*3.14,3.1,3.1,0,n);l.material.alphaTest=.4}var Do=-35.5;nt(5.01,3.79,Do,.27,.83,3.65,"#51352b");es(4.865,3.79,Do,"Le Gosse",3.54,-Math.PI/2,"#592033",4.62);for(let i of[-1,1])ee(4.91,.41,Do+1.62*i,.204,.73,"#79533b",.317),Ar(4.91,1.043,Do+1.62*i,.364);for(let i of[[-7.3,11.89,"\u041A\u043D\u0456\u0433\u0456"],[-7.3,40,"\u041A\u0432\u0435\u0442\u043A\u0456"],[5.94,54.74,"\u2116 8"],[6,75.11,"\u2116 10"],[5.55,39.42,"\u2116 6"],[5.2,15.21,"\u0410\u0440\u043A\u0430"]])a_(...i);for(let[i,t]of[[-7.3,42],[6.1,99],[5.2,18],[5.55,44],[6,84],[-7,110],[-13,-22],[5.45,-40]]){let e=Math.sign(i);nn(i,4.11,t,i-e*.69,4.11,t,.028,Gt),nn(i-e*.04,3.79,t,i-e*.48,4.11,t,.021,Gt);for(let n of[-1,1])nn(i-e*.59,4.1,t,i-e*.59,3.44,t+n*.235,.009,Gt);ee(i-e*.59,3.33,t,.176,.26,"#694024",.277),Ar(i-e*.59,3.5,t,.337,!0)}for(let[i,t]of[[-5.84,15],[-5.81,46],[-5.86,115],[5.2,105],[-5.85,-24]]){ee(i,.451,t,.227,.768,zn,.283),ee(i,.838,t,.295,.05,"#1c2c2b"),ee(i,.867,t,.211,.012,"#121916");for(let e=0;e<16;e++){let n=e*Math.PI/8;nn(i+.226*Math.sin(n),.149,t+.226*Math.cos(n),i+.272*Math.sin(n),.775,t+.272*Math.cos(n),.022,"#905233")}}for(let[i,t]of[[-6,104],[5,93],[-5,55],[-5,20],[-5,-29]])for(let e=0;e<12;e++){let n=i*.65+(Qt()-.5)*1.6,s=t+Qt()*4;Jn(Os,n,Math.abs(n)<3.14?.012:.07,s,.043,.009,.079,e%3===0?"#87673c":"#877a39",vn(0,Qt()*6))}c_();var Ro=new Map;for(let i of Ol){i.computeBoundingSphere();let t=i.boundingSphere.center,e=Math.round(t.x/32)+","+Math.round(t.z/26);Ro.has(e)||Ro.set(e,[]),Ro.get(e).push(i)}for(let i of Ro.values()){let t=new he(On(i),bh);t.castShadow=t.receiveShadow=!0,t.geometry.computeBoundingSphere(),sn.add(t)}Ol.length=0;Ro.clear();zl.length=0;var kn=new Ms(16772041,3.15),xh=new ys(15069183,14009789,1.21);kn.castShadow=!0;Qn.shadowMap.enabled=!0;Qn.shadowMap.type=Pa;Qn.shadowMap.autoUpdate=!1;Object.assign(kn.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:1,far:360});kn.shadow.camera.updateProjectionMatrix();kn.shadow.mapSize.set(2048,2048);kn.shadow.normalBias=.029;kn.shadow.bias=-55e-6;sn.add(kn,kn.target,xh);var Zn=!1,yh=-100;Ot("day").onclick=()=>{Zn=!Zn,Ot("day").textContent=Zn?"\u0414\u0435\u043D\u044C":"\u0412\u0435\u0447\u0435\u0440",ji.material.uniforms.dusk.value=Zn?1:0,sn.fog.color.set(Zn?7626117:16773080),xh.color.set(Zn?9868505:15069183),xh.intensity=Zn?1.52:1.21,kn.color.set(Zn?16751696:16772041),kn.intensity=Zn?1.16:3.15,Ls.material.opacity=Zn?.18:.54,bh.emissiveIntensity=Zn?1.7:0,yh=-100,Rn=!0};var Xf=[],qf=[],Df=[["#c5663d","#22354a","#512e22","#d6986f","#eddec0"],["#446782","#c2a178","#c79153","#efb893","#f1e5d4"],["#e7dcc7","#496977","#432a24","#b9734c","#7c4934"],["#456558","#263243","#986033","#eab38a","#dbc9b9"],["#f0b551","#31415f","#372a28","#be8159","#f6f0de"],["#914454","#765449","#252329","#d79769","#272b30"]],Uo=[new fn(1,10,8),new ye(.84,1,1,8),new Xn(1,.071,6,24),Pi].map(i=>{let t=new ms(i,new tn,1700);return t.count=0,t.frustumCulled=!1,t.receiveShadow=!0,t.instanceMatrix.setUsage(Xc),sn.add(t),t}),Ps=new Ye,gh=new Map,_h=new F,Uf=new xn;function No(i,t,e,n=null){let s=t==="server",r=n?.moving||Uo,o=t==="bike",a=t==="sit",l=t==="bench",[c,u,h,f,d]=s?["#fcf7e9","#25242a","#4b2d21","#e9aa7a","#241a17"]:Df[i%Df.length],g=s||a||o||l?1:.92+i%5*.032,x=new Ye,m=new he(new Oe(1.23,1.65),Ih);m.rotation.x=-Math.PI/2,(n?.scene||sn).add(m),n||qf.push(m);function p(A,S,C,U,E,M,N,W,G){let O=r[A],K=O.count++;Ps.position.set(C,U,E),Ps.scale.set(M,N,W),G?Ps.quaternion.copy(G):Ps.quaternion.identity(),Ps.updateMatrix(),Ps.matrix.premultiply(x.matrix),O.setMatrixAt(K,Ps.matrix),gh.has(S)||gh.set(S,new Ht(S)),O.setColorAt(K,gh.get(S))}function v(A,S,C,U,E,M,N,W){p(0,A,S,C,U,E,M,N,W)}function y(A,S,C,U,E=1){let[M,N,W]=S,[G,O,K]=C;_h.set(G-M,O-N,K-W);let $=_h.length();Uf.setFromUnitVectors(Lr,_h.normalize()),p(1,A,(M+G)/2,(N+O)/2,(W+K)/2,U,$,U*E,Uf)}function _(A,S){let C=A*6.4+(S<0?Math.PI:0);return[.127*S,.385+.17*Math.cos(C),.016+.17*Math.sin(C)]}(n?.actors||Xf).push(A=>{let S=i%2?1:-1,C=o?3.85:1.037+.061*(i%5),U=(i*27.6+C*A)%211,E=S>0?148-U:U-63,M=o?S*2.16:S*4.34,N=S>0?0:Math.PI;if(!e&&!o&&S>0&&i<10)for(let[St,Pt]of[[37.5,.41],[52.55,.17],[86,.12]])M-=Pt*(1-on.smoothstep(Math.abs(E-St),1.32,3.97));if(s?(M=e.x,E=-e.z,N=e.angle):e?[M,E,N]=e:i>=10&&(M=(i-10)*23-63,E=-181+Math.sin(A*.121+i)*6,N=Math.cos(A*.121+i)>0?Math.PI:0),o&&Math.abs(Me.position.z+E)<8){let St=S*Me.position.x;M-=S*1.27*on.smoothstep(St,1.23,2.15)*(1-on.smoothstep(Math.abs(Me.position.z+E),.8,8))}let W=n?0:!o&&Math.abs(Math.abs(E-135)-7.2)<1.71?.139:Math.abs(E-135)<5.5?.085:o?.013:E<-81?0:.065;x.position.set(M,W,-E);let G=x.position.distanceToSquared(Me.position);if(m.visible=!!n||G<1600,!n&&G>2025)return;m.position.set(M-.22,W+.018,-E-.19);let O=!!n||G<361,K=!o&&!a&&!l,$=s?e.stride:A*(Math.PI*C/.68)+i,ot=s&&!e.walking?0:K?.033*Math.cos(2*$):.003*Math.sin(A*3+i),Y=(A+i*2.31)%(6.6+i%4*.55),Z=a?on.smoothstep(Y,.85,2.35)*(1-on.smoothstep(Y,3.51,5.05)):0,Mt=a?on.smoothstep(Y,2.1,2.74)*(1-on.smoothstep(Y,3.08,3.72)):0,mt=(a||l?.551:o?.979:.928)+ot,yt=mt+(o?.412:.503),ht=o?.302:a?.095+.039*Z:l?-.049:.042;x.rotation.y=N,x.scale.setScalar(g),x.updateMatrix();let tt=i%3===1&&!o;v(u,0,mt,0,.176,.14,.124);let _t=Math.atan2(ht,yt-mt);v(c,0,(mt+yt)/2,ht/2,.191,tt?.409:.356,.142,vn(_t)),v(c,0,yt-.043,ht,.22,.124,.132,vn(_t)),tt&&v(c,0,mt+.04,0,.195,.191,.145),y(f,[0,yt,ht],[0,yt+.16,ht+.029],.068);let Et=yt+.224+Math.sin(A*2+i)*.005-.017*Z+.009*Mt,ut=ht+.052,Ut=Math.sin(A*.83+i)*.028*(1-Z);if(v(f,0,Et,ut,.099,.136,.112),v(h,0,Et+.062,ut-.026,.112,.103,.119),v(h,0,Et+.014,ut-.078,.098,.112,.073),i%3===1&&!o&&(v(h,0,Et+.062,ut-.143,.069,.064,.068),v(h,0,Et-.018,ut-.126,.079,.145,.05)),o&&(v("#ddaa47",0,Et+.112,ut,.136,.082,.167),p(3,Gt,0,Et+.077,ut+.123,.2,.018,.112)),O){v(f,Ut,Et-.009,ut+.106,.018,.026,.021),v("#9b5244",Ut,Et-.054,ut+.101,.027,.005,.006);for(let St of[-1,1])v(f,St*.101,Et,ut,.019,.032,.018),v("#372924",St*.039+Ut,Et+.017,ut+.102,.011,.008,.006),v(h,St*.039+Ut,Et+.04,ut+.098,.021,.005,.009);if(v(Bs,0,yt+.035,ht,.102,.028,.101),K&&!s&&i%2===0){v("#635042",0,yt-.184,ht-.184,.167,.222,.086);for(let St of[-1,1])y("#604b37",[St*.144,yt+.049,ht-.054],[St*.143,yt-.078,ht+.099],.022);for(let St of[-1,1])y("#604b37",[St*.143,yt-.078,ht+.099],[St*.131,yt-.29,ht+.084],.022)}}for(let St of[-1,1]){let Pt=$+(St===1?0:Math.PI),Wt=s&&!e.walking?0:Math.sin(Pt),at=o?_(A,St):a||l?[St*.128,.1,.494]:[St*.101,.1+(s&&!e.walking?0:.15*Math.max(0,Math.cos(Pt))),.331*Wt],lt=mt-at[1],P=at[2],pt=Math.hypot(lt,P),w=Math.sqrt(Math.max(3e-4,.452**2-pt**2/4)),D=[St*.111,mt-lt*.5+w*P/pt,P*.5+w*lt/pt];(a||l)&&(D=[St*.128,.536,.393]),y(u,[St*.092,mt,0],D,.109,.98),y(u,D,at,.078),v(u,...D,.084,.088,.085),v(d,at[0],at[1]-.037,at[2]+.051,.071,.058,.144),O&&v(ts,at[0],at[1]-.077,at[2]+.053,.073,.018,.145);let L=[St*.236,yt-.281,ht-.057-.136*Wt],k=[St*.213,mt-.031,.083-.279*Wt];if(o&&(L=[St*.258,1.194,.47],k=[St*.248,1.076,.628]),l&&(L=[St*.207,mt+.213,.102],k=[St*.119,.646,.391]),a&&(L=[St*.243,mt+.198,.127],k=[St*.161,.872+.011*Math.sin(A+i),.402+.024*Math.sin(A*.74+i)],St===1)){let T=i===20||i===22||i===27,b=T?0:-.51*Mt,V=Math.sin(Z*Math.PI),J=.129*(1-Z)+.015*Z,st=on.lerp(T?.873:.877,Et-(T?.052:.067),Z)+.059*V,it=on.lerp(.533,ut+(T?.147:.187),Z)-.042*V;if(L=[.276+.039*V,.811+.112*Z,.194+.036*Z],k=[J+(T?.074:.099),st-.009,it],T)for(let wt=-2;wt<=2;wt++){let bt=1-.155*Math.abs(wt);v(wt%2?"#ce7028":"#f3a744",J+.036*wt,st,it-.008*wt*wt,.038,.044*bt,.052*bt,vn(0,.32*wt))}else{let wt=vn(b),bt=Math.cos(b),At=Math.sin(b);p(1,"#fff5e8",J,st,it,.066,.097,.066,vn(b+Math.PI)),v("#582d1b",J,st+.049*bt,it+.049*At,.059,.003,.059,wt),v("#e4ad68",J,st+.052*bt,it+.052*At,.036,.002,.035,wt),p(2,Bs,J+.069,st,it,.037,.037,.069,wt),p(2,Bs,J,st+.05*bt,it+.05*At,.063,.063,.063,vn(b+Math.PI/2))}}l&&i%2===0&&(k=[St*.11,mt+.17,.346],St===1&&p(3,"#f4e6cf",0,mt+.194,.366,.306,.016,.203,vn(-.48))),K&&!s&&i%4===1&&St===1&&(L=[St*.232,mt+.231,.029],k=[St*.131,mt+.31,.267],p(3,zn,...k,.077,.139,.018,vn(-.44))),s&&(St===1&&(p(3,"#632936",0,mt-.045,.137,.361,.58,.061),p(3,"#622334",0,mt+.242,.144,.265,.29,.058,vn(.064)),p(3,"#d4af69",0,mt+.318,.186,.113,.032,.012),p(3,"#391e2a",0,yt+.05,.14,.154,.047,.034)),e.carrying&&St===e.side?(L=[St*.254,1.062,.117],k=[St*.245,1.054,.432]):e.walking||(L=[St*.242,1.114,-.01],k=[St*.166,.936,.198]));let B=tt||i%3===0;y(c,[St*.175,yt-.019,ht],L,.079),v(c,St*.177,yt-.036,ht,.081,.083,.088),y(B?c:f,L,k,.054),v(B?c:f,...L,.06,.06,.06),v(f,...k,.044,.064,.043)}if(o){for(let Pt of[-1,1]){let Wt=Pt*.562+.05;p(2,"#1c2026",0,.35,Wt,.325,.325,.325,vn(0,Math.PI/2));for(let at=0;at<6;at++){let lt=A*11+at*Math.PI/6,P=.32*Math.sin(lt),pt=.32*Math.cos(lt);y("#898e90",[0,.35+P,Wt+pt],[0,.35-P,Wt-pt],.004)}}let St="#de6227";for(let[Pt,Wt]of[[[0,.35,-.512],[0,.862,-.044]],[[0,.35,-.512],[0,.34,0]],[[0,.34,0],[0,.81,.501]],[[0,.34,0],[0,.892,-.044]],[[0,.35,.612],[0,1.08,.529]],[[0,.816,.5],[0,.862,-.044]]])y(St,Pt,Wt,.026);y(Gt,[-.289,1.077,.626],[.289,1.077,.626],.02),y(Gt,[0,1.077,.626],[0,1.077,.52],.022),y(Gt,_(A,-1),_(A,1),.018),v(Gt,0,.89,-.04,.115,.043,.151)}})}var Nl=document.createElement("canvas");Nl.width=Nl.height=64;var Ch=Nl.getContext("2d"),Rh=Ch.createRadialGradient(32,32,0,32,32,32);Rh.addColorStop(0,"#201511ad");Rh.addColorStop(1,"#20151100");Ch.fillStyle=Rh;Ch.fillRect(0,0,64,64);var Ih=new Nn({map:new yn(Nl),transparent:!0,depthWrite:!1});for(let i=0;i<17;i++)No(i,i==8||i==9?"bike":"walk");for(let[i,t,e]of Gf)No(i,"sit",[-7.54,t+e*.865,e>0?0:Math.PI]);for(let[i,t]of[[24,24],[25,102],[26,-32]])No(i,"bench",[-6.02,t,Math.PI/2]);var Li=new mr([[0,150],[0,133],[0,60],[0,-42],[0,-70],[-7,-83],[-48,-80],[-66,-88],[-71,-110],[-70,-142],[-46,-164],[-10,-182],[20,-202],[49,-207],[95,-216],[144,-214]].map(([i,t])=>new F(i,0,-t)));Li.arcLengthDivisions=1200;var $n=Math.floor(Li.getLength()),T_=0,Fl=1;Ot("cafe").onclick=()=>{let i=[[185.34,1.559,.073,-.27],[90.4,-1.45,.05,2.65],[64.21,-1.44,.078,2.3],[86,-1.554,-.201,2.57],[81,-.76,1.06,1.55]];zs(),Kn=!0;let t=T_++%i.length;Fl=[1,1.26,1.06,1.19,1][t],Me.zoom=Fl,Me.updateProjectionMatrix(),[ue,de,ve,Cn]=i[t],Pe=de,an=ve};var w_=0,E_=0,Kn=!1;Ot("details").onclick=()=>{zs(),Kn=!0;let i=[[77,-1.425,-.003,.84],[124,-1.25,-.066,1.1],[85,.162,-.49,0],[76,1.14,.085,-.41],[60,-1.14,.023,.8],[141,-1.295,.02,.68]];[ue,de,ve,Cn]=i[E_++%i.length]};Ot("next").onclick=()=>{zs(),Kn=!0;let i=[[85,-.93,.19],[85,1.25,.39],[112,.85,.26],[133,-.83,.25],[178,.61,.19]];[ue,de,ve]=i[w_++%i.length],Rn=!0};Ot("jump").onclick=()=>{zs(),ue=15,de=2.38,ve=.31,Rn=!0};var pe=null,Io=0,Ds=null,Yf=()=>!Kn&&!pe&&ue>=261&&ue<=295;function Zf(i=!1){let t=Li.getPointAt(ue/$n),e=Li.getTangentAt(ue/$n);t.add(new F(-e.z*Cn,0,e.x*Cn));let n=new F(-68,0,64.7);i&&(e.copy(n).sub(t).normalize(),Ds=Math.atan2(-e.x,-e.z)),Ie||(de=0,ve=.135);let s=new gr(t,t.clone().addScaledVector(e,Math.min(8,t.distanceTo(n)*.31)),new F(-68,0,74),n);pe={path:s,len:s.getLength(),distance:0},Cn=Io=0,Ot("front").textContent="\u041A \u043F\u0443\u0442\u0438"}function Jf(){pe=Ds=null,Io=0,Ot("front").textContent="\u041F\u0440\u044F\u043C\u043E"}function A_(i){let t=pe?pe.path:Li,e=pe?pe.distance/pe.len:ue/$n,n=t.getPointAt(e),s=t.getTangentAt(e),r=Math.atan2(-s.x,-s.z),o=Math.atan(wn*.42),a=pe?Math.atan2(n.x+68,n.z-57):r-o;(Ds===null||Kn)&&(Ds=a);let l=a-Ds,c=Math.atan2(Math.sin(l),Math.cos(l)),u=(pe?1.36:1.85)*i;return Ds+=Di(c*(1-Math.exp(-i*9)),-u,u),{p:n,f:s,heading:Kn?r:Ds}}function C_(i,t,e){if(Io=Yf()&&t>.38&&ze>.5?Io+i:0,Io>=.22&&Zf(),pe){let n=pe.len-pe.distance;return pe.distance=Math.min(pe.len,pe.distance+e),n<=e&&(ze=wn=0),Math.min(n,e)}return Cn=Di(Cn+wn*e*.42,-2.72,2.72),ue+=e,ue>=$n&&(ze=wn=0),e}function R_(i,t){ji.material.uniforms.seconds.value=i*.001;let e=ue/$n,{p:n,f:s,heading:r}=A_(t);Me.position.set(n.x-Cn*s.z,1.64+.0027*(Math.sin(Bl)+.25*Math.sin(Bl*2.7))*ze,n.z+Cn*s.x),Kn&&ue===303&&(Me.zoom=Me.aspect<1?Math.min(.94,Me.aspect*1.84):.72,Me.updateProjectionMatrix());let o=1-on.smoothstep(Math.abs(Pe),.12,.84),a=pe?.085+.121*Math.sin(Math.PI*pe.distance/pe.len):0,l=pe?0:-wn*.028*ze/9*o;if(Me.rotation.set(an+a*o,r+Pe,l,"YXZ"),ji.position.copy(Me.position),Math.abs(yh-ue)>14){yh=ue;let h=new F(73,Zn?45:121,59),f=new F().crossVectors(Lr,h).normalize(),d=new F().crossVectors(h,f).normalize(),g=104/kn.shadow.mapSize.x,x=kn.target.position.copy(n);for(let m of[f,d]){let p=x.dot(m);x.addScaledVector(m,Math.round(p/g)*g-p)}kn.position.copy(x).add(h),Qn.shadowMap.needsUpdate=!0}for(let h of Ff)h.visible=h.boundingSphere.center.distanceToSquared(Me.position)<(h.boundingSphere.radius+h.userData.range)**2;for(let h of Uo)h.count=0;for(let h of Xf)h(i/1e3);for(let h of Uo)h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0);let c=-n.z,u="";if(c>-3&&c<112&&Math.abs(Math.sin(Pe))>.4){let h=Math.sin(Pe)>0,f=c-(h?5.7+Cn:7.4-Cn)*Math.cos(Pe)/Math.abs(Math.sin(Pe));u=h?f<-3?"":f<32?"\u2116 4 \xB7 \u0414\u043E\u043C \u041F\u0440\u0443\u0448\u0438\u043D\u0441\u043A\u043E\u0439":f<50?"\u2116 6 \xB7 \u0414\u043E\u043C \u0413\u0443\u0440\u0432\u0438\u0447\u0430":f<68?"\u2116 8 \xB7 \u0414\u043E\u043C \u0428\u0443\u043B\u044C\u043C\u0430\u043D\u0430":f<80?"\u2116 10 \xB7 \u0414\u043E\u043C \u0412\u0435\u043D\u0434\u043E\u0440\u0444\u0430":f<89?"\u2116 12 \xB7 \u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0444\u0430\u0441\u0430\u0434":"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F":f<1?"":f<53?"\u2116 3 \xB7 \u0414\u043E\u043C \u0432\u0438\u0446\u0435-\u0433\u0443\u0431\u0435\u0440\u043D\u0430\u0442\u043E\u0440\u0430":f<94?"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F \xB7 \u0422\u0435\u0440\u0440\u0430\u0441\u044B":"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F"}Ot("portal").hidden=ue<261||ue>329,Ot("enter").hidden=ue<163||ue>209,Ot("meter").style.width=100*e+"%",Ot("place").textContent=pe?"\u041F\u043B\u043E\u0448\u0447\u0430 \u0421\u0432\u0430\u0431\u043E\u0434\u044B":c>126&&c<144?"\u041A\u0430\u043C\u0441\u0430\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F":c>-75?"\u0420\u044D\u0432\u0430\u043B\u044E\u0446\u044B\u0439\u043D\u0430\u044F":n.x>103?"\u041D\u044F\u043C\u0456\u0433\u0430":c<-165?"\u0412\u0435\u0440\u0445\u043D\u0456 \u0433\u043E\u0440\u0430\u0434":"\u041F\u043B\u043E\u0448\u0447\u0430 \u0421\u0432\u0430\u0431\u043E\u0434\u044B",Ot("note").textContent=Dl<6?"\u0424\u0430\u0441\u0430\u0434\u044B "+Dl+" / 6":pe?pe.distance===pe.len?"\u0423 \u0432\u0445\u043E\u0434\u0430 \xB7 \u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0421\u0432\u043E\u0431\u043E\u0434\u044B, 9":"\u041A \u043A\u043E\u0441\u0442\u0451\u043B\u0443 \xB7 "+Math.ceil(pe.len-pe.distance)+" \u043C":Yf()?"\u041A \u043A\u043E\u0441\u0442\u0451\u043B\u0443  \u2197  \u0420\u0443\u043B\u044C \u0432\u043F\u0440\u0430\u0432\u043E":Ot("portal").hidden?ue>=$n?"\u041D\u044F\u043C\u0456\u0433\u0430 \xB7 \u0424\u0438\u043D\u0438\u0448  \u21BB":ue<4?"\u0422\u044F\u043D\u0438 \u043A\u0440\u0443\u0436\u043E\u043A \u0432\u0432\u0435\u0440\u0445 \u0438 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B":ue>180&&ue<191?"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F, 2 \xB7 Le Gosse":u||(c>126?"\u041F\u0435\u0440\u0435\u043A\u0440\u0451\u0441\u0442\u043E\u043A \xB7 \u041A\u043E\u043C\u0441\u043E\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F":c>90?"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F":c>80?"\u2116 12 \xB7 \u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0444\u0430\u0441\u0430\u0434":c>68?"\u2116 10 \xB7 \u0414\u043E\u043C \u0412\u0435\u043D\u0434\u043E\u0440\u0444\u0430":c>50?"\u2116 8 \xB7 \u0414\u043E\u043C \u0428\u0443\u043B\u044C\u043C\u0430\u043D\u0430":c>32?"\u2116 6 \xB7 \u0414\u043E\u043C \u0413\u0443\u0440\u0432\u0438\u0447\u0430":c>0?"\u2116 3 \u0438 4 \xB7 \u0418\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0444\u0430\u0441\u0430\u0434\u044B":c>-72?"\u0412\u043F\u0435\u0440\u0435\u0434\u0438 \xB7 \u0413\u043E\u0441\u0442\u0438\u043D\u044B\u0439 \u0434\u0432\u043E\u0440":ue<295?"\u041A\u043E\u0441\u0442\u0451\u043B \u0414\u0435\u0432\u044B \u041C\u0430\u0440\u0438\u0438":c>-160?"\u041C\u0438\u043D\u0441\u043A\u0430\u044F \u0440\u0430\u0442\u0443\u0448\u0430":n.x<55?"\u0421\u0432\u044F\u0442\u043E-\u0414\u0443\u0445\u043E\u0432 \u0441\u043E\u0431\u043E\u0440":"\u041A \u041D\u0435\u043C\u0438\u0433\u0435"):"\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0421\u0432\u043E\u0431\u043E\u0434\u044B, 9"}var kl=Dr(!1);kl.repeat.set(1.6,82);var Ph=new Oe(6.6,1,1,440),I_=Ph.attributes.position;for(let i=0;i<=440;i++){let t=(232+($n-232)*i/440)/$n,e=Li.getPointAt(t),n=Li.getTangentAt(t);for(let s=0;s<2;s++){let r=(s-.5)*6.6;I_.setXYZ(2*i+s,e.x-r*n.z,-.025,e.z+r*n.x)}}Ph.computeVertexNormals();kl.colorSpace=Fe;kl.anisotropy=4;var $f=new he(Ph,new tn({map:kl,side:Be,color:15982532}));$f.receiveShadow=!0;sn.add($f);var Kf=new cr(128,{generateMipmaps:!0,minFilter:ii}),Il=new lr(.5,490,Kf);Il.position.set(-8.9,5,-72);var P_=()=>{let i=ji.position.clone(),t=[...Uo,...qf,Ls],e=t.map(n=>n.visible);Il.position.set(0,4,-72),ji.position.copy(Il.position),t.forEach(n=>n.visible=!1),Il.update(Qn,sn),t.forEach((n,s)=>n.visible=e[s]),Ls.material.envMap=Kf.texture,Ls.material.reflectivity=.58,Ls.material.combine=za,Ls.material.needsUpdate=!0,ji.position.copy(i)},Cn=0,ue=0,ze=0,wn=0,Nf=0,Bl=0,Rn=!0,de=0,ve=.135,Ie=null,Sn={},vh=Ot("hud"),De=vh.getContext("2d"),Ir,Qi;onresize=()=>{let i=innerWidth,t=innerHeight;Me.aspect=i/t,Me.fov=i<t?73:Math.max(46,Math.min(60,94/Me.aspect)),Me.updateProjectionMatrix(),Qn.setSize(i,t,!1),Ir=vh.width=i*1.5,Qi=vh.height=t*1.5,Rn=!0};onresize();function Vl(){Kn=!1,(Fl!==1||Me.zoom!==1)&&(Fl=Me.zoom=1,Me.updateProjectionMatrix())}function zs(){pn&&pn.leave(),Jf(),Pe=0,an=.135,bn(),Vl(),Cn=ue=ze=wn=Bl=de=0,ve=.135,Rn=!0}Ot("again").onclick=zs;Ot("front").onclick=()=>{pe&&(bn(),Jf(),Cn=ze=wn=0,Pe=0,an=.135),Vl(),de=0,ve=.135,Rn=!0};var pi=Ot("stick"),Qf=Ot("knob"),Mh=Ot("tether"),Di=on.clamp,He=null,Pr=0,Fo=0;function jf(i){if(!He||i&&i.pointerId!==He.id)return;let t=He.id;He=null,Pr=Fo=0,pi.classList.remove("moving"),Qf.style.transform="",Mh.style.transform="",pi.hasPointerCapture(t)&&pi.releasePointerCapture(t),Rn=!0}pi.onpointerdown=i=>{He||i.button!==0||(i.preventDefault(),pi.setPointerCapture(i.pointerId),He={id:i.pointerId,x:i.clientX,y:i.clientY,reach:Di(innerHeight*.12,66,98)},innerHeight<=500&&(He.reach=61),pi.classList.add("moving"))};pi.onpointermove=i=>{if(!He||i.pointerId!==He.id)return;let t=Di(i.clientX-He.x,-66,66),e=Di(He.y-i.clientY,pn?-He.reach:0,He.reach);Pr=Math.sign(e)*Math.max(0,Math.abs(e)-5)/(He.reach-5);let n=Math.max(0,Math.abs(t)-7)/59;Fo=Math.sign(t)*n*(.55+.45*n),Qf.style.transform="translate("+t+"px,"+-e+"px)";let s=Math.hypot(t,e);Mh.style.height=s+6+"px",Mh.style.transform="translate("+t/2+"px,"+(-e/2-s/2)+"px) rotate("+Math.atan2(t,e)+"rad)",Rn=!0};pi.onpointerup=pi.onpointercancel=pi.onlostpointercapture=jf;function bn(){jf(),Sn={},Ie=null}onkeydown=onkeyup=i=>{let t={KeyW:"Up",KeyS:"Down",KeyA:"Left",KeyD:"Right"}[i.code]||i.code.replace("Arrow","");if(!Ot("album").open){if(pn&&i.code==="Escape"&&i.type==="keydown"){pn.escape();return}i.code==="KeyR"&&i.type==="keydown"&&zs(),["Up","Down","Left","Right"].includes(t)&&(i.preventDefault(),document.body.classList.contains("quiet")||(Sn[t]=i.type==="keydown"?1:0))}};onblur=bn;addEventListener("resize",bn);document.addEventListener("visibilitychange",()=>{document.hidden&&(bn(),ze=wn=0)});Cr.onpointerdown=i=>{Ie||i.button!==0||(Cr.setPointerCapture(i.pointerId),Ie={id:i.pointerId,x:i.clientX,y:i.clientY,yaw:de,pitch:ve,moved:!1})};Cr.onpointerup=i=>{if(!(!Ie||Ie.id!==i.pointerId)&&!He&&!Ie.moved&&Math.hypot(Ie.x-i.clientX,Ie.y-i.clientY)<6){if(pn){pn.tap(i.clientX,i.clientY);return}if(!Ot("portal").hidden&&!document.body.classList.contains("quiet")){let e=new Ji;e.setFromCamera({x:i.clientX/innerWidth*2-1,y:1-i.clientY/innerHeight*2},Me);let n=e.ray.intersectPlane(new _n(new F(0,0,1),-57),new F);if(n&&Math.abs(n.x+68)<2.6&&n.y>-.5&&n.y<5){Ot("portal").click();return}}if(!Ot("enter").hidden&&!document.body.classList.contains("quiet")){let e=new Ji;e.setFromCamera({x:i.clientX/innerWidth*2-1,y:1-i.clientY/innerHeight*2},Me);let n=e.ray.intersectPlane(new _n(new F(1,0,0),-5.45),new F);if(n&&Math.abs(n.z+Do)<1.54&&n.y>0&&n.y<4.2){Ot("enter").click();return}}document.body.classList.toggle("quiet")&&(bn(),ze=wn=0)}};Cr.onlostpointercapture=i=>{Ie&&Ie.id===i.pointerId&&(Pe=de,an=ve,Ie=null)};Cr.onpointermove=i=>{if(!Ie||Ie.id!==i.pointerId)return;let t=i.clientX-Ie.x,e=i.clientY-Ie.y;!Ie.moved&&Math.hypot(t,e)<6||(Ie.moved=!0,de=Ie.yaw+t*3/innerWidth,ve=Di(Ie.pitch+e*2/innerHeight,-.8,pn&&pn===Po?1.55:1.2),Rn=!0)};function L_(){let i=Math.min(Ir,Qi*1.2);De.save(),De.translate(Ir/2+Math.sin(Pe)*i,Qi-Math.max(Qi*.145,Math.min(155*1.5,Qi*.25))),De.scale(i,i),De.rotate(pe?0:wn*.115);function t(e,n,...s){De.beginPath();for(let r of s)De.lineTo(...r);De.lineJoin=De.lineCap="round",De.strokeStyle=e,De.lineWidth=n,De.stroke()}for(let e of[-1,1]){t("#182729",.005,[0,.085],[e*.135,-.12],[e*.23,-.087]);let n=[[0,.015],[e*.12,.009],[e*.2,-.05],[e*.34,-.03]];t("#182729",.029,...n),t("#819299",.012,...n),t("#273332",.048,n[2],n[3]),t("#e49d56",.009,[e*.214,-.049],[e*.224,-.047])}t("#1e3034",.044,[0,0],[0,.22]),De.fillStyle="#14232a",De.fillRect(-.05,-.039,.1,.086),De.fillStyle="#d2ebad",De.fillRect(-.041,-.03,.082,.064),De.fillStyle="#172929",De.font="bold 0.04px monospace",De.textAlign="center",De.fillText(Math.round(ze*3.6),0,.017),De.restore()}var Pl=null,pn=null,Po=null;function Mn(i,t){let e=Ot(i);e.addEventListener("touchend",s=>s.preventDefault(),{passive:!1});let n=null;e.onpointerdown=s=>{s.pointerType==="touch"&&(n=s.pointerId)},e.onpointercancel=()=>{n=null},e.onpointerup=s=>{s.pointerId===n&&(n=null,e.contains(document.elementFromPoint(s.clientX,s.clientY))&&t())},e.onclick=t}Mn("mary",()=>{zs(),Kn=!0,ue=303;let i=Li.getPointAt(ue/$n),t=Li.getTangentAt(ue/$n);Pe=de=Math.atan2(i.x+68,i.z-55)-Math.atan2(-t.x,-t.z),ve=an=.352});Mn("portal",()=>{Po||(Po=D_()),Po.enter()});var Fs=[...Ot("album").querySelectorAll("img")],Us=0;function Lh(i){Us=(i+Fs.length)%Fs.length,Fs.forEach((e,n)=>e.hidden=n!==Us),Ot("label").textContent=Fs[Us].alt+"   \xB7   "+(Us+1)+" / 3";let t="https://commons.wikimedia.org/wiki/File:Jezuici_w_Mi\u0144sku_wn\u0119trze"+["","_o\u0142tarz","_kopula"][Us]+".jpg";Ot("credit").innerHTML='<a href="'+t+'" target="_blank" rel="noopener">Konarski</a> \xB7 <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a><br>\u0412 3D \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u044B \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u044B \u0444\u043E\u0442\u043E'}Mn("prevPic",()=>Lh(Us-1));Mn("nextPic",()=>Lh(Us+1));Mn("closeAlbum",()=>Ot("album").close());function D_(){let i=new ps,t=new qe(63,1,.042,80);U_(i);let e,n,s,r,o,a,l,c;function u(p,v,y,_,A){bn(),e=v,n=y,s=l=c=0,r=!1,o=p,Pe=de=_,ve=an=A,Ot("caption").textContent=p,Ot("sit").textContent="\u0421\u0435\u0441\u0442\u044C \u043D\u0430 \u0441\u043A\u0430\u043C\u044C\u044E",Ot("stick").hidden=!1}function h(){a=[de,ve],pn=Po,document.body.className="inside church",ze=wn=0,De.clearRect(0,0,Ir,Qi),u("\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u043D\u0435\u0444",0,11.58,0,.207)}function f(){bn(),pn=null,document.body.className="",Ot("stick").hidden=!1,[Pe,an]=[de,ve]=a,Rn=!0}Mn("exitChurch",f),Mn("altarView",()=>u("\u0410\u043B\u0442\u0430\u0440\u044C",-.55,-6.24,-.045,.334)),Mn("vaultView",()=>u("\u0421\u0432\u043E\u0434\u044B",0,2.62,0,1.363)),Mn("pipes",()=>u("\u041E\u0440\u0433\u0430\u043D",-2.85,-3.38,Math.PI+.199,.393)),Mn("photos",()=>{bn(),Lh(o==="\u0410\u043B\u0442\u0430\u0440\u044C"?1:o==="\u0421\u0432\u043E\u0434\u044B"?2:0),Ot("album").showModal()});function d(p,v){if(r){u("\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u043D\u0435\u0444",Math.sign(e)*.84,n,0,.172);return}let y=p<0?-1:1,_=Di(Math.round((v+4.9)/1.42),0,9);u("\u041D\u0430 \u0441\u043A\u0430\u043C\u044C\u0435",y*2.21,-4.9+_*1.42-.16,y*.169,.158),r=!0,Ot("sit").textContent="\u0412\u0441\u0442\u0430\u0442\u044C",Ot("stick").hidden=!0}Mn("sit",()=>d(e,n));function g(p,v){let y=new Ji;y.setFromCamera({x:p/innerWidth*2-1,y:1-v/innerHeight*2},t);let _=y.ray.intersectPlane(new _n(Lr,-.57),new F);if(document.body.classList.contains("quiet")){document.body.classList.remove("quiet");return}_&&Math.abs(_.x)>1.22&&Math.abs(_.x)<4.39&&_.z>-5.54&&_.z<8.6?d(_.x,_.z):_&&_.z>13.8&&Math.abs(_.x)<1.62?f():(bn(),document.body.classList.add("quiet"))}function x(p,v){let y=Math.abs(p);return!(y>8.49||v<-9.44||v>13.56||y>1.08&&y<4.56&&v>-5.58&&v<8.63||y>4.25&&y<5.95&&Math.abs(v-6*Math.round(v/6))<1.09)}function m(p,v){if((t.aspect!==Me.aspect||t.fov===63)&&(t.aspect=Me.aspect,t.fov=Me.aspect<1?83:68,t.updateProjectionMatrix()),!r&&!Ot("album").open){let y=He?Fo:(Sn.Right||0)-(Sn.Left||0),_=He?Pr:(Sn.Up||0)-(Sn.Down||0),A=3.26/Math.max(1,Math.hypot(y,_)),S=Math.sin(de),C=Math.cos(de),U=1-Math.exp(-15*v);l+=(A*(y*C-_*S)-l)*U,c+=(A*(-y*S-_*C)-c)*U,x(e+l*v,n)&&(e+=l*v),x(e,n+c*v)&&(n+=c*v),s+=Math.hypot(l,c)*v*3.7,(y||_)&&(Ot("caption").textContent=o=n<-6?"\u0423 \u0430\u043B\u0442\u0430\u0440\u044F":Math.abs(e)>5?"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043D\u0435\u0444":"\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u043D\u0435\u0444")}t.position.set(e,r?1.16:1.59+.009*Math.sin(s),n),t.rotation.set(ve,de,0,"YXZ"),t.updateMatrixWorld(),Qn.render(i,t)}return{enter:h,leave:f,draw:m,tap:g,escape(){r?d():f()}}}function U_(i){let t=[],e=[],n=[],{shape:s,B:r,O:o,C:a,segment:l,shade:c,paint:u,panel:h}=td(i,t,e,n),f="#fff5e1",d="#e4d3bf",g="#e9b7a7",x="#f8e6d6",m="#d69b41",p="#985f29",v="#fff5d9",y="#824322",_="#4c2519",A="#332625",S=Math.PI,C=[-1,1],U=new Ht(1.85,1.68,1.54),E=(w,D)=>{let L=new he(w,D);return i.add(L),L},M=Fs.map(w=>{let D=new Qe(w);return D.colorSpace=Fe,D.anisotropy=4,w.complete?D.needsUpdate=!0:w.addEventListener("load",()=>D.needsUpdate=!0,{once:!0}),D});function N(w,D,L,k,B){let T=M[w].clone();return T.offset.set(D,1-L-B),T.repeat.set(k,B),Fs[w].complete||Fs[w].addEventListener("load",()=>T.needsUpdate=!0,{once:!0}),T}function W(w,D,L,k,B,T,b=!1){s(new Xn(k,B,7,32,S),T,w,D,L,1,1,1,0,b?S/2:0)}function G(w,D,L,k,B){for(let[T,b,V,J]of[[0,0,.26,d],[.17,.12,.11,f],[.28,.18,.061,m],[.47,.28,.28,f],[.68,.44,.143,x],[.81,.54,.099,f]])r(J,w,D+T,L,k+b,V,B+b)}let O=81,K=()=>(O=O*16807%2147483647,O/2147483647),$=u(1024,2048,(w,D,L)=>{w.fillStyle="#968474",w.fillRect(0,0,D,L);for(let B=0;B<32;B++)for(let T=0;T<64;T++)w.fillStyle="hsl(32,32%,"+(71+K()*7)+"%)",w.fillRect(B*32,T*32,31.4,31.4);for(let B=0;B<68e3;B++)w.fillStyle=K()>.5?"#53362a21":"#fff5da51",w.fillRect(D*K(),L*K(),K()*3,1+K()*1.6);for(let B of C)for(let T of[1.18,4.66,8.52]){let b=D/2+B*T*D/18;w.fillStyle="#52463b",w.fillRect(b-6,0,12,L),w.fillStyle="#eedab6",w.fillRect(b-1,0,2,L)}let k=w.createLinearGradient(0,0,D,0);for(let[B,T]of[[0,"#2b191290"],[.16,"#46372712"],[.25,"#311c1460"],[.5,"#fff3d329"],[.75,"#311c145a"],[1,"#3125197a"]])k.addColorStop(B,T);w.fillStyle=k,w.fillRect(0,0,D,L);for(let B=0;B<5;B++){w.save(),w.translate(335,323+346*B),w.transform(1,-.33,0,1,0,0);let T=w.createLinearGradient(-260,0,340,0);T.addColorStop(0,"#fffcdf14"),T.addColorStop(.52,"#fffad5b0"),T.addColorStop(1,"#fff4c400"),w.fillStyle=T;for(let b=0;b<4;b++)for(let V=0;V<4;V++)w.fillRect(-252+V*150,b*36,146,33);w.restore()}});h($,0,0,-2,18,32,0,-S/2),r(g,0,7.7,-18,18,15.4,.35),r(x,0,7.7,14,18,15.4,.36),r(f,0,11,-16,18,.38,4);for(let w of C)r(x,w*7,9.52,-2,4,2.6,32);let ot=N(2,.031,.03,.944,.86),Y=[N(1,.324,.302,.434,.157),N(1,.238,.03,.583,.223),ot,N(0,.304,.002,.429,.124),N(0,.315,.43,.413,.092)];for(let w of[-12,-6,0,6,12]){let D=new Oe(1,1,48,24),L=D.attributes.position;for(let k=0;k<L.count;k++){let B=L.getX(k)*S,T=6*L.getY(k),b=5.1*Math.sin(B),V=w===0?Math.max(0,1-(b*b+T*T)/8.94)**2:0;L.setXYZ(k,b,10.48+4.05*Math.cos(B)+1.92*V,w+T),w===0&&D.attributes.uv.setX(k,Di(.5+b/8.34,.006,.994))}D.computeVertexNormals(),E(D,new Nn({map:Y[w/6+2],side:Be,color:w===0?new Ht(1.14,1.14,1.1):new Ht(2.9,2.85,2.73)}));for(let k of[4.98,5.11])s(new Xn(k,.133,8,40,S),k>5?m:f,0,10.48,w-3,1,.802,1)}for(let w of[-15,13.77])r(x,0,12.59,w,10.28,4.1,.26);function Z(w,D,L,k,B,T){let b=!!T;function V(J,st,it,wt,bt,At){b?r(J,w-T*wt,it,L+st,.094,At,bt):r(J,w+st,it,L+wt,bt,At,.094)}V(v,0,D+B/2,.05,k,B),s(new ye(k/2,k/2,.095,32),v,w-(T||0)*.05,D+B,L+(T?0:.05),1,1,1,S/2,T?S/2:0),W(w,D+B,L,k/2+.07,.145,f,b);for(let J=-3;J<=3;J++){let st=k*J/6,it=B+Math.sqrt(Math.max(0,k*k/4-st*st));V(A,st,D+it/2,.126,J%3?.025:.069,it)}for(let J=0;J<=4;J++)V(A,0,D+B*J/4,.131,k,.052);V(f,0,D,.17,k+.48,.18)}function Mt(w,D,L){for(let k=-3;k<=3;k++){let B=k*.155;o(k%2?m:p,w+B,D,L,.093,.26,.122,0,0,-k*.16),o(m,w+B,D+.213,L+.062,.072,.078,.074)}}for(let w of C){r(g,w*9,4.4,-2,.26,8.9,32),r(d,w*7,8.4,-2,4,.52,32),r(d,w*5.23,9.43,-2,.49,3.4,32),G(w*5.1,7.46,-2,.77,31.69),r("#a98c71",w*8.78,.5,-2,.21,1,32);for(let D of[-12,-6,0,6,12]){let L=5.11*w;r(x,L,3.9,D,1.32,7.8,1.47),c(L,D,3.59,3.63);for(let k of[-.48,.48])r(f,w*4.41,3.97,D+k,.22,6.62,.22),r(m,w*4.29,7.08,D+k,.18,.4,.34);r(g,w*4.41,3.82,D,.12,5.6,.66),r(f,w*4.39,3.82,D,.17,5.46,.56),r(g,w*4.348,3.82,D,.12,5.31,.51),G(L,7.37,D,1.53,1.8),r(d,L,.32,D,1.62,.64,1.74);for(let k of C){Mt(L,7.04,D+k*.77);for(let B=-2;B<=2;B++)o(m,w*4.26,7.1,D+B*.197,.103,.24,.119,B*.24)}r(x,w*8.7,4,D,.47,8.02,1.42),r(g,w*8.41,3.6,D,.114,5.86,.89);for(let k of[-1,1])o(v,w*4.03,2.91,D+k*.158,.074,.159,.074);l(m,w*4.28,2.48,D,w*4.04,2.79,D,.048)}for(let D of[-15,-9,-3,3,9]){let L=new Oe(1,1,32,1),k=L.attributes.position;for(let B=0;B<k.count;B++){let T=2*k.getX(B);k.setXYZ(B,w*4.56,k.getY(B)>0?7.63:4.77+2.36*Math.sqrt(1-T*T),D+2.36*T)}L.computeVertexNormals(),E(L,new tn({color:g,side:Be}));for(let[B,T,b]of[[2.31,.19,f],[2.54,.063,d],[2.64,.073,f]])W(w*4.57,4.77,D,B,T,b,!0);for(let B of C)r(f,w*4.78,2.43,D+B*2.28,.72,4.9,.22);Z(8.81*w,4.69,D,3.22,1.4,w),Z(4.92*w,8.55,D,2.51,1.13,w);for(let B=-8;B<=8;B++)r(A,w*4.51,8.59,D+B*.29,.045,.58,.038);r(A,w*4.51,8.9,D,.058,.053,5.03),r(_,w*8.77,1.34,D,.18,2.68,1.83);for(let B of C)r(y,w*8.59,1.33,D+B*.435,.19,2.39,.74);W(w*8.65,2.36,D,.96,.132,_,!0)}}for(let w of C)for(let D=0;D<10;D++){let L=-4.9+D*1.42,k=w*2.817;c(k,L,4.65,1.86),r(y,k,.478,L,3.012,.105,.43),r(_,k,.708,L+.229,2.94,.57,.092,.143),r(y,k,.996,L+.269,3.011,.074,.137),r("#ad632e",k,1.026,L+.27,3.02,.032,.138),r(y,k,.163,L+.559,2.98,.077,.177);for(let B=-2;B<=2;B++){let T=k+B*.55;r("#673620",T,.726,L+.306,.488,.378,.035,.143),r(_,T,.726,L+.329,.409,.292,.032,.143)}r(p,k,.945,L+.316,2.873,.016,.045),r(y,k,.636,L+.391,2.622,.05,.161);for(let B=0;B<(D%3===2?2:1);B++){let T=k+w*(B*.57-.383),b=D%2?"#56202c":"#213a37";r(b,T,.781,L+.374,.178,.258,.034,.191),r("#e9d9ad",T,.778,L+.404,.171,.249,.022,.191),r(b,T,.78,L+.424,.177,.256,.018,.191),r(m,T,.804,L+.445,.01,.076,.01,.191),r(m,T,.815,L+.446,.046,.009,.01)}for(let B of C){let T=k+B*1.42;r(_,T,.227,L,.154,.45,.53),r(y,T,.093,L+.066,.198,.166,.84),r(y,T,.69,L+.09,.15,.59,.356,.29),o(y,T,.876,L+.192,.092,.178,.176),o(_,T,.596,L-.098,.099,.113,.143),o(p,T,.882,L+.199,.101,.079,.078)}}for(let w=0;w<5;w++)r(d,0,.09+w*.151,-14.12-w*.236,12,.18,8.12-w*.472),r("#95332e",0,.104+w*.151,-14.09-w*.236,2.61,.182,8.21-w*.472);for(let w of C){for(let L=0;L<2;L++){let k=w*(2.18+L*1.48),B=-16.81+L*1.44;r(x,k,1.55,B,1.34,1.64,1.38),a("#c9b3a1",k,5.42,B,.461,6.52);for(let T of[2.34,2.5,8.21,8.43])a(m,k,T,B,.56,.13);Mt(k,8.66,B+.302),G(k,9.05,B,1.38,1.44)}let D=2.91*w;r(f,D,1.76,-15.29,1.47,1.99,1.28),s(new ye(.269,.496,1.78,11),"#503329",D,3.66,-15.21,1,1,1),o("#81553b",D,4.656,-15.159,.173,.237,.167),o("#39281f",D,4.741,-15.219,.192,.206,.196),o("#81553b",D-w*.036,4.639,-14.995,.035,.064,.042),o("#4c2f20",D,4.498,-15.042,.121,.108,.078);for(let L of C)o("#31211b",D+L*.072-w*.036,4.682,-15.004,.033,.012,.021);for(let L=0;L<9;L++)o("#593b29",D+.159*Math.cos(L*.77),4.754+.03*Math.cos(L*3),-15.2+.164*Math.sin(L*.77),.056,.084,.054);for(let L=0;L<5;L++)l("#865637",D-.282+L*.04,4.36-L*.086,-14.981,D+.302,3.934-L*.078,-15.042,.02);for(let L=-3;L<=3;L++){let k=L*.35;l(L%2?"#734529":"#3d2820",D+.49*Math.sin(k),2.867,-15.21+.498*Math.cos(k),D+.33*Math.sin(k+.21),3.874,-15.21+.35*Math.cos(k+.21),.041)}w===1?(l(p,D+.44,2.82,-14.976,D+.44,4.86,-14.976,.028),o(m,D+.44,4.94,-14.976,.063,.085,.063)):(r("#412419",D-.24,4.06,-14.79,.317,.441,.105,0,0,-.17),r(m,D-.24,4.06,-14.718,.179,.022,.025,0,0,-.17)),o("#58332a",D,4.28,-15.21,.39,.221,.32),l("#412823",D+.288,4.23,-15.18,D+.349,3.89,-14.89,.12),l("#59372b",D+.349,3.89,-14.89,D+.094,4.04,-14.75,.095),o("#926449",D+.088,4.025,-14.76,.09,.099,.085);for(let L=-2;L<=2;L++)l("#5d3d2c",D+.138*L,2.85,-14.871,D+.067*L,3.79,-14.928,.049);r("#45291e",D,2.82,-15.21,1.01,.14,.89),l("#503329",D-.23,4.32,-15.17,D+.19,3.89,-14.97,.136)}Z(0,8.11,-14.76,2.08,2.06,0);let mt=N(1,.496,.714,.126,.205);h(mt,0,5.66,-16.43,2.74,5.13,0,0,!0).material.color.setRGB(3.65,3.45,3.14);for(let w of C)r(m,w*1.413,5.67,-16.45,.11,5.39,.19);for(let w of[3.04,8.28])r(m,0,w,-16.45,2.92,.15,.19);W(0,8.28,-16.45,1.4,.091,m),r(f,0,1.84,-15.47,4.62,1.96,1.144),G(0,2.45,-15.47,4.81,1.27),r(p,0,2.17,-14.84,1.09,1.84,.39),r("#8e2321",0,2.25,-14.6,.77,1.31,.14),r(f,0,1.25,-12.83,3,.98,1.01),r(m,0,1.68,-12.83,3.31,.094,1.14),r("#fffef5",0,1.78,-12.83,3.48,.124,1.25);for(let[w,D,L,k]of[[0,1.24,.087,.694],[0,1.37,.439,.079]])r(m,w,D,-12.29,L,k,.094);for(let w of C)for(let D=0;D<4;D++){let L=w*(1.96+D*.36);a(m,L,1.45,-12.62,.036,1.33),a(f,L,2.26,-12.62,.06,.4),o(v,L,2.53,-12.62,.04,.091,.039)}let yt=u(2048,112,(w,D,L)=>{let k=w.createLinearGradient(0,0,0,L);for(let[B,T]of[[0,"#72533d"],[.12,"#ead9ba"],[.5,"#fff0d6"],[.91,"#cfb392"],[1,"#533e2e"]])k.addColorStop(B,T);w.fillStyle=k,w.fillRect(0,0,D,L),w.fillStyle="#533529",w.textAlign="center",w.font="55px Georgia,serif",w.fillText("NON NOBIS DOMINE NON NOBIS SED NOMINI TUO DA GLORIAM",1024,75,1970)});function ht(w,D){let L=new Oe(1,1,72,1),k=L.attributes.position;for(let B=0;B<k.count;B++){let T=S*(.5-k.getX(B)),b=4.72+k.getY(B)*.637;k.setXYZ(B,b*Math.cos(T),10.47+.802*b*Math.sin(T),w)}L.computeVertexNormals(),E(L,new tn({map:D,side:Be}))}ht(-8.91,yt);let tt=u(1024,128,(w,D,L)=>{w.fillStyle="#ae6751",w.fillRect(0,0,D,L);for(let k of[6,121])w.fillStyle="#fbe4ba",w.fillRect(0,k,D,5);for(let k=0;k<16;k++){w.save(),w.translate(k*64+32,64),w.strokeStyle="#efd4ad",w.lineWidth=5,w.stroke(new Path2D("M-32 0L0 -38 32 0 0 38Z"));for(let B=0;B<4;B++)w.rotate(S/2),w.fillStyle="#ffecbe",w.beginPath(),w.ellipse(0,11,4,9,0,0,2*S),w.fill();w.restore()}});for(let w of[-3,3,9])ht(w+.12,tt),ht(w-.12,tt);let _t=u(160,1024,(w,D,L)=>{w.fillStyle="#eec4ad",w.fillRect(0,0,D,L),w.strokeStyle="#bf855f",w.lineWidth=4,w.strokeRect(9,8,D-18,L-16);for(let k of[0,1]){w.save(),k&&(w.translate(160,1024),w.rotate(S));for(let B of C){w.save(),w.translate(80,27),w.scale(B,1),w.strokeStyle="#fff0cd",w.lineWidth=6,w.stroke(new Path2D("M0 158 Q0 81 33 76 C83 67 36 13 25 42 Q23 58 41 54 M0 0 Q21 24 0 44"));for(let T=0;T<7;T++)w.fillStyle=T%2?"#c48454":"#fae7c4",w.beginPath(),w.ellipse(16,139+T*33,9,21,.77,0,2*S),w.fill();w.restore()}w.restore()}});for(let w of C){for(let D of[-12,-6,0,6,12]){h(_t,4.274*w,3.88,D,.499,5.24,-w*S/2),r(m,w*4.257,2.49,D,.098,.417,.198);for(let L of C)l(p,w*4.27,2.43,D,w*4.04,2.7,D+L*.158,.029),a(m,w*4.03,2.771,D+L*.158,.108,.051)}for(let D of[-9,-3,3,9]){for(let L of C){let k=D+L*1.71;if(D===-9&&L===1){r(p,w*8.728,2.51,k,.17,1.66,.961),r(m,w*8.624,2.51,k,.063,1.59,.882),r(f,w*8.588,2.51,k,.041,1.52,.804);let B=N(1,L*w>0?.366:.691,.812,.063,.139);h(B,8.552*w,2.51,k,.729,1.442,-w*S/2,0,!0).material.color.setRGB(2.2,2.03,1.74)}else if(L*w>0){let B=D===3?m:_;r(B,w*8.692,2.618,k,.108,1.035,.099),r(B,w*8.686,2.84,k,.123,.096,.731),o(m,w*8.598,2.84,k,.047,.113,.113)}else r(d,8.7*w,2.65,k,.196,1.86,.927),r(x,8.572*w,2.65,k,.098,1.72,.831),h(_t,8.494*w,2.65,k,.627,1.61,-w*S/2);for(let B of[.88,1.84])r("#542d21",w*8.477,B,D+L*.438,.073,.838,.53),r("#924628",w*8.42,B,D+L*.438,.05,.693,.433);o(m,8.337*w,1.34,D+L*.16,.068,.075,.067)}for(let L=-4;L<=4;L++){let k=D+L*.581;s(new Xn(.157,.018,4,12),A,w*4.5,8.59,k,1.46,1.29,1,0,S/2)}}}for(let w of C){for(let D=0;D<3;D++){let L=w*(1.42+D*.078);r(D===1?p:m,L,5.632,-16.32,.066,5.483,.133)}for(let D of[3.12,8.16])for(let L=0;L<4;L++)o(m,w*(1.51+L*.084),D,-16.145,.072,.21,.077,0,0,w*.63);for(let D=0;D<2;D++){let L=w*(2.18+D*1.48),k=-16.81+D*1.44;for(let B of[2.69,8.04])for(let T=0;T<3;T++)a(T===1?f:m,L,B+T*.053,k,.48+T*.018,.041);for(let B=0;B<9;B++){let T=S*(B-4)/9;o(m,L+.52*Math.sin(T),8.57,k+.52*Math.cos(T),.104,.211,.101,0,T,.34)}}r(d,w*2.92,1.67,-14.624,1.214,1.682,.122),r(g,w*2.92,1.67,-14.546,1.056,1.567,.07),r(f,w*2.92,1.67,-14.493,.974,1.45,.054),o(m,w*2.92,1.89,-14.39,.298,.32,.089);for(let D=0;D<10;D++)o(p,w*2.92+.23*Math.sin(D*.628),1.89+.23*Math.cos(D*.628),-14.32,.04,.074,.026,0,0,-D*.628);r(m,w*1.123,1.239,-12.294,.23,.813,.12);for(let D=-1;D<2;D++)r(p,w*1.123+D*.058,1.239,-12.201,.027,.717,.032)}for(let w=0;w<30;w++){let D=w*2*S/30,L=w%2?.36:.51;l(m,.158*Math.cos(D),8.753+.158*Math.sin(D),-16.028,L*Math.cos(D),8.753+L*Math.sin(D),-16.026,.017)}o(p,0,8.753,-16.015,.265,.265,.091),o(v,0,8.753,-15.96,.201,.201,.08);let Et=u(768,384,(w,D,L)=>{w.fillStyle="#782432",w.fillRect(0,0,D,L);for(let k=0;k<D;k+=48)for(let B=0;B<L;B+=48){w.save(),w.translate(k,B);for(let T=0;T<4;T++)w.rotate(S/2),w.fillStyle="#963948",w.beginPath(),w.ellipse(0,13,4,9,.41,0,2*S),w.fill();w.restore()}w.strokeStyle="#e4b764",w.lineWidth=7,w.strokeRect(10,10,D-20,L-20),w.lineWidth=3,w.strokeRect(26,26,D-52,L-52);for(let k=0;k<36;k++){let B=2*S*k/36,T=k%2?107:141;w.beginPath(),w.moveTo(384+71*Math.cos(B),192+71*Math.sin(B)),w.lineTo(384+T*Math.cos(B),192+T*Math.sin(B)),w.stroke()}for(let k of[110,658]){w.lineWidth=4,w.beginPath(),w.arc(k,192,46,0,S*2),w.stroke();for(let B=0;B<8;B++)w.fillStyle="#eac379",w.beginPath(),w.ellipse(k+21*Math.sin(B*S/4),192+21*Math.cos(B*S/4),6,15,-B*S/4,0,2*S),w.fill()}});h(Et,0,1.23,-12.302,1.81,.781);for(let w=-22;w<=22;w++)r(m,w*.074,1.636,-12.172,.032,.112,.023);for(let w of[1.4,2.84,2.93])r(m,0,w,-14.487,1.28,.072,.212);r(m,0,2.25,-14.473,.041,.514,.069),r(m,0,2.32,-14.475,.315,.056,.071);for(let w of C)for(let D=0;D<4;D++){let L=w*(1.96+D*.36);a(p,L,.854,-12.62,.162,.16),a(m,L,1.994,-12.62,.126,.062);for(let k of[1.03,1.74])o(m,L,k,-12.62,.079,.102,.079)}for(let w of C){let D=2.098*w,L=-11.48;c(D,L,1.48,1.31,.791),a(p,D,.901,L,.247,.091),s(new ye(.259,.114,.52,18),m,D,1.183,L,1,1,1),a(p,D,1.462,L,.291,.083);for(let k=0;k<27;k++){let B=k*2.4,T=.12+.48*Math.sqrt(k/27),b=D+T*Math.sin(B),V=L+T*Math.cos(B),J=1.97-T*.72+K()*.181;l("#4b5b38",D,1.352,L,b,J,V,.013),o(k%2?"#61723c":"#34452f",b,J-.137,V,.059,.189,.042,.54,B,-.81);let st=k%5===0?"#ac3641":k%3?"#fff3d7":"#e5bc9e";o(st,b,J,V,.092,.071,.091),o(f,b+.04,J+.033,V+.034,.059,.051,.049)}}r(_,0,1.91,13.65,3.54,3.91,.26);for(let w of[-1,1])for(let D of[1.01,2.79])r(y,.86*w,D,13.42,1.58,1.58,.23);r(x,0,4.56,12.39,9.55,1.37,3.31),G(0,4.39,12.37,9.74,3.35);for(let w=-4;w<=4;w++){let D=w*1,L=11.58+Math.abs(w)%2*.529,k=[6.69,5.48,4.29,3.29,5.19][Math.abs(w)];r(_,D,5.39+k/2,L,1.06,k,.92);for(let B=-2;B<=2;B++){let T=k-.28-Math.abs(B)*.17,b=D+B*.184;a("#bcbaba",b,5.42+T/2,L-.49,.089,T),r("#e8e6e0",b-.037,5.42+T/2,L-.572,.011,T,.013),r(A,b,6.16+.047*B*B,L-.575,.106,.125,.025),a(p,b,5.398+T,L-.49,.092,.12),a(m,D+B*.184,6.03+.047*B*B,L-.49,.096,.109)}for(let B of[5.46,5.39+k])r(f,D,B,L-.38,1.14,.205,1.03),r(m,D,B-.141,L-.38,1.11,.076,1);Mt(D,4.26,10.71),Mt(D,4.99+k,L-.63)}let ut=u(128,128,w=>{let D=w.createRadialGradient(64,64,0,64,64,64);D.addColorStop(0,"#fff8cb"),D.addColorStop(.144,"#ffd1728c"),D.addColorStop(1,"#e6992200"),w.fillStyle=D,w.fillRect(0,0,128,128)}),Ut=[];for(let w of[-9,0,6.47]){a(p,0,11.026,w,.026,10.63);for(let L of[5.52,5.93,6.31,6.69])o(m,0,L,w,.213,.283,.213);for(let L=0;L<2;L++)s(new Xn(.41+L*.174,.031,5,24),m,0,6.51-L*.612,w,1,1,1,S/2);for(let L=0;L<12;L++){let k=L*S/6,B=L%2?.69:1.02,T=Math.cos(k)*B,b=Math.sin(k)*B,V=L%2?6.39:5.79;l(p,0,V+.23,w,T*.66,V-.24,w+b*.66,.044),l(m,T*.66,V-.24,w+b*.66,T,V,w+b,.041),a(m,T,V+.049,w+b,.12,.079),a(f,T,V+.18,w+b,.044,.202),o(v,T,V+.359,w+b,.081,.148,.081),o(m,T*.66,V-.384,w+b*.66,.061,.142,.061);for(let J=1;J<=8;J++){let st=J/9;s(new fn(.037,4,2),J%4?m:v,T*st,V+.22+(1-st)*1.22-.45*Math.sin(st*S),w+b*st,1,1.35,1)}o(f,T*.66,V-.574,w+b*.66,.044,.094,.044);for(let J of[0,S/2])Ut.push(new Oe(.75,.75).rotateY(J).translate(T,V+.36,w+b))}let D=new vs(16764547,19,11,2);D.position.set(0,6.28,w),i.add(D)}E(On(Ut),new Nn({map:ut,transparent:!0,depthWrite:!1,blending:_o,side:Be}));let St=u(512,512,(w,D,L)=>{w.fillStyle="#faf8f4",w.fillRect(0,0,D,L);for(let k=0;k<36e3;k++)w.fillStyle=k%3?"#5b341d16":"#fff6e2a1",w.fillRect(K()*D,K()*L,K()*4,1.4);for(let k=0;k<230;k++){let B=K()*D,T=K()*L;w.strokeStyle="#4c361816",w.lineWidth=K()*1.8,w.beginPath(),w.moveTo(B,T),w.bezierCurveTo(B-290,T+5,B+11,T-17,B-350,T),w.stroke()}});St.wrapS=St.wrapT=ai;let Pt=On(t),{position:Wt,normal:at,uv:lt}=Pt.attributes;for(let w=0;w<Wt.count;w++){let D=Wt.getX(w),L=Wt.getY(w),k=Wt.getZ(w);lt.setXY(w,Math.abs(at.getX(w))>.65?k*.6:D*.56,Math.abs(at.getY(w))>.65?k*.64:L*.8)}E(Pt,new qi({vertexColors:!0,map:St,shininess:21,specular:2563091})),E(On(e),new Nn({vertexColors:!0})),E(On(n),Ih),i.add(new ys(16776185,13219503,1.48));let P=new Ms(16774108,1.35);P.position.set(-6,6,2),i.add(P);let pt=new vs(16771014,26,11,2);pt.position.set(0,5,-13.62),i.add(pt)}function td(i,t,e,n){let s=new fn(1,12,8),r=new ye(1,1,1,14);function o(g,x,m,p,v,y,_,A,S=0,C=0,U=0){let E=g.clone().scale(y,_,A);(S||C||U)&&E.applyMatrix4(new me().makeRotationFromEuler(new un(S,C,U,"YXZ"))),E.translate(m,p,v);let M=new Ht(x),N=new Float32Array(E.attributes.position.count*3);for(let W=0;W<N.length;W+=3)M.toArray(N,W);E.setAttribute("color",new Ke(N,3)),(x==="#fff5d9"?e:t).push(E)}let a=(...g)=>o(Pi,...g),l=(...g)=>o(s,...g);function c(g,x,m,p,v,y){o(r,g,x,m,p,v,y,v)}function u(g,x,m,p,v,y,_,A){let S=new F(v-x,y-m,_-p),C=new un().setFromQuaternion(new xn().setFromUnitVectors(Lr,S.clone().normalize()),"YXZ");o(r,g,(x+v)/2,(m+y)/2,(p+_)/2,A,S.length(),A,C.x,C.y,C.z)}function h(g,x,m,p,v=.006){let y=new Oe(m,p);y.rotateX(-Math.PI/2),y.translate(g,v,x),n.push(y)}function f(g,x,m){let p=document.createElement("canvas");p.width=g,p.height=x,m(p.getContext("2d"),g,x);let v=new yn(p);return v.colorSpace=Fe,v.anisotropy=4,v}function d(g,x,m,p,v,y,_=0,A=0,S=!1){let C=new he(new Oe(v,y),S?new Nn({map:g}):new tn({map:g}));return C.position.set(x,m,p),C.rotation.set(A,_,0,"YXZ"),i.add(C),C}return{shape:o,B:a,O:l,C:c,segment:u,shade:h,paint:f,panel:d}}function N_(){let i=new ps,t=new qe(68,1,.028,48);i.background=new Ht("#efe3c9");let e=[],n=[],s=[],r=[],o=[],a={scene:i,actors:[],moving:Uo.map(R=>{let z=new ms(R.geometry,R.material,480);return z.count=0,z.frustumCulled=!1,i.add(z),z})},l="#fff9ed",c="#252529",u="#b67e4a",h="#d0a254",f="#642337",d="#babeaa",g="#e2e1cd",x="#20374b",m=65,p=()=>(m=m*16807%2147483647,m/2147483647),{B:v,O:y,C:_,segment:A,shade:S,paint:C,panel:U}=td(i,e,n,s),E=C(1024,1024,(R,z,et)=>{R.fillStyle="#67452c",R.fillRect(0,0,z,et);for(let ct=0;ct<16;ct++)for(let vt=-1;vt<4;vt++){let Bt=ct*64,dt=vt*256+ct%3*85;R.fillStyle="hsl("+(26+p()*5)+",42%,"+(49+p()*12)+"%)",R.fillRect(Bt+1,dt+1,63,255);for(let ie=0;ie<150;ie++){let Te=p()*61+Bt+2;R.strokeStyle=p()<.5?"#47260e20":"#ffeac922",R.lineWidth=p()*1.8,R.beginPath(),R.moveTo(Te,dt),R.bezierCurveTo(Te+4,dt+64,Te-3,dt+129,Te,dt+256),R.stroke()}}});E.wrapS=E.wrapT=ai,E.repeat.set(3,3),U(E,0,0,0,9.8,14,0,-Math.PI/2),v("#fcf6e8",0,3.74,0,9.8,.22,14),v(d,0,1.8,-6.9,9.8,3.7,.22),v(d,0,1.8,6.5,9.8,3.7,.22);for(let R of[-1,1]){v(d,R*4.82,1.8,0,.24,3.7,14),v(f,R*4.65,.099,0,.13,.2,13),v(g,R*4.62,3.46,0,.21,.132,13),v(g,R*4.674,1.02,0,.081,.052,13);for(let z=-6;z<=6;z++)v("#d6d8c2",R*4.666,1.79,z,.096,3.24,.045);for(let z of[-1,1])v(g,0,3.45,z*6.33,9.45,.15,.19),v(f,0,.12,z*6.34,9.45,.24,.15)}let M=C(768,768,(R,z,et)=>{let ct=R.createLinearGradient(0,0,0,768);ct.addColorStop(0,"#b8daea"),ct.addColorStop(1,"#fff6de"),R.fillStyle=ct,R.fillRect(0,0,z,et),R.fillStyle="#ccb39a",R.fillRect(0,157,z,600);for(let vt=0;vt<6;vt++)for(let Bt=0;Bt<2;Bt++){let dt=vt*143-33,ie=196+Bt*281;R.fillStyle="#fff2dd",R.fillRect(dt-7,ie-7,99,196),R.fillStyle="#98a39b",R.fillRect(dt,ie,84,181),R.fillStyle="#f3eddf",R.fillRect(dt+39,ie,6,181),R.fillRect(dt,ie+55,84,6)}for(let vt=0;vt<500;vt++)R.fillStyle=["#73864e86","#c8ce8282","#9ba96672"][vt%3],R.beginPath(),R.arc(p()*768,580+p()*245,p()*28+4,0,7),R.fill();R.fillStyle="#fffcee75",R.fillRect(0,0,z,et)});for(let R of[-3.25,.48,3.72]){v(l,-4.57,1.94,R,.28,2.59,2.34),U(M,-4.41,1.94,R,2.06,2.3,Math.PI/2,0,!0);for(let z of[-1,0,1])v(l,-4.38,1.94,R+z*1.02,.155,2.38,.069);v(l,-4.39,2.32,R,.106,.066,2.14),v(l,-4.35,.754,R,.43,.135,2.42);for(let z=0;z<5;z++){let et=-3.94+.17*z;S(et,R,1.4,3)}}for(let R of[-1,1]){let z=R*3.28;v(d,z,1.8,-1.31,2.96,3.62,.34),v(f,z,.11,-1.31,2.99,.22,.43),v(g,R*1.84,1.69,-1.31,.19,3.4,.49),v(g,R*1.84,3.09,-1.31,.36,.16,.64),o.push([z,-1.31,1.54,.25])}v(d,0,3.39,-1.31,3.74,.55,.35),v(g,0,3.14,-1.31,3.85,.09,.47),v("#674734",0,1.42,6.29,2.24,2.84,.23);for(let R of[-1,1])U(M,R*.51,1.75,6.16,.89,1.83,Math.PI,0,!0),v(h,R*.15,1.13,6.05,.04,.53,.085);function N(R,z,et,ct,vt){let Bt=C(420,564,(dt,ie,Te)=>{let $t="#182f37",se="#f9edda",Ce="#cd4932",Xe="#edae37",In="#266c75",Vn="#ea9990",gi="#48683b",Ui="#31528a",re=(ft,...Ee)=>{dt.fillStyle=ft,dt.fillRect(...Ee)},ae=(ft,Ee,ke,ln,I=ln,X=0)=>{dt.fillStyle=ft,dt.beginPath(),dt.ellipse(Ee,ke,ln,I,X,0,Math.PI*2),dt.fill()},we=(ft,Ee,ke=0)=>{let ln=new Path2D(Ee);ke?(dt.lineWidth=ke,dt.strokeStyle=ft,dt.stroke(ln)):(dt.fillStyle=ft,dt.fill(ln))},Gl=["MINSK","LE H\xC9RON","ESPRESSO","FLEURS","LA MER","JAZZ","AGRUMES","LE CHAT","MINUIT","ALPES"][R],Hl=[Vn,"#bcc9b7",Xe,"#f1b2a5","#f4d1a3",$t,"#eadcbb",In,Ui,"#98c1bc"][R];if(re(se,0,0,ie,Te),dt.save(),dt.translate(23,23),dt.beginPath(),dt.rect(0,0,374,436),dt.clip(),re(Hl,0,0,374,436),R===0){ae(Xe,259,94,65);for(let ft=0;ft<6;ft++){let Ee=73*ft-25,ke=160+42*Math.sin(ft*4);re([se,Ce,"#ed9961"][ft%3],Ee,ke,75,239),we($t,"M"+Ee+" "+ke+" l36 -40 39 40Z");for(let ln=0;ln<3;ln++)for(let I=0;I<3;I++)re($t,Ee+10+ln*20,ke+15+I*36,9,22)}re(In,0,310,374,127),we($t,"M0 45L370 169M0 105L360 20M163 233l35 -45 21 45",4),re(Ce,35,232,284,129),re(se,35,310,284,14);for(let ft=0;ft<6;ft++)re($t,46+ft*45,247,37,49);for(let ft of[75,277])ae($t,ft,362,19);we(se,"M-10 398L380 378M-10 420L380 396",4)}else if(R===1){ae(Ce,241,134,92),re(In,0,327,374,109),we($t,"M129 288L114 403M172 287L198 415",7),we(se,"M25 281Q52 191 185 208 C247 209 110 91 206 80 Q239 75 259 98 Q167 81 222 174 Q268 300 138 308Z"),we($t,"M34 290Q78 199 192 231 Q143 313 34 290M238 87L360 101L249 104Z"),ae($t,219,89,5);for(let ft=0;ft<5;ft++)re(se,35+65*ft,349+ft%3*22,43,4)}else if(R===2)re(Ce,0,325,374,111),ae($t,199,357,138,24),we($t,"M226 118H312L300 221H260L278 142H217Z"),we(se,"M52 113H257L231 228L261 354H85L113 228L91 160Z"),we(In,"M145 113H214L198 225L222 354H137L157 225ZM51 113L170 70L257 113Z"),re($t,154,55,36,21),re($t,103,218,137,18),ae($t,118,154,10),ae(se,307,349,44,19),re(se,278,301,58,48),ae($t,307,301,29,9);else if(R===3){re(se,0,341,374,97),ae(Ce,186,380,125,19);for(let ft=0;ft<9;ft++){let Ee=63+ft*103%252,ke=51+ft*73%157;we(gi,"M186 309L"+Ee+" "+ke,5),ae(gi,(Ee+162)/2,ke+72,15,47,ft%2?.94:-.94);for(let ln=0;ln<7;ln++)ae([se,Ce,Xe][ft%3],Ee+Math.sin(.9*ln)*22,ke+Math.cos(.9*ln)*22,16);ae($t,Ee,ke,12)}we(Ui,"M115 243H252Q222 271 261 297Q289 387 187 387Q79 387 109 297Q139 271 115 243");for(let ft=139;ft<252;ft+=24)re(se,ft,300,6,63)}else if(R===4){ae(Ce,115,160,81),re(In,0,231,374,205);for(let ft=0;ft<32;ft++)re(ft%3?se:Xe,ft*77%350,234+6*ft,10+ft%7*7,3);we(se,"M221 37L99 266H221ZM234 105L312 266H234Z"),we($t,"M74 280H338L298 311H113Z"),re($t,223,33,6,259),we($t,"M25 86q20 -8 37 6q12 -23 36 -24M66 37q17 -5 28 7q7 -16 26 -19",5)}else if(R===5){ae(Ce,170,205,143),ae($t,170,204,107),ae(Xe,170,204,34);for(let ft=0;ft<6;ft++)dt.strokeStyle="#597982",dt.lineWidth=2,dt.beginPath(),dt.arc(170,204,45+ft*10,0,6.29),dt.stroke();dt.save(),dt.rotate(-.36);for(let ft=-4;ft<8;ft++)re(se,ft*48,350,44,202);for(let ft=-4;ft<8;ft++)ft%3&&re($t,ft*48-12,350,23,93);dt.restore(),we(Xe,"M297 180V46L348 32V154",10),ae(Xe,280,182,23,15,-.35),ae(Xe,332,155,23,15,-.35)}else if(R===6){we(gi,"M-9 397Q95 231 293 23",8);for(let ft of[[88,269,-1],[160,151,-.76],[270,68,1.22],[260,211,1.2],[235,334,1.35]])ae(gi,ft[0],ft[1],31,81,ft[2]);for(let[ft,Ee]of[[131,318],[206,189],[85,102]])ae(Ce,ft,Ee,67),ae(Xe,ft-7,Ee-6,62),ae(se,ft-32,Ee-31,8,18,.7);ae(se,278,336,74);for(let ft=0;ft<10;ft++)dt.beginPath(),dt.moveTo(278,336),dt.arc(278,336,65,ft*.628,ft*.628+.557),dt.fillStyle=Ce,dt.fill()}else if(R===7){re(Xe,58,43,260,282),ae(se,224,135,53),re($t,183,43,10,285),re($t,58,203,260,10),we($t,"M80 356Q81 272 140 235L124 145L172 172L232 148L226 238Q266 289 245 356Z");for(let ft of[157,202])ae(se,ft,203,12,6),ae($t,ft,203,3,6);re(Ce,0,355,374,81),we($t,"M207 334C320 355 212 424 329 395",19)}else if(R===8){ae(se,262,81,52),ae(Ui,243,68,49);for(let ft=0;ft<29;ft++)ae(se,ft*137%367,13+ft*87%169,2+ft%3);for(let ft=0;ft<375;ft+=43){let Ee=202+Math.cos(ft)*48;re($t,ft,Ee,44,174);for(let ke=0;ke<5;ke++)re(ke%2?Xe:Vn,ft+13,Ee+10+18*ke,11,11)}re(In,0,317,374,120);for(let ft=0;ft<44;ft++)re(ft%3?Ui:Xe,ft*67%354,318+17*ft%111,9+ft%24,3)}else{ae(Ce,111,131,74),we(Ui,"M-20 283L95 175L134 203L239 57L394 283V444H0Z"),we(se,"M134 203L239 57L339 204L262 160L237 193L208 134Z"),we(In,"M0 210L394 363V444H0Z");for(let ft=7;ft<375;ft+=28){let Ee=277+Math.sin(ft)*28;we($t,"M"+ft+" "+Ee+"l-46 144h92Z")}}dt.restore(),dt.fillStyle=$t,dt.font="bold 33px Georgia,serif",dt.textAlign="center",dt.fillText(Gl,210,512),dt.font="13px system-ui",dt.fillText("L E   G O S S E     /     "+String(R+1).padStart(2,"0"),210,540);for(let ft=0;ft<18500;ft++)re(ft%2?"#45231214":"#fffaec1c",p()*ie,p()*Te,1.4,1.35)});v(u,z,et,ct,.88,1.17,.07,0,vt),U(Bt,z+.04*Math.sin(vt),et,ct+.04*Math.cos(vt),.817,1.104,vt)}for(let R=0;R<3;R++)N(R,4.55,2.04,3.72-1.26*R,-Math.PI/2),N(R+3,4.55,2.04,-2.34-1.26*R,-Math.PI/2);for(let R of[-1,1])for(let z of[-1,1])N(6+(R+1)+(z+1)/2,3.26*R+z*.51,2.06,-1.087,0);function W(R,z,et){let ct=et*.32;_("#ae7456",R,ct/2,z,et*.166,ct),_("#d3936e",R,ct-.031,z,et*.184,.078),_("#4d3926",R,ct+.007,z,et*.149,.029);for(let vt=0;vt<9;vt++){let Bt=vt*2.4,dt=et*(.3+.69*p()),ie=Math.cos(Bt)*et*.29,Te=Math.sin(Bt)*et*.29;A("#5e733e",R,ct,z,R+ie,ct+dt,z+Te,.012);for(let $t=2;$t<=6;$t++){let se=$t/6;y(["#375432","#718244","#506739"][$t%3],R+ie*se,ct+dt*se,z+Te*se,.072*et,.018*et,.135*et,-.37,Bt+$t*1.52,.32)}}S(R,z,1.38,1.38),o.push([R,z,.29,.29])}for(let[R,z]of[[-3.91,5.52],[3.95,5.49],[-3.81,-.69],[3.95,-.69],[-4,-4.87],[3.95,-4.88]])W(R,z,1.51);function G(R,z,et){for(let ct of[-1,1]){for(let vt of[-1,1])A(c,R+ct*.24,.023,z+vt*.226,R+ct*.19,.49,z+vt*.186,.021);A(c,R+ct*.205,.441,z+.184*et,R+ct*.221,.946,z+.233*et,.024)}v(c,R,.46,z,.487,.076,.474),v("#876548",R,.504,z,.432,.046,.425),v(c,R,.867,z+et*.221,.506,.174,.061,-.11*et),S(R,z,.91,.94)}function O(R,z,et){r.push({x:R,z,guest:et}),o.push([R,z,.72,1.11]),S(R,z,2.43,2.38),_(c,R,.05,z,.359,.078),_(c,R,.389,z,.057,.732),v(l,R,.774,z,1.31,.077,1.137);for(let vt of[-1,1]){v("#f7f0e1",R+vt*.641,.658,z,.033,.302,1.155),v(l,R,.66,z+vt*.568,1.29,.295,.024);for(let Bt of[-1,1])v(l,R+.64*vt,.579,z+.561*Bt,.115,.42,.046,.08,vt*Bt*.73);G(R,z+vt*.89,vt),(!et||vt===-1)&&(_("#d3c5a6",R,.824,z+vt*.33,.177,.022),_("#fffef4",R,.84,z+vt*.33,.174,.02),v("#b0b6ad",R+.255,.828,z+vt*.32,.028,.014,.259),v("#b0b6ad",R-.25,.828,z+vt*.32,.023,.015,.258))}let ct=R+.41*(R>0?1:-1);_("#739991",ct,.939,z,.068,.24),_("#97aea7",ct,1.066,z,.047,.074);for(let vt=0;vt<7;vt++){let Bt=ct+Math.cos(vt*2.4)*.112,dt=z+Math.sin(vt*2.4)*.115,ie=1.29+p()*.16;A("#587244",ct,1.094,z,Bt,ie,dt,.006),y(vt%2?"#ba574a":"#f6d8ac",Bt,ie,dt,.055,.048,.046),y("#527544",(ct+Bt)/2,1.186,(z+dt)/2,.059,.016,.031,.1,vt,.52)}et&&No(et,"sit",[R,-(z-.89),0],a)}for(let R of[-1,1])O(R*2.53,3.49,0),O(R*2.53,.46,R>0?20:0),O(R*2.53,-3.19,R<0?22:0);v(x,0,1.8,-6.66,8.96,3.6,.23),v(x,0,.515,-5.23,7.15,1.04,.68);for(let R=-21;R<=21;R++)v("#354b56",R*.163,.52,-4.875,.035,.936,.05);v(u,0,1.062,-5.21,7.31,.127,.89),v(h,0,.161,-4.833,7.18,.035,.034);for(let R of[1.21,1.88,2.53])v(u,0,R,-6.34,8.45,.07,.48);for(let R=-19;R<=19;R++)for(let z of[0,1]){if(z===1&&Math.abs(R)<6)continue;let et=R*.204,ct=1.246+z*.67,vt=.064+p()*.025,Bt=.241+p()*.159,dt=["#664039","#46583b","#b97c48","#2d4235"][Math.floor(p()*4)];_(dt,et,ct+Bt/2,-6.22,vt,Bt),_(dt,et,ct+Bt+.055,-6.22,vt*.44,.143),_(R%2?"#d4b881":"#f3edcd",et,ct+Bt*.477,-6.22,vt+.003,Bt*.377)}let K=C(320,100,(R,z,et)=>{R.fillStyle=f,R.fillRect(0,0,z,et),R.fillStyle=l,R.font="bold 43px serif",R.textAlign="center",R.fillText("\u041D\u0410 \u0423\u041B\u0418\u0426\u0423",160,65)});U(K,0,3.06,6.28,.98,.303,Math.PI);let $=C(1024,242,(R,z,et)=>{R.fillStyle=x,R.fillRect(0,0,z,et),R.textAlign="center",R.fillStyle="#fce5b4",R.font="italic 142px Georgia,serif",R.fillText("Le Gosse",512,149),R.font="29px serif",R.fillText("B I S T R O    \xB7    M I N S K",512,210)});U($,0,2.983,-6.48,3.15,.743,0,0,!0),v("#a79f92",-2.16,1.326,-5.25,.93,.41,.52),v(c,-2.16,1.392,-4.978,.81,.143,.09);for(let R=0;R<6;R++)_(l,-2.5+R*.14,1.594,-5.2,.057,.105);for(let R=0;R<9;R++)_(l,2.15,1.138+R*.026,-5.17,.245,.025);for(let R of[-1,1]){v(c,R*2.51,3.575,0,.052,.064,11.69);for(let z of[3.49,.46,-3.19])_(c,R*2.51,3.04,z,.012,1.01),_(h,R*2.51,2.56,z,.068,.12),y("#fff5d9",R*2.51,2.32,z,.224,.224,.224)}for(let R of[-2.5,-1.28,1.28,2.5])_(h,R,3.25,-5,.022,.67),y("#fff5d9",R,2.81,-5,.147,.15,.146);for(let R=-10;R<=10;R++)v("#5f7682",R*.402,.57,-4.881,.008,.88,.012);for(let R=0;R<5;R++)v("#5f7682",0,.16+.17*R,-4.881,7.04,.01,.012);_("#dad3b2",.77,1.16,-5.12,.25,.065);for(let R=-1;R<=1;R++)y("#c17f3b",.77+.134*R,1.248,-5.11,.073,.057,.113,.02,R*.37,.15);let ot=new he(new fn(.264,20,12,0,6.283,0,1.571),new qi({color:16776431,transparent:!0,opacity:.25}));ot.position.set(.77,1.184,-5.12),i.add(ot),_(h,.77,1.452,-5.12,.029,.069);for(let R of[-4.09,4.09])for(let z of[-3.25,.48,3.72])S(R,z,2.8,4.1);for(let R of[-2.53,2.53])for(let z of[3.49,.46,-3.19]){S(R,z,3.2,3.1);for(let et of[-1,1])S(R,z+et*.332,.55,.48,.816),v("#c3ad85",R-.369,.832,z+et*.33,.122,.022,.268),v("#fff4d8",R-.369,.848,z+et*.33,.12,.019,.259),v("#b79a57",R-.369,.867,z+et*.33,.127,.015,.041)}i.add(new he(On(e),new tn({vertexColors:!0}))),i.add(new he(On(n),new Nn({vertexColors:!0}))),i.add(new he(On(s),Ih)),i.add(new ys(16775142,13284761,1.5));let Y=new Ms(16775399,1.37);Y.position.set(-6,5,3),i.add(Y);for(let[R,z,et,ct]of[[-3,2,2,11],[-3,2,-3,9],[1,2.9,-4,12],[2.5,2.55,2,7]]){let vt=new vs(16769462,ct,6,2);vt.position.set(R,z,et),i.add(vt)}let Z={x:0,z:-.68,angle:0,stride:0,walking:!1,carrying:!1,side:1};No(33,"server",Z,a);let Mt=["\u041A\u0430\u043F\u0443\u0447\u0438\u043D\u043E","\u0427\u0430\u0439 \u0441 \u043B\u0438\u043C\u043E\u043D\u043E\u043C","\u041B\u0438\u043C\u043E\u043D\u0430\u0434"],mt=new oi,yt=new oi;i.add(mt,yt);function ht(R,z,et,ct,vt,Bt){let dt=new he(z,new qi({color:et,shininess:47}));return dt.position.set(ct,vt,Bt),R.add(dt),dt}ht(mt,new ye(.226,.212,.026,32),u,0,0,0);let tt=[[0,-.068],[.059,-.068],[.063,-.061],[.098,.065],[.096,.071],[.089,.071],[.056,-.053],[0,-.053]],_t=ht(yt,new lo(tt.map(([R,z])=>new Tt(R,z)),36),l,0,.07,0),Et=ht(yt,new Xn(.043,.011,8,20),l,.093,.075,0),ut=ht(yt,new ye(.09,.057,.126,30),"#995124",0,.074,0),Ut=ht(yt,new ye(.082,.082,.006,32),"#e4af70",0,.14,0);for(let R=-3;R<=3;R++){let z=ht(yt,new fn(.01,10,7),l,0,.143,R*.013);z.scale.set(5.1-Math.abs(R)*.9,.33,1),z.rotation.y=R*.13}let St=ht(yt,new ye(.053,.053,.012,18),"#ffe275",-.074,.148,0);St.rotation.z=1.03;let Pt=ht(yt,new ye(.006,.006,.247,8),"#b04743",.047,.212,-.037);Pt.rotation.z=-.19;function Wt(R){_t.material.color.set([l,"#86a692","#edb845"][R]),_t.scale.y=R===2?1.47:1,_t.position.y=.07*_t.scale.y,ut.material.color.set(["#a8693c","#91441b","#f6ce70"][R]),Et.visible=R!==2,Pt.visible=R===2,St.visible=R!==0,ut.position.y=R===2?.108:.073,St.position.y=.148+(R===2?.062:0),ut.scale.set(.972,R===2?1.446:1,.972),Ut.scale.set(1,1,1);for(let z of yt.children.slice(3,11))z.visible=R===0,z.position.y=z===Ut?.14:.143}let at=0,lt=5.68,P=null,pt="walk",w=0,D=0,L=0,k=0,B=0,T,b=new F,V=!1,J=0,st=0,it=null,wt=!1,bt=()=>r.filter(R=>!R.guest).sort((R,z)=>Math.hypot(R.x-at,R.z-lt)-Math.hypot(z.x-at,z.z-lt))[0];function At(){let R=pt==="walk";Ot("stick").hidden=!R,Ot("offer").hidden=V||pt==="bring"||pt==="sip"||pt==="placing",Ot("getup").hidden=R||V,Ot("card").hidden=!V,Ot("progress").textContent=R?"\u0414\u0436\u043E\u0439\u0441\u0442\u0438\u043A \u2014 \u0445\u043E\u0434\u0438\u0442\u044C \xB7 \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443 \u2014 \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F":pt==="seated"?"\u0412\u044B \u0437\u0430 \u0441\u0442\u043E\u043B\u0438\u043A\u043E\u043C":pt==="placing"?"\u0412\u0430\u0448 \u0437\u0430\u043A\u0430\u0437":pt==="bring"?"\u041E\u0444\u0438\u0446\u0438\u0430\u043D\u0442 \u043D\u0435\u0441\u0451\u0442 \u0437\u0430\u043A\u0430\u0437":pt==="sip"?"\u041F\u0440\u0438\u044F\u0442\u043D\u043E\u0433\u043E \u043E\u0442\u0434\u044B\u0445\u0430":Mt[D]+" \xB7 "+L+" \u0438\u0437 3 \u0433\u043B\u043E\u0442\u043A\u043E\u0432",Ot("offer").textContent=R?it?.x<0?"\u0421\u0435\u0441\u0442\u044C \u0443 \u043E\u043A\u043D\u0430":"\u0421\u0435\u0441\u0442\u044C \u0437\u0430 \u0441\u0442\u043E\u043B\u0438\u043A":pt==="served"?"\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u0433\u043B\u043E\u0442\u043E\u043A":"\u0417\u0430\u043A\u0430\u0437\u0430\u0442\u044C"}function qt(R){pt=R,w=0,At()}function gt(R){bn(),V=R,At()}function Dt(R){pt==="walk"&&(bn(),J=st=0,T=[at,lt,de,ve],P=R,de=Math.sign(P.x)*.21,ve=-.31,qt("seated"))}function Vt(){bn(),V=!1,[at,lt,de,ve]=T,Z.carrying=!1,P=null,qt("walk")}Mn("getup",Vt),Ot("offer").onclick=()=>{pt==="walk"?Dt(it||bt()):pt==="seated"?gt(!0):pt==="served"&&(de=Math.sign(P.x)*.065,ve=-.41,qt("sip"))},Ot("cancelOrder").onclick=()=>gt(!1);for(let R=0;R<3;R++)Ot("drink"+R).onclick=()=>{V&&(gt(!1),D=R,Wt(R),L=0,wt=!0,qt("bring"))};for(let R of["offer","cancelOrder","drink0","drink1","drink2"])Mn(R,Ot(R).onclick);function Xt(R){let z=P?Math.sign(P.x):1,et=pt==="bring"&&Z.carrying,ct=pt==="placing"||pt==="served"&&w<.84&&L===0,vt=.84,Bt=pt==="bring"&&!Z.carrying,dt=et||ct?P.x-z*.97:Bt?0:vt,ie=et||ct?P.z-.55:Bt?-4.38:-.44;!et&&!ct&&Math.abs(Z.x-dt)>.08&&(ie=Z.z),et&&Math.abs(Z.z-ie)>.06&&(dt=0);let Te=dt-Z.x,$t=ie-Z.z,se=Math.hypot(Te,$t),Ce=Math.min(se,R*2.32);if(Z.walking=se>.04,se>.04){let Vn=Math.atan2(Te,$t);Z.angle+=Math.atan2(Math.sin(Vn-Z.angle),Math.cos(Vn-Z.angle))*Math.min(1,R*16),Z.x+=Te*Ce/se,Z.z+=$t*Ce/se,Z.stride+=Ce*6.6}else{let Vn=et||ct?z*.76:Math.atan2((P?.x??at)-Z.x,(P?P.z+.94:lt)-Z.z);Z.angle+=Math.atan2(Math.sin(Vn-Z.angle),Math.cos(Vn-Z.angle))*Math.min(1,R*9),Bt&&Z.z<-4.3&&(Z.carrying=!0,Z.side=z),et&&Math.abs(Z.x-dt)<.05&&Math.abs(Z.z-ie)<.07&&Math.abs(Math.sin(Vn-Z.angle))<.13&&(b.copy(yt.position),Z.carrying=!1,qt("placing"))}mt.visible=Z.carrying;let Xe=Math.cos(Z.angle),In=Math.sin(Z.angle);mt.position.set(Z.x+Xe*.245*z+In*.432,1.13,Z.z-In*.245*z+Xe*.432)}let Lt=R=>on.smoothstep(R,0,1);function ne(){if(yt.visible=Z.carrying||pt==="placing"||pt==="served"||pt==="sip",!yt.visible)return;if(yt.rotation.set(0,0,0),Z.carrying){yt.position.copy(mt.position),yt.position.y+=.016;return}let R=Math.sign(P.x),z=new F(P.x,.854,P.z+.33);if(pt==="placing"){let et=Lt(w/.46);yt.position.lerpVectors(b,z,et),yt.position.y+=.06*Math.sin(et*Math.PI),w>=.46&&qt("served")}else if(pt==="sip"){let et=Lt(w/.59)*(1-Lt((w-1.03)/.66)),ct=new F(.035,-.196,-.313).applyMatrix4(t.matrixWorld);if(yt.position.lerpVectors(z,ct,et),yt.position.y+=.067*Math.sin(Math.PI*et),yt.rotation.x=et*.52,w>1.73){L++,b.copy(z),Ut.scale.set(1-L*.107,1,1-L*.107),ut.scale.set(.972-L*.074,(D===2?1.446:1)*(1-.23*L),.972-L*.074),ut.position.y-=D===2?.021:.0145;for(let vt of yt.children.slice(3,11))vt.position.y-=.029;qt(L===3?"seated":"served")}}else yt.position.copy(z)}function Jt(){pn=Pl,bn(),ze=wn=0,De.clearRect(0,0,Ir,Qi),at=0,lt=5.61,J=st=k=B=0,it=bt(),P=null,Z.x=.87,Z.z=-.44,Z.angle=0,Z.carrying=!1,de=Pe=0,ve=an=-.119,V=!1,document.body.className="inside",qt("walk")}function ge(){pn=null,bn(),document.body.className="",Ot("stick").hidden=!1,Vl(),ze=wn=0,ve=an=.135,de=Pe=0,Rn=!0}function H(R,z){if(V||pt!=="walk")return;let et=new Ji;et.setFromCamera({x:R/innerWidth*2-1,y:1-z/innerHeight*2},t);let ct=et.ray.intersectPlane(new _n(Lr,-.79),new F);if(!ct)return;let vt=r.find(Bt=>!Bt.guest&&Math.abs(ct.x-Bt.x)<.85&&Math.abs(ct.z-Bt.z)<.95);vt?Dt(vt):ct.z>5.94&&Math.abs(ct.x)<1.25&&ge()}function Ct(R,z){return Math.abs(R)<4.08&&z>-4.51&&z<5.9&&!o.some(([et,ct,vt,Bt])=>Math.abs(R-et)<vt+.18&&Math.abs(z-ct)<Bt+.18)&&Math.hypot(R-Z.x,z-Z.z)>.48}function rt(R,z){w+=z,(t.aspect!==Me.aspect||t.fov===68)&&(t.aspect=Me.aspect,t.fov=Me.aspect<1?80:63,t.updateProjectionMatrix());let et=pt==="walk";if(!V&&et){let ct=He?Fo:(Sn.Right||0)-(Sn.Left||0),vt=He?Pr:(Sn.Up||0)-(Sn.Down||0),Bt=2.12/Math.max(1,Math.hypot(ct,vt)),dt=Math.sin(de),ie=Math.cos(de);J+=(Bt*(ct*ie-vt*dt)-J)*(1-Math.exp(-15*z)),st+=(Bt*(-ct*dt-vt*ie)-st)*(1-Math.exp(-15*z)),Ct(at+J*z,lt)&&(at+=J*z),Ct(at,lt+st*z)&&(lt+=st*z),k+=Math.hypot(J,st)*z*4.64;let Te=bt();Te!==it&&(it=Te,At())}if(B+=((et?0:1)-B)*(1-Math.exp(-z*7)),t.position.set(at,1.57+.018*Math.sin(k)*Math.min(1,Math.hypot(J,st)),lt),P){let ct=B,vt=P.x-Math.sign(P.x)*.92;t.position.set(pt==="seated"?on.lerp(vt,P.x,ct):P.x,1.56-.33*B,P.z+.943)}if(Ie?.moved&&(wt=!1),pt==="bring"&&wt&&(de=Math.atan2(P.x-Z.x,P.z+.943-Z.z),ve=-.105),(pt==="served"||pt==="placing")&&wt){let ct=Lt((w+(pt==="served"?.46:0)-.16)/.67);de=on.lerp(Math.sign(P.x)*.58,Math.sign(P.x)*.075,ct),ve=on.lerp(-.105,-.39,ct),ct===1&&(wt=!1)}Pe+=(de-Pe)*(Ie?1:1-Math.exp(-z*11)),an+=(ve-an)*(Ie?1:1-Math.exp(-z*11)),t.rotation.set(an,Pe,0,"YXZ"),t.updateMatrixWorld(),Xt(z),ne();for(let ct of a.moving)ct.count=0;for(let ct of a.actors)ct(R/1e3);for(let ct of a.moving)ct.instanceMatrix.needsUpdate=!0,ct.instanceColor&&(ct.instanceColor.needsUpdate=!0);Qn.render(i,t)}return{enter:Jt,leave:ge,draw:rt,tap:H,escape(){V?gt(!1):P?Vt():ge()}}}Ot("enter").onclick=()=>{Pl||(Pl=N_()),(!Kn||Math.abs(ue-185.34)>1)&&(ue=185.34,Cn=0),Pl.enter()};Mn("outside",()=>pn.leave());for(let i of["front","cafe","again","enter","day","next","details","jump"])Mn(i,Ot(i).onclick);var Pe=0,an=.135;function Sh(i){let t=Math.max(0,Math.min(.1,(i-Nf)/1e3));if(Nf=i,pn){pn.draw(i,t),requestAnimationFrame(Sh);return}if(Rn||ze||Sn.Up||Pr||t>0){let e=Sn.Down?0:Sn.Up?9:9*Pr;e&&Kn&&(ue===303&&(Zf(!0),Pe=0,an=ve=.135),Vl(),de=0,ve=.135),pe&&(e=Math.min(e,Math.sqrt(7*(pe.len-pe.distance)),6.2));let n=ze;e===0?ze=Math.max(0,Math.sqrt(ze)-3.75*t)**2:ze+=Di(e-ze,-12*t,6*t);let s=He?Fo:(Sn.Right||0)-(Sn.Left||0);wn+=(s-wn)*(1-Math.exp(-t*(s?10:16)));let r=Math.min($n-ue,t*(n+ze)*.5);Bl+=C_(t,s,r)*3,Ie&&(Pe=de,an=ve),Pe+=(de-Pe)*(1-Math.exp(-t*18)),an+=(ve-an)*(1-Math.exp(-t*18)),R_(i,t),Qn.render(sn,Me),De.clearRect(0,0,Ir,Qi),!Kn&&Math.cos(Pe)>.6&&ve<.33&&L_(),Ot("read").textContent=Math.round(ze*3.6)+" \u043A\u043C/\u0447 \xB7 "+(pe?"\u041A \u043A\u043E\u0441\u0442\u0451\u043B\u0443":Math.floor(ue)+" \u043C / "+$n+" \u043C"),Rn=!1}requestAnimationFrame(Sh)}requestAnimationFrame(Sh);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
