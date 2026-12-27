(()=>{var mu=0,Bc=1,gu=2;var Oc=1,ka=2,di=3,Ai=0,nn=1,Fe=2,Pi=0,ms=1,bo=2,kc=3,zc=4,_u=5,qi=100,xu=101,yu=102,vu=103,Mu=104,bu=200,Su=201,Tu=202,wu=203,pa=204,ma=205,Eu=206,Au=207,Cu=208,Ru=209,Iu=210,Pu=211,Lu=212,Du=213,Uu=214,za=0,Va=1,Ga=2,gs=3,Ha=4,Wa=5,Xa=6,qa=7,So=0,Ya=1,Nu=2,Li=0,Fu=1,Bu=2,Ou=3,ku=4,zu=5,Vu=6,Gu=7;var Vc=300,Cs=301,Rs=302,Za=303,Ja=304,To=306,ri=1e3,Xi=1001,ga=1002,Ln=1003,Hu=1004;var wo=1005;var kn=1006,$a=1007;var oi=1008;var pi=1009,Gc=1010,Hc=1011,wr=1012,Ka=1013,ji=1014,ai=1015,Er=1016,Qa=1017,ja=1018,Is=1020,Wc=35902,Xc=1021,qc=1022,Qn=1023,Yc=1024,Zc=1025,ps=1026,_s=1027,tl=1028,el=1029,Jc=1030,nl=1031;var il=1033,Eo=33776,Ao=33777,Co=33778,Ro=33779,sl=35840,rl=35841,ol=35842,al=35843,ll=36196,cl=37492,hl=37496,ul=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,_l=37814,xl=37815,yl=37816,vl=37817,Ml=37818,bl=37819,Sl=37820,Tl=37821,Io=36492,wl=36494,El=36495,$c=36283,Al=36284,Cl=36285,Rl=36286;var Qr=2300,_a=2301,da=2302,Sc=2400,Tc=2401,wc=2402;var Wu=3200,Xu=3201;var Il=0,qu=1,Di="",Le="srgb",xs="srgb-linear",jr="linear",we="srgb";var ds=7680;var Ec=519,Yu=512,Zu=513,Ju=514,Kc=515,$u=516,Ku=517,Qu=518,ju=519,Ac=35044,Qc=35048;var jc="300 es",ci=2e3,to=2001;var Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zh=1234567,Zr=Math.PI/180,cr=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function th(i,t){return(i%t+t)%t}function ud(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function fd(i,t,e){return i!==t?(e-i)/(t-i):0}function Jr(i,t,e){return(1-e)*i+e*t}function dd(i,t,e,n){return Jr(i,t,1-Math.exp(-e*n))}function pd(i,t=1){return t-Math.abs(th(i,t*2)-t)}function md(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function gd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function _d(i,t){return i+Math.floor(Math.random()*(t-i+1))}function xd(i,t){return i+Math.random()*(t-i)}function yd(i){return i*(.5-Math.random())}function vd(i){i!==void 0&&(zh=i);let t=zh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Md(i){return i*Zr}function bd(i){return i*cr}function Sd(i){return(i&i-1)===0&&i!==0}function Td(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ed(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Sn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var cn={DEG2RAD:Zr,RAD2DEG:cr,generateUUID:Ps,clamp:oe,euclideanModulo:th,mapLinear:ud,inverseLerp:fd,lerp:Jr,damp:dd,pingpong:pd,smoothstep:md,smootherstep:gd,randInt:_d,randFloat:xd,randFloatSpread:yd,seededRandom:vd,degToRad:Md,radToDeg:bd,isPowerOfTwo:Sd,ceilPowerOfTwo:Td,floorPowerOfTwo:wd,setQuaternionFromProperEuler:Ed,normalize:Sn,denormalize:rr},Lt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],M=s[0],m=s[3],p=s[6],S=s[1],v=s[4],x=s[7],C=s[2],T=s[5],I=s[8];return r[0]=o*M+a*S+l*C,r[3]=o*m+a*v+l*T,r[6]=o*p+a*x+l*I,r[1]=c*M+u*S+h*C,r[4]=c*m+u*v+h*T,r[7]=c*p+u*x+h*I,r[2]=f*M+d*S+g*C,r[5]=f*m+d*v+g*T,r[8]=f*p+d*x+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=e*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return t[0]=h*M,t[1]=(s*c-u*n)*M,t[2]=(a*n-s*o)*M,t[3]=f*M,t[4]=(u*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=d*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ql.makeScale(t,e)),this}rotate(t){return this.premultiply(Ql.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ql=new ne;function eh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tf(){let i=hr("canvas");return i.style.display="block",i}var Vh={};function ts(i){i in Vh||(Vh[i]=!0,console.warn(i))}function ef(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function nf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function sf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Gh=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ad(){let i={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?jr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xs]:{primaries:t,whitePoint:n,transfer:jr,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}var de=Ad();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qs,xa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qs===void 0&&(qs=hr("canvas")),qs.width=t.width,qs.height=t.height;let n=qs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=qs}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cd=0,ur=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jl(s[o].image)):r.push(jl(s[o]))}else r=jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rd=0,tn=class i extends Ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xi,s=Xi,r=kn,o=oi,a=Qn,l=pi,c=i.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Ps(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ri:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ri:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Vc;tn.DEFAULT_ANISOTROPY=1;var Te=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],M=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+M)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,x=(d+1)/2,C=(p+1)/2,T=(u+f)/4,I=(h+M)/4,F=(g+m)/4;return v>x&&v>C?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=I/n):x>C?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=F/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=I/r,s=F/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(h-M)*(h-M)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-M)/S,this.z=(f-u)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ya=class extends Ci{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ur(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends ya{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},eo=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var va=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],M=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=M;return}if(h!==M||l!==f||c!==d||u!==g){let m=1-a,p=l*f+c*d+u*g+h*M,S=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let C=Math.sqrt(v),T=Math.atan2(C,p*S);m=Math.sin(m*T)/C,a=Math.sin(a*T)/C}let x=a*S;if(l=l*m+f*x,c=c*m+d*x,u=u*m+g*x,h=h*m+M*x,m===1-a){let C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*h+l*d-c*f,t[e+1]=l*g+u*f+c*h-a*d,t[e+2]=c*g+u*d+a*f-l*h,t[e+3]=u*g-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tc.copy(this).projectOnVector(t),this.sub(tc)}reflect(t){return this.sub(tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tc=new z,Wh=new wn,fi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xo.copy(n.boundingBox)),Xo.applyMatrix4(t.matrixWorld),this.union(Xo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vr),qo.subVectors(this.max,Vr),Ys.subVectors(t.a,Vr),Zs.subVectors(t.b,Vr),Js.subVectors(t.c,Vr),Oi.subVectors(Zs,Ys),ki.subVectors(Js,Zs),cs.subVectors(Ys,Js);let e=[0,-Oi.z,Oi.y,0,-ki.z,ki.y,0,-cs.z,cs.y,Oi.z,0,-Oi.x,ki.z,0,-ki.x,cs.z,0,-cs.x,-Oi.y,Oi.x,0,-ki.y,ki.x,0,-cs.y,cs.x,0];return!ec(e,Ys,Zs,Js,qo)||(e=[1,0,0,0,1,0,0,0,1],!ec(e,Ys,Zs,Js,qo))?!1:(Yo.crossVectors(Oi,ki),e=[Yo.x,Yo.y,Yo.z],ec(e,Ys,Zs,Js,qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Mi=[new z,new z,new z,new z,new z,new z,new z,new z],ni=new z,Xo=new fi,Ys=new z,Zs=new z,Js=new z,Oi=new z,ki=new z,cs=new z,Vr=new z,qo=new z,Yo=new z,hs=new z;function ec(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){hs.fromArray(i,r);let a=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=t.dot(hs),c=e.dot(hs),u=n.dot(hs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Id=new fi,Gr=new z,nc=new z,Yi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Id.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(nc)),this.expandByPoint(Gr.copy(t.center).sub(nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},bi=new z,ic=new z,Zo=new z,zi=new z,sc=new z,Jo=new z,rc=new z,no=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ic.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(ic);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Zo),a=zi.dot(this.direction),l=-zi.dot(Zo),c=zi.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let M=1/u;h*=M,f*=M,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ic).addScaledVector(Zo,f),d}intersectSphere(t,e){bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){sc.subVectors(e,t),Jo.subVectors(n,t),rc.crossVectors(sc,Jo);let o=this.direction.dot(rc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,t);let l=a*this.direction.dot(Jo.crossVectors(zi,Jo));if(l<0)return null;let c=a*this.direction.dot(sc.cross(zi));if(c<0||l+c>o)return null;let u=-a*zi.dot(rc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class i{constructor(t,e,n,s,r,o,a,l,c,u,h,f,d,g,M,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,f,d,g,M,m)}set(t,e,n,s,r,o,a,l,c,u,h,f,d,g,M,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),o=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,g=a*u,M=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=f-M*c,e[9]=-a*l,e[2]=M-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,g=c*u,M=c*h;e[0]=f+M*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=M+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,g=c*u,M=c*h;e[0]=f-M*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=M-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*h,g=a*u,M=a*h;e[0]=l*u,e[4]=g*c-d,e[8]=f*c+M,e[1]=l*h,e[5]=M*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,M=a*c;e[0]=l*u,e[4]=M-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+g,e[10]=f-M*h}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,M=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+M,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=M*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pd,t,Ld)}lookAt(t,e,n){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Vi.crossVectors(n,Bn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Vi.crossVectors(n,Bn)),Vi.normalize(),$o.crossVectors(Bn,Vi),s[0]=Vi.x,s[4]=$o.x,s[8]=Bn.x,s[1]=Vi.y,s[5]=$o.y,s[9]=Bn.y,s[2]=Vi.z,s[6]=$o.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],M=n[6],m=n[10],p=n[14],S=n[3],v=n[7],x=n[11],C=n[15],T=s[0],I=s[4],F=s[8],A=s[12],w=s[1],O=s[5],Y=s[9],q=s[13],G=s[2],it=s[6],j=s[10],ut=s[14],K=s[3],et=s[7],dt=s[11],_t=s[15];return r[0]=o*T+a*w+l*G+c*K,r[4]=o*I+a*O+l*it+c*et,r[8]=o*F+a*Y+l*j+c*dt,r[12]=o*A+a*q+l*ut+c*_t,r[1]=u*T+h*w+f*G+d*K,r[5]=u*I+h*O+f*it+d*et,r[9]=u*F+h*Y+f*j+d*dt,r[13]=u*A+h*q+f*ut+d*_t,r[2]=g*T+M*w+m*G+p*K,r[6]=g*I+M*O+m*it+p*et,r[10]=g*F+M*Y+m*j+p*dt,r[14]=g*A+M*q+m*ut+p*_t,r[3]=S*T+v*w+x*G+C*K,r[7]=S*I+v*O+x*it+C*et,r[11]=S*F+v*Y+x*j+C*dt,r[15]=S*A+v*q+x*ut+C*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],M=t[7],m=t[11],p=t[15];return g*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*d-n*l*d)+M*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+m*(+e*c*h-e*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+p*(-s*a*u-e*l*h+e*a*f+s*o*h-n*o*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],M=t[13],m=t[14],p=t[15],S=h*m*c-M*f*c+M*l*d-a*m*d-h*l*p+a*f*p,v=g*f*c-u*m*c-g*l*d+o*m*d+u*l*p-o*f*p,x=u*M*c-g*h*c+g*a*d-o*M*d-u*a*p+o*h*p,C=g*h*l-u*M*l-g*a*f+o*M*f+u*a*m-o*h*m,T=e*S+n*v+s*x+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/T;return t[0]=S*I,t[1]=(M*f*r-h*m*r-M*s*d+n*m*d+h*s*p-n*f*p)*I,t[2]=(a*m*r-M*l*r+M*s*c-n*m*c-a*s*p+n*l*p)*I,t[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*d-n*l*d)*I,t[4]=v*I,t[5]=(u*m*r-g*f*r+g*s*d-e*m*d-u*s*p+e*f*p)*I,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*I,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*d+e*l*d)*I,t[8]=x*I,t[9]=(g*h*r-u*M*r-g*n*d+e*M*d+u*n*p-e*h*p)*I,t[10]=(o*M*r-g*a*r+g*n*c-e*M*c-o*n*p+e*a*p)*I,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*d-e*a*d)*I,t[12]=C*I,t[13]=(u*M*s-g*h*s+g*n*f-e*M*f-u*n*m+e*h*m)*I,t[14]=(g*a*s-o*M*s-g*n*l+e*M*l+o*n*m-e*a*m)*I,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*f+e*a*f)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,M=o*u,m=o*h,p=a*h,S=l*c,v=l*u,x=l*h,C=n.x,T=n.y,I=n.z;return s[0]=(1-(M+p))*C,s[1]=(d+x)*C,s[2]=(g-v)*C,s[3]=0,s[4]=(d-x)*T,s[5]=(1-(f+p))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(g+v)*I,s[9]=(m-S)*I,s[10]=(1-(f+M))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=$s.set(s[0],s[1],s[2]).length(),o=$s.set(s[4],s[5],s[6]).length(),a=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ii.copy(this);let c=1/r,u=1/o,h=1/a;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,e.setFromRotationMatrix(ii),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ci){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(a===ci)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===to)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ci){let l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(o-r),f=(e+t)*c,d=(n+s)*u,g,M;if(a===ci)g=(o+r)*h,M=-2*h;else if(a===to)g=r*h,M=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=M,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$s=new z,ii=new ge,Pd=new z(0,0,0),Ld=new z(1,1,1),Vi=new z,$o=new z,Bn=new z,Xh=new ge,qh=new wn,mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qh.setFromEuler(this),this.setFromQuaternion(qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dd=0,Yh=new z,Ks=new wn,Si=new ge,Ko=new z,Hr=new z,Ud=new z,Nd=new wn,Zh=new z(1,0,0),Jh=new z(0,1,0),$h=new z(0,0,1),Kh={type:"added"},Fd={type:"removed"},Qs={type:"childadded",child:null},oc={type:"childremoved",child:null},Ye=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new mn,n=new wn,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new ne}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis(Zh,t)}rotateY(t){return this.rotateOnAxis(Jh,t)}rotateZ(t){return this.rotateOnAxis($h,t)}translateOnAxis(t,e){return Yh.copy(t).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zh,t)}translateY(t){return this.translateOnAxis(Jh,t)}translateZ(t){return this.translateOnAxis($h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ko.copy(t):Ko.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Hr,Ko,this.up):Si.lookAt(Ko,Hr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Si),this.quaternion.premultiply(Ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kh),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fd),oc.child=t,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kh),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,Ud),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Nd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new z(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new z,Ti=new z,ac=new z,wi=new z,js=new z,tr=new z,Qh=new z,lc=new z,cc=new z,hc=new z,uc=new Te,fc=new Te,dc=new Te,Wi=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){si.subVectors(s,e),Ti.subVectors(n,e),ac.subVectors(t,e);let o=si.dot(si),a=si.dot(Ti),l=si.dot(ac),c=Ti.dot(Ti),u=Ti.dot(ac),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return uc.setScalar(0),fc.setScalar(0),dc.setScalar(0),uc.fromBufferAttribute(t,e),fc.fromBufferAttribute(t,n),dc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uc,r.x),o.addScaledVector(fc,r.y),o.addScaledVector(dc,r.z),o}static isFrontFacing(t,e,n,s){return si.subVectors(n,e),Ti.subVectors(t,e),si.cross(Ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),si.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;js.subVectors(s,n),tr.subVectors(r,n),lc.subVectors(t,n);let l=js.dot(lc),c=tr.dot(lc);if(l<=0&&c<=0)return e.copy(n);cc.subVectors(t,s);let u=js.dot(cc),h=tr.dot(cc);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(js,o);hc.subVectors(t,r);let d=js.dot(hc),g=tr.dot(hc);if(g>=0&&d<=g)return e.copy(r);let M=d*c-l*g;if(M<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(tr,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Qh.subVectors(r,s),a=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(Qh,a);let p=1/(m+M+f);return o=M*p,a=f*p,e.copy(n).addScaledVector(js,o).addScaledVector(tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function pc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=th(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=pc(o,r,t+1/3),this.g=pc(o,r,t),this.b=pc(o,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=rf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return de.fromWorkingColorSpace(pn.copy(this),t),Math.round(oe(pn.r*255,0,255))*65536+Math.round(oe(pn.g*255,0,255))*256+Math.round(oe(pn.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Le){de.fromWorkingColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(Qo);let n=Jr(Gi.h,Qo.h,e),s=Jr(Gi.s,Qo.s,e),r=Jr(Gi.l,Qo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Kt;Kt.NAMES=rf;var Bd=0,Ri=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=ms,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=ma,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(n.blending=this.blending),this.side!==Ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pa&&(n.blendSrc=this.blendSrc),this.blendDst!==ma&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ec&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},gn=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new z,jo=new Lt,Od=0,je=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ac,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=rr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Sn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=rr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=rr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=rr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=rr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Sn(e,this.array),n=Sn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Sn(e,this.array),n=Sn(n,this.array),s=Sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Sn(e,this.array),n=Sn(n,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ac&&(t.usage=this.usage),t}};var io=class extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var so=class extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}},kd=0,$n=new ge,mc=new Ye,er=new z,On=new fi,Wr=new fi,Qe=new z,en=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eh(t)?so:io)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return mc.lookAt(t),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(On.min,Wr.min),On.expandByPoint(Qe),Qe.addVectors(On.max,Wr.max),On.expandByPoint(Qe)):(On.expandByPoint(Wr.min),On.expandByPoint(Wr.max))}On.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Qe.fromBufferAttribute(a,c),l&&(er.fromBufferAttribute(t,c),Qe.add(er)),s=Math.max(s,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<n.count;F++)a[F]=new z,l[F]=new z;let c=new z,u=new z,h=new z,f=new Lt,d=new Lt,g=new Lt,M=new z,m=new z;function p(F,A,w){c.fromBufferAttribute(n,F),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,w),f.fromBufferAttribute(r,F),d.fromBufferAttribute(r,A),g.fromBufferAttribute(r,w),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let O=1/(d.x*g.y-g.x*d.y);isFinite(O)&&(M.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(O),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(O),a[F].add(M),a[A].add(M),a[w].add(M),l[F].add(m),l[A].add(m),l[w].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let F=0,A=S.length;F<A;++F){let w=S[F],O=w.start,Y=w.count;for(let q=O,G=O+Y;q<G;q+=3)p(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let v=new z,x=new z,C=new z,T=new z;function I(F){C.fromBufferAttribute(s,F),T.copy(C);let A=a[F];v.copy(A),v.sub(C.multiplyScalar(C.dot(A))).normalize(),x.crossVectors(T,A);let O=x.dot(l[F])<0?-1:1;o.setXYZW(F,v.x,v.y,v.z,O)}for(let F=0,A=S.length;F<A;++F){let w=S[F],O=w.start,Y=w.count;for(let q=O,G=O+Y;q<G;q+=3)I(t.getX(q+0)),I(t.getX(q+1)),I(t.getX(q+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,h=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),M=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let M=0,m=l.length;M<m;M++){a.isInterleavedBufferAttribute?d=l[M]*a.data.stride+a.offset:d=l[M]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new je(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jh=new ge,us=new no,ta=new Yi,tu=new z,ea=new z,na=new z,ia=new z,gc=new z,sa=new z,eu=new z,ra=new z,ce=class extends Ye{constructor(t=new en,e=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){sa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(gc.fromBufferAttribute(h,t),o?sa.addScaledVector(gc,u):sa.addScaledVector(gc.sub(e),u))}e.add(sa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(ta.containsPoint(us.origin)===!1&&(us.intersectSphere(ta,tu)===null||us.origin.distanceToSquared(tu)>(t.far-t.near)**2))&&(jh.copy(r).invert(),us.copy(t.ray).applyMatrix4(jh),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=S,C=v;x<C;x+=3){let T=a.getX(x),I=a.getX(x+1),F=a.getX(x+2);s=oa(this,p,t,n,c,u,h,T,I,F),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let m=g,p=M;m<p;m+=3){let S=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=oa(this,o,t,n,c,u,h,S,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=S,C=v;x<C;x+=3){let T=x,I=x+1,F=x+2;s=oa(this,p,t,n,c,u,h,T,I,F),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let m=g,p=M;m<p;m+=3){let S=m,v=m+1,x=m+2;s=oa(this,o,t,n,c,u,h,S,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function zd(i,t,e,n,s,r,o,a){let l;if(t.side===nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ai,a),l===null)return null;ra.copy(a),ra.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ra);return c<e.near||c>e.far?null:{distance:c,point:ra.clone(),object:i}}function oa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ea),i.getVertexPosition(l,na),i.getVertexPosition(c,ia);let u=zd(i,t,e,n,ea,na,ia,eu);if(u){let h=new z;Wi.getBarycoord(eu,ea,na,ia,h),s&&(u.uv=Wi.getInterpolatedAttribute(s,a,l,c,h,new Lt)),r&&(u.uv1=Wi.getInterpolatedAttribute(r,a,l,c,h,new Lt)),o&&(u.normal=Wi.getInterpolatedAttribute(o,a,l,c,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};Wi.getNormal(ea,na,ia,f.normal),u.face=f,u.barycoord=h}return u}var Zi=class i extends en{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(h,2));function g(M,m,p,S,v,x,C,T,I,F,A){let w=x/I,O=C/F,Y=x/2,q=C/2,G=T/2,it=I+1,j=F+1,ut=0,K=0,et=new z;for(let dt=0;dt<j;dt++){let _t=dt*O-q;for(let xt=0;xt<it;xt++){let gt=xt*w-Y;et[M]=gt*S,et[m]=_t*v,et[p]=G,c.push(et.x,et.y,et.z),et[M]=0,et[m]=0,et[p]=T>0?1:-1,u.push(et.x,et.y,et.z),h.push(xt/I),h.push(1-dt/F),ut+=1}}for(let dt=0;dt<F;dt++)for(let _t=0;_t<I;_t++){let xt=f+_t+it*dt,gt=f+_t+it*(dt+1),ot=f+(_t+1)+it*(dt+1),wt=f+(_t+1)+it*dt;l.push(xt,gt,wt),l.push(gt,ot,wt),K+=6}a.addGroup(d,K,A),d+=K,f+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=Ls(i[e]);for(let s in n)t[s]=n[s]}return t}function Vd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var of={clone:Ls,merge:xn},Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=Vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ro=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new z,nu=new Lt,iu=new Lt,Je=class extends ro{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,nu,iu),e.subVectors(iu,nu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},nr=-90,ir=1,dr=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(nr,ir,t,e);s.layers=this.layers,this.add(s);let r=new Je(nr,ir,t,e);r.layers=this.layers,this.add(r);let o=new Je(nr,ir,t,e);o.layers=this.layers,this.add(o);let a=new Je(nr,ir,t,e);a.layers=this.layers,this.add(a);let l=new Je(nr,ir,t,e);l.layers=this.layers,this.add(l);let c=new Je(nr,ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===to)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},oo=class extends tn{constructor(t,e,n,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Cs,super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pr=class extends ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:kn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zi(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Pi});r.uniforms.tEquirect.value=e;let o=new ce(s,r),a=e.minFilter;return e.minFilter===oi&&(e.minFilter=kn),new dr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},hi=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wd={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),p=this._getHandJoint(c,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new hi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ao=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ys=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var gr=class extends tn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ln,u=Ln,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=class extends je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new ge,su=new ge,aa=[],ru=new fi,Xd=new ge,Xr=new ce,qr=new Yi,Ii=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),ru.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(ru)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),qr.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),t.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),su.multiplyMatrices(n,sr),Xr.matrixWorld=su,Xr.raycast(t,aa);for(let o=0,a=aa.length;o<a;o++){let l=aa[o];l.instanceId=r,l.object=this,e.push(l)}aa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gr(new Float32Array(s*this.count),s,this.count,tl,ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_c=new z,qd=new z,Yd=new ne,Tn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_c.subVectors(n,e).cross(qd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(_c),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yd.getNormalMatrix(t),s=this.coplanarPoint(_c).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new Yi,la=new z,xr=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,o=new Tn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],d=s[8],g=s[9],M=s[10],m=s[11],p=s[12],S=s[13],v=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,m-d,x-p).normalize(),n[1].setComponents(l+r,f+c,m+d,x+p).normalize(),n[2].setComponents(l+o,f+u,m+g,x+S).normalize(),n[3].setComponents(l-o,f-u,m-g,x-S).normalize(),n[4].setComponents(l-a,f-h,m-M,x-v).normalize(),e===ci)n[5].setComponents(l+a,f+h,m+M,x+v).normalize();else if(e===to)n[5].setComponents(a,h,M,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(la.x=s.normal.x>0?t.max.x:t.min.x,la.y=s.normal.y>0?t.max.y:t.min.y,la.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _n=class extends tn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},lo=class extends tn{constructor(t,e,n,s,r,o,a,l,c,u=ps){if(u!==ps&&u!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ps&&(n=ji),n===void 0&&u===_s&&(n=Is),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ln,this.minFilter=l!==void 0?l:Ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Lt:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],o=[],a=new z,l=new ge;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(oe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(oe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},yr=class extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ma=class extends yr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ih(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ca=new z,xc=new ih,yc=new ih,vc=new ih,vs=class extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(ca.subVectors(s[0],s[1]).add(s[0]),c=ca);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ca.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ca),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),M=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);M<1e-4&&(M=1),g<1e-4&&(g=M),m<1e-4&&(m=M),xc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,M,m),yc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,M,m),vc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,M,m)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),yc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),vc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(xc.calc(l),yc.calc(l),vc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ou(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Zd(i,t){let e=1-i;return e*e*t}function Jd(i,t){return 2*(1-i)*i*t}function $d(i,t){return i*i*t}function $r(i,t,e,n){return Zd(i,t)+Jd(i,e)+$d(i,n)}function Kd(i,t){let e=1-i;return e*e*e*t}function Qd(i,t){let e=1-i;return 3*e*e*i*t}function jd(i,t){return 3*(1-i)*i*i*t}function tp(i,t){return i*i*i*t}function Kr(i,t,e,n,s){return Kd(i,t)+Qd(i,e)+jd(i,n)+tp(i,s)}var co=class extends Vn{constructor(t=new Lt,e=new Lt,n=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Kr(t,s.x,r.x,o.x,a.x),Kr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vr=class extends Vn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Kr(t,s.x,r.x,o.x,a.x),Kr(t,s.y,r.y,o.y,a.y),Kr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ho=class extends Vn{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends Vn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Vn{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($r(t,s.x,r.x,o.x),$r(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends Vn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($r(t,s.x,r.x,o.x),$r(t,s.y,r.y,o.y),$r(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(ou(a,l.x,c.x,u.x,h.x),ou(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}},Cc=Object.freeze({__proto__:null,ArcCurve:Ma,CatmullRomCurve3:vs,CubicBezierCurve:co,CubicBezierCurve3:vr,EllipseCurve:yr,LineCurve:ho,LineCurve3:ba,QuadraticBezierCurve:uo,QuadraticBezierCurve3:Sa,SplineCurve:fo}),Ta=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Cc[s.type]().fromJSON(s))}return this}},po=class extends Ta{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ho(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new uo(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new co(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s),new Lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new yr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},mo=class i extends en{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new z,f=new Lt,d=new z,g=new z,M=new z,m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-m,d.z=p*0,M.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(M.x,M.y,M.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),l.push(d.x,d.y,d.z),M.copy(g)}for(let S=0;S<=e;S++){let v=n+S*u*s,x=Math.sin(v),C=Math.cos(v);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*x,h.y=t[T].y,h.z=t[T].x*C,o.push(h.x,h.y,h.z),f.x=S/e,f.y=T/(t.length-1),a.push(f.x,f.y);let I=l[3*T+0]*x,F=l[3*T+1],A=l[3*T+0]*C;c.push(I,F,A)}}for(let S=0;S<e;S++)for(let v=0;v<t.length-1;v++){let x=v+S*t.length,C=x,T=x+t.length,I=x+t.length+1,F=x+1;r.push(C,T,F),r.push(I,F,T)}this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("uv",new he(a,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ve=class i extends en{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,M=[],m=n/2,p=0;S(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new he(h,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(d,2));function S(){let x=new z,C=new z,T=0,I=(e-t)/n;for(let F=0;F<=r;F++){let A=[],w=F/r,O=w*(e-t)+t;for(let Y=0;Y<=s;Y++){let q=Y/s,G=q*l+a,it=Math.sin(G),j=Math.cos(G);C.x=O*it,C.y=-w*n+m,C.z=O*j,h.push(C.x,C.y,C.z),x.set(it,I,j).normalize(),f.push(x.x,x.y,x.z),d.push(q,1-w),A.push(g++)}M.push(A)}for(let F=0;F<s;F++)for(let A=0;A<r;A++){let w=M[A][F],O=M[A+1][F],Y=M[A+1][F+1],q=M[A][F+1];(t>0||A!==0)&&(u.push(w,O,q),T+=3),(e>0||A!==r-1)&&(u.push(O,Y,q),T+=3)}c.addGroup(p,T,0),p+=T}function v(x){let C=g,T=new Lt,I=new z,F=0,A=x===!0?t:e,w=x===!0?1:-1;for(let Y=1;Y<=s;Y++)h.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),g++;let O=g;for(let Y=0;Y<=s;Y++){let G=Y/s*l+a,it=Math.cos(G),j=Math.sin(G);I.x=A*j,I.y=m*w,I.z=A*it,h.push(I.x,I.y,I.z),f.push(0,w,0),T.x=it*.5+.5,T.y=j*.5*w+.5,d.push(T.x,T.y),g++}for(let Y=0;Y<s;Y++){let q=C+Y,G=O+Y;x===!0?u.push(G,G+1,q):u.push(G+1,G,q),F+=3}c.addGroup(p,F,x===!0?1:2),p+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ms=class i extends ve{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wa=class i extends en{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let v=new z,x=new z,C=new z;for(let T=0;T<e.length;T+=3)d(e[T+0],v),d(e[T+1],x),d(e[T+2],C),l(v,x,C,S)}function l(S,v,x,C){let T=C+1,I=[];for(let F=0;F<=T;F++){I[F]=[];let A=S.clone().lerp(x,F/T),w=v.clone().lerp(x,F/T),O=T-F;for(let Y=0;Y<=O;Y++)Y===0&&F===T?I[F][Y]=A:I[F][Y]=A.clone().lerp(w,Y/O)}for(let F=0;F<T;F++)for(let A=0;A<2*(T-F)-1;A++){let w=Math.floor(A/2);A%2===0?(f(I[F][w+1]),f(I[F+1][w]),f(I[F][w])):(f(I[F][w+1]),f(I[F+1][w+1]),f(I[F+1][w]))}}function c(S){let v=new z;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(S),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function u(){let S=new z;for(let v=0;v<r.length;v+=3){S.x=r[v+0],S.y=r[v+1],S.z=r[v+2];let x=m(S)/2/Math.PI+.5,C=p(S)/Math.PI+.5;o.push(x,1-C)}g(),h()}function h(){for(let S=0;S<o.length;S+=6){let v=o[S+0],x=o[S+2],C=o[S+4],T=Math.max(v,x,C),I=Math.min(v,x,C);T>.9&&I<.1&&(v<.2&&(o[S+0]+=1),x<.2&&(o[S+2]+=1),C<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,v){let x=S*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){let S=new z,v=new z,x=new z,C=new z,T=new Lt,I=new Lt,F=new Lt;for(let A=0,w=0;A<r.length;A+=9,w+=6){S.set(r[A+0],r[A+1],r[A+2]),v.set(r[A+3],r[A+4],r[A+5]),x.set(r[A+6],r[A+7],r[A+8]),T.set(o[w+0],o[w+1]),I.set(o[w+2],o[w+3]),F.set(o[w+4],o[w+5]),C.copy(S).add(v).add(x).divideScalar(3);let O=m(C);M(T,w+0,S,O),M(I,w+2,v,O),M(F,w+4,x,O)}}function M(S,v,x,C){C<0&&S.x===1&&(o[v]=S.x-1),x.x===0&&x.z===0&&(o[v]=C/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var bs=class extends po{constructor(t){super(t),this.uuid=Ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new po().fromJSON(s))}return this}},Rc=class{static triangulate(t,e,n=2){let s=e&&e.length,r=s?e[0]*n:t.length,o=af(t,0,r,n,!0),a=[];if(!o||o.next===o.prev)return a;let l,c,u,h,f,d,g;if(s&&(o=rp(t,e,o,n)),t.length>80*n){l=u=t[0],c=h=t[1];for(let M=n;M<r;M+=n)f=t[M],d=t[M+1],f<l&&(l=f),d<c&&(c=d),f>u&&(u=f),d>h&&(h=d);g=Math.max(u-l,h-c),g=g!==0?32767/g:0}return go(o,a,n,l,c,g,0),a}};function af(i,t,e,n,s){let r,o;if(s===gp(i,t,e,n)>0)for(r=t;r<e;r+=n)o=au(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=au(r,i[r],i[r+1],o);return o&&Pl(o,o.next)&&(xo(o),o=o.next),o}function Ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Pl(e,e.next)||Ne(e.prev,e,e.next)===0)){if(xo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function go(i,t,e,n,s,r,o){if(!i)return;!o&&r&&hp(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?np(i,n,s,r):ep(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),xo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ip(Ss(i),t,e),go(i,t,e,n,s,r,2)):o===2&&sp(i,t,e,n,s,r):go(Ss(i),t,e,n,s,r,1);break}}}function ep(i){let t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&or(s,a,r,l,o,c,g.x,g.y)&&Ne(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function np(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ne(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=u<h?u<f?u:f:h<f?h:f,M=a>l?a>c?a:c:l>c?l:c,m=u>h?u>f?u:f:h>f?h:f,p=Ic(d,g,t,e,n),S=Ic(M,m,t,e,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=p&&x&&x.z<=S;){if(v.x>=d&&v.x<=M&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&or(a,u,l,h,c,f,v.x,v.y)&&Ne(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=d&&x.x<=M&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&or(a,u,l,h,c,f,x.x,x.y)&&Ne(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=M&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&or(a,u,l,h,c,f,v.x,v.y)&&Ne(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=S;){if(x.x>=d&&x.x<=M&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&or(a,u,l,h,c,f,x.x,x.y)&&Ne(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ip(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Pl(s,r)&&lf(s,n,n.next,r)&&_o(s,r)&&_o(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),xo(n),xo(n.next),n=i=r),n=n.next}while(n!==i);return Ss(n)}function sp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dp(o,a)){let l=cf(o,a);o=Ss(o,o.next),l=Ss(l,l.next),go(o,t,e,n,s,r,0),go(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function rp(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=af(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(fp(c));for(s.sort(op),r=0;r<s.length;r++)e=ap(s[r],e);return e}function op(i,t){return i.x-t.x}function ap(i,t){let e=lp(i,t);if(!e)return t;let n=cf(e,i);return Ss(n,n.next),Ss(e,e.next)}function lp(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&or(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),_o(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&cp(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function cp(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function hp(i,t,e,n){let s=i;do s.z===0&&(s.z=Ic(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,up(s)}function up(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Ic(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function or(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function dp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!pp(i,t)&&(_o(i,t)&&_o(t,i)&&mp(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||Pl(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Pl(i,t){return i.x===t.x&&i.y===t.y}function lf(i,t,e,n){let s=ua(Ne(i,t,e)),r=ua(Ne(i,t,n)),o=ua(Ne(e,n,i)),a=ua(Ne(e,n,t));return!!(s!==r&&o!==a||s===0&&ha(i,e,t)||r===0&&ha(i,n,t)||o===0&&ha(e,i,n)||a===0&&ha(e,t,n))}function ha(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ua(i){return i>0?1:i<0?-1:0}function pp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&lf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function _o(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function mp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function cf(i,t){let e=new Pc(i.i,i.x,i.y),n=new Pc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function au(i,t,e,n){let s=new Pc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function gp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var lr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];lu(t),cu(n,t);let o=t.length;e.forEach(lu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,cu(n,e[l]);let a=Rc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function lu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function cu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Mr=class i extends en{constructor(t=new bs([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:_p,v,x=!1,C,T,I,F;p&&(v=p.getSpacedPoints(u),x=!0,f=!1,C=p.computeFrenetFrames(u,!1),T=new z,I=new z,F=new z),f||(m=0,d=0,g=0,M=0);let A=a.extractPoints(c),w=A.shape,O=A.holes;if(!lr.isClockWise(w)){w=w.reverse();for(let pt=0,mt=O.length;pt<mt;pt++){let D=O[pt];lr.isClockWise(D)&&(O[pt]=D.reverse())}}let q=lr.triangulateShape(w,O),G=w;for(let pt=0,mt=O.length;pt<mt;pt++){let D=O[pt];w=w.concat(D)}function it(pt,mt,D){return mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),pt.clone().addScaledVector(mt,D)}let j=w.length,ut=q.length;function K(pt,mt,D){let vt,E,B,N=pt.x-mt.x,W=pt.y-mt.y,b=D.x-pt.x,_=D.y-pt.y,y=N*N+W*W,R=N*_-W*b;if(Math.abs(R)>Number.EPSILON){let U=Math.sqrt(y),V=Math.sqrt(b*b+_*_),k=mt.x-W/U,Q=mt.y+N/U,tt=D.x-_/V,ht=D.y+b/V,Ct=((tt-k)*_-(ht-Q)*b)/(N*_-W*b);vt=k+N*Ct-pt.x,E=Q+W*Ct-pt.y;let lt=vt*vt+E*E;if(lt<=2)return new Lt(vt,E);B=Math.sqrt(lt/2)}else{let U=!1;N>Number.EPSILON?b>Number.EPSILON&&(U=!0):N<-Number.EPSILON?b<-Number.EPSILON&&(U=!0):Math.sign(W)===Math.sign(_)&&(U=!0),U?(vt=-W,E=N,B=Math.sqrt(y)):(vt=N,E=W,B=Math.sqrt(y/2))}return new Lt(vt/B,E/B)}let et=[];for(let pt=0,mt=G.length,D=mt-1,vt=pt+1;pt<mt;pt++,D++,vt++)D===mt&&(D=0),vt===mt&&(vt=0),et[pt]=K(G[pt],G[D],G[vt]);let dt=[],_t,xt=et.concat();for(let pt=0,mt=O.length;pt<mt;pt++){let D=O[pt];_t=[];for(let vt=0,E=D.length,B=E-1,N=vt+1;vt<E;vt++,B++,N++)B===E&&(B=0),N===E&&(N=0),_t[vt]=K(D[vt],D[B],D[N]);dt.push(_t),xt=xt.concat(_t)}for(let pt=0;pt<m;pt++){let mt=pt/m,D=d*Math.cos(mt*Math.PI/2),vt=g*Math.sin(mt*Math.PI/2)+M;for(let E=0,B=G.length;E<B;E++){let N=it(G[E],et[E],vt);yt(N.x,N.y,-D)}for(let E=0,B=O.length;E<B;E++){let N=O[E];_t=dt[E];for(let W=0,b=N.length;W<b;W++){let _=it(N[W],_t[W],vt);yt(_.x,_.y,-D)}}}let gt=g+M;for(let pt=0;pt<j;pt++){let mt=f?it(w[pt],xt[pt],gt):w[pt];x?(I.copy(C.normals[0]).multiplyScalar(mt.x),T.copy(C.binormals[0]).multiplyScalar(mt.y),F.copy(v[0]).add(I).add(T),yt(F.x,F.y,F.z)):yt(mt.x,mt.y,0)}for(let pt=1;pt<=u;pt++)for(let mt=0;mt<j;mt++){let D=f?it(w[mt],xt[mt],gt):w[mt];x?(I.copy(C.normals[pt]).multiplyScalar(D.x),T.copy(C.binormals[pt]).multiplyScalar(D.y),F.copy(v[pt]).add(I).add(T),yt(F.x,F.y,F.z)):yt(D.x,D.y,h/u*pt)}for(let pt=m-1;pt>=0;pt--){let mt=pt/m,D=d*Math.cos(mt*Math.PI/2),vt=g*Math.sin(mt*Math.PI/2)+M;for(let E=0,B=G.length;E<B;E++){let N=it(G[E],et[E],vt);yt(N.x,N.y,h+D)}for(let E=0,B=O.length;E<B;E++){let N=O[E];_t=dt[E];for(let W=0,b=N.length;W<b;W++){let _=it(N[W],_t[W],vt);x?yt(_.x,_.y+v[u-1].y,v[u-1].x+D):yt(_.x,_.y,h+D)}}}ot(),wt();function ot(){let pt=s.length/3;if(f){let mt=0,D=j*mt;for(let vt=0;vt<ut;vt++){let E=q[vt];kt(E[2]+D,E[1]+D,E[0]+D)}mt=u+m*2,D=j*mt;for(let vt=0;vt<ut;vt++){let E=q[vt];kt(E[0]+D,E[1]+D,E[2]+D)}}else{for(let mt=0;mt<ut;mt++){let D=q[mt];kt(D[2],D[1],D[0])}for(let mt=0;mt<ut;mt++){let D=q[mt];kt(D[0]+j*u,D[1]+j*u,D[2]+j*u)}}n.addGroup(pt,s.length/3-pt,0)}function wt(){let pt=s.length/3,mt=0;It(G,mt),mt+=G.length;for(let D=0,vt=O.length;D<vt;D++){let E=O[D];It(E,mt),mt+=E.length}n.addGroup(pt,s.length/3-pt,1)}function It(pt,mt){let D=pt.length;for(;--D>=0;){let vt=D,E=D-1;E<0&&(E=pt.length-1);for(let B=0,N=u+m*2;B<N;B++){let W=j*B,b=j*(B+1),_=mt+vt+W,y=mt+E+W,R=mt+E+b,U=mt+vt+b;At(_,y,R,U)}}}function yt(pt,mt,D){l.push(pt),l.push(mt),l.push(D)}function kt(pt,mt,D){Ut(pt),Ut(mt),Ut(D);let vt=s.length/3,E=S.generateTopUV(n,s,vt-3,vt-2,vt-1);Jt(E[0]),Jt(E[1]),Jt(E[2])}function At(pt,mt,D,vt){Ut(pt),Ut(mt),Ut(vt),Ut(mt),Ut(D),Ut(vt);let E=s.length/3,B=S.generateSideWallUV(n,s,E-6,E-3,E-2,E-1);Jt(B[0]),Jt(B[1]),Jt(B[3]),Jt(B[1]),Jt(B[2]),Jt(B[3])}function Ut(pt){s.push(l[pt*3+0]),s.push(l[pt*3+1]),s.push(l[pt*3+2])}function Jt(pt){r.push(pt.x),r.push(pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Cc[s.type]().fromJSON(s)),new i(n,t.options)}},_p={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new Lt(r,o),new Lt(a,l),new Lt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],M=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Lt(o,1-l),new Lt(c,1-h),new Lt(f,1-g),new Lt(M,1-p)]:[new Lt(a,1-l),new Lt(u,1-h),new Lt(d,1-g),new Lt(m,1-p)]}};function xp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var br=class i extends wa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var De=class i extends en{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],g=[],M=[],m=[];for(let p=0;p<u;p++){let S=p*f-o;for(let v=0;v<c;v++){let x=v*h-r;g.push(x,-S,0),M.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let v=S+c*p,x=S+c*(p+1),C=S+1+c*(p+1),T=S+1+c*p;d.push(v,x,T),d.push(x,C,T)}this.setIndex(d),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(M,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ln=class i extends en{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new z,f=new z,d=[],g=[],M=[],m=[];for(let p=0;p<=n;p++){let S=[],v=p/n,x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){let T=C/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),h.y=t*Math.cos(o+v*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),m.push(T+x,1-v),S.push(c++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let v=u[p][S+1],x=u[p][S],C=u[p+1][S],T=u[p+1][S+1];(p!==0||o>0)&&d.push(v,x,T),(p!==n-1||l<Math.PI)&&d.push(x,C,T)}this.setIndex(d),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(M,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Gn=class i extends en{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new z,h=new z,f=new z;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let M=g/s*r,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(M),h.y=(t+e*Math.cos(m))*Math.sin(M),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let M=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,S=(s+1)*d+g;o.push(M,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ji=class extends Ri{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Kt(16777215),this.specular=new Kt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var He=class extends Ri{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ea=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Aa=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function yp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ca=class extends Ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tc:r=t,a=2*e-n;break;case wc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tc:o=t,l=2*n-e;break;case wc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),M=g*g,m=M*g,p=-f*m+2*f*M-f*g,S=(1+f)*m+(-1.5-2*f)*M+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*M+.5*g,x=d*m-d*M;for(let C=0;C!==a;++C)r[C]=p*o[u+C]+S*o[c+C]+v*o[l+C]+x*o[h+C];return r}},Ra=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Ia=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fa(e,this.TimeBufferType),this.values=fa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fa(t.times,Array),values:fa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ca(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qr:e=this.InterpolantFactoryMethodDiscrete;break;case _a:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return da}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&yp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let M=e[h+g];if(M!==e[f+g]||M!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=_a;var $i=class extends Kn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Qr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Kn{};Pa.prototype.ValueTypeName="color";var La=class extends Kn{};La.prototype.ValueTypeName="number";var Da=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},yo=class extends Kn{InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Kn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Qr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends Kn{};Ua.prototype.ValueTypeName="vector";var Lc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Na=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},hf=new Na,Sr=class{constructor(t){this.manager=t!==void 0?t:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fa=class extends Sr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Lc.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=hr("img");function l(){u(),Lc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var vo=class extends Sr{constructor(t){super(t)}load(t,e,n,s){let r=new tn,o=new Fa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Tr=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ws=class extends Tr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Mc=new ge,hu=new z,uu=new z,Ba=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(hu),uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uu),e.updateMatrixWorld(),Mc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var fu=new ge,Yr=new z,bc=new z,Dc=class extends Ba{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Lt(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Yr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Yr),bc.copy(n.position),bc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(bc),n.updateMatrixWorld(),s.makeTranslation(-Yr.x,-Yr.y,-Yr.z),fu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fu)}},Es=class extends Tr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Mo=class extends ro{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uc=class extends Ba{constructor(){super(new Mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},As=class extends Tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Uc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Oa=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}};var sh="\\[\\]\\.:\\/",vp=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",Mp="[^"+sh.replace("\\.","")+"]",bp=/((?:WC+[\/:])*)/.source.replace("WC",rh),Sp=/(WCOD+)?/.source.replace("WCOD",Mp),Tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),Ep=new RegExp("^"+bp+Sp+Tp+wp+"$"),Ap=["material","materials","bones","map"],Nc=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vp,"")}static parseTrackName(t){let e=Ep.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ap.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Nc;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J2=new Float32Array(1);var du=new ge,Qi=class{constructor(t,e,n=0,s=1/0){this.ray=new no(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return du.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(du),this}intersectObject(t,e=!0,n=[]){return Fc(t,this,n,e),n.sort(pu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Fc(t[s],this,n,e);return n.sort(pu),n}};function pu(i,t){return i.distance-t.distance}function Fc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Fc(r[o],t,e,!0)}}function oh(i,t,e,n){let s=Cp(n);switch(e){case Xc:return i*t;case Yc:return i*t;case Zc:return i*t*2;case tl:return i*t/s.components*s.byteLength;case el:return i*t/s.components*s.byteLength;case Jc:return i*t*2/s.components*s.byteLength;case nl:return i*t*2/s.components*s.byteLength;case qc:return i*t*3/s.components*s.byteLength;case Qn:return i*t*4/s.components*s.byteLength;case il:return i*t*4/s.components*s.byteLength;case Eo:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Co:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:case al:return Math.max(i,16)*Math.max(t,8)/4;case sl:case ol:return Math.max(i,8)*Math.max(t,8)/2;case ll:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Io:case wl:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $c:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cl:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cp(i){switch(i){case pi:case Gc:return{byteLength:1,components:1};case wr:case Hc:case Er:return{byteLength:2,components:1};case Qa:case ja:return{byteLength:2,components:4};case ji:case Ka:case ai:return{byteLength:4,components:1};case Wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function Uf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Np(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],M=h[d];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++f,h[f]=M)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let M=h[d];i.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,Op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gp=`#ifdef USE_AOMAP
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
#endif`,Hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wp=`#ifdef USE_BATCHING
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
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rm=`#define PI 3.141592653589793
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
} // validated`,om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,am=`vec3 transformedNormal = objectNormal;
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
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,Tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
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
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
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
#endif`,Um=`struct PhysicalMaterial {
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
}`,Nm=`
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Om=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xm=`#if defined( USE_POINTS_UV )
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
#endif`,qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,Qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s0=`#ifdef USE_NORMALMAP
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
#endif`,r0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v0=`float getShadowMask() {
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
}`,M0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,S0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,w0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F0=`uniform sampler2D t2D;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`#include <common>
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
}`,G0=`#if DEPTH_PACKING == 3200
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
}`,H0=`#define DISTANCE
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
}`,W0=`#define DISTANCE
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`uniform float scale;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,$0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,Q0=`#define LAMBERT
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
}`,j0=`#define MATCAP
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
}`,t1=`#define MATCAP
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
}`,e1=`#define NORMAL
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
}`,n1=`#define NORMAL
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
}`,i1=`#define PHONG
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
}`,s1=`#define PHONG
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
}`,r1=`#define STANDARD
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
}`,o1=`#define STANDARD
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
}`,a1=`#define TOON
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
}`,l1=`#define TOON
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
}`,c1=`uniform float size;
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,f1=`uniform vec3 color;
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
}`,d1=`uniform float rotation;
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
}`,p1=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:Fp,alphahash_pars_fragment:Bp,alphamap_fragment:Op,alphamap_pars_fragment:kp,alphatest_fragment:zp,alphatest_pars_fragment:Vp,aomap_fragment:Gp,aomap_pars_fragment:Hp,batching_pars_vertex:Wp,batching_vertex:Xp,begin_vertex:qp,beginnormal_vertex:Yp,bsdfs:Zp,iridescence_fragment:Jp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:jp,clipping_planes_vertex:tm,color_fragment:em,color_pars_fragment:nm,color_pars_vertex:im,color_vertex:sm,common:rm,cube_uv_reflection_fragment:om,defaultnormal_vertex:am,displacementmap_pars_vertex:lm,displacementmap_vertex:cm,emissivemap_fragment:hm,emissivemap_pars_fragment:um,colorspace_fragment:fm,colorspace_pars_fragment:dm,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:_m,envmap_physical_pars_fragment:Cm,envmap_vertex:xm,fog_vertex:ym,fog_pars_vertex:vm,fog_fragment:Mm,fog_pars_fragment:bm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:Tm,lights_lambert_fragment:wm,lights_lambert_pars_fragment:Em,lights_pars_begin:Am,lights_toon_fragment:Rm,lights_toon_pars_fragment:Im,lights_phong_fragment:Pm,lights_phong_pars_fragment:Lm,lights_physical_fragment:Dm,lights_physical_pars_fragment:Um,lights_fragment_begin:Nm,lights_fragment_maps:Fm,lights_fragment_end:Bm,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:zm,logdepthbuf_vertex:Vm,map_fragment:Gm,map_pars_fragment:Hm,map_particle_fragment:Wm,map_particle_pars_fragment:Xm,metalnessmap_fragment:qm,metalnessmap_pars_fragment:Ym,morphinstance_vertex:Zm,morphcolor_vertex:Jm,morphnormal_vertex:$m,morphtarget_pars_vertex:Km,morphtarget_vertex:Qm,normal_fragment_begin:jm,normal_fragment_maps:t0,normal_pars_fragment:e0,normal_pars_vertex:n0,normal_vertex:i0,normalmap_pars_fragment:s0,clearcoat_normal_fragment_begin:r0,clearcoat_normal_fragment_maps:o0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:l0,opaque_fragment:c0,packing:h0,premultiplied_alpha_fragment:u0,project_vertex:f0,dithering_fragment:d0,dithering_pars_fragment:p0,roughnessmap_fragment:m0,roughnessmap_pars_fragment:g0,shadowmap_pars_fragment:_0,shadowmap_pars_vertex:x0,shadowmap_vertex:y0,shadowmask_pars_fragment:v0,skinbase_vertex:M0,skinning_pars_vertex:b0,skinning_vertex:S0,skinnormal_vertex:T0,specularmap_fragment:w0,specularmap_pars_fragment:E0,tonemapping_fragment:A0,tonemapping_pars_fragment:C0,transmission_fragment:R0,transmission_pars_fragment:I0,uv_pars_fragment:P0,uv_pars_vertex:L0,uv_vertex:D0,worldpos_vertex:U0,background_vert:N0,background_frag:F0,backgroundCube_vert:B0,backgroundCube_frag:O0,cube_vert:k0,cube_frag:z0,depth_vert:V0,depth_frag:G0,distanceRGBA_vert:H0,distanceRGBA_frag:W0,equirect_vert:X0,equirect_frag:q0,linedashed_vert:Y0,linedashed_frag:Z0,meshbasic_vert:J0,meshbasic_frag:$0,meshlambert_vert:K0,meshlambert_frag:Q0,meshmatcap_vert:j0,meshmatcap_frag:t1,meshnormal_vert:e1,meshnormal_frag:n1,meshphong_vert:i1,meshphong_frag:s1,meshphysical_vert:r1,meshphysical_frag:o1,meshtoon_vert:a1,meshtoon_frag:l1,points_vert:c1,points_frag:h1,shadow_vert:u1,shadow_frag:f1,sprite_vert:d1,sprite_frag:p1},Bt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},mi={basic:{uniforms:xn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:xn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:xn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:xn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:xn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:xn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:xn([Bt.points,Bt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:xn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:xn([Bt.common,Bt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:xn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:xn([Bt.sprite,Bt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:xn([Bt.common,Bt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:xn([Bt.lights,Bt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};mi.physical={uniforms:xn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Ll={r:0,b:0,g:0},Ds=new mn,m1=new ge;function g1(i,t,e,n,s,r,o){let a=new Kt(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function M(v){let x=!1,C=g(v);C===null?p(a,l):C&&C.isColor&&(p(C,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){let C=g(x);C&&(C.isCubeTexture||C.mapping===To)?(u===void 0&&(u=new ce(new Zi(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Ls(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,I,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ds.copy(x.backgroundRotation),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(m1.makeRotationFromEuler(Ds)),u.material.toneMapped=de.getTransfer(C.colorSpace)!==we,(h!==C||f!==C.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=C,f=C.version,d=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new ce(new De(2,2),new zn({name:"BackgroundMaterial",uniforms:Ls(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=de.getTransfer(C.colorSpace)!==we,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||f!==C.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=C,f=C.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,x){v.getRGB(Ll,nh(i)),n.buffers.color.setClear(Ll.r,Ll.g,Ll.b,x,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:M,addToRenderList:m,dispose:S}}function _1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(w,O,Y,q,G){let it=!1,j=h(q,Y,O);r!==j&&(r=j,c(r.object)),it=d(w,q,Y,G),it&&g(w,q,Y,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(it||o)&&(o=!1,x(w,O,Y,q),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,O,Y){let q=Y.wireframe===!0,G=n[w.id];G===void 0&&(G={},n[w.id]=G);let it=G[O.id];it===void 0&&(it={},G[O.id]=it);let j=it[q];return j===void 0&&(j=f(l()),it[q]=j),j}function f(w){let O=[],Y=[],q=[];for(let G=0;G<e;G++)O[G]=0,Y[G]=0,q[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Y,attributeDivisors:q,object:w,attributes:{},index:null}}function d(w,O,Y,q){let G=r.attributes,it=O.attributes,j=0,ut=Y.getAttributes();for(let K in ut)if(ut[K].location>=0){let dt=G[K],_t=it[K];if(_t===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(_t=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(_t=w.instanceColor)),dt===void 0||dt.attribute!==_t||_t&&dt.data!==_t.data)return!0;j++}return r.attributesNum!==j||r.index!==q}function g(w,O,Y,q){let G={},it=O.attributes,j=0,ut=Y.getAttributes();for(let K in ut)if(ut[K].location>=0){let dt=it[K];dt===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(dt=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(dt=w.instanceColor));let _t={};_t.attribute=dt,dt&&dt.data&&(_t.data=dt.data),G[K]=_t,j++}r.attributes=G,r.attributesNum=j,r.index=q}function M(){let w=r.newAttributes;for(let O=0,Y=w.length;O<Y;O++)w[O]=0}function m(w){p(w,0)}function p(w,O){let Y=r.newAttributes,q=r.enabledAttributes,G=r.attributeDivisors;Y[w]=1,q[w]===0&&(i.enableVertexAttribArray(w),q[w]=1),G[w]!==O&&(i.vertexAttribDivisor(w,O),G[w]=O)}function S(){let w=r.newAttributes,O=r.enabledAttributes;for(let Y=0,q=O.length;Y<q;Y++)O[Y]!==w[Y]&&(i.disableVertexAttribArray(Y),O[Y]=0)}function v(w,O,Y,q,G,it,j){j===!0?i.vertexAttribIPointer(w,O,Y,G,it):i.vertexAttribPointer(w,O,Y,q,G,it)}function x(w,O,Y,q){M();let G=q.attributes,it=Y.getAttributes(),j=O.defaultAttributeValues;for(let ut in it){let K=it[ut];if(K.location>=0){let et=G[ut];if(et===void 0&&(ut==="instanceMatrix"&&w.instanceMatrix&&(et=w.instanceMatrix),ut==="instanceColor"&&w.instanceColor&&(et=w.instanceColor)),et!==void 0){let dt=et.normalized,_t=et.itemSize,xt=t.get(et);if(xt===void 0)continue;let gt=xt.buffer,ot=xt.type,wt=xt.bytesPerElement,It=ot===i.INT||ot===i.UNSIGNED_INT||et.gpuType===Ka;if(et.isInterleavedBufferAttribute){let yt=et.data,kt=yt.stride,At=et.offset;if(yt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<K.locationSize;Ut++)p(K.location+Ut,yt.meshPerAttribute);w.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Ut=0;Ut<K.locationSize;Ut++)m(K.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,gt);for(let Ut=0;Ut<K.locationSize;Ut++)v(K.location+Ut,_t/K.locationSize,ot,dt,kt*wt,(At+_t/K.locationSize*Ut)*wt,It)}else{if(et.isInstancedBufferAttribute){for(let yt=0;yt<K.locationSize;yt++)p(K.location+yt,et.meshPerAttribute);w.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let yt=0;yt<K.locationSize;yt++)m(K.location+yt);i.bindBuffer(i.ARRAY_BUFFER,gt);for(let yt=0;yt<K.locationSize;yt++)v(K.location+yt,_t/K.locationSize,ot,dt,_t*wt,_t/K.locationSize*yt*wt,It)}}else if(j!==void 0){let dt=j[ut];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(K.location,dt);break;case 3:i.vertexAttrib3fv(K.location,dt);break;case 4:i.vertexAttrib4fv(K.location,dt);break;default:i.vertexAttrib1fv(K.location,dt)}}}}S()}function C(){F();for(let w in n){let O=n[w];for(let Y in O){let q=O[Y];for(let G in q)u(q[G].object),delete q[G];delete O[Y]}delete n[w]}}function T(w){if(n[w.id]===void 0)return;let O=n[w.id];for(let Y in O){let q=O[Y];for(let G in q)u(q[G].object),delete q[G];delete O[Y]}delete n[w.id]}function I(w){for(let O in n){let Y=n[O];if(Y[w.id]===void 0)continue;let q=Y[w.id];for(let G in q)u(q[G].object),delete q[G];delete Y[w.id]}}function F(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:A,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:I,initAttributes:M,enableAttribute:m,disableUnusedAttributes:S}}function x1(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let M=0;M<h;M++)g+=u[M]*f[M];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function y1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Qn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let F=I===Er&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==pi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ai&&!F)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:C,maxSamples:T}}function v1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Tn,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,M=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let S=r?0:n,v=S*4,x=p.clippingState||null;l.value=x,x=u(g,f,v,d);for(let C=0;C!==v;++C)x[C]=e[C];p.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){let M=h!==null?h.length:0,m=null;if(M!==0){if(m=l.value,g!==!0||m===null){let p=d+M*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=d;v!==M;++v,x+=4)o.copy(h[v]).applyMatrix4(S,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}function M1(i){let t=new WeakMap;function e(o,a){return a===Za?o.mapping=Cs:a===Ja&&(o.mapping=Rs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Za||a===Ja)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new pr(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Cr=4,uf=[.125,.215,.35,.446,.526,.582],Fs=20,ah=new Mo,ff=new Kt,lh=null,ch=0,hh=0,uh=!1,Ns=(1+Math.sqrt(5))/2,Ar=1/Ns,df=[new z(-Ns,Ar,0),new z(Ns,Ar,0),new z(-Ar,0,Ns),new z(Ar,0,Ns),new z(0,Ns,-Ar),new z(0,Ns,Ar),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],b1=new z,Nl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=b1}=r;lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lh,ch,hh),this._renderer.xr.enabled=uh,t.scissorTest=!1,Dl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:Er,format:Qn,colorSpace:xs,depthBuffer:!1},s=pf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S1(r)),this._blurMaterial=T1(r,t,e)}return s}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,ah)}_sceneToCubeUV(t,e,n,s,r){let l=new Je(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(ff),h.toneMapping=Li,h.autoClear=!1;let g=new gn({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),M=new ce(new Zi,g),m=!1,p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(ff),m=!0);for(let S=0;S<6;S++){let v=S%3;v===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[S],r.y,r.z)):v===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[S]));let x=this._cubeSize;Dl(s,v*x,S>2?x:0,x,x),h.setRenderTarget(s),m&&h.render(M,l),h.render(t,l)}M.geometry.dispose(),M.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Cs||t.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Dl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ah)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=df[(s-r-1)%df.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ce(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Fs-1),M=r/g,m=isFinite(r)?1+Math.floor(u*M):Fs;m>Fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fs}`);let p=[],S=0;for(let I=0;I<Fs;++I){let F=I/M,A=Math.exp(-F*F/2);p.push(A),I===0?S+=A:I<m&&(S+=2*A)}for(let I=0;I<p.length;I++)p[I]=p[I]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let x=this._sizeLods[s],C=3*x*(s>v-Cr?s-v+Cr:0),T=4*(this._cubeSize-x);Dl(e,C,T,3*x,2*x),l.setRenderTarget(e),l.render(h,ah)}};function S1(i){let t=[],e=[],n=[],s=i,r=i-Cr+1+uf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Cr?l=uf[o-i+Cr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,M=3,m=2,p=1,S=new Float32Array(M*g*d),v=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let T=0;T<d;T++){let I=T%3*2/3-1,F=T>2?0:-1,A=[I,F,0,I+2/3,F,0,I+2/3,F+1,0,I,F,0,I+2/3,F+1,0,I,F+1,0];S.set(A,M*g*T),v.set(f,m*g*T);let w=[T,T,T,T,T,T];x.set(w,p*g*T)}let C=new en;C.setAttribute("position",new je(S,M)),C.setAttribute("uv",new je(v,m)),C.setAttribute("faceIndex",new je(x,p)),t.push(C),s>Cr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function pf(i,t,e){let n=new ui(i,t,e);return n.texture.mapping=To,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Dl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function T1(i,t,e){let n=new Float32Array(Fs),s=new z(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mh(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function mf(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mh(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function gf(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Mh(){return`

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
	`}function w1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Za||l===Ja,u=l===Cs||l===Rs;if(c||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Nl(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Nl(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function E1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ts("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function A1(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,g=h.attributes.position,M=0;if(d!==null){let S=d.array;M=d.version;for(let v=0,x=S.length;v<x;v+=3){let C=S[v+0],T=S[v+1],I=S[v+2];f.push(C,T,T,I,I,C)}}else if(g!==void 0){let S=g.array;M=g.version;for(let v=0,x=S.length/3-1;v<x;v+=3){let C=v+0,T=v+1,I=v+2;f.push(C,T,T,I,I,C)}}else return;let m=new(eh(f)?so:io)(f,1);m.version=M;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function C1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function h(f,d,g,M){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],M[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,M,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*M[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function R1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function I1(i,t,e){let n=new WeakMap,s=new Te;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let A=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),M===!0&&(v=3);let x=a.attributes.position.count*v,C=1;x>t.maxTextureSize&&(C=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let T=new Float32Array(x*C*4*h),I=new eo(T,x,C,h);I.type=ai,I.needsUpdate=!0;let F=v*4;for(let w=0;w<h;w++){let O=m[w],Y=p[w],q=S[w],G=x*C*4*w;for(let it=0;it<O.count;it++){let j=it*F;d===!0&&(s.fromBufferAttribute(O,it),T[G+j+0]=s.x,T[G+j+1]=s.y,T[G+j+2]=s.z,T[G+j+3]=0),g===!0&&(s.fromBufferAttribute(Y,it),T[G+j+4]=s.x,T[G+j+5]=s.y,T[G+j+6]=s.z,T[G+j+7]=0),M===!0&&(s.fromBufferAttribute(q,it),T[G+j+8]=s.x,T[G+j+9]=s.y,T[G+j+10]=s.z,T[G+j+11]=q.itemSize===4?s.w:1)}}f={count:h,texture:I,size:new Lt(x,C)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function P1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Nf=new tn,_f=new lo(1,1),Ff=new eo,Bf=new va,Of=new oo,xf=[],yf=[],vf=new Float32Array(16),Mf=new Float32Array(9),bf=new Float32Array(4);function Ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xf[s];if(r===void 0&&(r=new Float32Array(s),xf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Bl(i,t){let e=yf[t];e===void 0&&(e=new Int32Array(t),yf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function L1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function F1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;bf.set(n),i.uniformMatrix2fv(this.addr,!1,bf),Ke(e,n)}}function B1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;Mf.set(n),i.uniformMatrix3fv(this.addr,!1,Mf),Ke(e,n)}}function O1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;vf.set(n),i.uniformMatrix4fv(this.addr,!1,vf),Ke(e,n)}}function k1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function H1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function X1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function Y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_f.compareFunction=Kc,r=_f):r=Nf,e.setTexture2D(t||r,s)}function Z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bf,s)}function J1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Of,s)}function $1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ff,s)}function K1(i){switch(i){case 5126:return L1;case 35664:return D1;case 35665:return U1;case 35666:return N1;case 35674:return F1;case 35675:return B1;case 35676:return O1;case 5124:case 35670:return k1;case 35667:case 35671:return z1;case 35668:case 35672:return V1;case 35669:case 35673:return G1;case 5125:return H1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return $1}}function Q1(i,t){i.uniform1fv(this.addr,t)}function j1(i,t){let e=Ir(t,this.size,2);i.uniform2fv(this.addr,e)}function tg(i,t){let e=Ir(t,this.size,3);i.uniform3fv(this.addr,e)}function eg(i,t){let e=Ir(t,this.size,4);i.uniform4fv(this.addr,e)}function ng(i,t){let e=Ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ig(i,t){let e=Ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sg(i,t){let e=Ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rg(i,t){i.uniform1iv(this.addr,t)}function og(i,t){i.uniform2iv(this.addr,t)}function ag(i,t){i.uniform3iv(this.addr,t)}function lg(i,t){i.uniform4iv(this.addr,t)}function cg(i,t){i.uniform1uiv(this.addr,t)}function hg(i,t){i.uniform2uiv(this.addr,t)}function ug(i,t){i.uniform3uiv(this.addr,t)}function fg(i,t){i.uniform4uiv(this.addr,t)}function dg(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Nf,r[o])}function pg(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bf,r[o])}function mg(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Of,r[o])}function gg(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ff,r[o])}function _g(i){switch(i){case 5126:return Q1;case 35664:return j1;case 35665:return tg;case 35666:return eg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return og;case 35668:case 35672:return ag;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}var dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=K1(e.type)}},ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_g(e.type)}},mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},fh=/(\w+)(\])?(\[|\.)?/g;function Sf(i,t){i.seq.push(t),i.map[t.id]=t}function xg(i,t,e){let n=i.name,s=n.length;for(fh.lastIndex=0;;){let r=fh.exec(n),o=fh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sf(e,c===void 0?new dh(a,i,t):new ph(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new mh(a),Sf(e,h)),e=h}}}var Rr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);xg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Tf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var yg=37297,vg=0;function Mg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var wf=new ne;function bg(i){de._getMatrix(wf,de.workingColorSpace,i);let t=`mat3( ${wf.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case jr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ef(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Mg(i.getShaderSource(t),o)}else return s}function Sg(i,t){let e=bg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tg(i,t){let e;switch(t){case Fu:e="Linear";break;case Bu:e="Reinhard";break;case Ou:e="Cineon";break;case ku:e="ACESFilmic";break;case Vu:e="AgX";break;case Gu:e="Neutral";break;case zu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ul=new z;function wg(){de.getLuminanceCoefficients(Ul);let i=Ul.x.toFixed(4),t=Ul.y.toFixed(4),e=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Eg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function Ag(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Po(i){return i!==""}function Af(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(i){return i.replace(Rg,Pg)}var Ig=new Map;function Pg(i,t){let e=re[t];if(e===void 0){let n=Ig.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gh(e)}var Lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(i){return i.replace(Lg,Dg)}function Dg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function If(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ug(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Oc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ka?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function Ng(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cs:case Rs:t="ENVMAP_TYPE_CUBE";break;case To:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Rs&&(t="ENVMAP_MODE_REFRACTION"),t}function Bg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case So:t="ENVMAP_BLENDING_MULTIPLY";break;case Ya:t="ENVMAP_BLENDING_MIX";break;case Nu:t="ENVMAP_BLENDING_ADD";break}return t}function Og(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function kg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ug(e),c=Ng(e),u=Fg(e),h=Bg(e),f=Og(e),d=Eg(e),g=Ag(r),M=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Po).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Po).join(`
`),p.length>0&&(p+=`
`)):(m=[If(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),p=[If(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?re.tonemapping_pars_fragment:"",e.toneMapping!==Li?Tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Sg("linearToOutputTexel",e.outputColorSpace),wg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Po).join(`
`)),o=gh(o),o=Af(o,e),o=Cf(o,e),a=gh(a),a=Af(a,e),a=Cf(a,e),o=Rf(o),a=Rf(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=S+m+o,x=S+p+a,C=Tf(s,s.VERTEX_SHADER,v),T=Tf(s,s.FRAGMENT_SHADER,x);s.attachShader(M,C),s.attachShader(M,T),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function I(O){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(M).trim(),q=s.getShaderInfoLog(C).trim(),G=s.getShaderInfoLog(T).trim(),it=!0,j=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(it=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,C,T);else{let ut=Ef(s,C,"vertex"),K=Ef(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+Y+`
`+ut+`
`+K)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(q===""||G==="")&&(j=!1);j&&(O.diagnostics={runnable:it,programLog:Y,vertexShader:{log:q,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(C),s.deleteShader(T),F=new Rr(s,M),A=Cg(s,M)}let F;this.getUniforms=function(){return F===void 0&&I(this),F};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(M,yg)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vg++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=C,this.fragmentShader=T,this}var zg=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xh(t),e.set(t,n)),n}},xh=class{constructor(t){this.id=zg++,this.code=t,this.usedTimes=0}};function Vg(i,t,e,n,s,r,o){let a=new fr,l=new _h,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(A){return c.add(A),A===0?"uv":`uv${A}`}function m(A,w,O,Y,q){let G=Y.fog,it=q.geometry,j=A.isMeshStandardMaterial?Y.environment:null,ut=(A.isMeshStandardMaterial?e:t).get(A.envMap||j),K=ut&&ut.mapping===To?ut.image.height:null,et=g[A.type];A.precision!==null&&(d=s.getMaxPrecision(A.precision),d!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));let dt=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,_t=dt!==void 0?dt.length:0,xt=0;it.morphAttributes.position!==void 0&&(xt=1),it.morphAttributes.normal!==void 0&&(xt=2),it.morphAttributes.color!==void 0&&(xt=3);let gt,ot,wt,It;if(et){let nt=mi[et];gt=nt.vertexShader,ot=nt.fragmentShader}else gt=A.vertexShader,ot=A.fragmentShader,l.update(A),wt=l.getVertexShaderID(A),It=l.getFragmentShaderID(A);let yt=i.getRenderTarget(),kt=i.state.buffers.depth.getReversed(),At=q.isInstancedMesh===!0,Ut=q.isBatchedMesh===!0,Jt=!!A.map,pt=!!A.matcap,mt=!!ut,D=!!A.aoMap,vt=!!A.lightMap,E=!!A.bumpMap,B=!!A.normalMap,N=!!A.displacementMap,W=!!A.emissiveMap,b=!!A.metalnessMap,_=!!A.roughnessMap,y=A.anisotropy>0,R=A.clearcoat>0,U=A.dispersion>0,V=A.iridescence>0,k=A.sheen>0,Q=A.transmission>0,tt=y&&!!A.anisotropyMap,ht=R&&!!A.clearcoatMap,Ct=R&&!!A.clearcoatNormalMap,lt=R&&!!A.clearcoatRoughnessMap,Tt=V&&!!A.iridescenceMap,Nt=V&&!!A.iridescenceThicknessMap,Dt=k&&!!A.sheenColorMap,bt=k&&!!A.sheenRoughnessMap,Yt=!!A.specularMap,qt=!!A.specularColorMap,Wt=!!A.specularIntensityMap,X=Q&&!!A.transmissionMap,Pt=Q&&!!A.thicknessMap,J=!!A.gradientMap,P=!!A.alphaMap,H=A.alphaTest>0,st=!!A.alphaHash,ft=!!A.extensions,Et=Li;A.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Et=i.toneMapping);let Mt={shaderID:et,shaderType:A.type,shaderName:A.name,vertexShader:gt,fragmentShader:ot,defines:A.defines,customVertexShaderID:wt,customFragmentShaderID:It,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:Ut,batchingColor:Ut&&q._colorsTexture!==null,instancing:At,instancingColor:At&&q.instanceColor!==null,instancingMorph:At&&q.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:yt===null?i.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:xs,alphaToCoverage:!!A.alphaToCoverage,map:Jt,matcap:pt,envMap:mt,envMapMode:mt&&ut.mapping,envMapCubeUVHeight:K,aoMap:D,lightMap:vt,bumpMap:E,normalMap:B,displacementMap:f&&N,emissiveMap:W,normalMapObjectSpace:B&&A.normalMapType===qu,normalMapTangentSpace:B&&A.normalMapType===Il,metalnessMap:b,roughnessMap:_,anisotropy:y,anisotropyMap:tt,clearcoat:R,clearcoatMap:ht,clearcoatNormalMap:Ct,clearcoatRoughnessMap:lt,dispersion:U,iridescence:V,iridescenceMap:Tt,iridescenceThicknessMap:Nt,sheen:k,sheenColorMap:Dt,sheenRoughnessMap:bt,specularMap:Yt,specularColorMap:qt,specularIntensityMap:Wt,transmission:Q,transmissionMap:X,thicknessMap:Pt,gradientMap:J,opaque:A.transparent===!1&&A.blending===ms&&A.alphaToCoverage===!1,alphaMap:P,alphaTest:H,alphaHash:st,combine:A.combine,mapUv:Jt&&M(A.map.channel),aoMapUv:D&&M(A.aoMap.channel),lightMapUv:vt&&M(A.lightMap.channel),bumpMapUv:E&&M(A.bumpMap.channel),normalMapUv:B&&M(A.normalMap.channel),displacementMapUv:N&&M(A.displacementMap.channel),emissiveMapUv:W&&M(A.emissiveMap.channel),metalnessMapUv:b&&M(A.metalnessMap.channel),roughnessMapUv:_&&M(A.roughnessMap.channel),anisotropyMapUv:tt&&M(A.anisotropyMap.channel),clearcoatMapUv:ht&&M(A.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&M(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&M(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&M(A.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&M(A.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&M(A.sheenColorMap.channel),sheenRoughnessMapUv:bt&&M(A.sheenRoughnessMap.channel),specularMapUv:Yt&&M(A.specularMap.channel),specularColorMapUv:qt&&M(A.specularColorMap.channel),specularIntensityMapUv:Wt&&M(A.specularIntensityMap.channel),transmissionMapUv:X&&M(A.transmissionMap.channel),thicknessMapUv:Pt&&M(A.thicknessMap.channel),alphaMapUv:P&&M(A.alphaMap.channel),vertexTangents:!!it.attributes.tangent&&(B||y),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!it.attributes.uv&&(Jt||P),fog:!!G,useFog:A.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:kt,skinning:q.isSkinnedMesh===!0,morphTargets:it.morphAttributes.position!==void 0,morphNormals:it.morphAttributes.normal!==void 0,morphColors:it.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:xt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:Jt&&A.map.isVideoTexture===!0&&de.getTransfer(A.map.colorSpace)===we,decodeVideoTextureEmissive:W&&A.emissiveMap.isVideoTexture===!0&&de.getTransfer(A.emissiveMap.colorSpace)===we,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Fe,flipSided:A.side===nn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ft&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&A.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function p(A){let w=[];if(A.shaderID?w.push(A.shaderID):(w.push(A.customVertexShaderID),w.push(A.customFragmentShaderID)),A.defines!==void 0)for(let O in A.defines)w.push(O),w.push(A.defines[O]);return A.isRawShaderMaterial===!1&&(S(w,A),v(w,A),w.push(i.outputColorSpace)),w.push(A.customProgramCacheKey),w.join()}function S(A,w){A.push(w.precision),A.push(w.outputColorSpace),A.push(w.envMapMode),A.push(w.envMapCubeUVHeight),A.push(w.mapUv),A.push(w.alphaMapUv),A.push(w.lightMapUv),A.push(w.aoMapUv),A.push(w.bumpMapUv),A.push(w.normalMapUv),A.push(w.displacementMapUv),A.push(w.emissiveMapUv),A.push(w.metalnessMapUv),A.push(w.roughnessMapUv),A.push(w.anisotropyMapUv),A.push(w.clearcoatMapUv),A.push(w.clearcoatNormalMapUv),A.push(w.clearcoatRoughnessMapUv),A.push(w.iridescenceMapUv),A.push(w.iridescenceThicknessMapUv),A.push(w.sheenColorMapUv),A.push(w.sheenRoughnessMapUv),A.push(w.specularMapUv),A.push(w.specularColorMapUv),A.push(w.specularIntensityMapUv),A.push(w.transmissionMapUv),A.push(w.thicknessMapUv),A.push(w.combine),A.push(w.fogExp2),A.push(w.sizeAttenuation),A.push(w.morphTargetsCount),A.push(w.morphAttributeCount),A.push(w.numDirLights),A.push(w.numPointLights),A.push(w.numSpotLights),A.push(w.numSpotLightMaps),A.push(w.numHemiLights),A.push(w.numRectAreaLights),A.push(w.numDirLightShadows),A.push(w.numPointLightShadows),A.push(w.numSpotLightShadows),A.push(w.numSpotLightShadowsWithMaps),A.push(w.numLightProbes),A.push(w.shadowMapType),A.push(w.toneMapping),A.push(w.numClippingPlanes),A.push(w.numClipIntersection),A.push(w.depthPacking)}function v(A,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),A.push(a.mask)}function x(A){let w=g[A.type],O;if(w){let Y=mi[w];O=of.clone(Y.uniforms)}else O=A.uniforms;return O}function C(A,w){let O;for(let Y=0,q=u.length;Y<q;Y++){let G=u[Y];if(G.cacheKey===w){O=G,++O.usedTimes;break}}return O===void 0&&(O=new kg(i,w,A,r),u.push(O)),O}function T(A){if(--A.usedTimes===0){let w=u.indexOf(A);u[w]=u[u.length-1],u.pop(),A.destroy()}}function I(A){l.remove(A)}function F(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:T,releaseShaderCache:I,programs:u,dispose:F}}function Gg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Hg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Pf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,g,M,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:M,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=M,p.group=m),t++,p}function a(h,f,d,g,M,m){let p=o(h,f,d,g,M,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(h,f,d,g,M,m){let p=o(h,f,d,g,M,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||Hg),n.length>1&&n.sort(f||Pf),s.length>1&&s.sort(f||Pf)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Wg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Lf,i.set(n,[o])):s>=r.length?(o=new Lf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Kt};break;case"SpotLight":e={position:new z,direction:new z,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function qg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Yg=0;function Zg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Jg(i){let t=new Xg,e=qg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new ge,o=new ge;function a(c){let u=0,h=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let d=0,g=0,M=0,m=0,p=0,S=0,v=0,x=0,C=0,T=0,I=0;c.sort(Zg);for(let A=0,w=c.length;A<w;A++){let O=c[A],Y=O.color,q=O.intensity,G=O.distance,it=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)u+=Y.r*q,h+=Y.g*q,f+=Y.b*q;else if(O.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(O.sh.coefficients[j],q);I++}else if(O.isDirectionalLight){let j=t.get(O);if(j.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let ut=O.shadow,K=e.get(O);K.shadowIntensity=ut.intensity,K.shadowBias=ut.bias,K.shadowNormalBias=ut.normalBias,K.shadowRadius=ut.radius,K.shadowMapSize=ut.mapSize,n.directionalShadow[d]=K,n.directionalShadowMap[d]=it,n.directionalShadowMatrix[d]=O.shadow.matrix,S++}n.directional[d]=j,d++}else if(O.isSpotLight){let j=t.get(O);j.position.setFromMatrixPosition(O.matrixWorld),j.color.copy(Y).multiplyScalar(q),j.distance=G,j.coneCos=Math.cos(O.angle),j.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),j.decay=O.decay,n.spot[M]=j;let ut=O.shadow;if(O.map&&(n.spotLightMap[C]=O.map,C++,ut.updateMatrices(O),O.castShadow&&T++),n.spotLightMatrix[M]=ut.matrix,O.castShadow){let K=e.get(O);K.shadowIntensity=ut.intensity,K.shadowBias=ut.bias,K.shadowNormalBias=ut.normalBias,K.shadowRadius=ut.radius,K.shadowMapSize=ut.mapSize,n.spotShadow[M]=K,n.spotShadowMap[M]=it,x++}M++}else if(O.isRectAreaLight){let j=t.get(O);j.color.copy(Y).multiplyScalar(q),j.halfWidth.set(O.width*.5,0,0),j.halfHeight.set(0,O.height*.5,0),n.rectArea[m]=j,m++}else if(O.isPointLight){let j=t.get(O);if(j.color.copy(O.color).multiplyScalar(O.intensity),j.distance=O.distance,j.decay=O.decay,O.castShadow){let ut=O.shadow,K=e.get(O);K.shadowIntensity=ut.intensity,K.shadowBias=ut.bias,K.shadowNormalBias=ut.normalBias,K.shadowRadius=ut.radius,K.shadowMapSize=ut.mapSize,K.shadowCameraNear=ut.camera.near,K.shadowCameraFar=ut.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=it,n.pointShadowMatrix[g]=O.shadow.matrix,v++}n.point[g]=j,g++}else if(O.isHemisphereLight){let j=t.get(O);j.skyColor.copy(O.color).multiplyScalar(q),j.groundColor.copy(O.groundColor).multiplyScalar(q),n.hemi[p]=j,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let F=n.hash;(F.directionalLength!==d||F.pointLength!==g||F.spotLength!==M||F.rectAreaLength!==m||F.hemiLength!==p||F.numDirectionalShadows!==S||F.numPointShadows!==v||F.numSpotShadows!==x||F.numSpotMaps!==C||F.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=M,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=I,F.directionalLength=d,F.pointLength=g,F.spotLength=M,F.rectAreaLength=m,F.hemiLength=p,F.numDirectionalShadows=S,F.numPointShadows=v,F.numSpotShadows=x,F.numSpotMaps=C,F.numLightProbes=I,n.version=Yg++)}function l(c,u){let h=0,f=0,d=0,g=0,M=0,m=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let v=c[p];if(v.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(v.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let x=n.hemi[M];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),M++}}}return{setup:a,setupView:l,state:n}}function Df(i){let t=new Jg(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function $g(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Df(i),t.set(s,[a])):r>=o.length?(a=new Df(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qg=`uniform sampler2D shadow_pass;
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
}`;function jg(i,t,e){let n=new xr,s=new Lt,r=new Lt,o=new Te,a=new Ea({depthPacking:Xu}),l=new Aa,c={},u=e.maxTextureSize,h={[Ai]:nn,[nn]:Ai,[Fe]:Fe},f=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:Kg,fragmentShader:Qg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new en;g.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ce(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oc;let p=this.type;this.render=function(T,I,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let A=i.getRenderTarget(),w=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Pi),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let q=p!==di&&this.type===di,G=p===di&&this.type!==di;for(let it=0,j=T.length;it<j;it++){let ut=T[it],K=ut.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let et=K.getFrameExtents();if(s.multiply(et),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/et.x),s.x=r.x*et.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/et.y),s.y=r.y*et.y,K.mapSize.y=r.y)),K.map===null||q===!0||G===!0){let _t=this.type!==di?{minFilter:Ln,magFilter:Ln}:{};K.map!==null&&K.map.dispose(),K.map=new ui(s.x,s.y,_t),K.map.texture.name=ut.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let dt=K.getViewportCount();for(let _t=0;_t<dt;_t++){let xt=K.getViewport(_t);o.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),Y.viewport(o),K.updateMatrices(ut,_t),n=K.getFrustum(),x(I,F,K.camera,ut,this.type)}K.isPointLightShadow!==!0&&this.type===di&&S(K,F),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(A,w,O)};function S(T,I){let F=t.update(M);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ui(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(I,null,F,f,M,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(I,null,F,d,M,null)}function v(T,I,F,A){let w=null,O=F.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)w=O;else if(w=F.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let Y=w.uuid,q=I.uuid,G=c[Y];G===void 0&&(G={},c[Y]=G);let it=G[q];it===void 0&&(it=w.clone(),G[q]=it,I.addEventListener("dispose",C)),w=it}if(w.visible=I.visible,w.wireframe=I.wireframe,A===di?w.side=I.shadowSide!==null?I.shadowSide:I.side:w.side=I.shadowSide!==null?I.shadowSide:h[I.side],w.alphaMap=I.alphaMap,w.alphaTest=I.alphaTest,w.map=I.map,w.clipShadows=I.clipShadows,w.clippingPlanes=I.clippingPlanes,w.clipIntersection=I.clipIntersection,w.displacementMap=I.displacementMap,w.displacementScale=I.displacementScale,w.displacementBias=I.displacementBias,w.wireframeLinewidth=I.wireframeLinewidth,w.linewidth=I.linewidth,F.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let Y=i.properties.get(w);Y.light=F}return w}function x(T,I,F,A,w){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===di)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,T.matrixWorld);let q=t.update(T),G=T.material;if(Array.isArray(G)){let it=q.groups;for(let j=0,ut=it.length;j<ut;j++){let K=it[j],et=G[K.materialIndex];if(et&&et.visible){let dt=v(T,et,A,w);T.onBeforeShadow(i,T,I,F,q,dt,K),i.renderBufferDirect(F,null,q,dt,T,K),T.onAfterShadow(i,T,I,F,q,dt,K)}}}else if(G.visible){let it=v(T,G,A,w);T.onBeforeShadow(i,T,I,F,q,it,null),i.renderBufferDirect(F,null,q,it,T,null),T.onAfterShadow(i,T,I,F,q,it,null)}}let Y=T.children;for(let q=0,G=Y.length;q<G;q++)x(Y[q],I,F,A,w)}function C(T){T.target.removeEventListener("dispose",C);for(let F in c){let A=c[F],w=T.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}var t2={[za]:Va,[Ga]:Xa,[Ha]:qa,[gs]:Wa,[Va]:za,[Xa]:Ga,[qa]:Ha,[Wa]:gs};function e2(i,t){function e(){let X=!1,Pt=new Te,J=null,P=new Te(0,0,0,0);return{setMask:function(H){J!==H&&!X&&(i.colorMask(H,H,H,H),J=H)},setLocked:function(H){X=H},setClear:function(H,st,ft,Et,Mt){Mt===!0&&(H*=Et,st*=Et,ft*=Et),Pt.set(H,st,ft,Et),P.equals(Pt)===!1&&(i.clearColor(H,st,ft,Et),P.copy(Pt))},reset:function(){X=!1,J=null,P.set(-1,0,0,0)}}}function n(){let X=!1,Pt=!1,J=null,P=null,H=null;return{setReversed:function(st){if(Pt!==st){let ft=t.get("EXT_clip_control");Pt?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT);let Et=H;H=null,this.setClear(Et)}Pt=st},getReversed:function(){return Pt},setTest:function(st){st?yt(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(st){J!==st&&!X&&(i.depthMask(st),J=st)},setFunc:function(st){if(Pt&&(st=t2[st]),P!==st){switch(st){case za:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Ga:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case Ha:i.depthFunc(i.EQUAL);break;case Wa:i.depthFunc(i.GEQUAL);break;case Xa:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}P=st}},setLocked:function(st){X=st},setClear:function(st){H!==st&&(Pt&&(st=1-st),i.clearDepth(st),H=st)},reset:function(){X=!1,J=null,P=null,H=null,Pt=!1}}}function s(){let X=!1,Pt=null,J=null,P=null,H=null,st=null,ft=null,Et=null,Mt=null;return{setTest:function(nt){X||(nt?yt(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(nt){Pt!==nt&&!X&&(i.stencilMask(nt),Pt=nt)},setFunc:function(nt,jt,Gt){(J!==nt||P!==jt||H!==Gt)&&(i.stencilFunc(nt,jt,Gt),J=nt,P=jt,H=Gt)},setOp:function(nt,jt,Gt){(st!==nt||ft!==jt||Et!==Gt)&&(i.stencilOp(nt,jt,Gt),st=nt,ft=jt,Et=Gt)},setLocked:function(nt){X=nt},setClear:function(nt){Mt!==nt&&(i.clearStencil(nt),Mt=nt)},reset:function(){X=!1,Pt=null,J=null,P=null,H=null,st=null,ft=null,Et=null,Mt=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,M=!1,m=null,p=null,S=null,v=null,x=null,C=null,T=null,I=new Kt(0,0,0),F=0,A=!1,w=null,O=null,Y=null,q=null,G=null,it=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ut=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(K)[1]),j=ut>=1):K.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),j=ut>=2);let et=null,dt={},_t=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),gt=new Te().fromArray(_t),ot=new Te().fromArray(xt);function wt(X,Pt,J,P){let H=new Uint8Array(4),st=i.createTexture();i.bindTexture(X,st),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ft=0;ft<J;ft++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Pt,0,i.RGBA,1,1,P,0,i.RGBA,i.UNSIGNED_BYTE,H):i.texImage2D(Pt+ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,H);return st}let It={};It[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(i.DEPTH_TEST),o.setFunc(gs),E(!1),B(Bc),yt(i.CULL_FACE),D(Pi);function yt(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function kt(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function At(X,Pt){return h[X]!==Pt?(i.bindFramebuffer(X,Pt),h[X]=Pt,X===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Pt),X===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Pt),!0):!1}function Ut(X,Pt){let J=d,P=!1;if(X){J=f.get(Pt),J===void 0&&(J=[],f.set(Pt,J));let H=X.textures;if(J.length!==H.length||J[0]!==i.COLOR_ATTACHMENT0){for(let st=0,ft=H.length;st<ft;st++)J[st]=i.COLOR_ATTACHMENT0+st;J.length=H.length,P=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,P=!0);P&&i.drawBuffers(J)}function Jt(X){return g!==X?(i.useProgram(X),g=X,!0):!1}let pt={[qi]:i.FUNC_ADD,[xu]:i.FUNC_SUBTRACT,[yu]:i.FUNC_REVERSE_SUBTRACT};pt[vu]=i.MIN,pt[Mu]=i.MAX;let mt={[bu]:i.ZERO,[Su]:i.ONE,[Tu]:i.SRC_COLOR,[pa]:i.SRC_ALPHA,[Iu]:i.SRC_ALPHA_SATURATE,[Cu]:i.DST_COLOR,[Eu]:i.DST_ALPHA,[wu]:i.ONE_MINUS_SRC_COLOR,[ma]:i.ONE_MINUS_SRC_ALPHA,[Ru]:i.ONE_MINUS_DST_COLOR,[Au]:i.ONE_MINUS_DST_ALPHA,[Pu]:i.CONSTANT_COLOR,[Lu]:i.ONE_MINUS_CONSTANT_COLOR,[Du]:i.CONSTANT_ALPHA,[Uu]:i.ONE_MINUS_CONSTANT_ALPHA};function D(X,Pt,J,P,H,st,ft,Et,Mt,nt){if(X===Pi){M===!0&&(kt(i.BLEND),M=!1);return}if(M===!1&&(yt(i.BLEND),M=!0),X!==_u){if(X!==m||nt!==A){if((p!==qi||x!==qi)&&(i.blendEquation(i.FUNC_ADD),p=qi,x=qi),nt)switch(X){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bo:i.blendFunc(i.ONE,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}S=null,v=null,C=null,T=null,I.set(0,0,0),F=0,m=X,A=nt}return}H=H||Pt,st=st||J,ft=ft||P,(Pt!==p||H!==x)&&(i.blendEquationSeparate(pt[Pt],pt[H]),p=Pt,x=H),(J!==S||P!==v||st!==C||ft!==T)&&(i.blendFuncSeparate(mt[J],mt[P],mt[st],mt[ft]),S=J,v=P,C=st,T=ft),(Et.equals(I)===!1||Mt!==F)&&(i.blendColor(Et.r,Et.g,Et.b,Mt),I.copy(Et),F=Mt),m=X,A=!1}function vt(X,Pt){X.side===Fe?kt(i.CULL_FACE):yt(i.CULL_FACE);let J=X.side===nn;Pt&&(J=!J),E(J),X.blending===ms&&X.transparent===!1?D(Pi):D(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let P=X.stencilWrite;a.setTest(P),P&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),W(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function E(X){w!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),w=X)}function B(X){X!==mu?(yt(i.CULL_FACE),X!==O&&(X===Bc?i.cullFace(i.BACK):X===gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),O=X}function N(X){X!==Y&&(j&&i.lineWidth(X),Y=X)}function W(X,Pt,J){X?(yt(i.POLYGON_OFFSET_FILL),(q!==Pt||G!==J)&&(i.polygonOffset(Pt,J),q=Pt,G=J)):kt(i.POLYGON_OFFSET_FILL)}function b(X){X?yt(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function _(X){X===void 0&&(X=i.TEXTURE0+it-1),et!==X&&(i.activeTexture(X),et=X)}function y(X,Pt,J){J===void 0&&(et===null?J=i.TEXTURE0+it-1:J=et);let P=dt[J];P===void 0&&(P={type:void 0,texture:void 0},dt[J]=P),(P.type!==X||P.texture!==Pt)&&(et!==J&&(i.activeTexture(J),et=J),i.bindTexture(X,Pt||It[X]),P.type=X,P.texture=Pt)}function R(){let X=dt[et];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function U(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function k(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Q(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ht(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ct(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function lt(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Tt(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Nt(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Dt(X){gt.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),gt.copy(X))}function bt(X){ot.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),ot.copy(X))}function Yt(X,Pt){let J=c.get(Pt);J===void 0&&(J=new WeakMap,c.set(Pt,J));let P=J.get(X);P===void 0&&(P=i.getUniformBlockIndex(Pt,X.name),J.set(X,P))}function qt(X,Pt){let P=c.get(Pt).get(X);l.get(Pt)!==P&&(i.uniformBlockBinding(Pt,P,X.__bindingPointIndex),l.set(Pt,P))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},et=null,dt={},h={},f=new WeakMap,d=[],g=null,M=!1,m=null,p=null,S=null,v=null,x=null,C=null,T=null,I=new Kt(0,0,0),F=0,A=!1,w=null,O=null,Y=null,q=null,G=null,gt.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:kt,bindFramebuffer:At,drawBuffers:Ut,useProgram:Jt,setBlending:D,setMaterial:vt,setFlipSided:E,setCullFace:B,setLineWidth:N,setPolygonOffset:W,setScissorTest:b,activeTexture:_,bindTexture:y,unbindTexture:R,compressedTexImage2D:U,compressedTexImage3D:V,texImage2D:Tt,texImage3D:Nt,updateUBOMapping:Yt,uniformBlockBinding:qt,texStorage2D:Ct,texStorage3D:lt,texSubImage2D:k,texSubImage3D:Q,compressedTexSubImage2D:tt,compressedTexSubImage3D:ht,scissor:Dt,viewport:bt,reset:Wt}}function n2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(_,y){return d?new OffscreenCanvas(_,y):hr("canvas")}function M(_,y,R){let U=1,V=b(_);if((V.width>R||V.height>R)&&(U=R/Math.max(V.width,V.height)),U<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let k=Math.floor(U*V.width),Q=Math.floor(U*V.height);h===void 0&&(h=g(k,Q));let tt=y?g(k,Q):h;return tt.width=k,tt.height=Q,tt.getContext("2d").drawImage(_,0,0,k,Q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+k+"x"+Q+")."),tt}else return"data"in _&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),_;return _}function m(_){return _.generateMipmaps}function p(_){i.generateMipmap(_)}function S(_){return _.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?i.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(_,y,R,U,V=!1){if(_!==null){if(i[_]!==void 0)return i[_];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let k=y;if(y===i.RED&&(R===i.FLOAT&&(k=i.R32F),R===i.HALF_FLOAT&&(k=i.R16F),R===i.UNSIGNED_BYTE&&(k=i.R8)),y===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(k=i.R8UI),R===i.UNSIGNED_SHORT&&(k=i.R16UI),R===i.UNSIGNED_INT&&(k=i.R32UI),R===i.BYTE&&(k=i.R8I),R===i.SHORT&&(k=i.R16I),R===i.INT&&(k=i.R32I)),y===i.RG&&(R===i.FLOAT&&(k=i.RG32F),R===i.HALF_FLOAT&&(k=i.RG16F),R===i.UNSIGNED_BYTE&&(k=i.RG8)),y===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(k=i.RG8UI),R===i.UNSIGNED_SHORT&&(k=i.RG16UI),R===i.UNSIGNED_INT&&(k=i.RG32UI),R===i.BYTE&&(k=i.RG8I),R===i.SHORT&&(k=i.RG16I),R===i.INT&&(k=i.RG32I)),y===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(k=i.RGB8UI),R===i.UNSIGNED_SHORT&&(k=i.RGB16UI),R===i.UNSIGNED_INT&&(k=i.RGB32UI),R===i.BYTE&&(k=i.RGB8I),R===i.SHORT&&(k=i.RGB16I),R===i.INT&&(k=i.RGB32I)),y===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),R===i.UNSIGNED_INT&&(k=i.RGBA32UI),R===i.BYTE&&(k=i.RGBA8I),R===i.SHORT&&(k=i.RGBA16I),R===i.INT&&(k=i.RGBA32I)),y===i.RGB&&R===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),y===i.RGBA){let Q=V?jr:de.getTransfer(U);R===i.FLOAT&&(k=i.RGBA32F),R===i.HALF_FLOAT&&(k=i.RGBA16F),R===i.UNSIGNED_BYTE&&(k=Q===we?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function x(_,y){let R;return _?y===null||y===ji||y===Is?R=i.DEPTH24_STENCIL8:y===ai?R=i.DEPTH32F_STENCIL8:y===wr&&(R=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ji||y===Is?R=i.DEPTH_COMPONENT24:y===ai?R=i.DEPTH_COMPONENT32F:y===wr&&(R=i.DEPTH_COMPONENT16),R}function C(_,y){return m(_)===!0||_.isFramebufferTexture&&_.minFilter!==Ln&&_.minFilter!==kn?Math.log2(Math.max(y.width,y.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?y.mipmaps.length:1}function T(_){let y=_.target;y.removeEventListener("dispose",T),F(y),y.isVideoTexture&&u.delete(y)}function I(_){let y=_.target;y.removeEventListener("dispose",I),w(y)}function F(_){let y=n.get(_);if(y.__webglInit===void 0)return;let R=_.source,U=f.get(R);if(U){let V=U[y.__cacheKey];V.usedTimes--,V.usedTimes===0&&A(_),Object.keys(U).length===0&&f.delete(R)}n.remove(_)}function A(_){let y=n.get(_);i.deleteTexture(y.__webglTexture);let R=_.source,U=f.get(R);delete U[y.__cacheKey],o.memory.textures--}function w(_){let y=n.get(_);if(_.depthTexture&&(_.depthTexture.dispose(),n.remove(_.depthTexture)),_.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(y.__webglFramebuffer[U]))for(let V=0;V<y.__webglFramebuffer[U].length;V++)i.deleteFramebuffer(y.__webglFramebuffer[U][V]);else i.deleteFramebuffer(y.__webglFramebuffer[U]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[U])}else{if(Array.isArray(y.__webglFramebuffer))for(let U=0;U<y.__webglFramebuffer.length;U++)i.deleteFramebuffer(y.__webglFramebuffer[U]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let U=0;U<y.__webglColorRenderbuffer.length;U++)y.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[U]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let R=_.textures;for(let U=0,V=R.length;U<V;U++){let k=n.get(R[U]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),o.memory.textures--),n.remove(R[U])}n.remove(_)}let O=0;function Y(){O=0}function q(){let _=O;return _>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+s.maxTextures),O+=1,_}function G(_){let y=[];return y.push(_.wrapS),y.push(_.wrapT),y.push(_.wrapR||0),y.push(_.magFilter),y.push(_.minFilter),y.push(_.anisotropy),y.push(_.internalFormat),y.push(_.format),y.push(_.type),y.push(_.generateMipmaps),y.push(_.premultiplyAlpha),y.push(_.flipY),y.push(_.unpackAlignment),y.push(_.colorSpace),y.join()}function it(_,y){let R=n.get(_);if(_.isVideoTexture&&N(_),_.isRenderTargetTexture===!1&&_.version>0&&R.__version!==_.version){let U=_.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ot(R,_,y);return}}e.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+y)}function j(_,y){let R=n.get(_);if(_.version>0&&R.__version!==_.version){ot(R,_,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+y)}function ut(_,y){let R=n.get(_);if(_.version>0&&R.__version!==_.version){ot(R,_,y);return}e.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+y)}function K(_,y){let R=n.get(_);if(_.version>0&&R.__version!==_.version){wt(R,_,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+y)}let et={[ri]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[ga]:i.MIRRORED_REPEAT},dt={[Ln]:i.NEAREST,[Hu]:i.NEAREST_MIPMAP_NEAREST,[wo]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[$a]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},_t={[Yu]:i.NEVER,[ju]:i.ALWAYS,[Zu]:i.LESS,[Kc]:i.LEQUAL,[Ju]:i.EQUAL,[Qu]:i.GEQUAL,[$u]:i.GREATER,[Ku]:i.NOTEQUAL};function xt(_,y){if(y.type===ai&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===kn||y.magFilter===$a||y.magFilter===wo||y.magFilter===oi||y.minFilter===kn||y.minFilter===$a||y.minFilter===wo||y.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(_,i.TEXTURE_WRAP_S,et[y.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,et[y.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,et[y.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,dt[y.magFilter]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,dt[y.minFilter]),y.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,_t[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ln||y.minFilter!==wo&&y.minFilter!==oi||y.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let R=t.get("EXT_texture_filter_anisotropic");i.texParameterf(_,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function gt(_,y){let R=!1;_.__webglInit===void 0&&(_.__webglInit=!0,y.addEventListener("dispose",T));let U=y.source,V=f.get(U);V===void 0&&(V={},f.set(U,V));let k=G(y);if(k!==_.__cacheKey){V[k]===void 0&&(V[k]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,R=!0),V[k].usedTimes++;let Q=V[_.__cacheKey];Q!==void 0&&(V[_.__cacheKey].usedTimes--,Q.usedTimes===0&&A(y)),_.__cacheKey=k,_.__webglTexture=V[k].texture}return R}function ot(_,y,R){let U=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(U=i.TEXTURE_3D);let V=gt(_,y),k=y.source;e.bindTexture(U,_.__webglTexture,i.TEXTURE0+R);let Q=n.get(k);if(k.version!==Q.__version||V===!0){e.activeTexture(i.TEXTURE0+R);let tt=de.getPrimaries(de.workingColorSpace),ht=y.colorSpace===Di?null:de.getPrimaries(y.colorSpace),Ct=y.colorSpace===Di||tt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let lt=M(y.image,!1,s.maxTextureSize);lt=W(y,lt);let Tt=r.convert(y.format,y.colorSpace),Nt=r.convert(y.type),Dt=v(y.internalFormat,Tt,Nt,y.colorSpace,y.isVideoTexture);xt(U,y);let bt,Yt=y.mipmaps,qt=y.isVideoTexture!==!0,Wt=Q.__version===void 0||V===!0,X=k.dataReady,Pt=C(y,lt);if(y.isDepthTexture)Dt=x(y.format===_s,y.type),Wt&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Dt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,lt.width,lt.height,0,Tt,Nt,null));else if(y.isDataTexture)if(Yt.length>0){qt&&Wt&&e.texStorage2D(i.TEXTURE_2D,Pt,Dt,Yt[0].width,Yt[0].height);for(let J=0,P=Yt.length;J<P;J++)bt=Yt[J],qt?X&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,bt.width,bt.height,Tt,Nt,bt.data):e.texImage2D(i.TEXTURE_2D,J,Dt,bt.width,bt.height,0,Tt,Nt,bt.data);y.generateMipmaps=!1}else qt?(Wt&&e.texStorage2D(i.TEXTURE_2D,Pt,Dt,lt.width,lt.height),X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,Tt,Nt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,lt.width,lt.height,0,Tt,Nt,lt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){qt&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,Dt,Yt[0].width,Yt[0].height,lt.depth);for(let J=0,P=Yt.length;J<P;J++)if(bt=Yt[J],y.format!==Qn)if(Tt!==null)if(qt){if(X)if(y.layerUpdates.size>0){let H=oh(bt.width,bt.height,y.format,y.type);for(let st of y.layerUpdates){let ft=bt.data.subarray(st*H/bt.data.BYTES_PER_ELEMENT,(st+1)*H/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,st,bt.width,bt.height,1,Tt,ft)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,bt.width,bt.height,lt.depth,Tt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Dt,bt.width,bt.height,lt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?X&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,bt.width,bt.height,lt.depth,Tt,Nt,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Dt,bt.width,bt.height,lt.depth,0,Tt,Nt,bt.data)}else{qt&&Wt&&e.texStorage2D(i.TEXTURE_2D,Pt,Dt,Yt[0].width,Yt[0].height);for(let J=0,P=Yt.length;J<P;J++)bt=Yt[J],y.format!==Qn?Tt!==null?qt?X&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,bt.width,bt.height,Tt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Dt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?X&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,bt.width,bt.height,Tt,Nt,bt.data):e.texImage2D(i.TEXTURE_2D,J,Dt,bt.width,bt.height,0,Tt,Nt,bt.data)}else if(y.isDataArrayTexture)if(qt){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,Dt,lt.width,lt.height,lt.depth),X)if(y.layerUpdates.size>0){let J=oh(lt.width,lt.height,y.format,y.type);for(let P of y.layerUpdates){let H=lt.data.subarray(P*J/lt.data.BYTES_PER_ELEMENT,(P+1)*J/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,P,lt.width,lt.height,1,Tt,Nt,H)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Tt,Nt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,lt.width,lt.height,lt.depth,0,Tt,Nt,lt.data);else if(y.isData3DTexture)qt?(Wt&&e.texStorage3D(i.TEXTURE_3D,Pt,Dt,lt.width,lt.height,lt.depth),X&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Tt,Nt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,lt.width,lt.height,lt.depth,0,Tt,Nt,lt.data);else if(y.isFramebufferTexture){if(Wt)if(qt)e.texStorage2D(i.TEXTURE_2D,Pt,Dt,lt.width,lt.height);else{let J=lt.width,P=lt.height;for(let H=0;H<Pt;H++)e.texImage2D(i.TEXTURE_2D,H,Dt,J,P,0,Tt,Nt,null),J>>=1,P>>=1}}else if(Yt.length>0){if(qt&&Wt){let J=b(Yt[0]);e.texStorage2D(i.TEXTURE_2D,Pt,Dt,J.width,J.height)}for(let J=0,P=Yt.length;J<P;J++)bt=Yt[J],qt?X&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Tt,Nt,bt):e.texImage2D(i.TEXTURE_2D,J,Dt,Tt,Nt,bt);y.generateMipmaps=!1}else if(qt){if(Wt){let J=b(lt);e.texStorage2D(i.TEXTURE_2D,Pt,Dt,J.width,J.height)}X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Nt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,Tt,Nt,lt);m(y)&&p(U),Q.__version=k.version,y.onUpdate&&y.onUpdate(y)}_.__version=y.version}function wt(_,y,R){if(y.image.length!==6)return;let U=gt(_,y),V=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+R);let k=n.get(V);if(V.version!==k.__version||U===!0){e.activeTexture(i.TEXTURE0+R);let Q=de.getPrimaries(de.workingColorSpace),tt=y.colorSpace===Di?null:de.getPrimaries(y.colorSpace),ht=y.colorSpace===Di||Q===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Ct=y.isCompressedTexture||y.image[0].isCompressedTexture,lt=y.image[0]&&y.image[0].isDataTexture,Tt=[];for(let P=0;P<6;P++)!Ct&&!lt?Tt[P]=M(y.image[P],!0,s.maxCubemapSize):Tt[P]=lt?y.image[P].image:y.image[P],Tt[P]=W(y,Tt[P]);let Nt=Tt[0],Dt=r.convert(y.format,y.colorSpace),bt=r.convert(y.type),Yt=v(y.internalFormat,Dt,bt,y.colorSpace),qt=y.isVideoTexture!==!0,Wt=k.__version===void 0||U===!0,X=V.dataReady,Pt=C(y,Nt);xt(i.TEXTURE_CUBE_MAP,y);let J;if(Ct){qt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Yt,Nt.width,Nt.height);for(let P=0;P<6;P++){J=Tt[P].mipmaps;for(let H=0;H<J.length;H++){let st=J[H];y.format!==Qn?Dt!==null?qt?X&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,H,0,0,st.width,st.height,Dt,st.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,H,Yt,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,H,0,0,st.width,st.height,Dt,bt,st.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,H,Yt,st.width,st.height,0,Dt,bt,st.data)}}}else{if(J=y.mipmaps,qt&&Wt){J.length>0&&Pt++;let P=b(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Yt,P.width,P.height)}for(let P=0;P<6;P++)if(lt){qt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,0,0,Tt[P].width,Tt[P].height,Dt,bt,Tt[P].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,Yt,Tt[P].width,Tt[P].height,0,Dt,bt,Tt[P].data);for(let H=0;H<J.length;H++){let ft=J[H].image[P].image;qt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,H+1,0,0,ft.width,ft.height,Dt,bt,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,H+1,Yt,ft.width,ft.height,0,Dt,bt,ft.data)}}else{qt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,0,0,Dt,bt,Tt[P]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,Yt,Dt,bt,Tt[P]);for(let H=0;H<J.length;H++){let st=J[H];qt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,H+1,0,0,Dt,bt,st.image[P]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,H+1,Yt,Dt,bt,st.image[P])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),k.__version=V.version,y.onUpdate&&y.onUpdate(y)}_.__version=y.version}function It(_,y,R,U,V,k){let Q=r.convert(R.format,R.colorSpace),tt=r.convert(R.type),ht=v(R.internalFormat,Q,tt,R.colorSpace),Ct=n.get(y),lt=n.get(R);if(lt.__renderTarget=y,!Ct.__hasExternalTextures){let Tt=Math.max(1,y.width>>k),Nt=Math.max(1,y.height>>k);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?e.texImage3D(V,k,ht,Tt,Nt,y.depth,0,Q,tt,null):e.texImage2D(V,k,ht,Tt,Nt,0,Q,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,_),B(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,V,lt.__webglTexture,0,E(y)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,V,lt.__webglTexture,k),e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(_,y,R){if(i.bindRenderbuffer(i.RENDERBUFFER,_),y.depthBuffer){let U=y.depthTexture,V=U&&U.isDepthTexture?U.type:null,k=x(y.stencilBuffer,V),Q=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=E(y);B(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,k,y.width,y.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,k,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,k,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,_)}else{let U=y.textures;for(let V=0;V<U.length;V++){let k=U[V],Q=r.convert(k.format,k.colorSpace),tt=r.convert(k.type),ht=v(k.internalFormat,Q,tt,k.colorSpace),Ct=E(y);R&&B(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,ht,y.width,y.height):B(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,ht,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ht,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(_,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,_),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=n.get(y.depthTexture);U.__renderTarget=y,(!U.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),it(y.depthTexture,0);let V=U.__webglTexture,k=E(y);if(y.depthTexture.format===ps)B(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0);else if(y.depthTexture.format===_s)B(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function At(_){let y=n.get(_),R=_.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==_.depthTexture){let U=_.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),U){let V=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,U.removeEventListener("dispose",V)};U.addEventListener("dispose",V),y.__depthDisposeCallback=V}y.__boundDepthTexture=U}if(_.depthTexture&&!y.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");kt(y.__webglFramebuffer,_)}else if(R){y.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[U]),y.__webglDepthbuffer[U]===void 0)y.__webglDepthbuffer[U]=i.createRenderbuffer(),yt(y.__webglDepthbuffer[U],_,!1);else{let V=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=y.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,k)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),yt(y.__webglDepthbuffer,_,!1);else{let U=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,V)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(_,y,R){let U=n.get(_);y!==void 0&&It(U.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&At(_)}function Jt(_){let y=_.texture,R=n.get(_),U=n.get(y);_.addEventListener("dispose",I);let V=_.textures,k=_.isWebGLCubeRenderTarget===!0,Q=V.length>1;if(Q||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=y.version,o.memory.textures++),k){R.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(y.mipmaps&&y.mipmaps.length>0){R.__webglFramebuffer[tt]=[];for(let ht=0;ht<y.mipmaps.length;ht++)R.__webglFramebuffer[tt][ht]=i.createFramebuffer()}else R.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){R.__webglFramebuffer=[];for(let tt=0;tt<y.mipmaps.length;tt++)R.__webglFramebuffer[tt]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(Q)for(let tt=0,ht=V.length;tt<ht;tt++){let Ct=n.get(V[tt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(_.samples>0&&B(_)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let tt=0;tt<V.length;tt++){let ht=V[tt];R.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[tt]);let Ct=r.convert(ht.format,ht.colorSpace),lt=r.convert(ht.type),Tt=v(ht.internalFormat,Ct,lt,ht.colorSpace,_.isXRRenderTarget===!0),Nt=E(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Tt,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,R.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),yt(R.__webglDepthRenderbuffer,_,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),xt(i.TEXTURE_CUBE_MAP,y);for(let tt=0;tt<6;tt++)if(y.mipmaps&&y.mipmaps.length>0)for(let ht=0;ht<y.mipmaps.length;ht++)It(R.__webglFramebuffer[tt][ht],_,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ht);else It(R.__webglFramebuffer[tt],_,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Q){for(let tt=0,ht=V.length;tt<ht;tt++){let Ct=V[tt],lt=n.get(Ct);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),xt(i.TEXTURE_2D,Ct),It(R.__webglFramebuffer,_,Ct,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,0),m(Ct)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(tt=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,U.__webglTexture),xt(tt,y),y.mipmaps&&y.mipmaps.length>0)for(let ht=0;ht<y.mipmaps.length;ht++)It(R.__webglFramebuffer[ht],_,y,i.COLOR_ATTACHMENT0,tt,ht);else It(R.__webglFramebuffer,_,y,i.COLOR_ATTACHMENT0,tt,0);m(y)&&p(tt),e.unbindTexture()}_.depthBuffer&&At(_)}function pt(_){let y=_.textures;for(let R=0,U=y.length;R<U;R++){let V=y[R];if(m(V)){let k=S(_),Q=n.get(V).__webglTexture;e.bindTexture(k,Q),p(k),e.unbindTexture()}}}let mt=[],D=[];function vt(_){if(_.samples>0){if(B(_)===!1){let y=_.textures,R=_.width,U=_.height,V=i.COLOR_BUFFER_BIT,k=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=n.get(_),tt=y.length>1;if(tt)for(let ht=0;ht<y.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let ht=0;ht<y.length;ht++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ht]);let Ct=n.get(y[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,R,U,0,0,R,U,V,i.NEAREST),l===!0&&(mt.length=0,D.length=0,mt.push(i.COLOR_ATTACHMENT0+ht),_.depthBuffer&&_.resolveDepthBuffer===!1&&(mt.push(k),D.push(k),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let ht=0;ht<y.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ht]);let Ct=n.get(y[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.resolveDepthBuffer===!1&&l){let y=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function E(_){return Math.min(s.maxSamples,_.samples)}function B(_){let y=n.get(_);return _.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function N(_){let y=o.render.frame;u.get(_)!==y&&(u.set(_,y),_.update())}function W(_,y){let R=_.colorSpace,U=_.format,V=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||R!==xs&&R!==Di&&(de.getTransfer(R)===we?(U!==Qn||V!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),y}function b(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(c.width=_.naturalWidth||_.width,c.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(c.width=_.displayWidth,c.height=_.displayHeight):(c.width=_.width,c.height=_.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=Y,this.setTexture2D=it,this.setTexture2DArray=j,this.setTexture3D=ut,this.setTextureCube=K,this.rebindTextures=Ut,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=It,this.useMultisampledRTT=B}function i2(i,t){function e(n,s=Di){let r,o=de.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return i.BYTE;if(n===Hc)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===Ka)return i.INT;if(n===ji)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Er)return i.HALF_FLOAT;if(n===Xc)return i.ALPHA;if(n===qc)return i.RGB;if(n===Qn)return i.RGBA;if(n===Yc)return i.LUMINANCE;if(n===Zc)return i.LUMINANCE_ALPHA;if(n===ps)return i.DEPTH_COMPONENT;if(n===_s)return i.DEPTH_STENCIL;if(n===tl)return i.RED;if(n===el)return i.RED_INTEGER;if(n===Jc)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===Eo||n===Ao||n===Co||n===Ro)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===cl)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===_l||n===xl||n===yl||n===vl||n===Ml||n===bl||n===Sl||n===Tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Io||n===wl||n===El)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Io)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$c||n===Al||n===Cl||n===Rl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var s2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r2=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new zn({vertexShader:s2,fragmentShader:r2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new De(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends Ci{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,M=new yh,m=e.getContextAttributes(),p=null,S=null,v=[],x=[],C=new Lt,T=null,I=new Je;I.viewport=new Te;let F=new Je;F.viewport=new Te;let A=[I,F],w=new Oa,O=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let wt=v[ot];return wt===void 0&&(wt=new mr,v[ot]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(ot){let wt=v[ot];return wt===void 0&&(wt=new mr,v[ot]=wt),wt.getGripSpace()},this.getHand=function(ot){let wt=v[ot];return wt===void 0&&(wt=new mr,v[ot]=wt),wt.getHandSpace()};function q(ot){let wt=x.indexOf(ot.inputSource);if(wt===-1)return;let It=v[wt];It!==void 0&&(It.update(ot.inputSource,ot.frame,c||o),It.dispatchEvent({type:ot.type,data:ot.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",it);for(let ot=0;ot<v.length;ot++){let wt=x[ot];wt!==null&&(x[ot]=null,v[ot].disconnect(wt))}O=null,Y=null,M.reset(),t.setRenderTarget(p),d=null,f=null,h=null,s=null,S=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){a=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",it),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,yt=null,kt=null;m.depth&&(kt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=m.stencil?_s:ps,yt=m.stencil?Is:ji);let At={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(At),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new ui(f.textureWidth,f.textureHeight,{format:Qn,type:pi,depthTexture:new lo(f.textureWidth,f.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let It={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new ui(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function it(ot){for(let wt=0;wt<ot.removed.length;wt++){let It=ot.removed[wt],yt=x.indexOf(It);yt>=0&&(x[yt]=null,v[yt].disconnect(It))}for(let wt=0;wt<ot.added.length;wt++){let It=ot.added[wt],yt=x.indexOf(It);if(yt===-1){for(let At=0;At<v.length;At++)if(At>=x.length){x.push(It),yt=At;break}else if(x[At]===null){x[At]=It,yt=At;break}if(yt===-1)break}let kt=v[yt];kt&&kt.connect(It)}}let j=new z,ut=new z;function K(ot,wt,It){j.setFromMatrixPosition(wt.matrixWorld),ut.setFromMatrixPosition(It.matrixWorld);let yt=j.distanceTo(ut),kt=wt.projectionMatrix.elements,At=It.projectionMatrix.elements,Ut=kt[14]/(kt[10]-1),Jt=kt[14]/(kt[10]+1),pt=(kt[9]+1)/kt[5],mt=(kt[9]-1)/kt[5],D=(kt[8]-1)/kt[0],vt=(At[8]+1)/At[0],E=Ut*D,B=Ut*vt,N=yt/(-D+vt),W=N*-D;if(wt.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(W),ot.translateZ(N),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert(),kt[10]===-1)ot.projectionMatrix.copy(wt.projectionMatrix),ot.projectionMatrixInverse.copy(wt.projectionMatrixInverse);else{let b=Ut+N,_=Jt+N,y=E-W,R=B+(yt-W),U=pt*Jt/_*b,V=mt*Jt/_*b;ot.projectionMatrix.makePerspective(y,R,U,V,b,_),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}}function et(ot,wt){wt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(wt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let wt=ot.near,It=ot.far;M.texture!==null&&(M.depthNear>0&&(wt=M.depthNear),M.depthFar>0&&(It=M.depthFar)),w.near=F.near=I.near=wt,w.far=F.far=I.far=It,(O!==w.near||Y!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),O=w.near,Y=w.far),I.layers.mask=ot.layers.mask|2,F.layers.mask=ot.layers.mask|4,w.layers.mask=I.layers.mask|F.layers.mask;let yt=ot.parent,kt=w.cameras;et(w,yt);for(let At=0;At<kt.length;At++)et(kt[At],yt);kt.length===2?K(w,I,F):w.projectionMatrix.copy(I.projectionMatrix),dt(ot,w,yt)};function dt(ot,wt,It){It===null?ot.matrix.copy(wt.matrixWorld):(ot.matrix.copy(It.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(wt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(wt.projectionMatrix),ot.projectionMatrixInverse.copy(wt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=cr*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ot){l=ot,f!==null&&(f.fixedFoveation=ot),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ot)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(w)};let _t=null;function xt(ot,wt){if(u=wt.getViewerPose(c||o),g=wt,u!==null){let It=u.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let yt=!1;It.length!==w.cameras.length&&(w.cameras.length=0,yt=!0);for(let Ut=0;Ut<It.length;Ut++){let Jt=It[Ut],pt=null;if(d!==null)pt=d.getViewport(Jt);else{let D=h.getViewSubImage(f,Jt);pt=D.viewport,Ut===0&&(t.setRenderTargetTextures(S,D.colorTexture,f.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(S))}let mt=A[Ut];mt===void 0&&(mt=new Je,mt.layers.enable(Ut),mt.viewport=new Te,A[Ut]=mt),mt.matrix.fromArray(Jt.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Jt.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(pt.x,pt.y,pt.width,pt.height),Ut===0&&(w.matrix.copy(mt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),yt===!0&&w.cameras.push(mt)}let kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let Ut=h.getDepthInformation(It[0]);Ut&&Ut.isValid&&Ut.texture&&M.init(t,Ut,s.renderState)}}for(let It=0;It<v.length;It++){let yt=x[It],kt=v[It];yt!==null&&kt!==void 0&&kt.update(yt,wt,c||o)}_t&&_t(ot,wt),wt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:wt}),g=null}let gt=new Uf;gt.setAnimationLoop(xt),this.setAnimationLoop=function(ot){_t=ot},this.dispose=function(){}}},Us=new mn,o2=new ge;function a2(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,nh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),M(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),v=S.envMap,x=S.envMapRotation;v&&(m.envMap.value=v,Us.copy(x),Us.x*=-1,Us.y*=-1,Us.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),m.envMapRotation.value.setFromMatrix4(o2.makeRotationFromEuler(Us)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l2(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){let x=v.program;n.uniformBlockBinding(S,x)}function c(S,v){let x=s[S.id];x===void 0&&(g(S),x=u(S),s[S.id]=x,S.addEventListener("dispose",m));let C=v.program;n.updateUBOMapping(S,C);let T=t.render.frame;r[S.id]!==T&&(f(S),r[S.id]=T)}function u(S){let v=h();S.__bindingPointIndex=v;let x=i.createBuffer(),C=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let v=s[S.id],x=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,I=x.length;T<I;T++){let F=Array.isArray(x[T])?x[T]:[x[T]];for(let A=0,w=F.length;A<w;A++){let O=F[A];if(d(O,T,A,C)===!0){let Y=O.__offset,q=Array.isArray(O.value)?O.value:[O.value],G=0;for(let it=0;it<q.length;it++){let j=q[it],ut=M(j);typeof j=="number"||typeof j=="boolean"?(O.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,Y+G,O.__data)):j.isMatrix3?(O.__data[0]=j.elements[0],O.__data[1]=j.elements[1],O.__data[2]=j.elements[2],O.__data[3]=0,O.__data[4]=j.elements[3],O.__data[5]=j.elements[4],O.__data[6]=j.elements[5],O.__data[7]=0,O.__data[8]=j.elements[6],O.__data[9]=j.elements[7],O.__data[10]=j.elements[8],O.__data[11]=0):(j.toArray(O.__data,G),G+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,v,x,C){let T=S.value,I=v+"_"+x;if(C[I]===void 0)return typeof T=="number"||typeof T=="boolean"?C[I]=T:C[I]=T.clone(),!0;{let F=C[I];if(typeof T=="number"||typeof T=="boolean"){if(F!==T)return C[I]=T,!0}else if(F.equals(T)===!1)return F.copy(T),!0}return!1}function g(S){let v=S.uniforms,x=0,C=16;for(let I=0,F=v.length;I<F;I++){let A=Array.isArray(v[I])?v[I]:[v[I]];for(let w=0,O=A.length;w<O;w++){let Y=A[w],q=Array.isArray(Y.value)?Y.value:[Y.value];for(let G=0,it=q.length;G<it;G++){let j=q[G],ut=M(j),K=x%C,et=K%ut.boundary,dt=K+et;x+=et,dt!==0&&C-dt<ut.storage&&(x+=C-dt),Y.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=x,x+=ut.storage}}}let T=x%C;return T>0&&(x+=C-T),S.__size=x,S.__cache={},this}function M(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){let v=S.target;v.removeEventListener("dispose",m);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Fl=class{constructor(t={}){let{canvas:e=tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),M=new Int32Array(4),m=null,p=null,S=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this.toneMapping=Li,this.toneMappingExposure=1;let x=this,C=!1,T=0,I=0,F=null,A=-1,w=null,O=new Te,Y=new Te,q=null,G=new Kt(0),it=0,j=e.width,ut=e.height,K=1,et=null,dt=null,_t=new Te(0,0,j,ut),xt=new Te(0,0,j,ut),gt=!1,ot=new xr,wt=!1,It=!1;this.transmissionResolutionScale=1;let yt=new ge,kt=new ge,At=new z,Ut=new Te,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function mt(){return F===null?K:1}let D=n;function vt(L,Z){return e.getContext(L,Z)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"174"}`),e.addEventListener("webglcontextlost",P,!1),e.addEventListener("webglcontextrestored",H,!1),e.addEventListener("webglcontextcreationerror",st,!1),D===null){let Z="webgl2";if(D=vt(Z,L),D===null)throw vt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let E,B,N,W,b,_,y,R,U,V,k,Q,tt,ht,Ct,lt,Tt,Nt,Dt,bt,Yt,qt,Wt,X;function Pt(){E=new E1(D),E.init(),qt=new i2(D,E),B=new y1(D,E,t,qt),N=new e2(D,E),B.reverseDepthBuffer&&f&&N.buffers.depth.setReversed(!0),W=new R1(D),b=new Gg,_=new n2(D,E,N,b,B,qt,W),y=new M1(x),R=new w1(x),U=new Np(D),Wt=new _1(D,U),V=new A1(D,U,W,Wt),k=new P1(D,V,U,W),Dt=new I1(D,B,_),lt=new v1(b),Q=new Vg(x,y,R,E,B,Wt,lt),tt=new a2(x,b),ht=new Wg,Ct=new $g(E),Nt=new g1(x,y,R,N,k,d,l),Tt=new jg(x,k,B),X=new l2(D,W,B,N),bt=new x1(D,E,W),Yt=new C1(D,E,W),W.programs=Q.programs,x.capabilities=B,x.extensions=E,x.properties=b,x.renderLists=ht,x.shadowMap=Tt,x.state=N,x.info=W}Pt();let J=new vh(x,D);this.xr=J,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let L=E.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=E.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(L){L!==void 0&&(K=L,this.setSize(j,ut,!1))},this.getSize=function(L){return L.set(j,ut)},this.setSize=function(L,Z,rt=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=L,ut=Z,e.width=Math.floor(L*K),e.height=Math.floor(Z*K),rt===!0&&(e.style.width=L+"px",e.style.height=Z+"px"),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(j*K,ut*K).floor()},this.setDrawingBufferSize=function(L,Z,rt){j=L,ut=Z,K=rt,e.width=Math.floor(L*rt),e.height=Math.floor(Z*rt),this.setViewport(0,0,L,Z)},this.getCurrentViewport=function(L){return L.copy(O)},this.getViewport=function(L){return L.copy(_t)},this.setViewport=function(L,Z,rt,at){L.isVector4?_t.set(L.x,L.y,L.z,L.w):_t.set(L,Z,rt,at),N.viewport(O.copy(_t).multiplyScalar(K).round())},this.getScissor=function(L){return L.copy(xt)},this.setScissor=function(L,Z,rt,at){L.isVector4?xt.set(L.x,L.y,L.z,L.w):xt.set(L,Z,rt,at),N.scissor(Y.copy(xt).multiplyScalar(K).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(L){N.setScissorTest(gt=L)},this.setOpaqueSort=function(L){et=L},this.setTransparentSort=function(L){dt=L},this.getClearColor=function(L){return L.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(L=!0,Z=!0,rt=!0){let at=0;if(L){let $=!1;if(F!==null){let Rt=F.texture.format;$=Rt===il||Rt===nl||Rt===el}if($){let Rt=F.texture.type,Ot=Rt===pi||Rt===ji||Rt===wr||Rt===Is||Rt===Qa||Rt===ja,Vt=Nt.getClearColor(),Ht=Nt.getClearAlpha(),te=Vt.r,ee=Vt.g,Zt=Vt.b;Ot?(g[0]=te,g[1]=ee,g[2]=Zt,g[3]=Ht,D.clearBufferuiv(D.COLOR,0,g)):(M[0]=te,M[1]=ee,M[2]=Zt,M[3]=Ht,D.clearBufferiv(D.COLOR,0,M))}else at|=D.COLOR_BUFFER_BIT}Z&&(at|=D.DEPTH_BUFFER_BIT),rt&&(at|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",P,!1),e.removeEventListener("webglcontextrestored",H,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Nt.dispose(),ht.dispose(),Ct.dispose(),b.dispose(),y.dispose(),R.dispose(),k.dispose(),Wt.dispose(),X.dispose(),Q.dispose(),J.dispose(),J.removeEventListener("sessionstart",Ft),J.removeEventListener("sessionend",Xt),ye.stop()};function P(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let L=W.autoReset,Z=Tt.enabled,rt=Tt.autoUpdate,at=Tt.needsUpdate,$=Tt.type;Pt(),W.autoReset=L,Tt.enabled=Z,Tt.autoUpdate=rt,Tt.needsUpdate=at,Tt.type=$}function st(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ft(L){let Z=L.target;Z.removeEventListener("dispose",ft),Et(Z)}function Et(L){Mt(L),b.remove(L)}function Mt(L){let Z=b.get(L).programs;Z!==void 0&&(Z.forEach(function(rt){Q.releaseProgram(rt)}),L.isShaderMaterial&&Q.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,rt,at,$,Rt){Z===null&&(Z=Jt);let Ot=$.isMesh&&$.matrixWorld.determinant()<0,Vt=Jl(L,Z,rt,at,$);N.setMaterial(at,Ot);let Ht=rt.index,te=1;if(at.wireframe===!0){if(Ht=V.getWireframeAttribute(rt),Ht===void 0)return;te=2}let ee=rt.drawRange,Zt=rt.attributes.position,fe=ee.start*te,be=(ee.start+ee.count)*te;Rt!==null&&(fe=Math.max(fe,Rt.start*te),be=Math.min(be,(Rt.start+Rt.count)*te)),Ht!==null?(fe=Math.max(fe,0),be=Math.min(be,Ht.count)):Zt!=null&&(fe=Math.max(fe,0),be=Math.min(be,Zt.count));let Xe=be-fe;if(Xe<0||Xe===1/0)return;Wt.setup($,at,Vt,rt,Ht);let ze,me=bt;if(Ht!==null&&(ze=U.get(Ht),me=Yt,me.setIndex(ze)),$.isMesh)at.wireframe===!0?(N.setLineWidth(at.wireframeLinewidth*mt()),me.setMode(D.LINES)):me.setMode(D.TRIANGLES);else if($.isLine){let $t=at.linewidth;$t===void 0&&($t=1),N.setLineWidth($t*mt()),$.isLineSegments?me.setMode(D.LINES):$.isLineLoop?me.setMode(D.LINE_LOOP):me.setMode(D.LINE_STRIP)}else $.isPoints?me.setMode(D.POINTS):$.isSprite&&me.setMode(D.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)ts("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(E.get("WEBGL_multi_draw"))me.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let $t=$._multiDrawStarts,an=$._multiDrawCounts,Se=$._multiDrawCount,ei=Ht?U.get(Ht).bytesPerElement:1,Xs=b.get(at).currentProgram.getUniforms();for(let Fn=0;Fn<Se;Fn++)Xs.setValue(D,"_gl_DrawID",Fn),me.render($t[Fn]/ei,an[Fn])}else if($.isInstancedMesh)me.renderInstances(fe,Xe,$.count);else if(rt.isInstancedBufferGeometry){let $t=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,an=Math.min(rt.instanceCount,$t);me.renderInstances(fe,Xe,an)}else me.render(fe,Xe)};function nt(L,Z,rt){L.transparent===!0&&L.side===Fe&&L.forceSinglePass===!1?(L.side=nn,L.needsUpdate=!0,le(L,Z,rt),L.side=Ai,L.needsUpdate=!0,le(L,Z,rt),L.side=Fe):le(L,Z,rt)}this.compile=function(L,Z,rt=null){rt===null&&(rt=L),p=Ct.get(rt),p.init(Z),v.push(p),rt.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),L!==rt&&L.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let at=new Set;return L.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Rt=$.material;if(Rt)if(Array.isArray(Rt))for(let Ot=0;Ot<Rt.length;Ot++){let Vt=Rt[Ot];nt(Vt,rt,$),at.add(Vt)}else nt(Rt,rt,$),at.add(Rt)}),p=v.pop(),at},this.compileAsync=function(L,Z,rt=null){let at=this.compile(L,Z,rt);return new Promise($=>{function Rt(){if(at.forEach(function(Ot){b.get(Ot).currentProgram.isReady()&&at.delete(Ot)}),at.size===0){$(L);return}setTimeout(Rt,10)}E.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let jt=null;function Gt(L){jt&&jt(L)}function Ft(){ye.stop()}function Xt(){ye.start()}let ye=new Uf;ye.setAnimationLoop(Gt),typeof self<"u"&&ye.setContext(self),this.setAnimationLoop=function(L){jt=L,J.setAnimationLoop(L),L===null?ye.stop():ye.start()},J.addEventListener("sessionstart",Ft),J.addEventListener("sessionend",Xt),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(Z),Z=J.getCamera()),L.isScene===!0&&L.onBeforeRender(x,L,Z,F),p=Ct.get(L,v.length),p.init(Z),v.push(p),kt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ot.setFromProjectionMatrix(kt),It=this.localClippingEnabled,wt=lt.init(this.clippingPlanes,It),m=ht.get(L,S.length),m.init(),S.push(m),J.enabled===!0&&J.isPresenting===!0){let Rt=x.xr.getDepthSensingMesh();Rt!==null&&Ee(Rt,Z,-1/0,x.sortObjects)}Ee(L,Z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(et,dt),pt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,pt&&Nt.addToRenderList(m,L),this.info.render.frame++,wt===!0&&lt.beginShadows();let rt=p.state.shadowsArray;Tt.render(rt,L,Z),wt===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let at=m.opaque,$=m.transmissive;if(p.setupLights(),Z.isArrayCamera){let Rt=Z.cameras;if($.length>0)for(let Ot=0,Vt=Rt.length;Ot<Vt;Ot++){let Ht=Rt[Ot];Yn(at,$,L,Ht)}pt&&Nt.render(L);for(let Ot=0,Vt=Rt.length;Ot<Vt;Ot++){let Ht=Rt[Ot];on(m,L,Ht,Ht.viewport)}}else $.length>0&&Yn(at,$,L,Z),pt&&Nt.render(L),on(m,L,Z);F!==null&&I===0&&(_.updateMultisampleRenderTarget(F),_.updateRenderTargetMipmap(F)),L.isScene===!0&&L.onAfterRender(x,L,Z),Wt.resetDefaultState(),A=-1,w=null,v.pop(),v.length>0?(p=v[v.length-1],wt===!0&&lt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Ee(L,Z,rt,at){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)rt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ot.intersectsSprite(L)){at&&Ut.setFromMatrixPosition(L.matrixWorld).applyMatrix4(kt);let Ot=k.update(L),Vt=L.material;Vt.visible&&m.push(L,Ot,Vt,rt,Ut.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ot.intersectsObject(L))){let Ot=k.update(L),Vt=L.material;if(at&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ut.copy(L.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Ut.copy(Ot.boundingSphere.center)),Ut.applyMatrix4(L.matrixWorld).applyMatrix4(kt)),Array.isArray(Vt)){let Ht=Ot.groups;for(let te=0,ee=Ht.length;te<ee;te++){let Zt=Ht[te],fe=Vt[Zt.materialIndex];fe&&fe.visible&&m.push(L,Ot,fe,rt,Ut.z,Zt)}}else Vt.visible&&m.push(L,Ot,Vt,rt,Ut.z,null)}}let Rt=L.children;for(let Ot=0,Vt=Rt.length;Ot<Vt;Ot++)Ee(Rt[Ot],Z,rt,at)}function on(L,Z,rt,at){let $=L.opaque,Rt=L.transmissive,Ot=L.transparent;p.setupLightsView(rt),wt===!0&&lt.setGlobalState(x.clippingPlanes,rt),at&&N.viewport(O.copy(at)),$.length>0&&vi($,Z,rt),Rt.length>0&&vi(Rt,Z,rt),Ot.length>0&&vi(Ot,Z,rt),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function Yn(L,Z,rt,at){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[at.id]===void 0&&(p.state.transmissionRenderTarget[at.id]=new ui(1,1,{generateMipmaps:!0,type:E.has("EXT_color_buffer_half_float")||E.has("EXT_color_buffer_float")?Er:pi,minFilter:oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));let Rt=p.state.transmissionRenderTarget[at.id],Ot=at.viewport||O;Rt.setSize(Ot.z*x.transmissionResolutionScale,Ot.w*x.transmissionResolutionScale);let Vt=x.getRenderTarget();x.setRenderTarget(Rt),x.getClearColor(G),it=x.getClearAlpha(),it<1&&x.setClearColor(16777215,.5),x.clear(),pt&&Nt.render(rt);let Ht=x.toneMapping;x.toneMapping=Li;let te=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),p.setupLightsView(at),wt===!0&&lt.setGlobalState(x.clippingPlanes,at),vi(L,rt,at),_.updateMultisampleRenderTarget(Rt),_.updateRenderTargetMipmap(Rt),E.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Zt=0,fe=Z.length;Zt<fe;Zt++){let be=Z[Zt],Xe=be.object,ze=be.geometry,me=be.material,$t=be.group;if(me.side===Fe&&Xe.layers.test(at.layers)){let an=me.side;me.side=nn,me.needsUpdate=!0,Bi(Xe,rt,at,ze,me,$t),me.side=an,me.needsUpdate=!0,ee=!0}}ee===!0&&(_.updateMultisampleRenderTarget(Rt),_.updateRenderTargetMipmap(Rt))}x.setRenderTarget(Vt),x.setClearColor(G,it),te!==void 0&&(at.viewport=te),x.toneMapping=Ht}function vi(L,Z,rt){let at=Z.isScene===!0?Z.overrideMaterial:null;for(let $=0,Rt=L.length;$<Rt;$++){let Ot=L[$],Vt=Ot.object,Ht=Ot.geometry,te=at===null?Ot.material:at,ee=Ot.group;Vt.layers.test(rt.layers)&&Bi(Vt,Z,rt,Ht,te,ee)}}function Bi(L,Z,rt,at,$,Rt){L.onBeforeRender(x,Z,rt,at,$,Rt),L.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),$.onBeforeRender(x,Z,rt,at,L,Rt),$.transparent===!0&&$.side===Fe&&$.forceSinglePass===!1?($.side=nn,$.needsUpdate=!0,x.renderBufferDirect(rt,Z,at,$,L,Rt),$.side=Ai,$.needsUpdate=!0,x.renderBufferDirect(rt,Z,at,$,L,Rt),$.side=Fe):x.renderBufferDirect(rt,Z,at,$,L,Rt),L.onAfterRender(x,Z,rt,at,$,Rt)}function le(L,Z,rt){Z.isScene!==!0&&(Z=Jt);let at=b.get(L),$=p.state.lights,Rt=p.state.shadowsArray,Ot=$.state.version,Vt=Q.getParameters(L,$.state,Rt,Z,rt),Ht=Q.getProgramCacheKey(Vt),te=at.programs;at.environment=L.isMeshStandardMaterial?Z.environment:null,at.fog=Z.fog,at.envMap=(L.isMeshStandardMaterial?R:y).get(L.envMap||at.environment),at.envMapRotation=at.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,te===void 0&&(L.addEventListener("dispose",ft),te=new Map,at.programs=te);let ee=te.get(Ht);if(ee!==void 0){if(at.currentProgram===ee&&at.lightsStateVersion===Ot)return Ae(L,Vt),ee}else Vt.uniforms=Q.getUniforms(L),L.onBeforeCompile(Vt,x),ee=Q.acquireProgram(Vt,Ht),te.set(Ht,ee),at.uniforms=Vt.uniforms;let Zt=at.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Zt.clippingPlanes=lt.uniform),Ae(L,Vt),at.needsLights=St(L),at.lightsStateVersion=Ot,at.needsLights&&(Zt.ambientLightColor.value=$.state.ambient,Zt.lightProbe.value=$.state.probe,Zt.directionalLights.value=$.state.directional,Zt.directionalLightShadows.value=$.state.directionalShadow,Zt.spotLights.value=$.state.spot,Zt.spotLightShadows.value=$.state.spotShadow,Zt.rectAreaLights.value=$.state.rectArea,Zt.ltc_1.value=$.state.rectAreaLTC1,Zt.ltc_2.value=$.state.rectAreaLTC2,Zt.pointLights.value=$.state.point,Zt.pointLightShadows.value=$.state.pointShadow,Zt.hemisphereLights.value=$.state.hemi,Zt.directionalShadowMap.value=$.state.directionalShadowMap,Zt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Zt.spotShadowMap.value=$.state.spotShadowMap,Zt.spotLightMatrix.value=$.state.spotLightMatrix,Zt.spotLightMap.value=$.state.spotLightMap,Zt.pointShadowMap.value=$.state.pointShadowMap,Zt.pointShadowMatrix.value=$.state.pointShadowMatrix),at.currentProgram=ee,at.uniformsList=null,ee}function ue(L){if(L.uniformsList===null){let Z=L.currentProgram.getUniforms();L.uniformsList=Rr.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function Ae(L,Z){let rt=b.get(L);rt.outputColorSpace=Z.outputColorSpace,rt.batching=Z.batching,rt.batchingColor=Z.batchingColor,rt.instancing=Z.instancing,rt.instancingColor=Z.instancingColor,rt.instancingMorph=Z.instancingMorph,rt.skinning=Z.skinning,rt.morphTargets=Z.morphTargets,rt.morphNormals=Z.morphNormals,rt.morphColors=Z.morphColors,rt.morphTargetsCount=Z.morphTargetsCount,rt.numClippingPlanes=Z.numClippingPlanes,rt.numIntersection=Z.numClipIntersection,rt.vertexAlphas=Z.vertexAlphas,rt.vertexTangents=Z.vertexTangents,rt.toneMapping=Z.toneMapping}function Jl(L,Z,rt,at,$){Z.isScene!==!0&&(Z=Jt),_.resetTextureUnits();let Rt=Z.fog,Ot=at.isMeshStandardMaterial?Z.environment:null,Vt=F===null?x.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:xs,Ht=(at.isMeshStandardMaterial?R:y).get(at.envMap||Ot),te=at.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ee=!!rt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Zt=!!rt.morphAttributes.position,fe=!!rt.morphAttributes.normal,be=!!rt.morphAttributes.color,Xe=Li;at.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Xe=x.toneMapping);let ze=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,me=ze!==void 0?ze.length:0,$t=b.get(at),an=p.state.lights;if(wt===!0&&(It===!0||L!==w)){let bn=L===w&&at.id===A;lt.setState(at,L,bn)}let Se=!1;at.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==an.state.version||$t.outputColorSpace!==Vt||$.isBatchedMesh&&$t.batching===!1||!$.isBatchedMesh&&$t.batching===!0||$.isBatchedMesh&&$t.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&$t.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&$t.instancing===!1||!$.isInstancedMesh&&$t.instancing===!0||$.isSkinnedMesh&&$t.skinning===!1||!$.isSkinnedMesh&&$t.skinning===!0||$.isInstancedMesh&&$t.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&$t.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&$t.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&$t.instancingMorph===!1&&$.morphTexture!==null||$t.envMap!==Ht||at.fog===!0&&$t.fog!==Rt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==lt.numPlanes||$t.numIntersection!==lt.numIntersection)||$t.vertexAlphas!==te||$t.vertexTangents!==ee||$t.morphTargets!==Zt||$t.morphNormals!==fe||$t.morphColors!==be||$t.toneMapping!==Xe||$t.morphTargetsCount!==me)&&(Se=!0):(Se=!0,$t.__version=at.version);let ei=$t.currentProgram;Se===!0&&(ei=le(at,Z,$));let Xs=!1,Fn=!1,zr=!1,Pe=ei.getUniforms(),Zn=$t.uniforms;if(N.useProgram(ei.program)&&(Xs=!0,Fn=!0,zr=!0),at.id!==A&&(A=at.id,Fn=!0),Xs||w!==L){N.buffers.depth.getReversed()?(yt.copy(L.projectionMatrix),nf(yt),sf(yt),Pe.setValue(D,"projectionMatrix",yt)):Pe.setValue(D,"projectionMatrix",L.projectionMatrix),Pe.setValue(D,"viewMatrix",L.matrixWorldInverse);let Pn=Pe.map.cameraPosition;Pn!==void 0&&Pn.setValue(D,At.setFromMatrixPosition(L.matrixWorld)),B.logarithmicDepthBuffer&&Pe.setValue(D,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Pe.setValue(D,"isOrthographic",L.isOrthographicCamera===!0),w!==L&&(w=L,Fn=!0,zr=!0)}if($.isSkinnedMesh){Pe.setOptional(D,$,"bindMatrix"),Pe.setOptional(D,$,"bindMatrixInverse");let bn=$.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Pe.setValue(D,"boneTexture",bn.boneTexture,_))}$.isBatchedMesh&&(Pe.setOptional(D,$,"batchingTexture"),Pe.setValue(D,"batchingTexture",$._matricesTexture,_),Pe.setOptional(D,$,"batchingIdTexture"),Pe.setValue(D,"batchingIdTexture",$._indirectTexture,_),Pe.setOptional(D,$,"batchingColorTexture"),$._colorsTexture!==null&&Pe.setValue(D,"batchingColorTexture",$._colorsTexture,_));let Jn=rt.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&Dt.update($,rt,ei),(Fn||$t.receiveShadow!==$.receiveShadow)&&($t.receiveShadow=$.receiveShadow,Pe.setValue(D,"receiveShadow",$.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(Zn.envMap.value=Ht,Zn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&Z.environment!==null&&(Zn.envMapIntensity.value=Z.environmentIntensity),Fn&&(Pe.setValue(D,"toneMappingExposure",x.toneMappingExposure),$t.needsLights&&$l(Zn,zr),Rt&&at.fog===!0&&tt.refreshFogUniforms(Zn,Rt),tt.refreshMaterialUniforms(Zn,at,K,ut,p.state.transmissionRenderTarget[L.id]),Rr.upload(D,ue($t),Zn,_)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Rr.upload(D,ue($t),Zn,_),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Pe.setValue(D,"center",$.center),Pe.setValue(D,"modelViewMatrix",$.modelViewMatrix),Pe.setValue(D,"normalMatrix",$.normalMatrix),Pe.setValue(D,"modelMatrix",$.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let bn=at.uniformsGroups;for(let Pn=0,Kl=bn.length;Pn<Kl;Pn++){let ls=bn[Pn];X.update(ls,ei),X.bind(ls,ei)}}return ei}function $l(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function St(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(L,Z,rt){b.get(L.texture).__webglTexture=Z,b.get(L.depthTexture).__webglTexture=rt;let at=b.get(L);at.__hasExternalTextures=!0,at.__autoAllocateDepthBuffer=rt===void 0,at.__autoAllocateDepthBuffer||E.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,Z){let rt=b.get(L);rt.__webglFramebuffer=Z,rt.__useDefaultFramebuffer=Z===void 0};let Ce=D.createFramebuffer();this.setRenderTarget=function(L,Z=0,rt=0){F=L,T=Z,I=rt;let at=!0,$=null,Rt=!1,Ot=!1;if(L){let Ht=b.get(L);if(Ht.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(D.FRAMEBUFFER,null),at=!1;else if(Ht.__webglFramebuffer===void 0)_.setupRenderTarget(L);else if(Ht.__hasExternalTextures)_.rebindTextures(L,b.get(L.texture).__webglTexture,b.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Zt=L.depthTexture;if(Ht.__boundDepthTexture!==Zt){if(Zt!==null&&b.has(Zt)&&(L.width!==Zt.image.width||L.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_.setupDepthRenderbuffer(L)}}let te=L.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Ot=!0);let ee=b.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ee[Z])?$=ee[Z][rt]:$=ee[Z],Rt=!0):L.samples>0&&_.useMultisampledRTT(L)===!1?$=b.get(L).__webglMultisampledFramebuffer:Array.isArray(ee)?$=ee[rt]:$=ee,O.copy(L.viewport),Y.copy(L.scissor),q=L.scissorTest}else O.copy(_t).multiplyScalar(K).floor(),Y.copy(xt).multiplyScalar(K).floor(),q=gt;if(rt!==0&&($=Ce),N.bindFramebuffer(D.FRAMEBUFFER,$)&&at&&N.drawBuffers(L,$),N.viewport(O),N.scissor(Y),N.setScissorTest(q),Rt){let Ht=b.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ht.__webglTexture,rt)}else if(Ot){let Ht=b.get(L.texture),te=Z;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ht.__webglTexture,rt,te)}else if(L!==null&&rt!==0){let Ht=b.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ht.__webglTexture,rt)}A=-1},this.readRenderTargetPixels=function(L,Z,rt,at,$,Rt,Ot){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=b.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ot!==void 0&&(Vt=Vt[Ot]),Vt){N.bindFramebuffer(D.FRAMEBUFFER,Vt);try{let Ht=L.texture,te=Ht.format,ee=Ht.type;if(!B.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-at&&rt>=0&&rt<=L.height-$&&D.readPixels(Z,rt,at,$,qt.convert(te),qt.convert(ee),Rt)}finally{let Ht=F!==null?b.get(F).__webglFramebuffer:null;N.bindFramebuffer(D.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(L,Z,rt,at,$,Rt,Ot){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=b.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ot!==void 0&&(Vt=Vt[Ot]),Vt){let Ht=L.texture,te=Ht.format,ee=Ht.type;if(!B.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=L.width-at&&rt>=0&&rt<=L.height-$){N.bindFramebuffer(D.FRAMEBUFFER,Vt);let Zt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Zt),D.bufferData(D.PIXEL_PACK_BUFFER,Rt.byteLength,D.STREAM_READ),D.readPixels(Z,rt,at,$,qt.convert(te),qt.convert(ee),0);let fe=F!==null?b.get(F).__webglFramebuffer:null;N.bindFramebuffer(D.FRAMEBUFFER,fe);let be=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ef(D,be,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Zt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Rt),D.deleteBuffer(Zt),D.deleteSync(be),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,Z=null,rt=0){L.isTexture!==!0&&(ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,L=arguments[1]);let at=Math.pow(2,-rt),$=Math.floor(L.image.width*at),Rt=Math.floor(L.image.height*at),Ot=Z!==null?Z.x:0,Vt=Z!==null?Z.y:0;_.setTexture2D(L,0),D.copyTexSubImage2D(D.TEXTURE_2D,rt,0,0,Ot,Vt,$,Rt),N.unbindTexture()};let We=D.createFramebuffer(),fn=D.createFramebuffer();this.copyTextureToTexture=function(L,Z,rt=null,at=null,$=0,Rt=null){L.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture function signature has changed."),at=arguments[0]||null,L=arguments[1],Z=arguments[2],Rt=arguments[3]||0,rt=null),Rt===null&&($!==0?(ts("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=$,$=0):Rt=0);let Ot,Vt,Ht,te,ee,Zt,fe,be,Xe,ze=L.isCompressedTexture?L.mipmaps[Rt]:L.image;if(rt!==null)Ot=rt.max.x-rt.min.x,Vt=rt.max.y-rt.min.y,Ht=rt.isBox3?rt.max.z-rt.min.z:1,te=rt.min.x,ee=rt.min.y,Zt=rt.isBox3?rt.min.z:0;else{let Jn=Math.pow(2,-$);Ot=Math.floor(ze.width*Jn),Vt=Math.floor(ze.height*Jn),L.isDataArrayTexture?Ht=ze.depth:L.isData3DTexture?Ht=Math.floor(ze.depth*Jn):Ht=1,te=0,ee=0,Zt=0}at!==null?(fe=at.x,be=at.y,Xe=at.z):(fe=0,be=0,Xe=0);let me=qt.convert(Z.format),$t=qt.convert(Z.type),an;Z.isData3DTexture?(_.setTexture3D(Z,0),an=D.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(_.setTexture2DArray(Z,0),an=D.TEXTURE_2D_ARRAY):(_.setTexture2D(Z,0),an=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Z.unpackAlignment);let Se=D.getParameter(D.UNPACK_ROW_LENGTH),ei=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Xs=D.getParameter(D.UNPACK_SKIP_PIXELS),Fn=D.getParameter(D.UNPACK_SKIP_ROWS),zr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ze.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ze.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,te),D.pixelStorei(D.UNPACK_SKIP_ROWS,ee),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Zt);let Pe=L.isDataArrayTexture||L.isData3DTexture,Zn=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isDepthTexture){let Jn=b.get(L),bn=b.get(Z),Pn=b.get(Jn.__renderTarget),Kl=b.get(bn.__renderTarget);N.bindFramebuffer(D.READ_FRAMEBUFFER,Pn.__webglFramebuffer),N.bindFramebuffer(D.DRAW_FRAMEBUFFER,Kl.__webglFramebuffer);for(let ls=0;ls<Ht;ls++)Pe&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,b.get(L).__webglTexture,$,Zt+ls),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,b.get(Z).__webglTexture,Rt,Xe+ls)),D.blitFramebuffer(te,ee,Ot,Vt,fe,be,Ot,Vt,D.DEPTH_BUFFER_BIT,D.NEAREST);N.bindFramebuffer(D.READ_FRAMEBUFFER,null),N.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if($!==0||L.isRenderTargetTexture||b.has(L)){let Jn=b.get(L),bn=b.get(Z);N.bindFramebuffer(D.READ_FRAMEBUFFER,We),N.bindFramebuffer(D.DRAW_FRAMEBUFFER,fn);for(let Pn=0;Pn<Ht;Pn++)Pe?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Jn.__webglTexture,$,Zt+Pn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Jn.__webglTexture,$),Zn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bn.__webglTexture,Rt,Xe+Pn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,bn.__webglTexture,Rt),$!==0?D.blitFramebuffer(te,ee,Ot,Vt,fe,be,Ot,Vt,D.COLOR_BUFFER_BIT,D.NEAREST):Zn?D.copyTexSubImage3D(an,Rt,fe,be,Xe+Pn,te,ee,Ot,Vt):D.copyTexSubImage2D(an,Rt,fe,be,te,ee,Ot,Vt);N.bindFramebuffer(D.READ_FRAMEBUFFER,null),N.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Zn?L.isDataTexture||L.isData3DTexture?D.texSubImage3D(an,Rt,fe,be,Xe,Ot,Vt,Ht,me,$t,ze.data):Z.isCompressedArrayTexture?D.compressedTexSubImage3D(an,Rt,fe,be,Xe,Ot,Vt,Ht,me,ze.data):D.texSubImage3D(an,Rt,fe,be,Xe,Ot,Vt,Ht,me,$t,ze):L.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Rt,fe,be,Ot,Vt,me,$t,ze.data):L.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Rt,fe,be,ze.width,ze.height,me,ze.data):D.texSubImage2D(D.TEXTURE_2D,Rt,fe,be,Ot,Vt,me,$t,ze);D.pixelStorei(D.UNPACK_ROW_LENGTH,Se),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ei),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Xs),D.pixelStorei(D.UNPACK_SKIP_ROWS,Fn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zr),Rt===0&&Z.generateMipmaps&&D.generateMipmap(an),N.unbindTexture()},this.copyTextureToTexture3D=function(L,Z,rt=null,at=null,$=0){return L.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,at=arguments[1]||null,L=arguments[2],Z=arguments[3],$=arguments[4]||0),ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,Z,rt,at,$)},this.initRenderTarget=function(L){b.get(L).__webglFramebuffer===void 0&&_.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?_.setTextureCube(L,0):L.isData3DTexture?_.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?_.setTexture2DArray(L,0):_.setTexture2D(L,0),N.unbindTexture()},this.resetState=function(){T=0,I=0,F=null,N.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};function Dn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new en,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=kf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let M=0;M<o[u].length;++M)d.push(o[u][M][f]);let g=kf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function kf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new je(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<e;g++){let M=u.getComponent(f,g);a.setComponent(f+h,g,M)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var zt=i=>document.getElementById(i),Lr=zt("game"),ti=new Fl({canvas:Lr,antialias:!0}),Ge=new ys,_e=new Je(68,1,.155,495);ti.setPixelRatio(Math.min(1.25,devicePixelRatio,Math.sqrt(11e5/(innerWidth*innerHeight))));Ge.fog=new ao(16773080,.00242);function h2(){let i=1621;function t(){return i=i*16807%2147483647,i/2147483647}let e=512,n=new Uint8Array(e*e*4),s=o=>o*o*(3-2*o);for(let o=0;o<2;o++){let a=new Float32Array(e*e);for(let l=0;l<6;l++){let c=7<<l,u=Float32Array.from({length:c*c},t),h=.47*Math.pow(.55,l);for(let f=0;f<e;f++){let d=f*c/e,g=Math.floor(d),M=s(d-g),m=g*c,p=(g+1)%c*c;for(let S=0;S<e;S++){let v=S*c/e,x=Math.floor(v),C=s(v-x),T=(x+1)%c;a[f*e+S]+=h*((1-M)*(u[m+x]*(1-C)+u[m+T]*C)+M*(u[p+x]*(1-C)+u[p+T]*C))}}}for(let l=0;l<e*e;l++)n[4*l+o]=Math.min(255,a[l]*250),n[4*l+3]=255}let r=new gr(n,e,e);return r.wrapS=r.wrapT=ri,r.generateMipmaps=!0,r.minFilter=oi,r.magFilter=kn,r.needsUpdate=!0,r}var ns=new ce(new ln(460,24,24),new zn({uniforms:{dusk:{value:0},seconds:{value:0},cloudNoise:{value:h2()}},side:nn,depthWrite:!1,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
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
 }`}));Ge.add(ns);var bh=43;function se(){return bh=bh*16807%2147483647,bh/2147483647}var Uo=new Map,Wf=[],Ws=new br(1,0),Xf=new ve(.84,1,1,6),kl=new ln(1,9,6),kr=new z(0,1,0),Xl=[],xi=new Zi,Ih=new He({vertexColors:!0,emissive:16777215,emissiveIntensity:0});function ke(i,t,e,n,s,r=0,o=0,a=0){i.rotateX(r),i.rotateY(o),i.rotateZ(a),i.translate(e,n,-s);let l=new Kt(t),c=i.attributes.normal,u=[];for(let f=0;f<c.count;f++){let d=1;u.push(l.r*d,l.g*d,l.b*d)}let h=new Float32Array(u.length);if(["#ffec93","#ffedae","#d4a46e"].includes(t))for(let f=0;f<h.length;f+=3)h[f]=1,h[f+1]=.56,h[f+2]=.21;i.setAttribute("glow",new he(h,3)),i.setAttribute("color",new he(u,3)),Xl.push(i)}function ct(i,t,e,n,s,r,o,a=0){ke(xi.clone().scale(n,s,r),o,i,t,e,0,0,a)}function yi(i,t,e,n,s,r,o,a=0){i.colorSpace=Le,i.anisotropy=Math.min(8,ti.capabilities.getMaxAnisotropy());let l=new ce(new De(s,r),new He({map:i,side:Fe}));return l.position.set(t,e,-n),l.rotation.set(o,a,0),l.receiveShadow=!0,Ge.add(l),l}function ss(i){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d");e.fillStyle=i?"#908779":"#5d534b",e.fillRect(0,0,1024,1024);let n=i?9:27,s=i?9:18,r=1024/s,o=1024/n;for(let c=0;c<n;c++)for(let u=-1;u<s;u++){let h=(u+c%2*.5)*r,f=c*o,d=(i?153:116)+se()*(i?29:47);e.save(),e.translate(h+r/2,f+o/2),e.rotate((se()-.5)*.042);let g=se()*10;if(e.fillStyle="rgb("+(d+g)+","+(d-4)+","+(d-g-7)+")",e.beginPath(),e.roundRect(-r/2+.75,-o/2+.9,r-1.5,o-1.8,[1+se()*5,2+se()*2,1+se()*3,1+se()*4]),e.fill(),e.strokeStyle="#28252666",e.lineWidth=1,e.stroke(),e.fillStyle="#fff4d950",e.fillRect(-r/2+4,-o/2+1.8,r-8,1.4),se()<.15&&(e.fillStyle="#59493591",e.beginPath(),e.moveTo(r/2-11,o/2),e.lineTo(r/2-6,o/2-6),e.lineTo(r/2,o/2-10),e.lineTo(r/2,o/2),e.fill()),se()<.039){e.beginPath(),e.moveTo(-r/2,o*.12);for(let M=1;M<=7;M++)e.lineTo((M/7-.5)*r,(se()-.6)*o*.45);e.lineWidth=1.1,e.strokeStyle="#4b403acc",e.stroke()}e.restore()}let a=e.getImageData(0,0,1024,1024);for(let c=0;c<a.data.length;c+=4){let u=se()*28-14+Math.sin(c/4%1024*.04)*3;for(let h=0;h<3;h++)a.data[c+h]+=u}e.putImageData(a,0,0);let l=new _n(t);return l.wrapS=l.wrapT=ri,l.repeat.set(2,70),l}function u2(i){i.material.onBeforeCompile=t=>{t.vertexShader=`varying vec3 paving;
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
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.041,.03),smoothstep(.68,.94,patina(p*1.43)+patina(p*23.)*.13)*.42);`)}}u2(yi(ss(!1),0,0,48,7,263,-Math.PI/2));var f2=ss(!0),Qt="#283437",Hs="#fff2d4";function qf(i,t,e,n,s,r=.008,o=0){let a=document.createElement("canvas");a.width=512,a.height=512;let l=a.getContext("2d");s(l);let c=yi(new _n(a),i,r,t,e,n,-Math.PI/2);return c.rotateZ(o),Object.assign(c.material,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),c}function d2(i){function t(e,n,s,r,o){let a=[[e,n]];for(let l=0;l<r;l++)s+=(se()-.5)*.92,e+=Math.cos(s)*(8+se()*12),n+=Math.sin(s)*(8+se()*12),a.push([e,n]),r>12&&se()<.11&&t(e,n,s+.95,7,1.4);for(let[l,c,u]of[[2,o+1,"#f7d6aa95"],[0,o,"#302a24ce"]]){i.beginPath();for(let[h,f]of a)i.lineTo(h,f+l);i.lineWidth=c,i.strokeStyle=u,i.stroke()}}t(34,218,(se()-.5)*.25,30,3.9)}for(let i of[118,101,83,78,66,39,12,-17,-44])qf((se()-.5)*4,i,1.05+se(),1.22,d2,.009,se()*2.2);for(let[i,t]of[[-1.7,116],[1.48,62],[-.68,28],[1.28,-34]])qf(i,t,.85,.85,e=>{e.translate(256,256);for(let[n,s]of[[248,"#766c5c"],[221,"#292725"],[216,"#534c44"],[191,"#282624"],[187,"#635b52"],[77,"#383533"]])e.beginPath(),e.arc(0,0,n,0,7),e.fillStyle=s,e.fill(),e.strokeStyle="#b1a28d",e.lineWidth=3,e.stroke();e.fillStyle="#332e29";for(let n=0;n<32;n++)e.rotate(Math.PI/16),e.fillRect(87,-5,84,10);e.textAlign="center",e.fillStyle="#bfac8f",e.font="bold 32px serif",e.fillText("\u041C\u0406\u041D\u0421\u041A",0,11)});for(let i of[-1,1])for(let t=-57;t<125;t+=17){ct(i*2.78,.011,t,.38,.02,.65,"#655d54");for(let e=-5;e<=5;e++)ct(i*2.78,.023,t+e*.051,.303,.008,.029,"#25262a")}for(let i=0;i<6;i++){let t=(i%2?1:-1)*(1+se()),e=4+i*21;for(let n=0;n<3;n++)for(let s=-1;s<2;s++)se()>.22&&ct(t+.191*s+.095*(n%2),.006,e+n*.14,.184,.013,.131,["#837566","#a0988b","#736d63"][Math.floor(se()*3)])}for(let i of[-1,1]){let t=yi(f2,i*8,.055,48,9.5,263,-Math.PI/2);t.material.onBeforeCompile=e=>{e.vertexShader=`varying vec3 surfacePoint;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surfacePoint=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=`varying vec3 surfacePoint;
`+e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 float s=-surfacePoint.z, x=surfacePoint.x;
 float wallLine=x>0.?(s<32.?5.2:(s<50.?5.55:6.)):(s>53.&&s<94.?10.:7.);
 float ao=1.-.42*exp(-max(0.,wallLine-abs(x))*2.7);
 if(x< -5.5&&s>54.&&s<91.)ao*=1.-.27*exp(-.65*pow(abs(x+7.54),2.));
 diffuseColor.rgb*=ao;`)},ct(i*3.21,.03,48,.18,.09,263,"#eadcc7"),ct(i*2.98,.005,48,.07,.01,263,"#645e55");for(let e=-64;e<125;e+=3){let n=3.46*i;if(ae(n,.43,e,.078,.753,Qt,.052),ae(n,.158,e,.114,.191,Qt,.092),ae(n,.728,e,.094,.055,"#bfa477"),Cn(n,.814,e,.083,Qt),ae(n,.278,e,.087,.05,Qt),!((e+64)%12===0||i===1&&e===-37))for(let s=0;s<5;s++){let r=s/5;ct(n,.73-.76*(r+.1)*(1-r-.1),e+3*r+.3,.024,.027,.63,Qt),Xl.at(-1).translate(-n,-(.73-.76*(r+.1)*(1-r-.1)),e+3*r+.3).rotateX(.25*(2*r-.8)).translate(n,.73-.76*(r+.1)*(1-r-.1),-e-3*r-.3)}}for(let e=i==1?-44:-52;e<126;e+=18){if(i<0&&e===74||i===1&&e===64)continue;let n=3.81*i;ct(n,2.13,e,.09,4.2,.09,Qt),ct(n,.47,e,.23,.9,.23,Qt);for(let[s,r]of[[.95,.2],[3.7,.17],[4.1,.46],[4.82,.65]])ct(n,s,e,r,.08,r,Qt);ct(n,4.45,e,.4,.7,.4,"#ffedae");for(let s of[-.21,.21])for(let r of[-.21,.21])ct(n+s,4.46,e+r,.035,.7,.035,Qt);ke(new Ms(.52,.35,4),Qt,n,5,e,0,.785),ct(n,5.22,e,.054,.2,.054,Qt)}}var p2=new vo;var zl=0;Ih.onBeforeCompile=i=>{i.vertexShader=`varying vec3 facadePos; attribute vec3 glow; varying vec3 lit;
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
 }`)};var Wn="#304448",Ui="#fff4dc",Ve="#ddc5a5",No="#577c78";function ae(i,t,e,n,s,r,o=n,a=10){ke(new ve(o,n,s,a),r,i,t,e)}function Cn(i,t,e,n,s,r=1){ke(new ln(n,10,7).scale(1,r,1),s,i,t,e)}function rs(i,t,e,n,s,r=0,o="#163d45",a=5){let l=document.createElement("canvas");l.width=512,l.height=512/a;let c=l.getContext("2d");c.fillStyle=o,c.fillRect(0,0,512,l.height),c.strokeStyle="#ffebbf",c.lineWidth=4,c.strokeRect(6,6,500,l.height-12),c.textAlign="center",c.textBaseline="middle",c.fillStyle="#fff6dd",c.font="bold "+Math.floor(l.height*.58)+"px Arial",c.fillText(n,256,l.height*.53,475),yi(new _n(l),i,t,e,s,s/a,0,r)}var ql=[],gi="#452d27",is="#ffefd3",os="#405160";function Vs(i,t,e,n,s,r,o,a,l=!1,c=!1){let u=Math.hypot(e-i,n-t),h=(i+e)/2,f=(t+n)/2,d=Math.atan2(s,-r),g=Math.cos(d),M=Math.sin(d),m=o*3.42+.26,p=l?1:Math.round(u/(c?3.55:3.02)),S=u/p,[v,x,C,T]=[["#f3deb2","#bd9887","#fae6c3","#432f23"],["#e9e2d4","#d8c6ae","#fff4df","#624c3e"],["#c6d0a7","#acb394","#fff2d1","#404e49"],["#dfa77c","#b06a52","#f8deb6","#67412c"],["#dfb87a","#bb9172","#f6dcb4","#52342c"]][a];function I(w,O,Y,q,G,it,j,ut=0){if(q<.001||G<.001)return;let K=xi.clone().scale(q,G,it);ut&&K.rotateZ(ut),ke(K,j,h+g*w+s*Y,O,f+M*w+r*Y,0,d)}function F(w,O,Y,q){I(0,w,Y/2-.14,u+Y*.65,O,Y+.28,q)}let A=a===0?2:1;for(let w=0;w<o;w++){let O=.26+w*3.42,Y=w<A?x:v;for(let q=0;q<p;q++){let G=(q+.5)*S-u/2,it=w===0&&(l||!c&&q===Math.floor(p/2)&&p>=5),j=!w&&!it&&a!==0&&a!==1,ut=it?1.67:j?2.02:a===0&&w<2?1.16:1.39,K=it?.095:O+(j?.32:.71),et=O+(it?2.76:2.86),dt=(et+K)/2,_t=.56,xt=(S-ut)/2;for(let gt of[-1,1])I(G+gt*(ut+xt)/2,O+1.71,-_t/2,xt,3.42,_t,Y);if(I(G,(K+O)/2,-_t/2,ut,K-O,_t,Y),I(G,(O+3.42+et)/2,-_t/2,ut,O+3.42-et,_t,Y),I(G,dt,-.46,ut+.03,et-K+.04,.11,it?gi:se()>.64?"#d4a46e":"#283036"),!it){let gt=new De(ut-.08,et-K-.1);gt.rotateY(d),gt.translate(h+g*G-s*.285,dt,-f-M*G+r*.285),ql.push(gt)}if(i===-10&&w===0){I(G,dt,-.389,ut-.02,et-K-.03,.023,"#422521");for(let gt=0;gt<7;gt++)I(G,et-.076-.066*gt,-.326,ut-.035,.043,.035,"#c9a274");I(G-.244,et-.304,-.359,.019,.61,.019,Qt),I(G-.244,et-.641,-.355,.285,.114,.101,"#d4a46e"),I(G-.244,et-.72,-.354,.102,.084,.086,"#ffec93"),I(G,K+.554,-.345,ut-.049,.045,.096,gi);for(let gt=-2;gt<=2;gt++){let ot=.12+.084*Math.sin(gt*3.71+q);I(G+gt*.167,K+.58+ot/2,-.348,.097,ot,.065,gt%2?"#bd7751":"#528274"),I(G+gt*.167,K+.6+ot,-.349,.051,.066,.047,"#cfab6b")}for(let gt of[-1,1]){I(G+gt*(ut*.5+.05),dt,.042,.106,et-K+.2,.151,"#e0c0a3");for(let ot=0;ot<6;ot++)I(G+gt*(ut*.5+xt*.5),.53+ot*.47,.004,xt-.009,.012,.013,"#ab8372")}I(G,et+.083,.081,ut+.398,.125,.265,"#f2d5b2"),I(G,et+.212,.023,.179,.205,.295,"#dfbb94")}for(let gt of[-1,1])I(G+gt*(ut/2-.048),dt,-.244,.096,et-K,.118,T);if(I(G,dt,-.235,.068,et-K,.12,T),I(G,et-.54,-.221,ut,.078,.127,T),I(G,et-.05,-.22,ut,.105,.12,T),!c){if(I(G,K+.05,-.221,ut,.11,.13,T),(a==0&&w<2||a==2)&&I(G,dt,-.23,ut,.052,.11,T),it){for(let gt of[-1,1]){I(G+gt*.389,1.08,-.32,.69,1.85,.19,T);for(let ot of[.67,1.49])I(G+gt*.389,ot,-.2,.55,.68,.06,"#835536"),I(G+gt*.389,ot,-.16,.443,.55,.04,gi);I(G+gt*.12,1.08,-.123,.045,.29,.04,"#edbb66"),I(G+gt*.943,1.2,.1,.235,2.42,.33,C)}for(let gt=0;gt<15;gt++){let ot=(gt+.5)*Math.PI/15;I(G+Math.cos(ot)*.914,2.36+.914*Math.sin(ot),.13,.19,gt==7?.33:.22,.26,C,ot-Math.PI/2)}I(G,.135,.23,ut+.56,.15,.59,Ve)}else if(I(G,K-.07,.016,ut+.35,.14,.42,C),I(G,K-.18,.025,ut+.12,.083,.17,x),w>=A||a==1){for(let gt of[-1,1])I(G+gt*(ut+.125)/2,dt,.055,.126,et-K,.155,C);if(I(G,et+.055,.07,ut+.35,.15,.21,C),q%3==1||l){I(G,et+.22,.125,ut+.57,.107,.36,C);for(let gt of[-1,1])I(G+gt*.49,et+.36,.12,1.04,.105,.25,C,-gt*.25)}}if(!w&&j)for(let gt=0;gt<9;gt++){let ot=gt%2?is:a==2?"#365b53":"#933e33";ke(xi.clone().scale(.262,.055,1.04).rotateX(.35),ot,h+g*(G+.26*(gt-4))+s*.48,et+.08,f+M*(G+.26*(gt-4))+r*.48,0,d),I(G+.26*(gt-4),et-.19,.955,.262,.2,.064,ot)}if(w===1&&!l&&(q===2||q===p-3)&&p>=5){I(G,K-.15,.49,2.44,.21,1.14,C),I(G,K+.82,1.01,2.36,.068,.07,Qt);for(let gt=-8;gt<=8;gt++)I(G+gt*.14,K+.38,1,.034,.88,.035,Qt),I(G+gt*.14,K+.43,1,.072,.07,.07,Qt);for(let gt of[-1,1])I(G+gt*1.11,K+.82,.52,.06,.06,1,Qt),I(G+gt*.76,K-.4,.3,.17,.38,.56,C)}}}}if(F(.163,.245,.125,"#827366"),F(.26+A*3.42,.19,.21,C),F(m-.26,.23,.16,C),F(m-.065,.14,.31,C),F(m+.06,.14,.45,is),I(0,m+.183,.09,u+.32,.12,.86,os),!c){for(let w=.29;w<u-.15;w+=.49)I(w-u/2,m-.43,.116,.16,.19,.273,C);for(let w of[-1,1]){I(w*(u/2-.22),m/2,.039,.33,m-.48,.141,C);for(let O=0;O<A*7;O++)I(w*(u/2-.22),.54+O*.48,.122,.4,.405,.095,x)}l||I(-u/2+.53,m*.5,.112,.102,m,.102,os)}}function Dr(i,t,e,n,s,r,o,a){let l=[[0,a],[0,r],[s,r],[s,0],[a,0]];a||l.pop();let c=Math.min(3,Math.min(s,r)*.235),u=Math.min(s,r)*.385,h=l.map(([g,M])=>[i+e*(g*(1+.68/s)-.34),o+.22,-t-n*(M*(1+.68/r)-.34)]),f=l.map(([g,M])=>[i+e*(u+g*(s-2*u)/s),o+.22+c,-t-n*(u+M*(r-2*u)/r)]);function d(g,M,m){let p=new en;p.setAttribute("position",new he([...g,...M,...m],3)),p.setIndex([0,1,2]),p.computeVertexNormals(),p.attributes.normal.getY(0)<0&&(p.setIndex([2,1,0]),p.computeVertexNormals()),p.setAttribute("uv",new he([0,0,1,0,1,1],2)),ke(p,os,0,0,0)}for(let g=0;g<l.length;g++){let M=(g+1)%l.length;d(h[g],h[M],f[M]),d(h[g],f[M],f[g]),g>0&&M>0&&d(f[0],f[g],f[M])}for(let g of[.27,.72]){let M=i+e*s*g,m=t+n*r*.26;ct(M,o+2.42,m,.83,2.98,.81,"#aa7963"),ct(M,o+3.9,m,.99,.18,.95,Ve),ct(M,o+4.07,m,.78,.19,.68,os)}}var m2={3:[[.13,.48,.034,[.048,.109,.19,.296,.371,.453,.526,.595,.678,.749,.817,.89,.958]],[.705,.996,.038,[.042,.104,.295,.375,.454,.531,.602,.682,.755,.823,.897,.96]]],4:[[.19,.47,.032,[.022,.118,.211,.319,.392,.466,.536,.617,.704,.794,.875,.957]],[.72,.995,.035,[.014,.115,.22,.318,.394,.709,.794,.887,.971]]],6:[[.113,.35,.052,[.087,.204,.324,.435,.558,.687,.797,.896]],[.63,.887,.052,[.08,.203,.32,.438,.555]],[.57,.743,.042,[.816,.914]]],8:[[.075,.173,.044,[.14,.22,.303,.46,.547,.64,.783,.865,.946]],[.34,.48,.045,[.138,.222,.306,.463,.55,.632,.787,.867,.949]],[.61,.741,.045,[.137,.221,.303,.461,.546,.63,.782,.87,.95]],[.879,.998,.075,[.476,.605,.864]]],10:[[.158,.383,.087,[.21,.404,.604,.805]],[.674,.914,.079,[.206,.407,.604,.803]]],12:[[.124,.377,.136,[.229,.529,.815]],[.59,.864,.16,[.174,.491,.794]]]};function g2(i,t,e,n,s){let r=i-.29;ct(r,n,t,.018,s,e,"#33271f");let o=["#c4673e","#bb8e47","#648078","#445774","#954040","#f4dcb1"];for(let a=0;a<4;a++){let l=n-s*.5+a*s/4;ct(r+.035,l,t,.072,.039,e,"#ae7246");let c=-e/2+.09;for(;c<e/2-.11;){let u=.043+se()*.087,h=s*(.11+se()*.099);ct(r+.013,l+.02+h*.5,t+c,.026,h,u,o[Math.floor(se()*6)]),ct(r+.031,l+.041+h*.7,t+c,.005,.025,u*.72,"#dac898"),c+=u+.011}}}function _2(i,t,e){let n=Math.sign(i);ct(i-n*.16,1.624,t,.067,.407,.562,"#4e3a2b"),rs(i-n*.201,1.629,t,e,.51,-n*Math.PI/2,"#325650",1.59);for(let s of[-1,1])for(let r of[-1,1])jn(kl,i-n*.21,1.62+s*.181,t+.244*r,.018,.018,.018,"#dbac62")}function x2(i,t,e,n,s,r,o){let a=Math.sign(n),l=e-t,c=(e+t)/2,u=C=>c-a*(C-.5)*l,h=C=>s-C*(s-r),f=-a*Math.PI/2,d=p2.load("../upper/"+i+".webp",()=>{zl++,In=!0,zl===6&&H2()},void 0,()=>{zt("note").textContent="\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F \u0444\u0430\u0441\u0430\u0434 \u2116 "+i});d.colorSpace=Le,d.anisotropy=Math.min(8,ti.capabilities.getMaxAnisotropy());let g=[];function M(C,T,I,F,A=0){if(I-C<1e-5||F-T<1e-5)return;let w=new De((I-C)*l,h(T)-h(F)),O=w.attributes.uv;for(let Y=0;Y<4;Y++)O.setXY(Y,Y%2?I:C,Y<2?1-T:1-F);w.rotateY(f),w.translate(n+a*A,(h(T)+h(F))/2,-u((C+I)/2)),g.push(w)}let m=i==12?"#d7a48a":i==8?"#dfc9af":"#f5e1be",p=i==6?"#ede1ce":"#4f3527",S=0;for(let[C,T,I,F]of m2[i]){M(0,S,1,C),S=T;let A=0;for(let w of F){let O=Math.max(0,w-I/2),Y=Math.min(1,w+I/2);M(A,C,O,T),A=Y,M(O,C,Y,T,.308);let q=u((O+Y)/2),G=(Y-O)*l,it=h(C)-h(T),j=(h(C)+h(T))/2;for(let K of[-1,1])ct(n+a*.155,j,q+K*(G/2+.015),.326,it+.04,.048,o),ct(n+a*.155,j+K*it/2,q,.326,.056,G+.05,o),ct(n-a*.04,j,q+K*(G/2+.051),.113,it+.08,.091,m),ct(n+a*.207,j,q+K*(G/2-.045),.09,it,.076,p);i===3&&C>.6&&w<.12&&g2(n,q,G-.06,j,it-.1);let ut=new De(G-.08,it-.06);ut.rotateY(f),ut.translate(n+a*.249,j,-q),ql.push(ut),ct(n+a*.194,j,q,.079,it,.049,p),ct(n+a*.185,j+it*.199,q,.081,.065,G,p),ct(n-a*.064,h(T)-.058,q,.42,.119,G+.39,m),ct(n-a*.049,h(C)+.06,q,.207,.123,G+.28,m),C<.44&&i!=6&&ct(n-a*.094,h(C)+.152,q,.328,.085,G+.44,m)}M(A,C,1,T)}M(0,S,1,1);let v=new ce(Dn(g),new He({map:d,side:Fe}));v.receiveShadow=v.castShadow=!0,Ge.add(v),ct(n+a*5.38,s/2,c,9.96,s,l,o),ct(n-a*.025,r/2,c,.16,r,l,i==8?"#905441":"#ad8066");let x={3:.55,4:.57,6:.48,8:.52,10:.55,12:.51}[i];for(let[C,T,I]of[[.16,.18,.22],[r,.17,.074],[h(x),.217,.12],[s-.22,.29,.18],[s,.48,.16],[s+.15,.63,.16]])ct(n-a*.067,C,c,T,I,l,C==.16?"#82756a":m);for(let C=t+.3;C<e;C+=.52)ct(n-a*.124,s-.39,C,.24,.2,.156,m);for(let C of[-1,1]){let T=c+C*(l/2-.22);ct(n-a*.062,s*.49,T,.17,s*.974,.37,m),ae(n-a*.19,s*.493,T-C*.21,.063,s*.98,"#665c50"),ct(n+a*.21,s*.5,c+C*(l/2-.055),.46,s,.11,o)}if(Dr(n,t,a,1,10.4,l,s,0),i===8)for(let C of[.055,.368,.704,.989])ct(n-.14,6.97,u(C),.42,13.7,.79,m),ct(n-.22,13.61,u(C),.72,.39,1.16,m);if(i===10){let C=new bs;C.moveTo(-6,0),C.lineTo(0,3.6),C.lineTo(6,0),C.closePath();let T=new ce(new Mr(C,{depth:1.7,bevelEnabled:!1}),new He({color:16172650,side:Fe}));T.position.set(n+1.38,s,-c),T.rotation.y=-Math.PI/2,T.castShadow=T.receiveShadow=!0,Ge.add(T);for(let I of[-1,1])ke(xi.clone().scale(.58,.26,7.12),Hs,n-.32,s+1.8,c+I*3,I*.54);ke(new ve(.73,.73,.16,24),Wn,n-.36,s+1.15,c,0,0,Math.PI/2)}if(i==3||i==4)for(let C of i==4?[.55]:[.19,.378,.532]){let T=u(C),I=h(.549),F=i==4?5.45:2.91;ct(n-a*.55,I,T,1.19,.17,F,m);for(let A=-F/2;A<=F/2;A+=.143)ct(n-a*1.08,I+.53,T+A,.041,1,.041,Qt);for(let A of[-1,1])ct(n-a*.56,I+1.03,T+A*F*.49,1.08,.075,.066,Qt),ct(n-a*.31,I-.32,T+A*F*.369,.62,.51,.22,m);for(let A of[.19,1.03])ct(n-a*1.08,I+A,T,.077,.079,F,Qt);if(i===4)for(let A=-2;A<=2;A++){ct(n-a*1.15,I+.84,T+A,.34,.28,.91,"#8e4530");for(let w=-1;w<=1;w++)Cn(n-a*1.18,I+1.02,T+A+w*.27,.198,w?"#466c32":"#be4940")}}for(let C of{3:[.19],4:[.532],6:[.69],8:[.17,.87]}[i]||[]){let T=u(C),I=i==4?2.64:2.25;for(let F of[-1,1])ct(n-a*.143,1.48,T+F*I/2,.38,2.93,.216,m),ct(n-a*.19,2.91,T+F*I/2,.49,.18,.4,m);if(i==4)for(let F=0;F<19;F++){let A=(F+.5)*Math.PI/19;ke(xi.clone().scale(.44,.24,.235),"#ffe5bd",n-a*.17,2.91+Math.sin(A)*I/2,T+Math.cos(A)*I/2,A)}else ct(n-a*.21,3.078,T,.68,.238,I+.51,m)}}for(let[i,t,e,n,s,r,o]of[[12,80,89,6,8.6,.35,"#bd5d40"],[3,1,53,-7.3,10,.25,"#e6dac2"],[4,-3,32,5.2,8.6,.65,"#e6ae80"],[6,32,50,5.55,8.2,1.35,"#e9bba6"],[8,50,68,5.94,16,1.3,"#d2a58f"],[10,68,80,6,8.5,.95,"#f9cf72"]])x2(i,t,e,n,s,r,o);function Ph(i,t,e,n,s){let r=Math.sign(i),o=Math.max(2,Math.round(n/3.42)),a=3.42*o+.26,l=11,c=Math.abs(i)>15,u=Math.ceil((e-t)/(c?40:25)),h=(e-t)/u;for(let f=0;f<u;f++){let d=t+f*h,g=Math.abs(Math.floor(d/6)+f+5)%5;i===-10&&(g=0),Vs(i,d,i,d+h,-r,0,o,g,!1,c),ct(i+r*(l+.72)/2,a/2,d+h/2,l-.72,a,h,s),Dr(i,d,r,1,l,h,a,0)}for(let f of[-1,1]){let d=f<0?t:e;ct(i+r*.36,a/2,d-f*.11,.72,a,.23,Ve);for(let g=0;g<o;g++)ct(i+r*l/2,3.42*g+.31,d+f*.021,l,.174,.23,Ve)}}for(let i of[[-10,53,94,20.5,"#cba88a"],[6.1,89,107,8,"#efc99c"],[-13,-56,1,14,"#dfac82"],[5.45,-68,-3,10.6,"#efd792"]])Ph(...i);for(let[i,t,e,n,s,r,o,a,l]of[[1,1,6.8,144,21,20,4,0,3.2],[-1,1,6,146,19,21,4,3,1.95],[1,-1,6,125,18,23,2,2,0],[-1,-1,7,126,32,26,3,1,0]]){let c=i*e,u=o*3.42+.26;Vs(c,n+t*l,c,n+t*s,-i,0,o,a),Vs(c+i*l,n,c+i*r,n,0,-t,o,a),l&&Vs(c,n+t*l,c+i*l,n,-i*Math.SQRT1_2,-t*Math.SQRT1_2,o,a,!0),Dr(c,n,i,t,r,s,u,l),ct(c+i*(r/2+2.4),u/2,n+t*(s/2+2.4),r-4.8,u,s-4.8,Ve),ct(c+i*r/2,u+1.17,n+t*s/2,r-5.6,1.7,s-5.6,os);for(let h=0;h<3;h++){let f=e+r+18*h,d=[3,2,4][(h+a)%3];Vs(i*f,n,i*(f+18),n,0,-t,d,(a+h+1)%5,!1,!0),Dr(i*f,n,i,t,18,13,d*3.42+.26,0),ct(i*(f+9),1.71*d+.25,n+t*6.6,18,3.42*d+.5,12,Ve)}if(t>0){Ph(c,n+s,211,10.7,Ve);for(let h=0;h<3;h++)Ni(i*(5.2+h*2),189+h*6)}rs(c+i*(l+2.1),3.55,n-t*.24,"\u041A\u0410\u041C\u0421\u0410\u041C\u041E\u041B\u042C\u0421\u041A\u0410\u042F",3.1,t===1?0:Math.PI,"#094363",6),rs(c-i*.26,3.55,n+t*(l+2.1),"\u0420\u042D\u0412\u0410\u041B\u042E\u0426\u042B\u0419\u041D\u0410\u042F",3,-i*Math.PI/2,"#094363",6)}for(let i of[-1,1]){for(let t=0;t<8;t++){let e=i*(14+8*t);if(t%2===0){let n=t%4?141:129;ae(e,1.88,n,.138,3.76,"#65503e"),Lh(e,n,4.07,1.71)}ae(e,2.1,135+(t%2?-6:6),.067,4.3,Qt),Cn(e,4.32,135+(t%2?-6:6),.26,"#ffedae")}for(let t=-3;t<=3;t++){let e=i*(82+se()*8);(i>0||Math.abs(t)>1)&&Ni(e,135+t*4)}if(!(i<0)){ct(95*i,8,135,12,16,72,"#cba983");for(let t=2;t<16;t+=3.4)for(let e=105;e<165;e+=3)ct(89*i,t,e,.15,2,1.4,Wn)}}for(let i=0;i<5;i++){let t=(i-2)*11;ct(t,6,236,11,12,14,i%2?Ve:is);for(let e of[2,5.8,9.6])for(let n of[-3,0,3])ct(t+n,e,228.96,1.5,2.31,.14,os)}var Yf=ss(!1);Yf.repeat.set(36,3);yi(Yf,0,.079,135,180,11,-Math.PI/2);for(let i of[127.8,142.2])for(let t of[-1,1]){let e=ss(!0);e.repeat.set(20,1),yi(e,t*44,.137,i,80,3.42,-Math.PI/2),ct(t*44,.085,i+(i<130?1.68:-1.68),80,.146,.18,Hs)}for(let i of[-10,10])for(let t=131;t<140;t+=1.3)ct(i,.085,t,2.7,.009,.57,"#e9ddc3");for(let[i,t,e,n]of[[-146,-275,-109,15],[177,-270,-60,22],[45,-189,-135,13],[-111,-267,-200,11],[-31,-237,-202,11],[-97,-59,-20,9],[68,-76,-31,13]])Ph(i,t,e,n,Ve);var Os=new ce(Dn(ql),new Ji({color:7901857,transparent:!0,opacity:.54,specular:15658734,shininess:32,side:Fe,depthWrite:!1}));Ge.add(Os);for(let[i,t,e]of[[5.2,26,4],[-7.3,50,3],[5.55,48,6],[5.94,66,8],[6,79,10],[6,88,12]]){let n=Math.sign(i);rs(i-n*.32,2.75,t,"\u0420\u042D\u0412\u0410\u041B\u042E\u0426\u042B\u0419\u041D\u0410\u042F  "+e,2,-n*Math.PI/2,"#134b69",6)}function jn(i,t,e,n,s,r,o,a,l){let c=Math.round(t/25)+":"+Math.round(n/30)+":"+i.id;Uo.has(c)||Uo.set(c,{shape:i,items:[]}),Uo.get(c).items.push([new ge().compose(new z(t,e,-n),l||new wn,new z(s,r,o)),a])}function En(i=0,t=0,e=0){return new wn().setFromEuler(new mn(i,t,e))}function rn(i,t,e,n,s,r,o,a){let l=new z(n-i,s-t,e-r),c=l.length();jn(Xf,(i+n)/2,(t+s)/2,(e+r)/2,o,c,o,a,new wn().setFromUnitVectors(kr,l.normalize()))}function y2(){for(let{shape:i,items:t}of Uo.values()){let e=new Ii(i,i===ko?Zf:new He({side:Fe}),t.length);t.forEach(([n,s],r)=>{e.setMatrixAt(r,n),e.setColorAt(r,new Kt(s))}),e.computeBoundingSphere(),e.userData.range=i===Ws||i===Xf?145:82,e.castShadow=i!==ko,e.receiveShadow=!0,Ge.add(e),Wf.push(e)}Uo.clear()}function v2(){let i=document.createElement("canvas");i.width=128,i.height=192;let t=i.getContext("2d");t.translate(64,188);let e=t.createLinearGradient(-61,0,61,-8);e.addColorStop(0,"#91ad68"),e.addColorStop(.46,"#f6ffbd"),e.addColorStop(.54,"#c8e199"),e.addColorStop(1,"#6a994c"),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-75,-52,-82,-108,0,-184),t.bezierCurveTo(72,-127,79,-44,0,0),t.fillStyle=e,t.fill(),t.clip(),t.strokeStyle="#f5ffbcaa",t.lineWidth=3,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-177),t.stroke();for(let s of[-1,1])for(let r=19;r<170;r+=16)t.lineWidth=1.6,t.beginPath(),t.moveTo(0,-r),t.quadraticCurveTo(s*31,-r-8,s*59,-r-50),t.stroke();let n=new _n(i);return n.colorSpace=Le,n.anisotropy=4,n}var ko=new De(1,1,2,2),M2=ko.attributes.position;for(let i=0;i<9;i++)M2.setZ(i,(i%3===1?.075:0)-(i<3?.155:0));ko.computeVertexNormals();var Zf=new He({map:v2(),alphaTest:.4,side:Fe});Zf.onBeforeCompile=i=>{i.uniforms.seconds=ns.material.uniforms.seconds,i.vertexShader=`uniform float seconds;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float wave=seconds*1.24+instanceMatrix[3].x*.72+instanceMatrix[3].z*.89+instanceMatrix[3].y*3.;
 transformed.x+=uv.y*(.034*sin(wave)+.014*sin(2.2*wave));`)};function Pr(i,t,e,n,s=!1){let r=["#224d28","#417c36","#528039","#649932","#84b638","#bfd85c"];jn(Ws,i,t,e,n*.8,n*.84,n*.83,r[0]);for(let o=0;o<46;o++){let a=se()*1.69-.69,l=o*2.39996,c=Math.sqrt(1-a*a),u=n*(.67+se()*.25),h=Math.sin(l),f=Math.cos(l),d=i+h*c*u,g=e+f*c*u,M=Math.min(5,Math.max(0,Math.floor((a+.71)*2.1+se()*1.6)));jn(Ws,d,t+u*a,g,n*.29,n*.18,n*.31,r[Math.max(M-1,0)],En(a,l,se()));for(let m=0;m<4;m++){let p=n*(.39+.24*se());jn(ko,d+h*n*.188,t+u*a+(se()-.29)*n*.3,g+f*n*.188,p*.68,p,p,r[M],En(.21+a*.76,Math.PI-l+m*1.55,se()*2-1))}if(s&&o%5===0&&a>.1){let m=t+u*a+.131;for(let p=0;p<5;p++)jn(kl,d+Math.cos(p*1.257)*.032,m,g+Math.sin(p*1.257)*.032,.026,.028,.029,o%2?"#fa5354":"#ffe7c1");jn(kl,d,m+.021,g,.017,.022,.017,"#fac74a")}}}function Lh(i,t,e,n){for(let s=0;s<11;s++){let r=s*2.399,o=n*(.35+.48*se()),a=i+o*Math.sin(r),l=t+o*Math.cos(r),c=e+n*(se()-.36);rn(i,e-2,t,a,c,l,.083,"#5f4936"),jn(Ws,a,c,l,.64*n,.69*n,.64*n,"#405f33",En(r,.4));for(let u=0;u<42;u++){let h=se()*2-1,f=Math.sqrt(1-h*h)*n*.62,d=u*2.4;jn(Ws,a+f*Math.sin(d),c+h*.59*n,l+f*Math.cos(d),.28*n,.126*n,.199*n,["#344e2c","#476932","#618335","#84a244","#a4b34d"][Math.min(4,Math.floor((h+1)*1.55+se()*2))],En(h,d,r))}}}function Dh(i,t){ct(i,.32,t,.69,.48,1.49,"#523325");for(let e of[-1,1])for(let n=0;n<4;n++)ct(i+e*.347,.165+.112*n,t,.048,.096,1.49,n%2?"#ad6741":"#985436");for(let e of[-1,1])ct(i,.34,t+e*.67,.774,.635,.074,Wn);for(let e=-1;e<=1;e++)Pr(i,.71,t+e*.49,.35,!0)}function Uh(i,t,e){for(let n=0;n<6;n++)ct(i+(n-2.5)*.091,.51,t,.078,.066,2.01,n%2?"#aa633c":"#bb7642");for(let n=0;n<4;n++)ct(i+e*(.25+n*.02),.67+.105*n,t,.066,.085,2.01,n%2?"#b26839":"#d18a53",-e*.17);for(let n of[-1,1]){let s=t+n*.799;for(let r of[-1,1])rn(i+r*.236,.055,s,i+r*.142,.477,s,.047,Qt),jn(kl,i+e*.208,.76,s,.024,.024,.024,"#b9914c");ct(i,.442,s,.57,.063,.079,Qt),rn(i+e*.174,.402,s,i+e*.337,1.07,s,.04,Qt),rn(i-e*.188,.5,s,i-e*.188,.756,s,.027,Qt),rn(i-e*.19,.75,s,i+e*.27,.75,s,.031,Qt)}}function b2(i,t,e,n,s=Math.PI/2){let r=Math.sin(s),o=Math.cos(s);for(let c of[-1,1])for(let u of[-1,1])rn(i+c*.275*o+u*.23*r,.062,t+c*.275*r-u*.23*o,i+c*.275*o,1.14,t+c*.275*r,.029,"#97512a");let a=document.createElement("canvas");a.width=320,a.height=460;let l=a.getContext("2d");l.fillStyle="#1c3531",l.fillRect(0,0,320,460),l.strokeStyle="#d5a878",l.lineWidth=9,l.strokeRect(5,5,310,450),l.textAlign="center",l.fillStyle="#f2e7ca",l.font="italic bold 43px serif",l.fillText(e,160,77,270),l.fillStyle=n,l.font="bold 27px serif",l.fillText("\u2727   \u2727   \u2727",160,121),l.strokeStyle="#ffefce",l.lineWidth=4,l.beginPath(),l.arc(151,183,47,0,Math.PI),l.closePath(),l.stroke(),l.beginPath(),l.arc(206,197,15,-Math.PI/2,Math.PI/2),l.stroke();for(let c of[-1,0,1])l.beginPath(),l.moveTo(150+c*19,174),l.bezierCurveTo(138+c*19,156,165+c*19,154,152+c*19,137),l.stroke();l.font="italic 32px serif",["\u042D\u0441\u043F\u0440\u044D\u0441\u0430","\u041A\u0430\u043F\u0443\u0447\u044B\u043D\u0430","\u041A\u0440\u0443\u0430\u0441\u0430\u043D\u044B"].forEach((c,u)=>l.fillText(c,160,296+u*55)),yi(new _n(a),i+r*.16,.673,t-o*.16,.55,.842,0,s)}function S2(i,t,e,n){for(let s of[-1,1])rn(i+s*.24,.058,t-e*.208,i+s*.183,.478,t+e*.157,.022,Qt),rn(i+s*.236,.058,t+e*.21,i+s*.19,.474,t-e*.148,.022,Qt),rn(i+s*.185,.45,t+e*.16,i+s*.19,.977,t+e*.23,.021,Qt);for(let s=0;s<4;s++)ct(i,.49,t+(s-1.5)*.089,.455,.047,.082,n);for(let s=0;s<3;s++)ct(i,.74+s*.092,t+e*(.193+.011*s),.452,.073,.039,n)}function T2(){let i=document.createElement("canvas");i.width=1024,i.height=256;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#570e22"),e.addColorStop(.08,"#8f1628"),e.addColorStop(.81,"#aa2430"),e.addColorStop(1,"#6d0b1d"),t.fillStyle=e,t.fillRect(0,0,1024,256),t.fillStyle="#f1c577",t.fillRect(0,12,1024,6),t.fillRect(0,234,1024,6),t.font='bold 167px Georgia, "Times New Roman", serif',t.textAlign="center",t.textBaseline="middle",t.fillStyle="#531328",t.fillText("\u0410\u043B\u0438\u0432\u0430\u0440\u0438\u044F",516,139,827),t.fillStyle="#fff6d8",t.fillText("\u0410\u043B\u0438\u0432\u0430\u0440\u0438\u044F",512,133,827);for(let s of[55,969])t.fillStyle="#ebc56a",t.beginPath(),t.moveTo(s,90),t.lineTo(s+21,128),t.lineTo(s,166),t.lineTo(s-21,128),t.fill();for(let s=0;s<1024;s+=3)t.fillStyle=s%2?"#00000009":"#ffffff0c",t.fillRect(s,0,1,256);let n=new _n(i);return n.colorSpace=Le,n.anisotropy=8,n}var Jf=[],$f=[[19,59,1],[20,59,-1],[21,72,1],[22,82,-1],[23,85,1],[27,75,-1],[28,88,1]];function w2(i,t){let n=Math.PI/4,s=1.422*Math.cos(n/2);for(let r=0;r<8;r++){let o=r*n,a=o-n/2,l=r%2?"#a1192c":"#bd2632";ke(new ve(.048,1.422,.595,1,1,!0,a,n),l,i,2.856,t);let c=new ve(.048,1.422,.595,1,1,!0,a,n),u=c.index.array;for(let f=0;f<u.length;f+=3){let d=u[f];u[f]=u[f+1],u[f+1]=d}c.computeVertexNormals(),ke(c,"#a93037",i,2.848,t),rn(i,3.11,t,i+1.422*Math.sin(a),2.544,t-1.422*Math.cos(a),.018,"#ecd49a"),rn(i,2.13,t,i+.846*Math.sin(a),2.758,t-.846*Math.cos(a),.014,"#72543b");let h=new De(2*1.422*Math.sin(n/2)+.002,.263);h.rotateY(o),h.translate(i+s*Math.sin(o),2.432,-t+s*Math.cos(o)),Jf.push(h)}ae(i,2.167,t,.068,.136,"#694932")}function E2(){let i=new ce(Dn(Jf),new gn({map:T2()}));i.castShadow=!0,Ge.add(i),Ge.add(new ce(i.geometry,new He({side:nn,color:"#831b29"})))}function A2(i,t,e){for(let s of[-1,1])ct(-9.42,3.866,i+s*1.45,1.23,.064,.067,Qt);ct(-8.772,3.866,i,.139,.596,3.76,"#543421"),rs(-8.689,3.866,i,e,3.71,Math.PI/2,t,6.4);for(let s of[-3,0,3]){let r=i+s;ae(-7.54,1.478,r,.036,2.84,"#795130"),ae(-7.54,.427,r,.052,.79,Qt),ae(-7.54,.109,r,.29,.092,Qt),ae(-7.54,.829,r,.56,.065,"#ad734c",.56,24),w2(-7.54,r),Cn(-7.54,3.16,r,.064,"#b48144");for(let o of[-1,1]){S2(-7.54,r+o*.865,o,s===0?"#be7a4c":t);let a=-7.54+o*.129,l=r+o*.332;ae(a,.884,l,.104,.019,"#f7ead5"),$f.some(([,c,u])=>c===r&&u===o)||(ae(a,.936,l,.053,.089,"#ffefd8",.068),ae(a,.982,l,.058,.005,"#542512"),ke(new Gn(.036,.009,5,10),"#f8ead3",a+.063,.939,l))}ae(-7.54+.257,.956,r,.052,.196,"#498485",.036);for(let o=0;o<3;o++)rn(-7.54+.257,1.01,r,-7.54+.211+o*.043,1.184,r,.008,"#607832");Cn(-7.54+.263,1.19,r,.055,"#ffbd4f")}b2(-5.89,i+2.61,"\u041A\u0430\u0432\u0430",t,2.36)}for(let[i,t,e]of[[59,"#9a402a","\u041A\u0410\u0412\u042F\u0420\u041D\u042F"],[72,"#1f665b","\u0417\u042F\u041B\u0401\u041D\u042B \u0414\u0412\u041E\u0420"],[85,"#354e65","\u041F\u042F\u041A\u0410\u0420\u041D\u042F"]])A2(i,t,e);E2();for(let i of[20,32,48,55,64,78,90,95,112,122])Dh(-5.86,i);for(let i of[96,116,56])Dh(5.12,i);for(let i of[4,24,42,102,118,-32,-54])Uh(-6.02,i,-1);for(let i of[94,112,-44])Uh(5.25,i,1);for(let[i,t]of[[-5.95,8],[-5.8,38],[-6,108],[5.36,100],[5.45,119],[-5.8,-28],[-6,-46]])ae(i,.39,t,.3,.65,"#905439",.46),ae(i,.71,t,.49,.08,"#ae6845"),Pr(i,1.054,t,.541),Pr(i,1.54,t,.38),Pr(i,1.893,t,.257);function Kf(i,t,e,n){let s=document.createElement("canvas");s.width=512,s.height=704;let r=s.getContext("2d");r.fillStyle=e,r.fillRect(0,0,512,704),r.strokeStyle="#f5ce87",r.lineWidth=5,r.strokeRect(12,12,488,680),r.fillStyle="#f2b35d",r.beginPath(),r.arc(338,206,116,0,7),r.fill();for(let o=0;o<10;o++){let a=21+o*53,l=390+Math.sin(o*7)*48;r.fillStyle=["#d27852","#b0c1ac","#fff0c9"][o%3],r.fillRect(a,l,54,157),r.beginPath(),r.moveTo(a,l),r.lineTo(a+26,l-39),r.lineTo(a+54,l),r.fill(),r.fillStyle="#273847";for(let c=0;c<4;c++)r.fillRect(a+9+c%2*23,l+13+(c>>1)*42,10,21)}r.fillStyle="#fff4d3",r.fillRect(151,271,81,236),r.beginPath(),r.moveTo(144,271),r.lineTo(191,122),r.lineTo(239,271),r.fill(),r.fillStyle="#274150",r.beginPath(),r.arc(192,310,26,0,7),r.fill(),r.strokeStyle="#fff6d4",r.beginPath(),r.moveTo(191,288),r.lineTo(191,311),r.lineTo(209,316),r.stroke();for(let o=0;o<4;o++){let a=61+o*104,l=96+Math.cos(o*4)*38;r.beginPath(),r.moveTo(a-35,l-12),r.quadraticCurveTo(a-14,l-21,a,l),r.quadraticCurveTo(a+11,l-21,a+37,l-17),r.stroke()}r.fillStyle=e,r.fillRect(0,521,512,160),r.fillStyle="#ffeac5",r.textAlign="center",r.font="bold 62px serif",r.fillText(n,256,603,442),r.font="28px serif",r.fillText("\u0412\u0415\u0420\u0425\u041D\u0406 \u0413\u041E\u0420\u0410\u0414",256,651),yi(new _n(s),i,1.94,t,1.24,1.71,0,i<0?Math.PI/2:-Math.PI/2)}Kf(-9.76,73.5,"#285053","\u041C\u0406\u041D\u0421\u041A");Kf(-9.76,88.5,"#84432e","\u041C\u0406\u041D\u0421\u041A");for(let[i,t,e,n]of[[-7.3,6,"\u041A\u041D\u0406\u0413\u0406","#624b3c"],[-7.3,45,"\u041A\u0412\u0415\u0422\u041A\u0406","#32574c"],[6.1,102,"\u041A\u0410\u0412\u0410","#844838"],[-7,115,"\u0427\u0410\u0419","#5a5236"],[5.94,63,"\u041C\u0410\u0421\u0422\u0410\u0426\u0422\u0412\u0410","#394761"],[5.45,-16,"\u041A\u0420\u0410\u041C\u0410","#924933"],[-13,-31,"\u0425\u041B\u0415\u0411","#854836"]]){let s=Math.sign(i);ct(i-s*.85,3.65,t,1.77,.063,.062,Qt);for(let r of[.49,1.47])ct(i-s*r,3.51,t,.034,.34,.034,Qt);ct(i-s*.98,3.05,t,1.36,.67,.123,gi);for(let r of[-1,1])rs(i-s*.98,3.05,t+r*.07,e,1.32,r===1?Math.PI:0,n,2.15)}for(let[i,t]of[[-7.3,18],[5.55,37.5],[5.94,52.55],[6,86]]){let e=Math.sign(i);for(let n=0;n<3;n++)ct(i-e*(.47-n*.109),.106+.102*n,t,1.08-n*.235,.113,2.17-n*.084,"#a89780");for(let n of[-1,1]){ct(i-e*.11,1.462,t+n*.414,.151,2.37,.784,gi),ct(i-e*.206,1.824,t+n*.414,.07,1.399,.604,"#35505b");for(let s of[1.26,1.83,2.37])ct(i-e*.259,s,t+n*.414,.041,.057,.633,"#a77143");ct(i-e*.238,1.816,t+n*.414,.052,1.43,.045,gi),ct(i-e*.221,.729,t+n*.414,.075,.57,.643,"#925832"),ct(i-e*.265,.729,t+n*.414,.044,.436,.516,gi),ct(i-e*.316,1.136,t+n*.136,.058,.348,.049,"#deb365")}}for(let i=-54;i<127;i+=9)for(let t=i<0?-25:-10;t<=10;t++){let e=i<0?t+7.5:t,n=i<0?.004:.012,s=7.1+n*e**2;ct(t*.52,s,i,.55,.025,.025,Qt,e*n*3.8),t%2==0&&ct(t*.52,s-.09,i,.094,.16,.094,"#ffec93")}var Qf=ss(!0);Qf.repeat.set(105,80);yi(Qf,0,-.16,-45,450,500,-Math.PI/2);ct(157,-.13,-190,24,.11,280,"#6c777a");for(let i=-315;i<-60;i+=7)ct(157,-.064,i,.19,.04,4,Hs);function Ni(i,t){ae(i,2,t,.174,4.2,"#584534"),Lh(i,t,4.56,1.95)}for(let i=0;i<15;i++)i!==12&&i!==13&&Ni(127,-80-i*11),i>2&&Ni(-134,-70-i*13),Ni(-100+i*12,-285);for(let i=0;i<8;i++)i!==3&&i!==4&&Ni(-105+i*10,-191),Ni(74,-102-i*10);function Vl(i,t,e){ct(i,t,e,.15,2,.15,"#bc9038"),ct(i,t+.25,e,1.16,.14,.15,"#bc9038")}function C2(i,t,e,n){ct(i,7,t,22,14,32,Ui),ct(i,14,t,22.64,.45,33,Ve);for(let r of[-1,1])ct(i+r*5.52,16.09,t,12,.39,33,n,-r*.34);for(let r of[-1,1])for(let o of[-14,-10,-6,-2,2,6,10,14])ct(i+r*11.08,6.68,t+o,.47,13.4,.56,is),ct(i+r*11.12,12.93,t+o,.75,.45,.92,Ve),ct(i+r*11.12,.69,t+o,.78,1.53,.97,Ve);let s=t+e*16;for(let r of[-8,8]){for(let o=0;o<3;o++){let a=9+o*6,l=6-o*.55;ct(i+r,a,s,l,6,l,Ui),ct(i+r,a+3,s,l+.55,.48,l+.55,Ve);for(let c of[-1,1])ct(i+r,a,s+c*(l/2+.05),1.6,3,.16,Wn),Cn(i+r,a+1.48,s+c*l/2,.8,Wn),ct(i+r+c*l/2,a,s,.19,3,1.65,Wn)}ae(i+r,25,s,3.7,2.25,n,1.3,8),Cn(i+r,26.6,s,1.5,n,1.2),ae(i+r,29,s,1.1,3,n,.1),Vl(i+r,31,s)}for(let r of[-4,-2,2,4])ae(i+r,6.2,s+e*.52,.46,12.4,Ui);for(let[r,o]of[[13,12],[15,9],[17,6],[19,3]])ct(i,r,s,o,2.2,2,Ui),ct(i,r+1,s,o+.8,.24,2.3,Ve);Vl(i,21,s),ct(i,2.8,s+e*1.1,3.4,5.6,.4,"#664735"),Cn(i,5.5,s+e*1.2,1.67,"#664735"),Cn(i,10.2,s+e*1.12,1.3,"#af883b");for(let r=-12;r<=12;r+=4)for(let o of[-1,1]){ct(i+o*11,8,t+r,.3,6,1.95,Wn),ke(new ve(.98,.98,.28,16),Wn,i+o*11,11,t+r,0,0,Math.PI/2),ct(i+o*11.18,8,t+r,.066,6,.096,No);for(let a of[6.5,8.5,10.5])ct(i+o*11.18,a,t+r,.066,.094,1.95,No)}}Vs(-56,-56,-13,-56,0,-1,3,1);ct(-40,5.17,-49.5,32,10.64,11.9,"#f2d8ae");Dr(-56,-56,1,1,32,12,10.52,0);Vs(5.45,-68,26,-68,0,-1,3,0);ct(21.56,5.24,-61.84,9,10.64,11.52,"#e6d6b5");Dr(16.45,-68,1,1,9.55,12,10.52,0);function R2(){let i="#ffefd0",t="#fff9ec",e="#d3b798",n="#384452",s="#d5a34d",r="#293142",o=(h,f,d,g,M,m,p,S=0)=>ct(-68+h,f,-55-d,g,M,m,p,S),a=(h,f,d,g,M,m,p=Math.PI)=>ke(new Gn(g,M,6,32,p),m,h-68,f,-55-d),l=(h,f,d,g,M,m,p=g)=>ae(h-68,f,-55-d,g,M,m,p,16);function c(h,f,d,g,M=.34){o(h,f,d,g,M,.52,e),o(h,f+M*.54,d+.06,g+.27,M*.46,.72,t),o(h,f-M*.51,d,g-.14,.09,.64,t)}function u(h,f,d,g,M,m=!0,p=!1){let S=g/2,v=f+M;o(h,f+M/2,d,g,M,.16,r),m&&(ke(new ve(S,S,.15,24),r,h-68,v,-55-d,Math.PI/2),a(h,v,d+.12,S+.05,.113,t));for(let x of[-1,1])o(h+x*(S+.06),f+M/2,d+.1,.17,M,.23,t);if(o(h,f,d+.12,g+.46,.14,.36,t),p)l(h,f+M*.48,d+.17,.5,.83,"#55483d",.21),l(h,f+M*.48+.72,d+.15,.055,.8,n),l(h,f+M*.48-.43,d+.17,.52,.08,s);else{for(let x=-1;x<=1;x++)o(h+x*g*.25,f+M/2,d+.11,.077,M,.08,"#604536");for(let x=1;x<=5;x++)o(h,f+x*M/5,d+.12,g,.068,.084,"#604536")}}o(0,8,-19,22,16,38,i);for(let h of[-1,1])o(h*5.46,17.74,-19,11.78,.48,38,n,-h*.33);for(let h of[.64,8.9,16.4])c(0,h,.24,22.25);for(let h of[-1,1]){let f=h*8.24;o(f,8.2,.12,5.4,16.4,.32,i);for(let d of[11.7,14.4])o(f,d,.38,1.72,1.52,.19,"#f7e2c0");a(f,11.98,.55,.88,.11,t),a(f,6.16,.48,.8,.145,e,Math.PI*2),ke(new ve(.76,.76,.17,20),r,f-68,6.16,-55.46,Math.PI/2);for(let d of[-1,1])for(let g of[0,.55]){let M=f+d*(2.43-g);o(M,8.47,.46,.46,15.35,.61,t),c(M,15.63,.67,.66,.21)}for(let[d,g,M]of[[16.8,6.18,5.36],[23,4.44,4.42],[27.44,2.42,3.41]]){o(f,d+g/2,-2.18,M,g,5.12,i);for(let m of[-1,1])o(f+m*(M/2-.35),d+g/2,.49,.46,g,.46,t),l(f+m*(M/2-.31),d+g+.64,.39,.193,.72,n,.044);c(f,d+g,.52,M+.39),o(f,d+g,-2.3,M+.37,.32,5.49,t)}u(f,17.56,.52,1.7,3.27,!0,!0),u(f,23.73,.52,1.15,2.37,!0,!0),a(f,28.77,.53,.61,.1,t,Math.PI*2),ke(new ve(.58,.58,.13,20),r,f-68,28.77,-55.46,Math.PI/2),Cn(f-68,30.93,-54.08,1.72,n,1.34),l(f,33.35,-.92,.23,.62,s,.1),Vl(f-68,34.45,-54.08);for(let d=0;d<42;d++){let g=d/41,M=h*(1.87+3.6*g),m=3.58*(1-g)**2+.42;o(M,16.49+m/2,-.33,.101,m,.8,i),o(M,16.49+m,.084,.119,.22,.44,t)}}o(0,18.55,-.18,3.88,4.36,1.12,i),ke(new ve(1.96,1.96,1.09,28),i,-68,20.66,-54.82,Math.PI/2),a(0,20.63,.46,1.94,.22,t),Vl(-68,23.44,-54.7);for(let h of[-1,1]){for(let f=0;f<3;f++)o(h*(1.85-f*.24),20.42+f*.25,.4,.31,.166,.53,t);l(h*2.06,21.11,.4,.25,.65,n,.031),o(h*.232,18.45,.827,.125,.91,.172,t,h*.47)}o(0,18.18,.45,1.47,2.1,.2,e),a(0,19.2,.58,.75,.137,t),l(0,18.07,.69,.5,1.76,t,.2),Cn(-68,19.12,-55.69,.224,t);for(let h of[-5.2,-4.3,-2.61,-1.95,1.95,2.61,4.3,5.2])l(h,12.6,.66,.291,6.48,t),c(h,15.56,.69,.71,.27);a(0,14.93,.66,3.43,.192,t),u(0,10.11,.36,2.68,3.27,!1),o(0,4.61,1.28,10,9.21,2.42,i);for(let h of[-4.73,-2.39,2.39,4.73])l(h,4.45,2.61,.33,8,t),c(h,8.25,2.67,.8),o(h,.55,2.59,.86,1.15,.94,e);c(0,9.11,2.64,10.7,.57);for(let h of[-3.56,3.56])u(h,4.75,2.55,1.3,2.84,!1);u(0,5.04,2.55,2.18,2.02);for(let h=-18;h<=18;h++)o(h*.25,9.96,2.74,.047,1,.05,n);o(0,10.51,2.74,9.18,.089,.1,n),o(0,2.13,2.59,3.19,3.46,.21,"#4c3024");for(let h of[-1,1]){o(h*.81,2.09,2.71,1.43,3.18,.1,"#784431");for(let f of[1.34,2.84])o(h*.81,f,2.79,1.16,1.19,.075,"#563323");o(h*.14,2.06,2.87,.061,.49,.065,s),o(h*.83,4.51,2.68,2.07,.195,.45,t,-h*.34)}c(0,3.98,2.72,3.81);for(let h=0;h<4;h++)o(0,.05+.109*h,4.52-.45*h,6.1-.33*h,.19+.102*h,.55,"#ae9c92");for(let h of[-1,1]){for(let f=0;f<3;f++){let d=h*(3.43+3.46*f);if(o(d,1.51,4.04,.6,3.08,.6,i),c(d,3,4.04,.75,.2),f<2)for(let g=1;g<15;g++)o(d+h*.23*g,1.18,4.03,.056,2.35,.061,n)}for(let f of[.37,1.98])o(h*6.87,f,4.04,7,.087,.08,n)}o(-19,6.3,-5,16,12.6,14,"#d68959");for(let h=0;h<5;h++)for(let f of[1,5,9])u(-12.84-3*h,f,2.05,1.51,2.29,f===1);c(-19,12.61,2.15,16.17),o(-19,13.55,-5,16,1.71,14,"#714233");for(let h of[-9.3,9.47]){l(h,2.39,6,.18,4.8,"#634e41");for(let f=0;f<15;f++){let d=1.66-f*.103;l(h,2.14+f*.55,6,d,2.21,"#30533a",.028);for(let g=0;g<10;g++){let M=g*.628+f*3.21;ke(new Ms(d*.255,1.42,5),["#294535","#3b5a38","#49633f"][(g+f)%3],h-68+.72*d*Math.cos(M),1.72+f*.55+.18*Math.sin(f+g),-61-.72*d*Math.sin(M),-.51*Math.sin(M),0,.51*Math.cos(M))}}}}R2();C2(33,-242,1,"#538b77");function I2(){let i=-90,t=-135;for(let e=-12;e<=12;e+=4)for(let n of[-1,1])for(let s of[2.5,7])ct(i+n*9.69,s,t+e,.088,2.86,.097,"#bfa990"),ct(i+n*9.69,s+.43,t+e,.088,.123,1.54,"#bfa990"),ct(i+n*9.64,s-1.54,t+e,.44,.158,1.98,Ve),ct(i+n*9.64,s+1.54,t+e,.42,.15,1.92,is);for(let e of[-1,1])for(let n=-14;n<=14;n+=4)ct(i+e*9.58,5,t+n,.38,9.85,.59,is);ct(i,5,t,19,10,30,Ui),ct(i,10.25,t,20,.6,31,Ve),ct(i,11,t,19,1,30,No);for(let e=-12;e<=12;e+=4)for(let n of[-1,1])for(let s of[2.5,7])ct(i+n*9.55,s,t+e,.17,2.9,1.52,Wn);for(let e of[-6,-2,2,6])ae(i+e,4.77,-116,.58,9.6,Ui),ct(i+e,9.27,-116,1.65,.57,1.65,Ve);ct(i,10,-118,16,.9,7,Ui),ct(i,3,-119.9,4,6,.35,"#674333");for(let e=0;e<12;e++)ct(i,10.6+e*.22,-118,16-e*1.3,.24,6,Ui);ct(i,15,-122,6,12,6,Ui),ct(i,20.7,-122,7,.8,7,Ve);for(let e=0;e<4;e++){let n=e*Math.PI/2,s=Math.sin(n),r=Math.cos(n);ke(new ve(1.64,1.64,.18,32),is,i+s*3,17,-122-r*3,Math.PI/2,n)}ae(i,22.8,-122,3.8,4.2,No,1.1,8),ae(i,26,-122,1.06,4,No,.1),Cn(i,28,-122,.56,"#dba345")}I2();for(let[i,t,e]of[[-47,-66,"\u041F\u041B\u041E\u0428\u0427\u0410 \u0421\u0412\u0410\u0411\u041E\u0414\u042B"],[-4,-193,"\u0412\u0415\u0420\u0425\u041D\u0406 \u0413\u041E\u0420\u0410\u0414"],[137,-205,"\u041C   \u041D\u042F\u041C\u0406\u0413\u0410"]]){ae(i,1.65,t,.076,3.6,Qt),ct(i,3.3,t,4.79,1.02,.15,Qt);for(let n of[-1,1])rs(i,3.3,t+n*.082,e,4.7,n===1?Math.PI:0,"#186081")}for(let[i,t,e,n]of[[-108,-136,12,68],[37,-138,11,38],[-51,-114,12,8],[91,-169,17,51],[96,-247,52,16],[-9,-253,23,8]]){ct(i,-.04,t,e,.22,n,Ve),ct(i,.08,t,e-.55,.21,n-.55,"#749648");for(let s of[-1,1])Ni(i,t+s*(n/2-3))}for(let[i,t]of[[-63,-122],[-64,-132],[-52,-119],[-37,-116],[5,-174],[33,-186],[67,-198],[109,-200],[124,-231]])ae(i,2.1,t,.08,4.3,Qt),Cn(i,4.45,t,.36,"#ffedae"),Dh(i,t+2),Uh(i,t-2,1);function P2(){let i=[23.7,142.9],t=[-31,133],e=-Math.atan2(i[1]-t[1],i[0]-t[0]),n=Math.cos(e),s=Math.sin(e),r=(v,x)=>-3.65+n*v+s*x,o=(v,x)=>-137.95+s*v-n*x,a="#f3f0e8",l="#fffaf0",c="#c2d0d7",u="#554447",h="#4c3128",f="#465964";function d(v,x,C,T,I){v.index||v.setIndex(Array.from({length:v.attributes.position.count},(F,A)=>A)),ke(v,I,r(x,T),C,o(x,T),0,e)}function g(v,x,C,T,I,F,A,w=0){d(xi.clone().scale(T,I,F).rotateZ(w),v,x,C,A)}function M(v,x,C,T,I,F,A=.13){g(v,x,-I,C,T,A,F)}function m(v,x,C){M(v,x,C+.3,.19,.81,l,1.53);for(let T of[.19,1.04])M(v,x+T,C,.133,1.51,h,.14);for(let T=0;T<=10;T++)M(v+C*(T/10-.5),x+.59,.072,.93,1.51,h,.09);for(let T of[-1,1]){M(v+T*C*.49,x+.57,.17,1.04,1.47,h,.19);for(let I of[.2,1.04])M(v+T*C*.49,x+I,.128,.12,.85,h,1.36)}}function p(v,x,C,T,I){M(v,x,C+.24,2.65+.21,T,l,.22),M(v,x,C+.085,2.65+.08,T+.119,h),M(v,x,C-.126,2.65-.14,T+.166,I?"#d4a46e":f),M(v,x+.96,C-.13,.6,T+.231,I?"#bca886":"#698192",.048),M(v,x,.062,2.65,T+.244,h,.056),M(v,x+.595,C,.105,T+.244,h,.055),M(v,x-1.42,C+.31,.136,T+.217,l,.3)}g(0,8.14,11.4,55.58,16.6,22.8,a),g(0,17.37,11.4,55.9,2,22.95,u),g(0,18.45,11.4,53,.26,21,u),g(0,17.48,1.43,55.72,.27,4.15,u);for(let v of[-19,-8,8,16])g(v,18.81,4,1.08,2.14,1.26,a),g(v,19.9,4,1.32,.18,1.49,u);for(let v=-9;v<=9;v++){let x=v*2.42,C=Math.abs(v)<=2?.5:.13;M(x,10.7,1.69,11.1,C,c,.22);for(let T of[7.96,13.42])p(x,T,1.3,C+.12,(v*7+Math.floor(T))%5===0);for(let T of[-1,1])M(x+.91*T,10.62,.24,10.98,C+.085,l,.28);for(let T=-1;T<=1;T++)M(x+T*.32,10.7,.18,1.96,C+.16,a);M(x,3.11,2.29,3.97,.14,h,.3),M(x,3.1,1.94,3.52,.32,v%4===0?"#715147":f),M(x,3.1,.085,3.57,.43,h),M(x,4.04,2.12,.093,.43,h),v%2===0&&(d(new ln(.41,10,6).scale(1,.6,1),x,16.94,-.055,"#864d38"),M(x,16.9,.43,.18,.43,f))}for(let v of[1.05,5.19,15.8,16.35])M(0,v,55.92,.22,.25,l,.65);for(let v of[-1,1]){let x=v*25.47;M(x,8.75,4.12,16.67,.32,c,.87);for(let C of[-1,1])M(x+1.75*C,8.74,.42,16.7,.81,l,.31);M(x,3.1,2.67,3.91,.82,h);for(let C of[7.96,13.42])p(x,C,1.51,.85,!1);M(x,17.23,4.67,.46,.57,l,1.39),d(new ve(2.05,2.12,.91,16),x,17.88,1.28,u),d(new ln(2.06,16,10,0,Math.PI*2,0,Math.PI/2).scale(1,.89,1),x,18.31,1.28,u),d(new ve(.054,.158,3.67,8),x,21.46,1.28,u),d(new ln(.21,8,6),x,20.36,1.28,"#aa8551");for(let C of[4,8])m(v*C*2.42,11.66,2.83);m(v*14.52,5.3,3.08),d(xi.clone().scale(6.63,.15,3.04).rotateX(-.242),v*4.6,4.57,-1.69,"#49b7c8"),M(v*4.6,4.156,6.65,.36,3.18,"#398695");for(let C of[-1,1])M(v*4.6+3.19*C,2.78,.063,3.29,3,Qt,.064)}let S=new bs;S.moveTo(-6.26,15.65),S.lineTo(-6.17,17.33),S.quadraticCurveTo(-6.1,18,-5.42,18.36),S.lineTo(-.73,20.69),S.quadraticCurveTo(0,21.05,.73,20.69),S.lineTo(5.42,18.36),S.quadraticCurveTo(6.1,18,6.17,17.33),S.lineTo(6.26,15.65),S.closePath(),d(new Mr(S,{depth:2.28,bevelEnabled:!1}),0,0,-.78,l);for(let v of[-1,1])g(v*3.03,19.44,-.69,6.6,.17,.37,u,-v*.452);for(let v of[-1,0,1]){let x=v===0?1.11:.54;M(v*1.36,17.39,x,1.64,.89,h),d(new ve(x/2,x/2,.16,16).rotateX(Math.PI/2),v*1.36,18.21,-.89,h),M(v*1.36,17.51,x-.17,1.42,.98,f,.064)}m(0,5.32,5.24),g(-37.15,6.02,10.4,18.7,12.32,20.8,"#f2d6a5"),g(-37.15,12.87,10.35,18.94,1.47,21.37,"#a15038");for(let v of[4.2,11.88])M(-37.15,v,18.87,.31,.15,l,.51);for(let v=0;v<6;v++)for(let x of[2.14,6.35,10.13])p(-29.53-v*3.02,x,1.41,.12,!1);for(let v of[-1,1]){let x=v<0?-46.5:27.79,C=v<0?12:16.3;for(let T=1.6;T<20.5;T+=2.9){g(x+v*.12,C*.49,T+1.32,.24,C,.32,l);for(let I of[2.38,6.45,10.29])g(x+v*.045,I,T,.16,2.77,1.65,l),g(x+v*.149,I,T,.1,2.54,1.4,f),g(x+v*.228,I,T,.09,2.6,.085,h),g(x+v*.228,I+.59,T,.09,.09,1.48,h)}}for(let v=0;v<2;v++){let x=v?20.8:22.8,C=v?-46.5:-27.79,T=v?-27.79:27.79,I=v?3:4;g((C+T)/2,2*I,x+.06,T-C,4*I,.18,v?"#efd5ac":"#e3d6bd");for(let F=0;F<I;F++){let A=2+4*F;g((C+T)/2,A+1.86,x+.18,T-C,.23,.42,l);for(let w=C+1.55;w<T-.66;w+=3.08)g(w,A,x+.19,1.71,2.69,.24,l),g(w,A,x+.35,1.43,2.47,.1,(F+Math.round(w))%6===0?"#d4a46e":"#394952"),g(w,A,x+.44,.075,2.46,.084,h),g(w,A+.54,x+.44,1.47,.077,.083,h),g(w,A-1.41,x+.37,2,.14,.43,l)}}g(-8.5,.39,-5.7,76.3,1.07,11.4,"#c4aea1");for(let v of[-1,1]){g(v*18,.65,-10.52,19.6,.62,2.72,"#8a9750"),g(v*18,1.54,-10.53,19.51,1.31,1.7,"#435f2a");for(let x=0;x<44;x++){let C=v*(8.52+x*.443),T=-10.76+.22*Math.sin(x);jn(Ws,r(C,T),1.83,o(C,T),.68,.42+.14*Math.sin(x*5),.84,x%3?"#547130":"#6f8a35")}for(let x=0;x<3;x++){let C=v*(7.65+x*.45),T=-14.3+x*1.46;g(C,.54+x*.14,T,.76,1.34+x*.25,.76,"#c1aa8e"),d(new ln(.357,10,7),C,1.59+x*.27,T,"#ffedae")}}for(let v=0;v<8;v++)g(0,-.062+v*.07,-15.64+v*.565,14.87,.18+.14*v,.583,"#bd8d72");for(let v of[-13,23]){let x=r(v,-9.5),C=o(v,-9.5);ae(x,3.69,C,.202,6.64,"#6d5644",.13),Lh(x,C,7.3,3.28)}}P2();function L2(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=[],n=(h,f,d,g,M)=>{t.fillStyle=M,t.fillRect(h,f,d,g)};n(0,0,256,256,"#f4ecdd"),n(0,235,256,10,"#fff9ef"),n(0,245,256,9,"#beb9ae"),n(59,38,138,180,"#fff9e8"),n(69,49,118,153,"#3e4343"),n(77,60,103,137,"#607182"),n(76,59,105,26,"#404b56"),n(125,50,6,150,"#342e2e"),n(69,98,117,8,"#403832"),n(48,204,160,11,"#fffaec"),n(52,215,152,7,"#a79f93");let s=new _n(i);s.wrapS=s.wrapT=ri,s.colorSpace=Le,s.anisotropy=4;function r(h,f,d,g,M,m,p="#64595a"){let S=3.55*M;ct(h,S/2-.18,-f,d-.3,S+.1,g-.3,m);for(let v of[-1,1])for(let x of[!1,!0]){let C=x?g:d,T=new De(C,S),I=T.attributes.uv,F=[],A=new Kt(m);for(let w=0;w<4;w++)I.setXY(w,I.getX(w)*Math.max(2,Math.round(C/3.2)),I.getY(w)*M),F.push(A.r,A.g,A.b);T.setAttribute("color",new he(F,3)),T.rotateY(x?v*Math.PI/2:v>0?0:Math.PI),T.translate(h+(x?v*d/2:0),S/2-.14,f+(x?0:v*g/2)),e.push(T)}ct(h,S,-f,d+.48,.47,g+.48,Hs),ct(h,S+1,-f,d+.24,1.63,g+.24,p),ct(h,S+2,-f,d-.89,.84,g-1.68,p);for(let v of[-1,1])ct(h+v*d*.28,S+2.28,-f,1.38,2.53,1.28,"#bfa28a")}let o="#ffdfa3",a="#fff4e5",l="#ebb79d",c="#d1decd";for(let h of[[-43,242,28,14,2,o],[-25,262,29,21,3,a],[-98,271,59,21,3,l],[2,298,33,38,4,a],[64,279,28,21,3,o],[91,302,24,43,3,c],[121,302,30,46,3,l],[-76,332,29,51,3,o],[-47,334,26,19,2,l],[-128,312,36,53,3,c],[50,335,57,29,3,a],[118,66,67,23,8,a],[199,249,38,85,6,o],[195,304,54,25,5,c],[33,369,72,21,6,a],[-71,368,82,18,5,l],[-163,261,25,93,5,a]])r(...h);let u=new ce(Dn(e),new He({map:s,vertexColors:!0}));u.receiveShadow=!0,Ge.add(u)}L2();function D2(){let e="#fff6e2",n="#fffbed",s="#c7b6a3",r="#9d5046";function o(a,l,c,u,h,f,d,g=0){ct(-72+a,l,-193-c,u,h,f,d,g)}o(0,6.74,15,18.5,13.84,30,e),o(-15.6,4.36,18,12.7,9.12,34,"#f3e1c9");for(let a of[-1,1]){o(4.7*a,15.6,15.6,10.55,.34,29.5,r,-a*.41);for(let l=0;l<6;l++)o(a*9.31,6.57,2+l*4.94,.41,13.25,.51,n),o(a*9.31,7.59,4+l*4.94,.18,5.55,1.62,"#4e5758")}for(let a=0;a<5;a++)o(-20.74+2.52*a,5.25,.87,1.37,2.93,.39,os),o(-20.74+2.52*a,1.84,.87,1.37,2.93,.39,os);o(-15.6,9.46,18,13.04,1.77,34.56,r);for(let[a,l,c]of[[14.35,17,1.43],[15.6,14.8,1.26],[17.33,11.3,2.56],[19.37,9.62,1.7],[21,7.1,1.74],[22.39,5.65,1.09],[23.58,3.18,1.39],[24.55,1.4,.66]]){o(0,a,.27,l,c+.16,1.23,e);for(let u of[-1,1])o(u*(l/2-.28),a,-.39,.41,c+.16,.41,n)}for(let[a,l]of[[12.55,19.25],[13.17,19.56],[18.39,11.97],[21.97,7.34],[23.06,5.82]])o(0,a,-.54,l,.33,.61,n),o(0,a+.23,-.56,l+.12,.16,.7,a===13.17?r:s);for(let a of[15.63,19.63]){o(0,a,-.41,1.51,2.18,.29,gi),ke(new ve(.75,.75,.29,14),gi,-72,a+1.09,-193+.41,Math.PI/2);for(let l of[-1,1])for(let c of[1.34,2.2,3.14])o(c*l,a,-.5,.25,3.38,.245,n),o(c*l+.2,a,-.422,.18,3.38,.146,s)}for(let a of[-8,-5.2,-2.65,0,2.65,5.2,8])o(a,6.58,-.33,2.16,10.72,.73,n),o(a,6.58,-.725,1.62,9.97,.12,s),o(a,6.58,-.793,1.4,9.65,.08,e);o(0,3.1,-.89,3.84,6.29,.47,gi),o(0,6.5,-.9,5.74,.58,.9,Ve);for(let a of[-1,1])o(a*2.24,3.28,-.87,.67,6.46,.83,n);for(let a=0;a<5;a++)o(0,.03+a*.086,-3.4+a*.45,7.39-a*.26,.28+a*.17,.48,"#bda590")}D2();for(let[i,t]of[[-35,110],[-50,111],[31,118],[36,130],[37,144],[-53,184],[-42,187],[-30,190],[4,220],[16,216],[57,232],[67,231],[90,242],[116,244]])ct(i,-.039,-t,4,.22,4,"#c7b79c"),ct(i,.083,-t,3.69,.14,3.69,"#749047"),Ni(i,-t);for(let[i,t]of[[-22,114],[15,116],[-57,121],[-56,134],[-54,175],[-37,184],[-23,187],[10,205],[49,193],[57,216]]){ae(i,2.29,-t,.108,4.7,Qt,.07),ae(i,.36,-t,.25,.82,Qt,.157),ae(i,4.5,-t,.18,.13,"#b89660");for(let e of[-1,1])rn(i,3.76,-t,i+e*.59,4.21,-t,.059,Qt),Cn(i+.59*e,4.44,-t,.249,"#ffedae");Cn(i,4.89,-t,.314,"#ffedae")}for(let i of[-90,-99])ct(0,-.087,i,220,.08,8.96,"#787676");for(let i=-106;i<110;i+=6)for(let t of[-90,-94.5,-99])Math.abs(i+70)>6&&ct(i,-.042,t,3.4,.009,.137,"#fff2cd");for(let i=0;i<13;i++)ct(-5.7,-.04,-86.5-i*1.31,3.44,.01,.72,"#faf1df");for(let i of[-43,-10,17,47])for(let t of[-85.8,-104.1]){ae(i,4.92,t,.151,10.07,"#696463",.084);for(let e of[-1,1])rn(i,8.25,t,i+e*1.68,10.15,t,.057,Qt),ct(i+e*1.68,10.21,t,.87,.19,.42,"#585554"),ct(i+e*1.68,10.09,t,.79,.08,.35,"#ffedae")}for(let i=-260;i<-150;i+=10)ct(166,1.3,i,.25,2.8,.25,Wn),ct(164,3.1,i,4.5,.23,.35,Wn);for(let i=0;i<4;i++){let t=-90,e=-122,n=i*Math.PI/2,s=Math.sin(n),r=Math.cos(n),o=document.createElement("canvas");o.width=o.height=256;let a=o.getContext("2d");a.translate(128,128),a.fillStyle="#263338",a.beginPath(),a.arc(0,0,125,0,Math.PI*2),a.fill(),a.fillStyle="#ffe6a8";for(let c=0;c<12;c++)a.fillRect(-4,-114,8,19),a.rotate(Math.PI/6);a.rotate(.93),a.fillRect(-5,-91,10,93),a.rotate(-1.9),a.fillRect(-7,-67,14,70);let l=yi(new _n(o),t+s*3.14,17,e-r*3.14,3.1,3.1,0,n);l.material.alphaTest=.4}var zo=-35.5;ct(5.01,3.79,zo,.27,.83,3.65,"#51352b");rs(4.865,3.79,zo,"Le Gosse",3.54,-Math.PI/2,"#592033",4.62);for(let i of[-1,1])ae(4.91,.41,zo+1.62*i,.204,.73,"#79533b",.317),Pr(4.91,1.043,zo+1.62*i,.364);for(let i of[[-7.3,11.89,"\u041A\u043D\u0456\u0433\u0456"],[-7.3,40,"\u041A\u0432\u0435\u0442\u043A\u0456"],[5.94,54.74,"\u2116 8"],[6,75.11,"\u2116 10"],[5.55,39.42,"\u2116 6"],[5.2,15.21,"\u0410\u0440\u043A\u0430"]])_2(...i);for(let[i,t]of[[-7.3,42],[6.1,99],[5.2,18],[5.55,44],[6,84],[-7,110],[-13,-22],[5.45,-40]]){let e=Math.sign(i);rn(i,4.11,t,i-e*.69,4.11,t,.028,Qt),rn(i-e*.04,3.79,t,i-e*.48,4.11,t,.021,Qt);for(let n of[-1,1])rn(i-e*.59,4.1,t,i-e*.59,3.44,t+n*.235,.009,Qt);ae(i-e*.59,3.33,t,.176,.26,"#694024",.277),Pr(i-e*.59,3.5,t,.337,!0)}for(let[i,t]of[[-5.84,15],[-5.81,46],[-5.86,115],[5.2,105],[-5.85,-24]]){ae(i,.451,t,.227,.768,Wn,.283),ae(i,.838,t,.295,.05,"#1c2c2b"),ae(i,.867,t,.211,.012,"#121916");for(let e=0;e<16;e++){let n=e*Math.PI/8;rn(i+.226*Math.sin(n),.149,t+.226*Math.cos(n),i+.272*Math.sin(n),.775,t+.272*Math.cos(n),.022,"#905233")}}for(let[i,t]of[[-6,104],[5,93],[-5,55],[-5,20],[-5,-29]])for(let e=0;e<12;e++){let n=i*.65+(se()-.5)*1.6,s=t+se()*4;jn(Ws,n,Math.abs(n)<3.14?.012:.07,s,.043,.009,.079,e%3===0?"#87673c":"#877a39",En(0,se()*6))}y2();var Fo=new Map,jf=[];for(let i of Xl){i.computeBoundingSphere();let t=i.boundingSphere.center,e=Math.round(t.x/32)+","+Math.round(t.z/26)+(i.boundingSphere.radius<.76?"d":"");Fo.has(e)||Fo.set(e,[]),Fo.get(e).push(i)}for(let[i,t]of Fo){let e=new ce(Dn(t),Ih);e.castShadow=e.receiveShadow=!0,e.geometry.computeBoundingSphere(),Ge.add(e),i.endsWith("d")&&jf.push(e)}Xl.length=0;Fo.clear();ql.length=0;var Xn=new As(16772041,3.15),wh=new ws(15069183,14009789,1.21);Xn.castShadow=!0;ti.shadowMap.enabled=!0;ti.shadowMap.type=ka;ti.shadowMap.autoUpdate=!1;Object.assign(Xn.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:1,far:360});Xn.shadow.camera.updateProjectionMatrix();Xn.shadow.mapSize.set(2048,2048);Xn.shadow.normalBias=.029;Xn.shadow.bias=-55e-6;Ge.add(Xn,Xn.target,wh);var Hn=!1,Ur=-100;zt("day").onclick=()=>{Hn=!Hn,zt("day").textContent=Hn?"\u0414\u0435\u043D\u044C":"\u0412\u0435\u0447\u0435\u0440",ns.material.uniforms.dusk.value=Hn?1:0,Ge.fog.color.set(Hn?7626117:16773080),wh.color.set(Hn?9868505:15069183),wh.intensity=Hn?1.52:1.21,Xn.color.set(Hn?16751696:16772041),Xn.intensity=Hn?1.16:3.15,Os.material.opacity=Hn?.18:.54,Ih.emissiveIntensity=Hn?1.7:0,Ur=-100,In=!0};var td=[],ed=[],zf=[["#c5663d","#22354a","#512e22","#d6986f","#eddec0"],["#446782","#c2a178","#c79153","#efb893","#f1e5d4"],["#e7dcc7","#496977","#432a24","#b9734c","#7c4934"],["#456558","#263243","#986033","#eab38a","#dbc9b9"],["#f0b551","#31415f","#372a28","#be8159","#f6f0de"],["#914454","#765449","#252329","#d79769","#272b30"]],Vo=[new ln(1,10,8),new ve(.84,1,1,8),new Gn(1,.071,6,24),xi].map(i=>{let t=new Ii(i,new He,1700);return t.count=0,t.frustumCulled=!1,t.receiveShadow=!0,t.instanceMatrix.setUsage(Qc),Ge.add(t),t}),Bs=new Ye,Sh=new Map,Th=new z,Vf=new wn;function Nr(i,t,e,n=null){let s=t==="server",r=n?.moving||Vo,o=t==="bike",a=t==="sit",l=t==="bench",[c,u,h,f,d]=s?["#fcf7e9","#25242a","#4b2d21","#e9aa7a","#241a17"]:zf[i%zf.length],g=s||a||o||l?1:.92+i%5*.032,M=new Ye,m=new ce(new De(1.23,1.65),Bh);m.rotation.x=-Math.PI/2,(n?.scene||Ge).add(m),n||ed.push(m);function p(C,T,I,F,A,w,O,Y,q){let G=r[C],it=G.count++;Bs.position.set(I,F,A),Bs.scale.set(w,O,Y),q?Bs.quaternion.copy(q):Bs.quaternion.identity(),Bs.updateMatrix(),Bs.matrix.premultiply(M.matrix),G.setMatrixAt(it,Bs.matrix),Sh.has(T)||Sh.set(T,new Kt(T)),G.setColorAt(it,Sh.get(T))}function S(C,T,I,F,A,w,O,Y){p(0,C,T,I,F,A,w,O,Y)}function v(C,T,I,F,A=1){let[w,O,Y]=T,[q,G,it]=I;Th.set(q-w,G-O,it-Y);let j=Th.length();Vf.setFromUnitVectors(kr,Th.normalize()),p(1,C,(w+q)/2,(O+G)/2,(Y+it)/2,F,j,F*A,Vf)}function x(C,T){let I=C*6.4+(T<0?Math.PI:0);return[.127*T,.385+.17*Math.cos(I),.016+.17*Math.sin(I)]}(n?.actors||td).push(C=>{let T=i%2?1:-1,I=o?3.85:1.037+.061*(i%5),F=(i*27.6+I*C)%211,A=T>0?148-F:F-63,w=o?T*2.16:T*4.34,O=T>0?0:Math.PI;if(!e&&!o&&T>0&&i<10)for(let[At,Ut]of[[37.5,.41],[52.55,.17],[86,.12]])w-=Ut*(1-cn.smoothstep(Math.abs(A-At),1.32,3.97));if(t==="avenue"?[w,A,O]=e(C,I):s?(w=e.x,A=-e.z,O=e.angle):e?[w,A,O]=e:i>=10&&(w=(i-10)*23-63,A=-181+Math.sin(C*.121+i)*6,O=Math.cos(C*.121+i)>0?Math.PI:0),o&&Math.abs(_e.position.z+A)<8){let At=T*_e.position.x;w-=T*1.27*cn.smoothstep(At,1.23,2.15)*(1-cn.smoothstep(Math.abs(_e.position.z+A),.8,8))}let Y=t==="avenue"?.094:n?0:!o&&Math.abs(Math.abs(A-135)-7.2)<1.71?.139:Math.abs(A-135)<5.5?.085:o?.013:A<-81?0:.065;M.position.set(w,Y,-A);let q=M.position.distanceToSquared(_e.position);if(m.visible=!!n||q<1600,!n&&q>2025)return;m.position.set(w-.22,Y+.018,-A-.19);let G=!!n||q<361,it=!o&&!a&&!l,j=s?e.stride:C*(Math.PI*I/.68)+i,ut=s&&!e.walking?0:it?.033*Math.cos(2*j):.003*Math.sin(C*3+i),K=(C+i*2.31)%(6.6+i%4*.55),et=a?cn.smoothstep(K,.85,2.35)*(1-cn.smoothstep(K,3.51,5.05)):0,dt=a?cn.smoothstep(K,2.1,2.74)*(1-cn.smoothstep(K,3.08,3.72)):0,_t=(a||l?.551:o?.979:.928)+ut,xt=_t+(o?.412:.503),gt=o?.302:a?.095+.039*et:l?-.049:.042;M.rotation.y=O,M.scale.setScalar(g),M.updateMatrix();let ot=i%3===1&&!o;S(u,0,_t,0,.176,.14,.124);let wt=Math.atan2(gt,xt-_t);S(c,0,(_t+xt)/2,gt/2,.191,ot?.409:.356,.142,En(wt)),S(c,0,xt-.043,gt,.22,.124,.132,En(wt)),ot&&S(c,0,_t+.04,0,.195,.191,.145),v(f,[0,xt,gt],[0,xt+.16,gt+.029],.068);let It=xt+.224+Math.sin(C*2+i)*.005-.017*et+.009*dt,yt=gt+.052,kt=Math.sin(C*.83+i)*.028*(1-et);if(S(f,0,It,yt,.099,.136,.112),S(h,0,It+.062,yt-.026,.112,.103,.119),S(h,0,It+.014,yt-.078,.098,.112,.073),i%3===1&&!o&&(S(h,0,It+.062,yt-.143,.069,.064,.068),S(h,0,It-.018,yt-.126,.079,.145,.05)),o&&(S("#ddaa47",0,It+.112,yt,.136,.082,.167),p(3,Qt,0,It+.077,yt+.123,.2,.018,.112)),G){S(f,kt,It-.009,yt+.106,.018,.026,.021),S("#9b5244",kt,It-.054,yt+.101,.027,.005,.006);for(let At of[-1,1])S(f,At*.101,It,yt,.019,.032,.018),S("#372924",At*.039+kt,It+.017,yt+.102,.011,.008,.006),S(h,At*.039+kt,It+.04,yt+.098,.021,.005,.009);if(S(Hs,0,xt+.035,gt,.102,.028,.101),it&&!s&&i%2===0){S("#635042",0,xt-.184,gt-.184,.167,.222,.086);for(let At of[-1,1])v("#604b37",[At*.144,xt+.049,gt-.054],[At*.143,xt-.078,gt+.099],.022);for(let At of[-1,1])v("#604b37",[At*.143,xt-.078,gt+.099],[At*.131,xt-.29,gt+.084],.022)}}for(let At of[-1,1]){let Ut=j+(At===1?0:Math.PI),Jt=s&&!e.walking?0:Math.sin(Ut),pt=o?x(C,At):a||l?[At*.128,.1,.494]:[At*.101,.1+(s&&!e.walking?0:.15*Math.max(0,Math.cos(Ut))),.331*Jt],mt=_t-pt[1],D=pt[2],vt=Math.hypot(mt,D),E=Math.sqrt(Math.max(3e-4,.452**2-vt**2/4)),B=[At*.111,_t-mt*.5+E*D/vt,D*.5+E*mt/vt];(a||l)&&(B=[At*.128,.536,.393]),v(u,[At*.092,_t,0],B,.109,.98),v(u,B,pt,.078),S(u,...B,.084,.088,.085),S(d,pt[0],pt[1]-.037,pt[2]+.051,.071,.058,.144),G&&S(is,pt[0],pt[1]-.077,pt[2]+.053,.073,.018,.145);let N=[At*.236,xt-.281,gt-.057-.136*Jt],W=[At*.213,_t-.031,.083-.279*Jt];if(o&&(N=[At*.258,1.194,.47],W=[At*.248,1.076,.628]),l&&(N=[At*.207,_t+.213,.102],W=[At*.119,.646,.391]),a&&(N=[At*.243,_t+.198,.127],W=[At*.161,.872+.011*Math.sin(C+i),.402+.024*Math.sin(C*.74+i)],At===1)){let _=i===20||i===22||i===27,y=_?0:-.51*dt,R=Math.sin(et*Math.PI),U=.129*(1-et)+.015*et,V=cn.lerp(_?.873:.877,It-(_?.052:.067),et)+.059*R,k=cn.lerp(.533,yt+(_?.147:.187),et)-.042*R;if(N=[.276+.039*R,.811+.112*et,.194+.036*et],W=[U+(_?.074:.099),V-.009,k],_)for(let Q=-2;Q<=2;Q++){let tt=1-.155*Math.abs(Q);S(Q%2?"#ce7028":"#f3a744",U+.036*Q,V,k-.008*Q*Q,.038,.044*tt,.052*tt,En(0,.32*Q))}else{let Q=En(y),tt=Math.cos(y),ht=Math.sin(y);p(1,"#fff5e8",U,V,k,.066,.097,.066,En(y+Math.PI)),S("#582d1b",U,V+.049*tt,k+.049*ht,.059,.003,.059,Q),S("#e4ad68",U,V+.052*tt,k+.052*ht,.036,.002,.035,Q),p(2,Hs,U+.069,V,k,.037,.037,.069,Q),p(2,Hs,U,V+.05*tt,k+.05*ht,.063,.063,.063,En(y+Math.PI/2))}}l&&i%2===0&&(W=[At*.11,_t+.17,.346],At===1&&p(3,"#f4e6cf",0,_t+.194,.366,.306,.016,.203,En(-.48))),it&&!s&&i%4===1&&At===1&&(N=[At*.232,_t+.231,.029],W=[At*.131,_t+.31,.267],p(3,Wn,...W,.077,.139,.018,En(-.44))),s&&(At===1&&(p(3,"#632936",0,_t-.045,.137,.361,.58,.061),p(3,"#622334",0,_t+.242,.144,.265,.29,.058,En(.064)),p(3,"#d4af69",0,_t+.318,.186,.113,.032,.012),p(3,"#391e2a",0,xt+.05,.14,.154,.047,.034)),e.carrying&&At===e.side?(N=[At*.254,1.062,.117],W=[At*.245,1.054,.432]):e.walking||(N=[At*.242,1.114,-.01],W=[At*.166,.936,.198]));let b=ot||i%3===0;v(c,[At*.175,xt-.019,gt],N,.079),S(c,At*.177,xt-.036,gt,.081,.083,.088),v(b?c:f,N,W,.054),S(b?c:f,...N,.06,.06,.06),S(f,...W,.044,.064,.043)}if(o){for(let Ut of[-1,1]){let Jt=Ut*.562+.05;p(2,"#1c2026",0,.35,Jt,.325,.325,.325,En(0,Math.PI/2));for(let pt=0;pt<6;pt++){let mt=C*11+pt*Math.PI/6,D=.32*Math.sin(mt),vt=.32*Math.cos(mt);v("#898e90",[0,.35+D,Jt+vt],[0,.35-D,Jt-vt],.004)}}let At="#de6227";for(let[Ut,Jt]of[[[0,.35,-.512],[0,.862,-.044]],[[0,.35,-.512],[0,.34,0]],[[0,.34,0],[0,.81,.501]],[[0,.34,0],[0,.892,-.044]],[[0,.35,.612],[0,1.08,.529]],[[0,.816,.5],[0,.862,-.044]]])v(At,Ut,Jt,.026);v(Qt,[-.289,1.077,.626],[.289,1.077,.626],.02),v(Qt,[0,1.077,.626],[0,1.077,.52],.022),v(Qt,x(C,-1),x(C,1),.018),S(Qt,0,.89,-.04,.115,.043,.151)}})}var Gl=document.createElement("canvas");Gl.width=Gl.height=64;var Nh=Gl.getContext("2d"),Fh=Nh.createRadialGradient(32,32,0,32,32,32);Fh.addColorStop(0,"#201511ad");Fh.addColorStop(1,"#20151100");Nh.fillStyle=Fh;Nh.fillRect(0,0,64,64);var Bh=new gn({map:new _n(Gl),transparent:!0,depthWrite:!1});for(let i=0;i<17;i++)Nr(i,i==8||i==9?"bike":"walk");for(let[i,t,e]of $f)Nr(i,"sit",[-7.54,t+e*.865,e>0?0:Math.PI]);for(let[i,t]of[[24,24],[25,102],[26,-32]])Nr(i,"bench",[-6.02,t,Math.PI/2]);function U2(){let i=Math.PI,t=i/2,e=[-1,1],n=new Map,s=new Map,r=[xi,new ve(1,1,1,10),new br(1,0),new Gn(1,.083,5,16,i),new Ms(1,1,8),new ln(1,10,6),new De(1,1)],o=new Ye,a=[],l=[],c=[],u="#ffefd3",h="#233338",f="#32363a",d="#c3924f",g="#38484a",M="#853f2e",m="#ffedae",p="#405c24",S=16222,v=()=>(S=S*16807%2147483647,S/2147483647);function x(b,_,y,R,U,V,k,Q,tt=0,ht=0,Ct=0){let lt=y<.4&&Math.max(U,k)>9||Math.max(U,V,k)>4?360:Math.max(U,V,k)>1.4?174:80,Tt=[Math.floor(_/65),Math.floor(R/60),b,lt,Q===m].join();n.has(Tt)||n.set(Tt,{kind:b,range:lt,bulb:Q===m,list:[]}),o.position.set(_,y,R),o.rotation.set(Ct,tt,ht,"YXZ"),o.scale.set(U,V,k),o.updateMatrix(),s.has(Q)||s.set(Q,new Kt(Q)),n.get(Tt).list.push([o.matrix.clone(),s.get(Q)])}let C=(...b)=>x(0,...b),T=(b,_,y,R,U,V)=>x(1,b,_,y,R,U,R,V),I=(b,_,y,R,U)=>x(5,b,_,y,R,R,R,U);function F(b,_,y,R,U,V,k,Q){let tt=R-b,ht=V-y,Ct=Math.hypot(tt,ht);C((b+R)/2,(_+U)/2,(y+V)/2,Math.hypot(Ct,U-_),k,k,Q,Math.atan2(-ht,tt),Math.atan2(U-_,Ct))}function A(b,_,y){let R=document.createElement("canvas");R.width=b,R.height=_,y(R.getContext("2d"),b,_);let U=new _n(R);return U.colorSpace=Le,U.anisotropy=4,U.wrapS=U.wrapT=ri,U}let w=new Map;function O(b,_,y,R,U,V,k=0,Q=1,tt=1,ht=!1,Ct=0){w.has(b)||w.set(b,new Map);let lt=w.get(b),Tt=Math.floor(_/110)+","+Math.floor(R/110);lt.has(Tt)||lt.set(Tt,[]);let Nt=new De(U,V),Dt=Nt.attributes.uv;for(let bt=0;bt<4;bt++)Dt.setXY(bt,Ct+Dt.getX(bt)*Q,Dt.getY(bt)*tt);ht&&Nt.rotateX(-t),Nt.rotateY(k),Nt.translate(_,y,R),lt.get(Tt).push(Nt)}let Y=ss(!0),q=ss(!1);Y.repeat.set(1,1),q.repeat.set(1,1);let G=A(768,768,(b,_,y)=>{b.fillStyle="#625f5e",b.fillRect(0,0,_,y);for(let R=0;R<83e3;R++)b.fillStyle=R%3?"#231f211e":"#eee7ce29",b.fillRect(_*v(),v()*y,1+v()*3,1.9);for(let R=0;R<5;R++){let U=v()*_,V=v()*y;b.beginPath(),b.moveTo(U,V);for(let k=0;k<17;k++)b.lineTo(U+=v()*17-6,V+=v()*17-5);b.strokeStyle="#28232979",b.stroke()}});function it(b,_,y,R,U,V,k=0){O(b,_,V,y,R,U,k,R/5.4,U/5.4,!0)}it(Y,-420,-50,1150,960,-.205);function j(b,_,y,R,U,V=G,k=.003){let Q=Math.atan2(b-y,_-R),tt=Math.hypot(y-b,R-_);it(V,(y+b)/2,(R+_)/2,U,tt+.16,k,Q)}function ut(b,_,y,R,U,V,k="#17516b",Q=5,tt="#fff3d6"){let ht=A(512,Math.round(512/Q),(lt,Tt,Nt)=>{lt.fillStyle=k,lt.fillRect(0,0,Tt,Nt),lt.strokeStyle=tt,lt.lineWidth=2,lt.strokeRect(6,6,Tt-12,Nt-12),lt.fillStyle=tt,lt.font="bold "+Nt*.58+"px Arial",lt.textAlign="center",lt.textBaseline="middle",lt.fillText(b,256,Nt*.535,470)}),Ct=new ce(new De(U,U/Q),new gn({map:ht}));Ct.position.set(_,y,R),Ct.rotation.y=V,Ge.add(Ct),l.push(Ct)}function K(b,_,y){return A(1536,400,(R,U,V)=>{let k=(Q,...tt)=>{R.fillStyle=Q,R.fillRect(...tt)};k(b,0,0,U,V);for(let Q=0;Q<10;Q++)for(let tt=-1;tt<18;tt++){let ht=tt*96+Q%2*48;k(v()>.5?"#4426170e":"#ffefd922",ht,Q*40,96,40),k("#4c261214",ht,Q*40,96,1.7),k("#61331412",ht,Q*40,1.9,40)}for(let Q=0;Q<4;Q++){R.save(),R.translate(Q*384,0);let tt=y?276:161,ht=(384-tt)/2,Ct=y?72:61,lt=y?297:232;k("#563e312f",ht-18,Ct-5,tt+44,lt+41),k(_===2?"#d8c6a5":"#f6dfbd",ht-12,Ct-13,tt+24,lt+26),k("#624d3e",ht-5,Ct-5,tt+10,lt+10);let Tt=R.createLinearGradient(0,Ct,0,Ct+lt);Tt.addColorStop(0,"#23353e"),Tt.addColorStop(.28,"#607d8c"),Tt.addColorStop(.74,"#a5ac9e"),Tt.addColorStop(1,"#46545a"),k(Tt,ht,Ct,tt,lt);for(let Dt=0;Dt<6;Dt++){let bt=Ct+lt*(.42+.21*v()),Yt=ht+tt*Dt/6;k("#253033bc",Yt,bt,tt/6+1,Ct+lt-bt),Dt%2&&k("#d6ad7566",Yt+6,bt+16,11,20)}if(!y&&Q!==2)for(let Dt of e)R.fillStyle=Q===0?"#fbddbd99":"#c1c4b579",R.beginPath(),R.moveTo(192+Dt*80,Ct),R.lineTo(192+Dt*23,Ct),R.lineTo(192+Dt*59,Ct+144),R.lineTo(192+Dt*42,Ct+lt),R.lineTo(192+Dt*80,Ct+lt),R.fill();if(y){k("#1b1e23aa",ht,Ct+95,tt,199);for(let Dt=0;Dt<3;Dt++){let bt=ht+48+82*Dt;k("#e2ae63",bt-22,111,44,6),k("#ffebbf",bt-15,117,30,3);let Yt=(_+Q+Dt)%5,qt=["#b75643","#bc905e","#83a196","#ebcb84","#d1b396","#78383e"];if(Yt===0||Yt===4)for(let X=0;X<3;X++){k("#a67549",bt-32,204+X*38,64,5);for(let Pt=0;Pt<7;Pt++){let J=11+19*v();k(qt[Math.floor(v()*6)],bt-30+Pt*8,204+X*38-J,6,J)}}else Yt===2?(k("#b7a284",bt-3,178,6,116),k("#eaca92",bt-10,168,20,18),R.fillStyle=qt[_%6],R.beginPath(),R.moveTo(bt-10,187),R.lineTo(bt+9,187),R.lineTo(bt+28,272),R.lineTo(bt-26,272),R.fill()):(k("#bd986f",bt-29,195+Yt*12,58,82-Yt*12),k("#492e26",bt-26,198+Yt*12,52,76-Yt*12),k(qt[(Q+Dt)%6],bt-20,205+Yt*12,40,62-Yt*12),k("#fff7d9",bt-16,216+Yt*12,32,4));let Wt=R.createRadialGradient(bt,149,3,bt,149,61);Wt.addColorStop(0,"#ffc77466"),Wt.addColorStop(1,"#ffd38900"),k(Wt,bt-40,114,80,109),k("#261e19",bt-33,287,67,9)}k("#ffe8bc",ht+29,346,tt-58,4)}let Nt=y?"#302923":"#483b31";for(let Dt=0;Dt<=(y?3:2);Dt++)k(Nt,ht-4+tt*Dt/(y?3:2),Ct,8,lt);for(let Dt of[0,.28,1])k(Nt,ht,Ct+lt*Dt-4,tt,8);k("#fff3d536",ht+9,Ct+7,4,lt-14),y&&(R.fillStyle="#acc0cb24",R.beginPath(),R.moveTo(ht+87,Ct),R.lineTo(ht+170,Ct),R.lineTo(ht+79,Ct+lt),R.lineTo(ht,Ct+lt),R.fill()),k("#44352755",ht-6,Ct+2,tt+9,17),k("#76594666",ht-21,Ct+lt+21,tt+39,14),k(u,ht-22,Ct+lt+8,tt+44,12),R.restore()}for(let Q=0;Q<42e3;Q++)k(Q%2?"#351a1312":"#fff6df18",v()*U,v()*V,2.1,1.6)})}let et=[["#db9971","#a16d50","#86573e"],["#f0d8ac","#b89e83","#6c5646"],["#dfc9b5","#a49888","#736252"],["#f7edda","#bea691","#796555"],["#e4be86","#a37958","#8c5843"],["#ced6cc","#9caba2","#68736a"],["#f1c5b2","#bd8772","#8f6156"],["#f7e8cb","#bb6649","#763c30"]].map(([b,_,y],R)=>({base:b,lower:_,trim:y,map:K(b,R,!1),shop:K(_,R,!0)}));function dt(b,_,y,R,U,V,k="",Q="",tt="",ht=13){let{base:Ct,lower:lt,trim:Tt,map:Nt,shop:Dt}=et[V],bt=Math.cos(y),Yt=Math.sin(y),qt=tt==="grand"?4.12:3.6,Wt=4.94+(U-1)*qt,X=(Mt,nt)=>b+bt*Mt+Yt*nt,Pt=(Mt,nt)=>_-Yt*Mt+bt*nt;function J(Mt,nt,jt,Gt,Ft,Xt,ye,Ee=0){C(X(Mt,jt),nt,Pt(Mt,jt),Gt,Ft,Xt,ye,y,Ee)}function P(Mt,nt,jt,Gt,Ft,Xt,ye=6){ut(Mt,X(nt,Gt),jt,Pt(nt,Gt),Ft,y,Xt,ye)}function H(Mt,nt,jt,Gt){J(0,Mt,nt*.5-.025,R+nt*.4,jt,nt,Gt)}let st=Math.max(3,Math.round(R/(tt==="grand"?4.7:3.82))),ft=R/st;J(0,Wt/2-.16,-ht/2-.046,R-.03,Wt+.39,ht,Ct),O(Nt,b,(4.94+Wt)/2,_,R,Wt-4.94,y,st/4,U-1),O(Dt,b,2.46,_,R,4.94,y,st/4),H(.207,.214,.48,Tt),H(4.81,.29,.26,Tt),H(5.04,.41,.164,u),H(Wt-.21,.42,.26,Tt),H(Wt+.026,.64,.24,u),H(Wt+.33,.94,.245,Ct);let Et=["palace","grand","gum","bank","hotel"].includes(tt);if(J(0,Wt+.7,-ht/2,R+.32,.51,ht+.47,Tt),Et){J(0,Wt+1.55,-1.14,R,.18,.45,u);for(let Mt=0;Mt<st*3;Mt++)J((Mt+.5)*ft/3-R/2,Wt+1.17,-1.12,.24,.67,.29,Ct)}else J(0,Wt+1.23,-ht/2,R-.49,1.12,ht-.74,"#594944"),J(0,Wt+1.98,-ht/2,R-.88,.66,ht*.58,"#725344");for(let Mt of[-R*.28,R*.34])J(Mt,Wt+1.88,-5,1.18,2.58,1.13,lt);for(let Mt of e)for(let nt=0;nt<3;nt++)J(Mt*(R/2-.43),1.18+nt*1.44,.164,.77,1.41,.42,lt);for(let Mt=0;Mt<st;Mt++){let nt=(Mt+.5)*ft-R/2,jt=Math.abs(nt)<ft*1.51;if((Mt===Math.floor(st/2)||Mt%7===2&&st>9)&&tt!=="bank"){let Gt=["#5c3524","#3e2722","#303637","#2e514b"][V%4];J(nt,1.65,.2,2.29,3.13,.23,Gt);for(let Ft of e)J(nt+Ft*.512,2.02,.336,.89,1.899,.071,"#263b40"),J(nt+Ft*.512,.716,.34,.845,.487,.06,Tt),J(nt+Ft*.512,2.656,.386,.91,.068,.039,d),J(nt+Ft*.114,1.547,.435,.052,.688,.106,d),J(nt+Ft*1.24,1.596,.243,.18,3.02,.421,u);for(let Ft=0;Ft<2;Ft++)J(nt,.09+Ft*.104,.44,2.836,.168,1.25-Ft*.47,Ft?lt:Tt)}if(tt==="bank"||tt==="hotel"||tt==="gum"){J(nt,Wt-.618,.21,ft*.92,.237,.446,u);for(let Gt=-2;Gt<=2;Gt++)J(nt+Gt*ft*.186,Wt-.934,.228,.234,.477,.46,Ct);J(nt,5.61,.102,ft,.474,.271,Tt)}if(tt==="hotel")for(let Gt of e)J(nt+Gt*ft*.443,Wt*.524,.206,.21,Wt*.81,.309,u),J(nt+Gt*ft*.443,Wt-1.86,.236,.47,.331,.391,u);if(J(nt,2.53,.061,ft*.744,.104,.169,h),J(nt,4.08,.12,ft*.764,.15,.38,u),tt==="arcade"||tt==="awn"||tt==="gum"||tt==="palace"){x(3,X(nt,.213),3.02,Pt(nt,.213),ft*.394,ft*.395,.98,Tt,y);for(let Gt of e)J(nt+Gt*ft*.406,1.53,.194,.337,3.04,.43,Tt);if(tt==="awn"||tt==="gum"&&Mt%3){for(let Gt=-3;Gt<=3;Gt++)J(nt+Gt*.389,3.54,.65,.39,.161,1.44,tt==="awn"?Gt%2?"#27675b":"#1a554c":Gt%2?"#8e2621":"#b63b32");J(nt,3.343,1.298,2.717,.38,.133,tt==="awn"?"#1b5c50":"#932c27")}}else(Mt%2===0||Et)&&J(nt-ft*.5,2.5,.123,.49,4.95,.36,lt);for(let Gt=0;Gt<U-1;Gt++){let Ft=4.94+Gt*qt;if(J(nt,Ft+qt*.23,.115,1.94,.122,.349,u),(Gt===0||Gt===U-2&&Et)&&J(nt,Ft+qt*.9,.117,2.01,.128,.32,Ct),tt==="museum"||tt==="swan"||tt==="academy"){for(let Xt of e)J(nt+Xt*.893,Ft+qt*.535,.118,.139,qt*.617,.273,u);if(J(nt,Ft+qt*.866,.178,2.112,.204,.384,u),tt==="swan"&&Mt===st-1){x(1,X(nt,.1),Ft+.13,Pt(nt,.1),1.57,.32,1.57,u);for(let Xt=-4;Xt<=4;Xt++){let ye=Xt*.36,Ee=1.476*Math.cos(ye),on=1.476*Math.sin(ye);T(X(nt+on,Ee),Ft+.759,Pt(nt+on,Ee),.051,1.014,g),J(nt+on,Ft+1.245,Ee,.58,.108,.55,u)}}}if(Gt===0&&jt&&tt!=="bank")for(let Xt of e)J(nt+Xt*.5,Ft+qt*.92,.172,1.08,.121,.361,u,-Xt*.324);if((Et&&jt||Mt%4===1||tt==="hotel"&&Mt%2===0)&&Gt>0&&(Gt%2||tt==="hotel")&&tt!=="bank"){J(nt,Ft+.352,.502,2.34,.208,1.218,u);for(let Xt of[.53,1.354])J(nt,Ft+Xt,1.07,2.16,.068,.074,g);for(let Xt=-4;Xt<=4;Xt++)J(nt+.26*Xt,Ft+.929,1.071,.041,.88,.057,g);for(let Xt of e)J(nt+1.035*Xt,Ft+1.35,.57,.072,.067,1.04,g),J(nt+.75*Xt,Ft+.112,.44,.183,.437,.61,Tt);v()<.24&&J(nt,Ft+.729,.916,1.74,.35,.24,p)}}if(tt==="bank"||tt==="grand"&&jt){let Gt=nt-ft*.5;T(X(Gt,.26),Wt*.47,Pt(Gt,.26),.378,Wt*.91,Ct);for(let Ft of[1,Wt-1.42])J(Gt,Ft,.438,1.12,.51,.97,u)}}if(tt==="hotel"){J(0,Wt+1.81,-1.94,R*.46,2.38,3.92,u),J(0,Wt+3.19,-1.94,R*.48,.37,4.21,g),J(0,4.18,1.72,10.7,.281,3.57,g);for(let Mt of e)T(X(4.6*Mt,2.55),2,Pt(4.6*Mt,2.55),.101,4.2,d),J(Mt*2.44,4.7,1.73,5.39,.174,3.66,g,-Mt*.184);for(let Mt=-R*.42;Mt<R*.47;Mt+=5)J(Mt,Wt+1.86,-1.51,1.65,1.89,1.76,f)}if((tt==="gum"||tt==="hotel"||tt==="palace")&&P(tt==="gum"?"\u0413\u0423\u041C":tt==="hotel"?"\u0415\u0412\u0420\u041E\u041F\u0410":"\u0423\u041D\u0406\u0412\u0415\u0420\u0421\u0410\u041C",0,Wt+1.62,.37,tt==="hotel"?12:9,tt==="gum"?"#9f2725":"#194564",tt==="gum"?3.7:5.3),Q){let Mt=Math.min(R*.69,Math.max(5.1,Q.length*.64));P(Q,0,4.599,.562,Mt,["#224949","#523b33","#8d392a","#173c61"][st%4],Mt/.709)}k&&P(k,-R*.5+1.518,3.12,.623,2.81,"#16496e",5.94);for(let Mt of e)if(R>25){let nt=Mt*(R*.5-.657);T(X(nt,.364),Wt/2,Pt(nt,.364),.086,Wt,Tt)}}function _t(b,_,y,R,U,V,k,Q=""){dt(-(b+_)/2,y,y<76?0:i,_-b,R,U,V?"\u041B\u0415\u041D\u0406\u041D\u0410  "+V:"",k,Q)}_t(80,117,56,3,1,"","\u041C\u0423\u0417\u042B\u0427\u041D\u0410\u042F \u0428\u041A\u041E\u041B\u0410"),_t(118,168,55,4,4,"","\u041A\u041D\u0406\u0413\u0406"),_t(190,252,55,6,0,"2","\u0426\u042D\u041D\u0422\u0420\u0410\u041B\u042C\u041D\u0410\u042F \u041A\u041D\u0406\u0413\u0410\u0420\u041D\u042F","arcade"),_t(252,324,54,6,0,"4","\u041A\u0410\u0412\u0410  \u0406  \u0428\u0410\u041A\u0410\u041B\u0410\u0414","arcade"),_t(324,363,56,5,0,"6","\u041C\u0410\u0420\u041A\u0410","arcade"),_t(363,411,56,5,0,"8","\u0413\u0410\u041B\u0410\u041D\u0422\u0410\u0420\u042D\u042F","arcade"),_t(411,447,56,5,1,"","\u0423\u041D\u0406\u0412\u0415\u0420\u041C\u0410\u0413","gum"),_t(189,232,100,7,3,"","HOTEL  EUROPE","hotel"),dt(-189,119,t,38,7,3,"","\u0413\u041E\u0421\u0422\u0418\u041D\u0418\u0426\u0410  \u0415\u0412\u0420\u041E\u041F\u0410","hotel"),_t(232,316,100,5,0,"3","\u0417\u0410\u041B\u0410\u0422\u042B \u0413\u0420\u0410\u0411\u0415\u041D\u042C","awn"),_t(316,386,100,5,0,"5","\u0411\u0415\u041B\u0410\u0420\u0423\u0421\u0411\u0410\u041D\u041A","awn"),_t(386,446,100,5,1,"","\u0426\u042D\u041D\u0422\u0420\u0410\u041B\u042C\u041D\u042B","palace"),_t(494,522,57,6,1,"","\u041D\u0410\u0426\u042B\u042F\u041D\u0410\u041B\u042C\u041D\u042B \u0411\u0410\u041D\u041A","bank"),_t(522,588,57,5,3,"14","\u0413\u0410\u041B\u0415\u0420\u042D\u042F","grand"),_t(588,630,55,4,7,"16","\u041A\u0410\u0412\u042F\u0420\u041D\u042F"),_t(486,524,102,6,1,"","\u041F\u0420\u0410\u0421\u041F\u0415\u041A\u0422","grand"),_t(524,596,102,6,3,"9","\u041C\u0410\u0421\u0422\u0410\u0426\u0422\u0412\u0410","grand"),_t(596,631,100,6,4,"11","\u0424\u041E\u0422\u0410");for(let[b,_,y,R,U,V,k]of[[-447,-26,56,5,1,"\u0413\u0423\u041C","gum"],[-450,-176,-27,5,2,"\u041D\u0415\u0417\u0410\u041B\u0415\u0416\u041D\u0410\u0421\u0426\u0406 19","grand"],[-446,100,224,5,1,"\u0426\u042D\u041D\u0422\u0420\u0410\u041B\u042C\u041D\u042B","palace"],[-493,-24,57,6,1,"\u041D\u0410\u0426\u042B\u042F\u041D\u0410\u041B\u042C\u041D\u042B \u0411\u0410\u041D\u041A","bank"],[-494,-192,-25,6,4,"\u041A\u0420\u0410\u041C\u0410","arcade"],[-486,102,219,6,1,"\u041D\u0415\u0417\u0410\u041B\u0415\u0416\u041D\u0410\u0421\u0426\u0406 22","grand"],[-451,-335,-205,5,1,"","grand"],[-497,-335,-239,5,4,"","arcade"]])dt(b,(_+y)/2,b<-470?t:-t,y-_,R,U,"",V,k);for(let b of e)dt(-470,b>0?-390:310,b>0?0:i,125,6,4);function xt(b,_,y,R,U,V,k,Q=""){dt(b,(_+y)/2,b<-640?t:-t,y-_,R,U,V?"\u041A. \u041C\u0410\u0420\u041A\u0421\u0410  "+V:"",k,Q)}dt(-636,100,Math.PI,10,6,4,"","","arcade",12),xt(-653,69,101,4,5,"30/13","\u0414\u041E\u041C \u0421\u0412\u042F\u041D\u0426\u0406\u0426\u041A\u0406\u0425","swan"),xt(-653,101,127,5,6,"32","\u041B\u0406\u0422\u0410\u0420\u0410\u0422\u0423\u0420\u0410"),xt(-654,127,177,4,1,"34","\u041A\u041D\u0406\u0413\u0406"),xt(-655,177,225,4,7,"36",""),xt(-631,100,123,6,4,"35/11","\u041A\u0410\u0424\u042D"),xt(-631,124,153,4,6,"37",""),xt(-632,153,227,5,1,"39",""),xt(-631,17,55,4,7,"","\u041A\u0410\u041D\u0414\u042B\u0422\u0410\u0420\u0421\u041A\u0410\u042F"),xt(-629,-70,8,4,1,"31","\u0411\u0415\u041B\u0410\u0420\u0423\u0421\u041A\u0406 \u0414\u0417\u042F\u0420\u0416\u0410\u040E\u041D\u042B \u040E\u041D\u0406\u0412\u0415\u0420\u0421\u0406\u0422\u042D\u0422","academy"),xt(-630,-103,-71,3,3,"29","\u041A\u041D\u0406\u0413\u0410\u0420\u041D\u042F"),xt(-629,-144,-103,4,6,"27","\u0413\u0410\u041B\u0415\u0420\u042D\u042F"),xt(-627,-205,-144,4,5,"25","\u041A\u0410\u0420\u0426\u0406\u041D\u042B  \u2022  \u0420\u0410\u041C\u042B"),xt(-653,29,45,4,3,"28","\u041A\u0412\u0415\u0422\u041A\u0406"),xt(-652,5,29,4,6,"26","\u041F\u042F\u041A\u0410\u0420\u041D\u042F"),xt(-651,-40,5,4,1,"24","\u041A\u0410\u0412\u0410"),xt(-652,-91,-40,6,2,"22","\u0410\u041A\u0410\u0414\u042D\u041C\u0406\u042F","grand"),xt(-648,-140,-100,3,4,"20","\u041C\u0410\u0421\u0422\u0410\u0426\u0422\u0412\u0410","museum"),xt(-645,-185,-149,4,7,"18","\u0413\u0410\u0421\u0426\u0406\u041D\u0406\u0426\u0410"),xt(-645,-212,-185,4,3,"16","\u0411\u0423\u041A\u0406\u041D\u0406\u0421\u0422"),xt(-646,-330,-258,4,2,"14","\u0411\u0415\u041B\u042D\u041D\u0415\u0420\u0413\u0410"),xt(-625,-390,-278,4,6,"21","\u0414\u041E\u041C \u041A\u0420\u0423\u0413\u0415\u0420\u0410"),dt(-698,69,i,90,4,5,"","\u041C\u0423\u0417\u0415\u0419 \u041F\u0415\u0422\u0420\u0423\u0421\u042F \u0411\u0420\u041E\u040E\u041A\u0406"),dt(-674,45,0,42,4,3,"","\u041A\u0420\u0410\u041C\u0410"),dt(-637,274,i,130,5,1),dt(-640,-435,0,120,4,3),dt(-703,1,t,71,3,2,"\u041B\u0415\u041D\u0406\u041D\u0410 20","","",35);for(let b=-3;b<=3;b++){let _=b*4.56;T(-696,6.01,_,.687,11.08,"#c0ac93");for(let y of[.65,11.52])C(-696,y,_,1.81,.619,1.83,u)}C(-699,12.49,0,9.3,1.673,34.88,Ve),ut("\u041C\u0410\u0421\u0422\u0410\u0426\u041A\u0406 \u041C\u0423\u0417\u0415\u0419",-694.24,12.46,0,13.05,t,"#655245",11);for(let b=0;b<5;b++)C(-695+b*.42,.37-b*.084,0,.47,.86-b*.16,33.49,"#af9985");dt(-623,8.13,0,12,4,1,"","","academy",4),dt(-625,16.93,i,12,4,7,"","","",4),dt(-153,108,i,24,4,1,"","\u0413\u0410\u0421\u0426\u0406\u041D\u042B \u0414\u0412\u041E\u0420","arcade",7),dt(-165,146,-t,76,4,1,"","","arcade",7),dt(-194,310,i,134,5,3),dt(-189,199,t,120,4,3),dt(-468,-341,0,86,5,1),dt(-466,252,i,117,5,1),dt(-443,-176.5,i,14,5,2),dt(-497,-196,i,21,6,4),dt(-422,-170,i,26,5,1),dt(-677,-212,i,64,4,3,"","\u041A\u0410\u041C\u0421\u0410\u041C\u041E\u041B\u042C\u0421\u041A\u0410\u042F 31"),dt(-732,-222,i,46,4,5,"","\u041C\u0410\u0419\u0421\u0422\u042D\u0420\u041D\u042F"),dt(-677,-258,0,64,4,2,"","\u041A. \u041C\u0410\u0420\u041A\u0421\u0410 14","arcade"),dt(-746,-268,0,74,4,1),dt(-805,-244,t,128,5,3),dt(-788,52,t,88,5,4),dt(-871,19,t,143,5,3),dt(-732,78,i,53,4,5),dt(-724,43,0,56,3,2),dt(-712,-97,t,82,4,3),dt(-688,-160,t,44,4,6),dt(-582,-278,0,86,4,6),dt(-494,-366,t,62,5,0),dt(-380,186,i,175,5,2),dt(-259,160,i,67,4,6),dt(-186,-62,-t,132,4,2),dt(-165,-66,t,116,3,4),j(-634,-233,-812,-256,25),j(-178,198,-177,-143,13,G,.008);let gt=b=>b<-478?-212+(b+477)*.14:b<-177?-190+(b+451)*.164:-145+(b+177)*.094;function ot(b,_,y,R,U,V){let k=(b+_)/2,Q=-Math.atan((gt(_)-gt(b))/(_-b));dt(k,gt(k)+y*(k<-478?21:11),Q+(y>0?i:0),Math.hypot(_-b,gt(_)-gt(b)),R,U,"",V,R>4?"grand":"")}for(let[b,_,y,R,U,V]of[[-624,-538,5,1,"\u041A\u0410\u041C\u0421\u0410\u041C\u041E\u041B\u042C\u0421\u041A\u0410\u042F",4],[-538,-502,4,6,"\u041A\u0420\u0410\u041C\u0410",4],[-450,-398,5,1,"",5],[-398,-355,5,3,"\u041A\u041B\u0423\u0411",5],[-355,-323,5,4,"\u041A\u0410\u0424\u042D",4],[-323,-279,4,5,"\u041A\u041D\u0406\u0413\u0406",4],[-277,-237,2,6,"\u0424\u041E\u0422\u0410",3],[-237,-188,3,1,"\u041C\u0406\u041D\u0421\u041A",2],[-165,-116,3,4,"\u0413\u0410\u0421\u0426\u0406\u041D\u0406\u0426\u0410",3],[-116,-85,4,7,"\u041A\u0410\u0412\u0410",3]])ot(b,_,-1,y,R,U),ot(b,_,1,V,(R+2)%8,"");j(-92,76,-453,76,19),j(-453,76,-625,71,20),j(-625,71,-785,55,18),j(-644,220,-634,-380,12.6,G,.009),j(-634,-233,-479,-211,32,G,.011),j(-480,-211,-448,-190,20,G,.013),j(-451,-190,-177,-145,14),j(-177,-145,-85,-135,13),j(-470,-385,-470,296,36,G,.019);for(let b of[61.6,92.31])j(-187,b,-446,b,b>65?14.91:8.65,Y,.083);j(-493,86,-627,85.42,9.2,q,.081),j(-640,66,-634,-225,8.27,q,.056);for(let b=-2;b<=2;b++)j(-470+6*b,-304,-470+6*b,223,.12,Y,.027);for(let b=-207;b>-444;b-=5)C(b,.039,76,2.84,.015,.129,u);for(let b of[66.49,85.63])C(-316,.066,b,256,.164,.272,Ve);for(let b of[-232,-151,-64,12,39,72,113,174])for(let _=0;_<5;_++)C(-470+3*_,.043,b,2.4,.02,.124,u);function wt(b,_,y,R=0){for(let U=0;U<y;U++){let V=(U-(y-1)/2)*1.09;C(b+V*Math.cos(R),.097,_-V*Math.sin(R),.58,.018,3.48,"#efdfbd",R)}}for(let b of[61,91,-192,-227])wt(-470,b,31);for(let b of[-451,-491,-189,-625])wt(b,75,16,t);wt(-639,49,11),wt(-634,-206,11),wt(-612,-229,24,t);function It(b,_,y=7.9){T(b,2.68,_,.173,5.3,"#67513c");for(let U=0;U<5;U++){let V=U*2.43,k=1.53*Math.cos(V),Q=1.53*Math.sin(V);F(b,2.42+U*.285,_,b+k,y*.726,_+Q,.151,"#59483b")}let R=["#467033","#5a843a","#718d40","#63803d"][Math.floor(v()*4)];for(let U=0;U<22;U++){let V=U*2.4,k=v()*2.27,Q=v()*2.6;x(2,b+Math.cos(V)*k,y-2.61+Q,_+Math.sin(V)*k,1.47,1.48,1.54,U%3?R:Q>1.21?"#8ca448":"#43652e",V,Q)}for(let U=0;U<49;U++){let V=U*2.398,k=2.5+v()*.79,Q=y-3.18+3.68*v();x(2,b+k*Math.sin(V),Q,_+Math.cos(V)*k,.48,.36,.51,U%3===0?"#879c43":R,V,v()),x(6,b+(k+.264)*Math.sin(V),Q-.061,_+Math.cos(V)*(k+.264),2.04,1.87,1,U%3?"#99be63":"#6c9149",V,v(),.88),x(6,b+(k-.45)*Math.sin(V),Q-.518,_+Math.cos(V)*(k-.45),2.24,2,1,"#7ba04c",V,v(),1.24)}}let yt=A(256,256,(b,_,y)=>{for(let R=0;R<185;R++){let U=2.4*R,V=113*Math.sqrt(v()),k=128+V*Math.cos(U),Q=128+V*Math.sin(U);b.fillStyle=["#edf5b2","#97ad71","#c6df89","#fff7c1"][R%4],b.beginPath(),b.ellipse(k,Q,7,16,v()*5,0,i*2),b.fill()}}),kt=new He({map:yt,alphaTest:.43,side:Fe});function At(b,_,y=0){T(b,2.6,_,.073,5.28,g),T(b,.459,_,.196,.882,h);for(let R of[.94,3.91,4.1,4.61])T(b,R,_,.12,.102,d);for(let R of[-1,0,1]){let U=b+R*.781*Math.cos(y),V=_+R*.781*Math.sin(y),k=R?4.84:5.52;R&&F(b,4.03,_,U,4.481,V,.075,h),T(U,k-.314,V,.172,.153,g),x(4,U,k,V,.307,.691,.307,m,0,i),x(4,U,k+.441,V,.374,.338,.374,g),I(U,k+.647,V,.068,d)}}function Ut(b,_,y,R){C(b,.147,_,y,.21,R,"#ad9980"),C(b,.265,_,y-.21,.084,R-.19,"#6b883e");for(let U=0;U<y*2;U++){let V=b+(v()-.5)*(y-.52),k=_+(v()-.5)*(R-.58);x(2,V,.387,k,.514,.282,.418,p,v()),x(2,V,.589,k,.19,.145,.2,U%3?"#c14749":"#f2cfa8",v())}}function Jt(b,_,y,R=0){for(let U=0;U<5;U++)C(b,.573,_+(U-2)*.127,2.46,.09,.103,"#955434"),U<3&&C(b,.824+U*.153,_+y*.291,2.46,.121,.083,"#a76036");for(let U of e)C(b+U*.9,.386,_,.102,.54,.499,h),C(b+U*.9,.904,_+y*.318,.07,.768,.107,h)}for(let b=0;b<20;b++){let _=-195-b*12.72;b===14||b===19||(It(_,87.52,7+v()*2.4),b%2===0&&b!==8&&At(_-5.9,87.37),b%4!==2&&b!==7&&b!==13&&(Ut(_-6.3,87.04,7.24,1.69),Jt(_-5.1,88.42,-1)),b%3===0&&(It(_-4,63.6),At(_-11.2,63.56)))}for(let b=0;b<8;b++){let _=-515-b*13.2;for(let y of[80.79,92.68])It(_,y),Ut(_-5.91,y,8.16,2.67),y>88&&Jt(_-5,91.12,1);At(_-2.33,82.19)}for(let b=0;b<14;b++){let _=36-b*17.4,y=-640+(51-_)*.027,R=b%2?1:-1;At(y+R*6.89,_,t),b%3!==1&&It(y-R*7.19,_-5.1,6.12+v()*1.53),b%3===0&&Ut(y+R*7.05,_+3,2.17,2.69)}for(let b=-609;b<-99;b+=17){if(Math.abs(b+470)<30)continue;let _=gt(b),y=b<-480?8.15:6.68;for(let R of e)(b<-480||R>0)&&It(b,_+R*y,6.95),(b>-480||R<0)&&At(b-5,_+R*(y+.06))}function pt(b,_,y){T(b,2.13,_,.085,4.42,g),C(b,3.44,_,.53,1.493,.44,h,y);for(let R of e)for(let U=-1;U<2;U++)I(b+R*.22*Math.sin(y),3.44+U*.447,_+R*.22*Math.cos(y),.176,U===-1?"#59ec9c":"#542f23")}for(let b of[-450,-490])for(let _ of[63,96,-198,-232])pt(b,_,t);for(let b of[-627,-649])for(let _ of[52,76])pt(b,_,0);for(let b=-201;b>=-611;b-=37){if(Math.abs(b+470)<36)continue;let _=b<-470?72:76;if(T(b,4.8,_-10.44,.089,9.64,"#646261"),F(b,9.56,_-10.44,b,8.17,_-5,.087,g),C(b,8.183,_-5,.32,.13,1.58,g),b>-600){let y=Math.abs(b-37+470)<36?111:37;for(let R of[-6,-2,2,6])F(b,6.03,_+R,b-y,6.03,(b-y<-470?72:76)+R,.028,"#474545")}F(b,6.1,_-10.4,b,6.1,_+10.4,.023,g)}for(let b=0;b<7;b++)It(-658-14*b,-223-b*1.7,7),It(-658-14*b,-251-b*1.7,7),b<5&&It(-665-14*b,34-b*1.1,6.73);for(let b=0;b<5;b++)It(-184,164+18*b,7.25);let mt=55;function D(b,_,y,R,U){let V=y-b,k=R-_,Q=Math.hypot(V,k);for(let tt=0;tt<U;tt++){let ht=Q*(tt+.24)/U,Ct=tt%2;Nr(mt++,"avenue",(lt,Tt)=>{let Nt=((ht+Tt*lt)/Q+Ct)%2,Dt=Nt>1?-1:1;return Nt>1&&(Nt=2-Nt),[b+V*Nt,-(_+k*Nt),Math.atan2(V*Dt,k*Dt)]})}}D(-196,98.25,-438,98.25,14),D(-440,59.4,-208,59.4,10),D(-495,97,-625,97,9),D(-614,60,-501,60,6),D(-646,32,-642,-133,8),D(-632.72,39,-630.84,-133,7),D(-435,-178,-191,-138.5,10),D(-584,-209,-518,-199,4),D(-249,-145,-192,-136,3);function vt(b,_,y,R){let U=Math.cos(y),V=Math.sin(y);function k(Q,tt,ht,Ct,lt,Tt,Nt){C(b+Q*U+ht*V,tt,_-Q*V+ht*U,Ct,lt,Tt,Nt,y)}k(0,.276,0,3.67,.183,1.62,h),k(0,.648,0,4.38,.641,1.894,R),k(-.16,1.128,0,2.917,.51,1.759,"#243840"),k(-.12,1.44,0,2.786,.141,1.804,R),k(-.093,1.124,0,.125,.647,1.799,R);for(let Q of e){k(2.197,.728,Q*.621,.061,.188,.431,m),k(-2.197,.784,Q*.62,.062,.215,.424,"#ae2820"),k(.865,1.132,Q*.959,.249,.129,.166,R);for(let tt of e){let ht=1.37*tt;x(1,b+ht*U+Q*.877*V,.39,_-ht*V+Q*.877*U,.37,.252,.37,"#242122",y,0,t),x(1,b+ht*U+Q*1.01*V,.39,_-ht*V+Q*1.01*U,.214,.031,.214,"#b5afa2",y,0,t)}}}let E=["#963c30","#9dabb3","#d6c3a9","#364f64","#465050","#fffaf4"];for(let b=0;b<20;b++)vt(-210-b*11.39,68.88,b%2?i:0,E[b*13%6]);for(let b=0;b<7;b++)vt(-496-b*16.51,65.61-b*.36,0,E[b%6]);for(let b=0;b<10;b++)vt(-634.01+b*.44,32-b*17.9,t+.027,E[b%6]);for(let b of[-290.5,-373]){for(let[U,V,k,Q]of[[.244,2.547,.336,"#9f8778"],[.477,2.239,.299,u],[.647,2.054,.111,"#39888b"]])T(b,U,87.19,V,k,Q);let y=[];for(let U=0;U<12;U++){let V=i*U/6,k=Q=>new z(b+Math.cos(V)*(1.84-Q*1.61),.717+4.77*Q*(1-Q),87.19+Math.sin(V)*(1.84-Q*1.61));for(let Q=0;Q<8;Q++){let tt=k(Q/8),ht=k((Q+1)/8);F(tt.x,tt.y,tt.z,ht.x,ht.y,ht.z,.022,"#b9e2e1")}y.push(k)}let R=new Ii(r[2],new gn({color:13758968}),48);R.frustumCulled=!1,Ge.add(R),c.push((U,V)=>{if(R.visible=Math.hypot(b-V.x,87.19-V.z)<54,!!R.visible){for(let k=0;k<48;k++){let Q=y[k%12]((U*.00119+k*.131)%1);R.setMatrixAt(k,new ge().makeScale(.048,.056,.048).setPosition(Q))}R.instanceMatrix.needsUpdate=!0}})}ut("\u0413\u0423\u041C",-442,6.7,56.71,7.5,0,"#95251d",3.9),ut("\u0413\u0423\u041C",-447.75,6.7,48,7.5,-t,"#95251d",3.9);let B=new He,N=new gn;for(let{list:b,kind:_,range:y,bulb:R}of n.values()){let U=new Ii(r[_],_===6?kt:R?N:B,b.length);b.forEach(([V,k],Q)=>{U.setMatrixAt(Q,V),U.setColorAt(Q,k)}),U.castShadow=_!==6&&!R,U.receiveShadow=!R,U.computeBoundingSphere(),Ge.add(U),a.push([U,U.boundingSphere,y])}let W={value:0};for(let[b,_]of w){b.colorSpace=Le,b.anisotropy=4;let y=new He({map:b});if(et.some(R=>b===R.shop||b===R.map)){let R=et.some(U=>b===U.shop);y.onBeforeCompile=U=>{U.uniforms.cityDusk=W,U.fragmentShader=`uniform float cityDusk;
`+U.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 vec2 bay=fract(vMapUv*vec2(4.,1.));
 float light=${R?"1.0":"step(.52,fract(dot(floor(vMapUv*vec2(4.,1.)),vec2(.387,.773))))"};
 if(abs(bay.x-.5)<${R?.346:.2} && abs(bay.y-.45)<${R?.34:.27}){
 totalEmissiveRadiance+=vec3(1.32,.67,.22)*cityDusk*light*clamp(diffuseColor.g*7.,0.,1.);
 }`)},y.customProgramCacheKey=()=>R?"display":"apartment"}for(let R of _.values()){let U=new ce(Dn(R),y);U.receiveShadow=!0,U.geometry.computeBoundingSphere(),Ge.add(U),a.push([U,U.geometry.boundingSphere,345])}}return n.clear(),w.clear(),{update(b,_,y){W.value=y?.79:0;for(let[R,U,V]of a)R.visible=_.distanceToSquared(U.center)<(V+U.radius)**2;for(let R of l)R.visible=_.distanceToSquared(R.position)<145**2;for(let R of c)R(b,_)}}}var nd=U2(),Go=new vs([[0,150],[0,133],[0,60],[0,-42],[0,-70],[-7,-83],[-48,-80],[-66,-88],[-71,-110],[-70,-142],[-46,-164],[-10,-182],[20,-202],[49,-207],[95,-216],[144,-214]].map(([i,t])=>new z(i,0,-t)));Go.arcLengthDivisions=1200;var li=new vs([[0,-150],[0,-133],[0,-60],[0,42],[0,70],[-7,83],[-48,80],[-75,79],[-132,81],[-178,92.42],[-258,93.02],[-410,93.02],[-456,92],[-492,88],[-555,87],[-608,86.72],[-625,85.6],[-636,76],[-641,61],[-640,34],[-637,-51],[-635,-144],[-634,-204],[-632,-224],[-627,-231],[-613,-232],[-530,-219],[-477,-212],[-453,-192],[-431,-185],[-288,-163.3],[-178,-145],[-102,-137],[-63,-135],[-15,-135],[-5,-134],[0,-128],[0,-116],[0,-82]].map(([i,t])=>new z(i,0,t)));li.arcLengthDivisions=5400;var Ho=Math.floor(li.getLength()),Eh=Math.floor(Go.getLength()),Un=li,qn=Ho,Fr=1;function yn(i,t){let e=1/0,n=0;for(let s=0;s<Ho;s++){let r=li.getPointAt(s/Ho),o=(r.x-i)**2+(r.z-t)**2;o<e&&(e=o,n=s)}return n}var Lo=[[0,"\u0420\u044D\u0432\u0430\u043B\u044E\u0446\u044B\u0439\u043D\u0430\u044F","\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F"],[225,"\u041F\u043B\u043E\u0448\u0447\u0430 \u0421\u0432\u0430\u0431\u043E\u0434\u044B","\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0421\u0432\u043E\u0431\u043E\u0434\u044B"],[yn(-147,77),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0412\u043F\u0435\u0440\u0435\u0434\u0438 \xB7 \u0418\u043D\u0442\u0435\u0440\u043D\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u0430\u044F"],[yn(-190,76),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0413\u043E\u0441\u0442\u0438\u043D\u0438\u0446\u0430 \xAB\u0415\u0432\u0440\u043E\u043F\u0430\xBB \u0441\u043B\u0435\u0432\u0430"],[yn(-251,76),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0411\u0443\u043B\u044C\u0432\u0430\u0440 \xB7 \u0443\u043B\u0438\u0446\u0430 \u041B\u0435\u043D\u0438\u043D\u0430"],[yn(-392,76),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0413\u0423\u041C \xB7 \u0441\u043F\u0440\u0430\u0432\u0430 \u043F\u043E \u0445\u043E\u0434\u0443"],[yn(-451,76),"\u041D\u0435\u0437\u0430\u043B\u0435\u0436\u043D\u0430\u0441\u0446\u0456","\u041F\u0440\u043E\u0441\u043F\u0435\u043A\u0442 \u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438"],[yn(-484,75),"\u041B\u0435\u043D\u0456\u043D\u0430","\u041D\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0431\u0430\u043D\u043A \u0441\u043F\u0440\u0430\u0432\u0430"],[yn(-547,74),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0414\u0430\u043B\u044C\u0448\u0435 \u043D\u0430\u043F\u0440\u0430\u0432\u043E \xB7 \u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430"],[yn(-630,70),"\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430","\u0414\u043E\u043C \u0421\u0432\u0435\u043D\u0446\u0438\u0446\u043A\u043E\u0433\u043E \xB7 \u2116 30/13"],[yn(-638,12),"\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430","\u0411\u0413\u0423 \xB7 \u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 31"],[yn(-637,-66),"\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430","\u0414\u043E\u043C \u0421\u0442\u0440\u0430\u0432\u0438\u043D\u0441\u043A\u043E\u0433\u043E \xB7 \u2116 20"],[yn(-635,-162),"\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430","\u0414\u0430\u043B\u044C\u0448\u0435 \u043D\u0430\u043F\u0440\u0430\u0432\u043E \xB7 \u041A\u043E\u043C\u0441\u043E\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F"],[yn(-623,-231),"\u041A\u0430\u043C\u0441\u0430\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F","\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043D\u0430 \u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0443\u044E"],[yn(-502,-215),"\u041D\u0435\u0437\u0430\u043B\u0435\u0436\u043D\u0430\u0441\u0446\u0456","\u041F\u0440\u043E\u0441\u043F\u0435\u043A\u0442 \u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438"],[yn(-450,-191),"\u041A\u0430\u043C\u0441\u0430\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F","\u041A\u043E\u043C\u0441\u043E\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F"],[yn(-190,-146),"\u041A\u0430\u043C\u0441\u0430\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F","\u041A \u043D\u0430\u0447\u0430\u043B\u0443 \u043A\u0440\u0443\u0433\u0430"],[yn(-8,-135),"\u0420\u044D\u0432\u0430\u043B\u044E\u0446\u044B\u0439\u043D\u0430\u044F","\u0421\u043D\u043E\u0432\u0430 \u043D\u0430 \u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u043E\u0439"]];function N2(i,t){as(),Un=i?li:Go,qn=i?Ho:Eh,ie=t,Ur=-100,Fr=1}var F2=0,Hl=1;zt("cafe").onclick=()=>{let i=[[185.34,1.559,.073,-.27],[90.4,-1.45,.05,2.65],[64.21,-1.44,.078,2.3],[86,-1.554,-.201,2.57],[81,-.76,1.06,1.55]];as(),Nn=!0;let t=F2++%i.length;Hl=[1,1.26,1.06,1.19,1][t],_e.zoom=Hl,_e.updateProjectionMatrix(),[ie,pe,Me,Rn]=i[t],Ie=pe,sn=Me};var B2=0,O2=0,Nn=!1;zt("details").onclick=()=>{as(),Nn=!0;let i=[[77,-1.425,-.003,.84],[124,-1.25,-.066,1.1],[85,.162,-.49,0],[76,1.14,.085,-.41],[60,-1.14,.023,.8],[141,-1.295,.02,.68]];[ie,pe,Me,Rn]=i[O2++%i.length]};zt("next").onclick=()=>{as(),Nn=!0;let i=[[85,-.93,.19],[85,1.25,.39],[112,.85,.26],[133,-.83,.25],[178,.61,.19]];[ie,pe,Me]=i[B2++%i.length],In=!0};zt("jump").onclick=()=>{as(),ie=15,pe=2.38,Me=.31,In=!0};var xe=null,Bo=0,ks=null,id=()=>!Nn&&!xe&&ie>=261&&ie<=295;function sd(i=!1){let t=Un.getPointAt(ie/qn),e=Un.getTangentAt(ie/qn);t.add(new z(-e.z*Rn,0,e.x*Rn));let n=new z(-68,0,64.7);i&&(e.copy(n).sub(t).normalize(),ks=Math.atan2(-e.x,-e.z)),Ue||(pe=0,Me=.135);let s=new vr(t,t.clone().addScaledVector(e,Math.min(8,t.distanceTo(n)*.31)),new z(-68,0,74),n);xe={path:s,len:s.getLength(),distance:0},Rn=Bo=0,zt("front").textContent="\u041A \u043F\u0443\u0442\u0438"}function rd(){xe=ks=null,Bo=0,zt("front").textContent="\u041F\u0440\u044F\u043C\u043E"}function k2(i){let t=xe?xe.path:Un,e=xe?xe.distance/xe.len:ie/qn,n=t.getPointAt(e),s=t.getTangentAt(e),r=Math.atan2(-s.x,-s.z),o=Math.atan(un*.42),a=xe?Math.atan2(n.x+68,n.z-57):r-o;(ks===null||Nn)&&(ks=a);let l=a-ks,c=Math.atan2(Math.sin(l),Math.cos(l)),u=(xe?1.36:1.85)*i;return ks+=Fi(c*(1-Math.exp(-i*9)),-u,u),{p:n,f:s,heading:Nn?r:ks}}function z2(i,t,e){if(Bo=id()&&t>.38&&Oe>.5?Bo+i:0,Bo>=.22&&sd(),xe){let n=xe.len-xe.distance;return xe.distance=Math.min(xe.len,xe.distance+e),n<=e&&(Oe=un=0),Math.min(n,e)}return Rn=Fi(Rn+un*e*.42,-2.72,2.72),ie+=e,ie>=qn&&(Un===li?(ie=68,Fr++,Ur=-100):Oe=un=0),e}function V2(i,t){ns.material.uniforms.seconds.value=i*.001;let e=ie/qn,{p:n,f:s,heading:r}=k2(t);_e.position.set(n.x-Rn*s.z,1.64+.0027*(Math.sin(Wl)+.25*Math.sin(Wl*2.7))*Oe,n.z+Rn*s.x),Nn&&ie===303&&(_e.zoom=(Un===li?.82:1)*(_e.aspect<1?Math.min(.94,_e.aspect*1.84):.72),_e.updateProjectionMatrix());let o=1-cn.smoothstep(Math.abs(Ie),.12,.84),a=xe?.085+.121*Math.sin(Math.PI*xe.distance/xe.len):0,l=xe?0:-un*.028*Oe/9*o;if(_e.rotation.set(sn+a*o,r+Ie,l,"YXZ"),ns.position.copy(_e.position),Math.abs(Ur-ie)>14){Ur=ie;let h=new z(73,Hn?45:121,59),f=new z().crossVectors(kr,h).normalize(),d=new z().crossVectors(h,f).normalize(),g=104/Xn.shadow.mapSize.x,M=Xn.target.position.copy(n);for(let m of[f,d]){let p=M.dot(m);M.addScaledVector(m,Math.round(p/g)*g-p)}Xn.position.copy(M).add(h),ti.shadowMap.needsUpdate=!0}for(let h of jf){let f=h.geometry.boundingSphere;h.visible=f.center.distanceToSquared(_e.position)<(f.radius+102)**2}for(let h of Wf)h.visible=h.boundingSphere.center.distanceToSquared(_e.position)<(h.boundingSphere.radius+h.userData.range)**2;for(let h of Vo)h.count=0;for(let h of td)h(i/1e3);for(let h of Vo)h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0);let c=-n.z;nd.update(i,_e.position,Hn);let u="";if(c>-3&&c<112&&Math.abs(Math.sin(Ie))>.4){let h=Math.sin(Ie)>0,f=c-(h?5.7+Rn:7.4-Rn)*Math.cos(Ie)/Math.abs(Math.sin(Ie));u=h?f<-3?"":f<32?"\u2116 4 \xB7 \u0414\u043E\u043C \u041F\u0440\u0443\u0448\u0438\u043D\u0441\u043A\u043E\u0439":f<50?"\u2116 6 \xB7 \u0414\u043E\u043C \u0413\u0443\u0440\u0432\u0438\u0447\u0430":f<68?"\u2116 8 \xB7 \u0414\u043E\u043C \u0428\u0443\u043B\u044C\u043C\u0430\u043D\u0430":f<80?"\u2116 10 \xB7 \u0414\u043E\u043C \u0412\u0435\u043D\u0434\u043E\u0440\u0444\u0430":f<89?"\u2116 12 \xB7 \u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0444\u0430\u0441\u0430\u0434":"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F":f<1?"":f<53?"\u2116 3 \xB7 \u0414\u043E\u043C \u0432\u0438\u0446\u0435-\u0433\u0443\u0431\u0435\u0440\u043D\u0430\u0442\u043E\u0440\u0430":f<94?"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F \xB7 \u0422\u0435\u0440\u0440\u0430\u0441\u044B":"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F"}if(zt("portal").hidden=ie<261||ie>329,zt("enter").hidden=ie<163||ie>209,zt("meter").style.width=100*e+"%",zt("place").textContent=xe?"\u041F\u043B\u043E\u0448\u0447\u0430 \u0421\u0432\u0430\u0431\u043E\u0434\u044B":c>126&&c<144?"\u041A\u0430\u043C\u0441\u0430\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F":c>-75?"\u0420\u044D\u0432\u0430\u043B\u044E\u0446\u044B\u0439\u043D\u0430\u044F":n.x>103?"\u041D\u044F\u043C\u0456\u0433\u0430":c<-165?"\u0412\u0435\u0440\u0445\u043D\u0456 \u0433\u043E\u0440\u0430\u0434":"\u041F\u043B\u043E\u0448\u0447\u0430 \u0421\u0432\u0430\u0431\u043E\u0434\u044B",zt("note").textContent=zl<6?"\u0424\u0430\u0441\u0430\u0434\u044B "+zl+" / 6":xe?xe.distance===xe.len?"\u0423 \u0432\u0445\u043E\u0434\u0430 \xB7 \u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0421\u0432\u043E\u0431\u043E\u0434\u044B, 9":"\u041A \u043A\u043E\u0441\u0442\u0451\u043B\u0443 \xB7 "+Math.ceil(xe.len-xe.distance)+" \u043C":id()?"\u041A \u043A\u043E\u0441\u0442\u0451\u043B\u0443  \u2197  \u0420\u0443\u043B\u044C \u0432\u043F\u0440\u0430\u0432\u043E":zt("portal").hidden?ie>=qn?"\u041D\u044F\u043C\u0456\u0433\u0430 \xB7 \u0424\u0438\u043D\u0438\u0448  \u21BB":ie<4?"\u0422\u044F\u043D\u0438 \u043A\u0440\u0443\u0436\u043E\u043A \u0432\u0432\u0435\u0440\u0445 \u0438 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B":ie>180&&ie<191?"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F, 2 \xB7 Le Gosse":u||(c>126?"\u041F\u0435\u0440\u0435\u043A\u0440\u0451\u0441\u0442\u043E\u043A \xB7 \u041A\u043E\u043C\u0441\u043E\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F":c>90?"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F":c>80?"\u2116 12 \xB7 \u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0444\u0430\u0441\u0430\u0434":c>68?"\u2116 10 \xB7 \u0414\u043E\u043C \u0412\u0435\u043D\u0434\u043E\u0440\u0444\u0430":c>50?"\u2116 8 \xB7 \u0414\u043E\u043C \u0428\u0443\u043B\u044C\u043C\u0430\u043D\u0430":c>32?"\u2116 6 \xB7 \u0414\u043E\u043C \u0413\u0443\u0440\u0432\u0438\u0447\u0430":c>0?"\u2116 3 \u0438 4 \xB7 \u0418\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0444\u0430\u0441\u0430\u0434\u044B":c>-72?"\u0412\u043F\u0435\u0440\u0435\u0434\u0438 \xB7 \u0413\u043E\u0441\u0442\u0438\u043D\u044B\u0439 \u0434\u0432\u043E\u0440":ie<295?"\u041A\u043E\u0441\u0442\u0451\u043B \u0414\u0435\u0432\u044B \u041C\u0430\u0440\u0438\u0438":c>-160?"\u041C\u0438\u043D\u0441\u043A\u0430\u044F \u0440\u0430\u0442\u0443\u0448\u0430":n.x<55?"\u0421\u0432\u044F\u0442\u043E-\u0414\u0443\u0445\u043E\u0432 \u0441\u043E\u0431\u043E\u0440":"\u041A \u041D\u0435\u043C\u0438\u0433\u0435"):"\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0421\u0432\u043E\u0431\u043E\u0434\u044B, 9",Un===li&&ie>=330){let[,h,f]=Lo.findLast(([d])=>d<=ie);zt("place").textContent=h,zt("note").textContent=f}else Un===li&&Fr>1&&ie<99&&(zt("note").textContent="\u041A\u0440\u0443\u0433 "+Fr+" \xB7 \u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F")}zt("length").textContent=((Ho-68)/1e3).toFixed(2).replace(".",",")+" \u043A\u043C";vn("trip",()=>{hn(),Oe=un=0,zt("itinerary").showModal()});zt("backTrip").onclick=()=>zt("itinerary").close();for(let[i,t]of[["circuit",0],["lenin",Lo[2][0]],["gum",Lo[5][0]],["marx",Lo[8][0]+40],["homeRoute",Lo[13][0]],["oldTrip",0]])zt(i).onclick=()=>{zt("itinerary").close(),N2(i!=="oldTrip",t)};var Yl=ss(!1);Yl.repeat.set(1.6,82);var Oh=new De(6.6,1,1,440),G2=Oh.attributes.position;for(let i=0;i<=440;i++){let t=(232+(Eh-232)*i/440)/Eh,e=Go.getPointAt(t),n=Go.getTangentAt(t);for(let s=0;s<2;s++){let r=(s-.5)*6.6;G2.setXYZ(2*i+s,e.x-r*n.z,-.025,e.z+r*n.x)}}Oh.computeVertexNormals();Yl.colorSpace=Le;Yl.anisotropy=4;var od=new ce(Oh,new He({map:Yl,side:Fe,color:15982532}));od.receiveShadow=!0;Ge.add(od);var ad=new pr(128,{generateMipmaps:!0,minFilter:oi}),Do=new dr(.5,490,ad);Do.position.set(-8.9,5,-72);var H2=()=>{nd.update(0,Do.position,!1);let i=ns.position.clone(),t=[...Vo,...ed,Os],e=t.map(n=>n.visible);Do.position.set(0,4,-72),ns.position.copy(Do.position),t.forEach(n=>n.visible=!1),Do.update(ti,Ge),t.forEach((n,s)=>n.visible=e[s]),Os.material.envMap=ad.texture,Os.material.reflectivity=.58,Os.material.combine=Ya,Os.material.needsUpdate=!0,ns.position.copy(i)},Rn=0,ie=0,Oe=0,un=0,Gf=0,Wl=0,In=!0,pe=0,Me=.135,Ue=null,An={},Ah=zt("hud"),Be=Ah.getContext("2d"),Br,es;onresize=()=>{let i=innerWidth,t=innerHeight;_e.aspect=i/t,_e.fov=i<t?73:Math.max(46,Math.min(60,94/_e.aspect)),_e.updateProjectionMatrix(),ti.setSize(i,t,!1),Br=Ah.width=i*1.5,es=Ah.height=t*1.5,In=!0};onresize();function Zl(){Nn=!1,(Hl!==1||_e.zoom!==1)&&(Hl=_e.zoom=1,_e.updateProjectionMatrix())}function as(){Fr=1,Ur=-100,Mn&&Mn.leave(),rd(),Ie=0,sn=.135,hn(),Zl(),Rn=ie=Oe=un=Wl=pe=0,Me=.135,In=!0}zt("again").onclick=as;zt("front").onclick=()=>{xe&&(hn(),rd(),Rn=Oe=un=0,Ie=0,sn=.135),Zl(),pe=0,Me=.135,In=!0};var _i=zt("stick"),ld=zt("knob"),Ch=zt("tether"),Fi=cn.clamp,Ze=null,Or=0,Wo=0;function cd(i){if(!Ze||i&&i.pointerId!==Ze.id)return;let t=Ze.id;Ze=null,Or=Wo=0,_i.classList.remove("moving"),ld.style.transform="",Ch.style.transform="",_i.hasPointerCapture(t)&&_i.releasePointerCapture(t),In=!0}_i.onpointerdown=i=>{Ze||i.button!==0||(i.preventDefault(),_i.setPointerCapture(i.pointerId),Ze={id:i.pointerId,x:i.clientX,y:i.clientY,reach:Fi(innerHeight*.12,66,98)},innerHeight<=500&&(Ze.reach=61),_i.classList.add("moving"))};_i.onpointermove=i=>{if(!Ze||i.pointerId!==Ze.id)return;let t=Fi(i.clientX-Ze.x,-66,66),e=Fi(Ze.y-i.clientY,Mn?-Ze.reach:0,Ze.reach);Or=Math.sign(e)*Math.max(0,Math.abs(e)-5)/(Ze.reach-5);let n=Math.max(0,Math.abs(t)-7)/59;Wo=Math.sign(t)*n*(.55+.45*n),ld.style.transform="translate("+t+"px,"+-e+"px)";let s=Math.hypot(t,e);Ch.style.height=s+6+"px",Ch.style.transform="translate("+t/2+"px,"+(-e/2-s/2)+"px) rotate("+Math.atan2(t,e)+"rad)",In=!0};_i.onpointerup=_i.onpointercancel=_i.onlostpointercapture=cd;function hn(){cd(),An={},Ue=null}onkeydown=onkeyup=i=>{let t={KeyW:"Up",KeyS:"Down",KeyA:"Left",KeyD:"Right"}[i.code]||i.code.replace("Arrow","");if(!(zt("album").open||zt("itinerary").open)){if(Mn&&i.code==="Escape"&&i.type==="keydown"){Mn.escape();return}i.code==="KeyR"&&i.type==="keydown"&&as(),["Up","Down","Left","Right"].includes(t)&&(i.preventDefault(),document.body.classList.contains("quiet")||(An[t]=i.type==="keydown"?1:0))}};onblur=hn;addEventListener("resize",hn);document.addEventListener("visibilitychange",()=>{document.hidden&&(hn(),Oe=un=0)});Lr.onpointerdown=i=>{Ue||i.button!==0||(Lr.setPointerCapture(i.pointerId),Ue={id:i.pointerId,x:i.clientX,y:i.clientY,yaw:pe,pitch:Me,moved:!1})};Lr.onpointerup=i=>{if(!(!Ue||Ue.id!==i.pointerId)&&!Ze&&!Ue.moved&&Math.hypot(Ue.x-i.clientX,Ue.y-i.clientY)<6){if(Mn){Mn.tap(i.clientX,i.clientY);return}if(!zt("portal").hidden&&!document.body.classList.contains("quiet")){let e=new Qi;e.setFromCamera({x:i.clientX/innerWidth*2-1,y:1-i.clientY/innerHeight*2},_e);let n=e.ray.intersectPlane(new Tn(new z(0,0,1),-57),new z);if(n&&Math.abs(n.x+68)<2.6&&n.y>-.5&&n.y<5){zt("portal").click();return}}if(!zt("enter").hidden&&!document.body.classList.contains("quiet")){let e=new Qi;e.setFromCamera({x:i.clientX/innerWidth*2-1,y:1-i.clientY/innerHeight*2},_e);let n=e.ray.intersectPlane(new Tn(new z(1,0,0),-5.45),new z);if(n&&Math.abs(n.z+zo)<1.54&&n.y>0&&n.y<4.2){zt("enter").click();return}}document.body.classList.toggle("quiet")&&(hn(),Oe=un=0)}};Lr.onlostpointercapture=i=>{Ue&&Ue.id===i.pointerId&&(Ie=pe,sn=Me,Ue=null)};Lr.onpointermove=i=>{if(!Ue||Ue.id!==i.pointerId)return;let t=i.clientX-Ue.x,e=i.clientY-Ue.y;!Ue.moved&&Math.hypot(t,e)<6||(Ue.moved=!0,pe=Ue.yaw+t*3/innerWidth,Me=Fi(Ue.pitch+e*2/innerHeight,-.8,Mn&&Mn===Oo?1.55:1.2),In=!0)};function W2(){let i=Math.min(Br,es*1.2);Be.save(),Be.translate(Br/2+Math.sin(Ie)*i,es-Math.max(es*.145,Math.min(155*1.5,es*.25))),Be.scale(i,i),Be.rotate(xe?0:un*.115);function t(e,n,...s){Be.beginPath();for(let r of s)Be.lineTo(...r);Be.lineJoin=Be.lineCap="round",Be.strokeStyle=e,Be.lineWidth=n,Be.stroke()}for(let e of[-1,1]){t("#182729",.005,[0,.085],[e*.135,-.12],[e*.23,-.087]);let n=[[0,.015],[e*.12,.009],[e*.2,-.05],[e*.34,-.03]];t("#182729",.029,...n),t("#819299",.012,...n),t("#273332",.048,n[2],n[3]),t("#e49d56",.009,[e*.214,-.049],[e*.224,-.047])}t("#1e3034",.044,[0,0],[0,.22]),Be.fillStyle="#14232a",Be.fillRect(-.05,-.039,.1,.086),Be.fillStyle="#d2ebad",Be.fillRect(-.041,-.03,.082,.064),Be.fillStyle="#172929",Be.font="bold 0.04px monospace",Be.textAlign="center",Be.fillText(Math.round(Oe*3.6),0,.017),Be.restore()}var Ol=null,Mn=null,Oo=null;function vn(i,t){let e=zt(i);e.addEventListener("touchend",s=>s.preventDefault(),{passive:!1});let n=null;e.onpointerdown=s=>{s.pointerType==="touch"&&(n=s.pointerId)},e.onpointercancel=()=>{n=null},e.onpointerup=s=>{s.pointerId===n&&(n=null,e.contains(document.elementFromPoint(s.clientX,s.clientY))&&t())},e.onclick=t}vn("mary",()=>{as(),Nn=!0,ie=303;let i=Un.getPointAt(ie/qn),t=Un.getTangentAt(ie/qn);Ie=pe=Math.atan2(i.x+68,i.z-55)-Math.atan2(-t.x,-t.z),Me=sn=.352});vn("portal",()=>{Oo||(Oo=X2()),Oo.enter()});var Gs=[...zt("album").querySelectorAll("img")],zs=0;function kh(i){zs=(i+Gs.length)%Gs.length,Gs.forEach((e,n)=>e.hidden=n!==zs),zt("label").textContent=Gs[zs].alt+"   \xB7   "+(zs+1)+" / 3";let t="https://commons.wikimedia.org/wiki/File:Jezuici_w_Mi\u0144sku_wn\u0119trze"+["","_o\u0142tarz","_kopula"][zs]+".jpg";zt("credit").innerHTML='<a href="'+t+'" target="_blank" rel="noopener">Konarski</a> \xB7 <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a><br>\u0412 3D \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u044B \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u044B \u0444\u043E\u0442\u043E'}vn("prevPic",()=>kh(zs-1));vn("nextPic",()=>kh(zs+1));vn("closeAlbum",()=>zt("album").close());function X2(){let i=new ys,t=new Je(63,1,.042,80);q2(i);let e,n,s,r,o,a,l,c;function u(p,S,v,x,C){hn(),e=S,n=v,s=l=c=0,r=!1,o=p,Ie=pe=x,Me=sn=C,zt("caption").textContent=p,zt("sit").textContent="\u0421\u0435\u0441\u0442\u044C \u043D\u0430 \u0441\u043A\u0430\u043C\u044C\u044E",zt("stick").hidden=!1}function h(){a=[pe,Me],Mn=Oo,document.body.className="inside church",Oe=un=0,Be.clearRect(0,0,Br,es),u("\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u043D\u0435\u0444",0,11.58,0,.207)}function f(){hn(),Mn=null,document.body.className="",zt("stick").hidden=!1,[Ie,sn]=[pe,Me]=a,In=!0}vn("exitChurch",f),vn("altarView",()=>u("\u0410\u043B\u0442\u0430\u0440\u044C",-.55,-6.24,-.045,.334)),vn("vaultView",()=>u("\u0421\u0432\u043E\u0434\u044B",0,2.62,0,1.363)),vn("pipes",()=>u("\u041E\u0440\u0433\u0430\u043D",-2.85,-3.38,Math.PI+.199,.393)),vn("photos",()=>{hn(),kh(o==="\u0410\u043B\u0442\u0430\u0440\u044C"?1:o==="\u0421\u0432\u043E\u0434\u044B"?2:0),zt("album").showModal()});function d(p,S){if(r){u("\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u043D\u0435\u0444",Math.sign(e)*.84,n,0,.172);return}let v=p<0?-1:1,x=Fi(Math.round((S+4.9)/1.42),0,9);u("\u041D\u0430 \u0441\u043A\u0430\u043C\u044C\u0435",v*2.21,-4.9+x*1.42-.16,v*.169,.158),r=!0,zt("sit").textContent="\u0412\u0441\u0442\u0430\u0442\u044C",zt("stick").hidden=!0}vn("sit",()=>d(e,n));function g(p,S){let v=new Qi;v.setFromCamera({x:p/innerWidth*2-1,y:1-S/innerHeight*2},t);let x=v.ray.intersectPlane(new Tn(kr,-.57),new z);if(document.body.classList.contains("quiet")){document.body.classList.remove("quiet");return}x&&Math.abs(x.x)>1.22&&Math.abs(x.x)<4.39&&x.z>-5.54&&x.z<8.6?d(x.x,x.z):x&&x.z>13.8&&Math.abs(x.x)<1.62?f():(hn(),document.body.classList.add("quiet"))}function M(p,S){let v=Math.abs(p);return!(v>8.49||S<-9.44||S>13.56||v>1.08&&v<4.56&&S>-5.58&&S<8.63||v>4.25&&v<5.95&&Math.abs(S-6*Math.round(S/6))<1.09)}function m(p,S){if((t.aspect!==_e.aspect||t.fov===63)&&(t.aspect=_e.aspect,t.fov=_e.aspect<1?83:68,t.updateProjectionMatrix()),!r&&!zt("album").open){let v=Ze?Wo:(An.Right||0)-(An.Left||0),x=Ze?Or:(An.Up||0)-(An.Down||0),C=3.26/Math.max(1,Math.hypot(v,x)),T=Math.sin(pe),I=Math.cos(pe),F=1-Math.exp(-15*S);l+=(C*(v*I-x*T)-l)*F,c+=(C*(-v*T-x*I)-c)*F,M(e+l*S,n)&&(e+=l*S),M(e,n+c*S)&&(n+=c*S),s+=Math.hypot(l,c)*S*3.7,(v||x)&&(zt("caption").textContent=o=n<-6?"\u0423 \u0430\u043B\u0442\u0430\u0440\u044F":Math.abs(e)>5?"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043D\u0435\u0444":"\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u043D\u0435\u0444")}t.position.set(e,r?1.16:1.59+.009*Math.sin(s),n),t.rotation.set(Me,pe,0,"YXZ"),t.updateMatrixWorld(),ti.render(i,t)}return{enter:h,leave:f,draw:m,tap:g,escape(){r?d():f()}}}function q2(i){let t=[],e=[],n=[],{shape:s,B:r,O:o,C:a,segment:l,shade:c,paint:u,panel:h}=hd(i,t,e,n),f="#fff5e1",d="#e4d3bf",g="#e9b7a7",M="#f8e6d6",m="#d69b41",p="#985f29",S="#fff5d9",v="#824322",x="#4c2519",C="#332625",T=Math.PI,I=[-1,1],F=new Kt(1.85,1.68,1.54),A=(E,B)=>{let N=new ce(E,B);return i.add(N),N},w=Gs.map(E=>{let B=new tn(E);return B.colorSpace=Le,B.anisotropy=4,E.complete?B.needsUpdate=!0:E.addEventListener("load",()=>B.needsUpdate=!0,{once:!0}),B});function O(E,B,N,W,b){let _=w[E].clone();return _.offset.set(B,1-N-b),_.repeat.set(W,b),Gs[E].complete||Gs[E].addEventListener("load",()=>_.needsUpdate=!0,{once:!0}),_}function Y(E,B,N,W,b,_,y=!1){s(new Gn(W,b,7,32,T),_,E,B,N,1,1,1,0,y?T/2:0)}function q(E,B,N,W,b){for(let[_,y,R,U]of[[0,0,.26,d],[.17,.12,.11,f],[.28,.18,.061,m],[.47,.28,.28,f],[.68,.44,.143,M],[.81,.54,.099,f]])r(U,E,B+_,N,W+y,R,b+y)}let G=81,it=()=>(G=G*16807%2147483647,G/2147483647),j=u(1024,2048,(E,B,N)=>{E.fillStyle="#968474",E.fillRect(0,0,B,N);for(let b=0;b<32;b++)for(let _=0;_<64;_++)E.fillStyle="hsl(32,32%,"+(71+it()*7)+"%)",E.fillRect(b*32,_*32,31.4,31.4);for(let b=0;b<68e3;b++)E.fillStyle=it()>.5?"#53362a21":"#fff5da51",E.fillRect(B*it(),N*it(),it()*3,1+it()*1.6);for(let b of I)for(let _ of[1.18,4.66,8.52]){let y=B/2+b*_*B/18;E.fillStyle="#52463b",E.fillRect(y-6,0,12,N),E.fillStyle="#eedab6",E.fillRect(y-1,0,2,N)}let W=E.createLinearGradient(0,0,B,0);for(let[b,_]of[[0,"#2b191290"],[.16,"#46372712"],[.25,"#311c1460"],[.5,"#fff3d329"],[.75,"#311c145a"],[1,"#3125197a"]])W.addColorStop(b,_);E.fillStyle=W,E.fillRect(0,0,B,N);for(let b=0;b<5;b++){E.save(),E.translate(335,323+346*b),E.transform(1,-.33,0,1,0,0);let _=E.createLinearGradient(-260,0,340,0);_.addColorStop(0,"#fffcdf14"),_.addColorStop(.52,"#fffad5b0"),_.addColorStop(1,"#fff4c400"),E.fillStyle=_;for(let y=0;y<4;y++)for(let R=0;R<4;R++)E.fillRect(-252+R*150,y*36,146,33);E.restore()}});h(j,0,0,-2,18,32,0,-T/2),r(g,0,7.7,-18,18,15.4,.35),r(M,0,7.7,14,18,15.4,.36),r(f,0,11,-16,18,.38,4);for(let E of I)r(M,E*7,9.52,-2,4,2.6,32);let ut=O(2,.031,.03,.944,.86),K=[O(1,.324,.302,.434,.157),O(1,.238,.03,.583,.223),ut,O(0,.304,.002,.429,.124),O(0,.315,.43,.413,.092)];for(let E of[-12,-6,0,6,12]){let B=new De(1,1,48,24),N=B.attributes.position;for(let W=0;W<N.count;W++){let b=N.getX(W)*T,_=6*N.getY(W),y=5.1*Math.sin(b),R=E===0?Math.max(0,1-(y*y+_*_)/8.94)**2:0;N.setXYZ(W,y,10.48+4.05*Math.cos(b)+1.92*R,E+_),E===0&&B.attributes.uv.setX(W,Fi(.5+y/8.34,.006,.994))}B.computeVertexNormals(),A(B,new gn({map:K[E/6+2],side:Fe,color:E===0?new Kt(1.14,1.14,1.1):new Kt(2.9,2.85,2.73)}));for(let W of[4.98,5.11])s(new Gn(W,.133,8,40,T),W>5?m:f,0,10.48,E-3,1,.802,1)}for(let E of[-15,13.77])r(M,0,12.59,E,10.28,4.1,.26);function et(E,B,N,W,b,_){let y=!!_;function R(U,V,k,Q,tt,ht){y?r(U,E-_*Q,k,N+V,.094,ht,tt):r(U,E+V,k,N+Q,tt,ht,.094)}R(S,0,B+b/2,.05,W,b),s(new ve(W/2,W/2,.095,32),S,E-(_||0)*.05,B+b,N+(_?0:.05),1,1,1,T/2,_?T/2:0),Y(E,B+b,N,W/2+.07,.145,f,y);for(let U=-3;U<=3;U++){let V=W*U/6,k=b+Math.sqrt(Math.max(0,W*W/4-V*V));R(C,V,B+k/2,.126,U%3?.025:.069,k)}for(let U=0;U<=4;U++)R(C,0,B+b*U/4,.131,W,.052);R(f,0,B,.17,W+.48,.18)}function dt(E,B,N){for(let W=-3;W<=3;W++){let b=W*.155;o(W%2?m:p,E+b,B,N,.093,.26,.122,0,0,-W*.16),o(m,E+b,B+.213,N+.062,.072,.078,.074)}}for(let E of I){r(g,E*9,4.4,-2,.26,8.9,32),r(d,E*7,8.4,-2,4,.52,32),r(d,E*5.23,9.43,-2,.49,3.4,32),q(E*5.1,7.46,-2,.77,31.69),r("#a98c71",E*8.78,.5,-2,.21,1,32);for(let B of[-12,-6,0,6,12]){let N=5.11*E;r(M,N,3.9,B,1.32,7.8,1.47),c(N,B,3.59,3.63);for(let W of[-.48,.48])r(f,E*4.41,3.97,B+W,.22,6.62,.22),r(m,E*4.29,7.08,B+W,.18,.4,.34);r(g,E*4.41,3.82,B,.12,5.6,.66),r(f,E*4.39,3.82,B,.17,5.46,.56),r(g,E*4.348,3.82,B,.12,5.31,.51),q(N,7.37,B,1.53,1.8),r(d,N,.32,B,1.62,.64,1.74);for(let W of I){dt(N,7.04,B+W*.77);for(let b=-2;b<=2;b++)o(m,E*4.26,7.1,B+b*.197,.103,.24,.119,b*.24)}r(M,E*8.7,4,B,.47,8.02,1.42),r(g,E*8.41,3.6,B,.114,5.86,.89);for(let W of[-1,1])o(S,E*4.03,2.91,B+W*.158,.074,.159,.074);l(m,E*4.28,2.48,B,E*4.04,2.79,B,.048)}for(let B of[-15,-9,-3,3,9]){let N=new De(1,1,32,1),W=N.attributes.position;for(let b=0;b<W.count;b++){let _=2*W.getX(b);W.setXYZ(b,E*4.56,W.getY(b)>0?7.63:4.77+2.36*Math.sqrt(1-_*_),B+2.36*_)}N.computeVertexNormals(),A(N,new He({color:g,side:Fe}));for(let[b,_,y]of[[2.31,.19,f],[2.54,.063,d],[2.64,.073,f]])Y(E*4.57,4.77,B,b,_,y,!0);for(let b of I)r(f,E*4.78,2.43,B+b*2.28,.72,4.9,.22);et(8.81*E,4.69,B,3.22,1.4,E),et(4.92*E,8.55,B,2.51,1.13,E);for(let b=-8;b<=8;b++)r(C,E*4.51,8.59,B+b*.29,.045,.58,.038);r(C,E*4.51,8.9,B,.058,.053,5.03),r(x,E*8.77,1.34,B,.18,2.68,1.83);for(let b of I)r(v,E*8.59,1.33,B+b*.435,.19,2.39,.74);Y(E*8.65,2.36,B,.96,.132,x,!0)}}for(let E of I)for(let B=0;B<10;B++){let N=-4.9+B*1.42,W=E*2.817;c(W,N,4.65,1.86),r(v,W,.478,N,3.012,.105,.43),r(x,W,.708,N+.229,2.94,.57,.092,.143),r(v,W,.996,N+.269,3.011,.074,.137),r("#ad632e",W,1.026,N+.27,3.02,.032,.138),r(v,W,.163,N+.559,2.98,.077,.177);for(let b=-2;b<=2;b++){let _=W+b*.55;r("#673620",_,.726,N+.306,.488,.378,.035,.143),r(x,_,.726,N+.329,.409,.292,.032,.143)}r(p,W,.945,N+.316,2.873,.016,.045),r(v,W,.636,N+.391,2.622,.05,.161);for(let b=0;b<(B%3===2?2:1);b++){let _=W+E*(b*.57-.383),y=B%2?"#56202c":"#213a37";r(y,_,.781,N+.374,.178,.258,.034,.191),r("#e9d9ad",_,.778,N+.404,.171,.249,.022,.191),r(y,_,.78,N+.424,.177,.256,.018,.191),r(m,_,.804,N+.445,.01,.076,.01,.191),r(m,_,.815,N+.446,.046,.009,.01)}for(let b of I){let _=W+b*1.42;r(x,_,.227,N,.154,.45,.53),r(v,_,.093,N+.066,.198,.166,.84),r(v,_,.69,N+.09,.15,.59,.356,.29),o(v,_,.876,N+.192,.092,.178,.176),o(x,_,.596,N-.098,.099,.113,.143),o(p,_,.882,N+.199,.101,.079,.078)}}for(let E=0;E<5;E++)r(d,0,.09+E*.151,-14.12-E*.236,12,.18,8.12-E*.472),r("#95332e",0,.104+E*.151,-14.09-E*.236,2.61,.182,8.21-E*.472);for(let E of I){for(let N=0;N<2;N++){let W=E*(2.18+N*1.48),b=-16.81+N*1.44;r(M,W,1.55,b,1.34,1.64,1.38),a("#c9b3a1",W,5.42,b,.461,6.52);for(let _ of[2.34,2.5,8.21,8.43])a(m,W,_,b,.56,.13);dt(W,8.66,b+.302),q(W,9.05,b,1.38,1.44)}let B=2.91*E;r(f,B,1.76,-15.29,1.47,1.99,1.28),s(new ve(.269,.496,1.78,11),"#503329",B,3.66,-15.21,1,1,1),o("#81553b",B,4.656,-15.159,.173,.237,.167),o("#39281f",B,4.741,-15.219,.192,.206,.196),o("#81553b",B-E*.036,4.639,-14.995,.035,.064,.042),o("#4c2f20",B,4.498,-15.042,.121,.108,.078);for(let N of I)o("#31211b",B+N*.072-E*.036,4.682,-15.004,.033,.012,.021);for(let N=0;N<9;N++)o("#593b29",B+.159*Math.cos(N*.77),4.754+.03*Math.cos(N*3),-15.2+.164*Math.sin(N*.77),.056,.084,.054);for(let N=0;N<5;N++)l("#865637",B-.282+N*.04,4.36-N*.086,-14.981,B+.302,3.934-N*.078,-15.042,.02);for(let N=-3;N<=3;N++){let W=N*.35;l(N%2?"#734529":"#3d2820",B+.49*Math.sin(W),2.867,-15.21+.498*Math.cos(W),B+.33*Math.sin(W+.21),3.874,-15.21+.35*Math.cos(W+.21),.041)}E===1?(l(p,B+.44,2.82,-14.976,B+.44,4.86,-14.976,.028),o(m,B+.44,4.94,-14.976,.063,.085,.063)):(r("#412419",B-.24,4.06,-14.79,.317,.441,.105,0,0,-.17),r(m,B-.24,4.06,-14.718,.179,.022,.025,0,0,-.17)),o("#58332a",B,4.28,-15.21,.39,.221,.32),l("#412823",B+.288,4.23,-15.18,B+.349,3.89,-14.89,.12),l("#59372b",B+.349,3.89,-14.89,B+.094,4.04,-14.75,.095),o("#926449",B+.088,4.025,-14.76,.09,.099,.085);for(let N=-2;N<=2;N++)l("#5d3d2c",B+.138*N,2.85,-14.871,B+.067*N,3.79,-14.928,.049);r("#45291e",B,2.82,-15.21,1.01,.14,.89),l("#503329",B-.23,4.32,-15.17,B+.19,3.89,-14.97,.136)}et(0,8.11,-14.76,2.08,2.06,0);let _t=O(1,.496,.714,.126,.205);h(_t,0,5.66,-16.43,2.74,5.13,0,0,!0).material.color.setRGB(3.65,3.45,3.14);for(let E of I)r(m,E*1.413,5.67,-16.45,.11,5.39,.19);for(let E of[3.04,8.28])r(m,0,E,-16.45,2.92,.15,.19);Y(0,8.28,-16.45,1.4,.091,m),r(f,0,1.84,-15.47,4.62,1.96,1.144),q(0,2.45,-15.47,4.81,1.27),r(p,0,2.17,-14.84,1.09,1.84,.39),r("#8e2321",0,2.25,-14.6,.77,1.31,.14),r(f,0,1.25,-12.83,3,.98,1.01),r(m,0,1.68,-12.83,3.31,.094,1.14),r("#fffef5",0,1.78,-12.83,3.48,.124,1.25);for(let[E,B,N,W]of[[0,1.24,.087,.694],[0,1.37,.439,.079]])r(m,E,B,-12.29,N,W,.094);for(let E of I)for(let B=0;B<4;B++){let N=E*(1.96+B*.36);a(m,N,1.45,-12.62,.036,1.33),a(f,N,2.26,-12.62,.06,.4),o(S,N,2.53,-12.62,.04,.091,.039)}let xt=u(2048,112,(E,B,N)=>{let W=E.createLinearGradient(0,0,0,N);for(let[b,_]of[[0,"#72533d"],[.12,"#ead9ba"],[.5,"#fff0d6"],[.91,"#cfb392"],[1,"#533e2e"]])W.addColorStop(b,_);E.fillStyle=W,E.fillRect(0,0,B,N),E.fillStyle="#533529",E.textAlign="center",E.font="55px Georgia,serif",E.fillText("NON NOBIS DOMINE NON NOBIS SED NOMINI TUO DA GLORIAM",1024,75,1970)});function gt(E,B){let N=new De(1,1,72,1),W=N.attributes.position;for(let b=0;b<W.count;b++){let _=T*(.5-W.getX(b)),y=4.72+W.getY(b)*.637;W.setXYZ(b,y*Math.cos(_),10.47+.802*y*Math.sin(_),E)}N.computeVertexNormals(),A(N,new He({map:B,side:Fe}))}gt(-8.91,xt);let ot=u(1024,128,(E,B,N)=>{E.fillStyle="#ae6751",E.fillRect(0,0,B,N);for(let W of[6,121])E.fillStyle="#fbe4ba",E.fillRect(0,W,B,5);for(let W=0;W<16;W++){E.save(),E.translate(W*64+32,64),E.strokeStyle="#efd4ad",E.lineWidth=5,E.stroke(new Path2D("M-32 0L0 -38 32 0 0 38Z"));for(let b=0;b<4;b++)E.rotate(T/2),E.fillStyle="#ffecbe",E.beginPath(),E.ellipse(0,11,4,9,0,0,2*T),E.fill();E.restore()}});for(let E of[-3,3,9])gt(E+.12,ot),gt(E-.12,ot);let wt=u(160,1024,(E,B,N)=>{E.fillStyle="#eec4ad",E.fillRect(0,0,B,N),E.strokeStyle="#bf855f",E.lineWidth=4,E.strokeRect(9,8,B-18,N-16);for(let W of[0,1]){E.save(),W&&(E.translate(160,1024),E.rotate(T));for(let b of I){E.save(),E.translate(80,27),E.scale(b,1),E.strokeStyle="#fff0cd",E.lineWidth=6,E.stroke(new Path2D("M0 158 Q0 81 33 76 C83 67 36 13 25 42 Q23 58 41 54 M0 0 Q21 24 0 44"));for(let _=0;_<7;_++)E.fillStyle=_%2?"#c48454":"#fae7c4",E.beginPath(),E.ellipse(16,139+_*33,9,21,.77,0,2*T),E.fill();E.restore()}E.restore()}});for(let E of I){for(let B of[-12,-6,0,6,12]){h(wt,4.274*E,3.88,B,.499,5.24,-E*T/2),r(m,E*4.257,2.49,B,.098,.417,.198);for(let N of I)l(p,E*4.27,2.43,B,E*4.04,2.7,B+N*.158,.029),a(m,E*4.03,2.771,B+N*.158,.108,.051)}for(let B of[-9,-3,3,9]){for(let N of I){let W=B+N*1.71;if(B===-9&&N===1){r(p,E*8.728,2.51,W,.17,1.66,.961),r(m,E*8.624,2.51,W,.063,1.59,.882),r(f,E*8.588,2.51,W,.041,1.52,.804);let b=O(1,N*E>0?.366:.691,.812,.063,.139);h(b,8.552*E,2.51,W,.729,1.442,-E*T/2,0,!0).material.color.setRGB(2.2,2.03,1.74)}else if(N*E>0){let b=B===3?m:x;r(b,E*8.692,2.618,W,.108,1.035,.099),r(b,E*8.686,2.84,W,.123,.096,.731),o(m,E*8.598,2.84,W,.047,.113,.113)}else r(d,8.7*E,2.65,W,.196,1.86,.927),r(M,8.572*E,2.65,W,.098,1.72,.831),h(wt,8.494*E,2.65,W,.627,1.61,-E*T/2);for(let b of[.88,1.84])r("#542d21",E*8.477,b,B+N*.438,.073,.838,.53),r("#924628",E*8.42,b,B+N*.438,.05,.693,.433);o(m,8.337*E,1.34,B+N*.16,.068,.075,.067)}for(let N=-4;N<=4;N++){let W=B+N*.581;s(new Gn(.157,.018,4,12),C,E*4.5,8.59,W,1.46,1.29,1,0,T/2)}}}for(let E of I){for(let B=0;B<3;B++){let N=E*(1.42+B*.078);r(B===1?p:m,N,5.632,-16.32,.066,5.483,.133)}for(let B of[3.12,8.16])for(let N=0;N<4;N++)o(m,E*(1.51+N*.084),B,-16.145,.072,.21,.077,0,0,E*.63);for(let B=0;B<2;B++){let N=E*(2.18+B*1.48),W=-16.81+B*1.44;for(let b of[2.69,8.04])for(let _=0;_<3;_++)a(_===1?f:m,N,b+_*.053,W,.48+_*.018,.041);for(let b=0;b<9;b++){let _=T*(b-4)/9;o(m,N+.52*Math.sin(_),8.57,W+.52*Math.cos(_),.104,.211,.101,0,_,.34)}}r(d,E*2.92,1.67,-14.624,1.214,1.682,.122),r(g,E*2.92,1.67,-14.546,1.056,1.567,.07),r(f,E*2.92,1.67,-14.493,.974,1.45,.054),o(m,E*2.92,1.89,-14.39,.298,.32,.089);for(let B=0;B<10;B++)o(p,E*2.92+.23*Math.sin(B*.628),1.89+.23*Math.cos(B*.628),-14.32,.04,.074,.026,0,0,-B*.628);r(m,E*1.123,1.239,-12.294,.23,.813,.12);for(let B=-1;B<2;B++)r(p,E*1.123+B*.058,1.239,-12.201,.027,.717,.032)}for(let E=0;E<30;E++){let B=E*2*T/30,N=E%2?.36:.51;l(m,.158*Math.cos(B),8.753+.158*Math.sin(B),-16.028,N*Math.cos(B),8.753+N*Math.sin(B),-16.026,.017)}o(p,0,8.753,-16.015,.265,.265,.091),o(S,0,8.753,-15.96,.201,.201,.08);let It=u(768,384,(E,B,N)=>{E.fillStyle="#782432",E.fillRect(0,0,B,N);for(let W=0;W<B;W+=48)for(let b=0;b<N;b+=48){E.save(),E.translate(W,b);for(let _=0;_<4;_++)E.rotate(T/2),E.fillStyle="#963948",E.beginPath(),E.ellipse(0,13,4,9,.41,0,2*T),E.fill();E.restore()}E.strokeStyle="#e4b764",E.lineWidth=7,E.strokeRect(10,10,B-20,N-20),E.lineWidth=3,E.strokeRect(26,26,B-52,N-52);for(let W=0;W<36;W++){let b=2*T*W/36,_=W%2?107:141;E.beginPath(),E.moveTo(384+71*Math.cos(b),192+71*Math.sin(b)),E.lineTo(384+_*Math.cos(b),192+_*Math.sin(b)),E.stroke()}for(let W of[110,658]){E.lineWidth=4,E.beginPath(),E.arc(W,192,46,0,T*2),E.stroke();for(let b=0;b<8;b++)E.fillStyle="#eac379",E.beginPath(),E.ellipse(W+21*Math.sin(b*T/4),192+21*Math.cos(b*T/4),6,15,-b*T/4,0,2*T),E.fill()}});h(It,0,1.23,-12.302,1.81,.781);for(let E=-22;E<=22;E++)r(m,E*.074,1.636,-12.172,.032,.112,.023);for(let E of[1.4,2.84,2.93])r(m,0,E,-14.487,1.28,.072,.212);r(m,0,2.25,-14.473,.041,.514,.069),r(m,0,2.32,-14.475,.315,.056,.071);for(let E of I)for(let B=0;B<4;B++){let N=E*(1.96+B*.36);a(p,N,.854,-12.62,.162,.16),a(m,N,1.994,-12.62,.126,.062);for(let W of[1.03,1.74])o(m,N,W,-12.62,.079,.102,.079)}for(let E of I){let B=2.098*E,N=-11.48;c(B,N,1.48,1.31,.791),a(p,B,.901,N,.247,.091),s(new ve(.259,.114,.52,18),m,B,1.183,N,1,1,1),a(p,B,1.462,N,.291,.083);for(let W=0;W<27;W++){let b=W*2.4,_=.12+.48*Math.sqrt(W/27),y=B+_*Math.sin(b),R=N+_*Math.cos(b),U=1.97-_*.72+it()*.181;l("#4b5b38",B,1.352,N,y,U,R,.013),o(W%2?"#61723c":"#34452f",y,U-.137,R,.059,.189,.042,.54,b,-.81);let V=W%5===0?"#ac3641":W%3?"#fff3d7":"#e5bc9e";o(V,y,U,R,.092,.071,.091),o(f,y+.04,U+.033,R+.034,.059,.051,.049)}}r(x,0,1.91,13.65,3.54,3.91,.26);for(let E of[-1,1])for(let B of[1.01,2.79])r(v,.86*E,B,13.42,1.58,1.58,.23);r(M,0,4.56,12.39,9.55,1.37,3.31),q(0,4.39,12.37,9.74,3.35);for(let E=-4;E<=4;E++){let B=E*1,N=11.58+Math.abs(E)%2*.529,W=[6.69,5.48,4.29,3.29,5.19][Math.abs(E)];r(x,B,5.39+W/2,N,1.06,W,.92);for(let b=-2;b<=2;b++){let _=W-.28-Math.abs(b)*.17,y=B+b*.184;a("#bcbaba",y,5.42+_/2,N-.49,.089,_),r("#e8e6e0",y-.037,5.42+_/2,N-.572,.011,_,.013),r(C,y,6.16+.047*b*b,N-.575,.106,.125,.025),a(p,y,5.398+_,N-.49,.092,.12),a(m,B+b*.184,6.03+.047*b*b,N-.49,.096,.109)}for(let b of[5.46,5.39+W])r(f,B,b,N-.38,1.14,.205,1.03),r(m,B,b-.141,N-.38,1.11,.076,1);dt(B,4.26,10.71),dt(B,4.99+W,N-.63)}let yt=u(128,128,E=>{let B=E.createRadialGradient(64,64,0,64,64,64);B.addColorStop(0,"#fff8cb"),B.addColorStop(.144,"#ffd1728c"),B.addColorStop(1,"#e6992200"),E.fillStyle=B,E.fillRect(0,0,128,128)}),kt=[];for(let E of[-9,0,6.47]){a(p,0,11.026,E,.026,10.63);for(let N of[5.52,5.93,6.31,6.69])o(m,0,N,E,.213,.283,.213);for(let N=0;N<2;N++)s(new Gn(.41+N*.174,.031,5,24),m,0,6.51-N*.612,E,1,1,1,T/2);for(let N=0;N<12;N++){let W=N*T/6,b=N%2?.69:1.02,_=Math.cos(W)*b,y=Math.sin(W)*b,R=N%2?6.39:5.79;l(p,0,R+.23,E,_*.66,R-.24,E+y*.66,.044),l(m,_*.66,R-.24,E+y*.66,_,R,E+y,.041),a(m,_,R+.049,E+y,.12,.079),a(f,_,R+.18,E+y,.044,.202),o(S,_,R+.359,E+y,.081,.148,.081),o(m,_*.66,R-.384,E+y*.66,.061,.142,.061);for(let U=1;U<=8;U++){let V=U/9;s(new ln(.037,4,2),U%4?m:S,_*V,R+.22+(1-V)*1.22-.45*Math.sin(V*T),E+y*V,1,1.35,1)}o(f,_*.66,R-.574,E+y*.66,.044,.094,.044);for(let U of[0,T/2])kt.push(new De(.75,.75).rotateY(U).translate(_,R+.36,E+y))}let B=new Es(16764547,19,11,2);B.position.set(0,6.28,E),i.add(B)}A(Dn(kt),new gn({map:yt,transparent:!0,depthWrite:!1,blending:bo,side:Fe}));let At=u(512,512,(E,B,N)=>{E.fillStyle="#faf8f4",E.fillRect(0,0,B,N);for(let W=0;W<36e3;W++)E.fillStyle=W%3?"#5b341d16":"#fff6e2a1",E.fillRect(it()*B,it()*N,it()*4,1.4);for(let W=0;W<230;W++){let b=it()*B,_=it()*N;E.strokeStyle="#4c361816",E.lineWidth=it()*1.8,E.beginPath(),E.moveTo(b,_),E.bezierCurveTo(b-290,_+5,b+11,_-17,b-350,_),E.stroke()}});At.wrapS=At.wrapT=ri;let Ut=Dn(t),{position:Jt,normal:pt,uv:mt}=Ut.attributes;for(let E=0;E<Jt.count;E++){let B=Jt.getX(E),N=Jt.getY(E),W=Jt.getZ(E);mt.setXY(E,Math.abs(pt.getX(E))>.65?W*.6:B*.56,Math.abs(pt.getY(E))>.65?W*.64:N*.8)}A(Ut,new Ji({vertexColors:!0,map:At,shininess:21,specular:2563091})),A(Dn(e),new gn({vertexColors:!0})),A(Dn(n),Bh),i.add(new ws(16776185,13219503,1.48));let D=new As(16774108,1.35);D.position.set(-6,6,2),i.add(D);let vt=new Es(16771014,26,11,2);vt.position.set(0,5,-13.62),i.add(vt)}function hd(i,t,e,n){let s=new ln(1,12,8),r=new ve(1,1,1,14);function o(g,M,m,p,S,v,x,C,T=0,I=0,F=0){let A=g.clone().scale(v,x,C);(T||I||F)&&A.applyMatrix4(new ge().makeRotationFromEuler(new mn(T,I,F,"YXZ"))),A.translate(m,p,S);let w=new Kt(M),O=new Float32Array(A.attributes.position.count*3);for(let Y=0;Y<O.length;Y+=3)w.toArray(O,Y);A.setAttribute("color",new je(O,3)),(M==="#fff5d9"?e:t).push(A)}let a=(...g)=>o(xi,...g),l=(...g)=>o(s,...g);function c(g,M,m,p,S,v){o(r,g,M,m,p,S,v,S)}function u(g,M,m,p,S,v,x,C){let T=new z(S-M,v-m,x-p),I=new mn().setFromQuaternion(new wn().setFromUnitVectors(kr,T.clone().normalize()),"YXZ");o(r,g,(M+S)/2,(m+v)/2,(p+x)/2,C,T.length(),C,I.x,I.y,I.z)}function h(g,M,m,p,S=.006){let v=new De(m,p);v.rotateX(-Math.PI/2),v.translate(g,S,M),n.push(v)}function f(g,M,m){let p=document.createElement("canvas");p.width=g,p.height=M,m(p.getContext("2d"),g,M);let S=new _n(p);return S.colorSpace=Le,S.anisotropy=4,S}function d(g,M,m,p,S,v,x=0,C=0,T=!1){let I=new ce(new De(S,v),T?new gn({map:g}):new He({map:g}));return I.position.set(M,m,p),I.rotation.set(C,x,0,"YXZ"),i.add(I),I}return{shape:o,B:a,O:l,C:c,segment:u,shade:h,paint:f,panel:d}}function Y2(){let i=new ys,t=new Je(68,1,.028,48);i.background=new Kt("#efe3c9");let e=[],n=[],s=[],r=[],o=[],a={scene:i,actors:[],moving:Vo.map(P=>{let H=new Ii(P.geometry,P.material,480);return H.count=0,H.frustumCulled=!1,i.add(H),H})},l="#fff9ed",c="#252529",u="#b67e4a",h="#d0a254",f="#642337",d="#babeaa",g="#e2e1cd",M="#20374b",m=65,p=()=>(m=m*16807%2147483647,m/2147483647),{B:S,O:v,C:x,segment:C,shade:T,paint:I,panel:F}=hd(i,e,n,s),A=I(1024,1024,(P,H,st)=>{P.fillStyle="#67452c",P.fillRect(0,0,H,st);for(let ft=0;ft<16;ft++)for(let Et=-1;Et<4;Et++){let Mt=ft*64,nt=Et*256+ft%3*85;P.fillStyle="hsl("+(26+p()*5)+",42%,"+(49+p()*12)+"%)",P.fillRect(Mt+1,nt+1,63,255);for(let jt=0;jt<150;jt++){let Gt=p()*61+Mt+2;P.strokeStyle=p()<.5?"#47260e20":"#ffeac922",P.lineWidth=p()*1.8,P.beginPath(),P.moveTo(Gt,nt),P.bezierCurveTo(Gt+4,nt+64,Gt-3,nt+129,Gt,nt+256),P.stroke()}}});A.wrapS=A.wrapT=ri,A.repeat.set(3,3),F(A,0,0,0,9.8,14,0,-Math.PI/2),S("#fcf6e8",0,3.74,0,9.8,.22,14),S(d,0,1.8,-6.9,9.8,3.7,.22),S(d,0,1.8,6.5,9.8,3.7,.22);for(let P of[-1,1]){S(d,P*4.82,1.8,0,.24,3.7,14),S(f,P*4.65,.099,0,.13,.2,13),S(g,P*4.62,3.46,0,.21,.132,13),S(g,P*4.674,1.02,0,.081,.052,13);for(let H=-6;H<=6;H++)S("#d6d8c2",P*4.666,1.79,H,.096,3.24,.045);for(let H of[-1,1])S(g,0,3.45,H*6.33,9.45,.15,.19),S(f,0,.12,H*6.34,9.45,.24,.15)}let w=I(768,768,(P,H,st)=>{let ft=P.createLinearGradient(0,0,0,768);ft.addColorStop(0,"#b8daea"),ft.addColorStop(1,"#fff6de"),P.fillStyle=ft,P.fillRect(0,0,H,st),P.fillStyle="#ccb39a",P.fillRect(0,157,H,600);for(let Et=0;Et<6;Et++)for(let Mt=0;Mt<2;Mt++){let nt=Et*143-33,jt=196+Mt*281;P.fillStyle="#fff2dd",P.fillRect(nt-7,jt-7,99,196),P.fillStyle="#98a39b",P.fillRect(nt,jt,84,181),P.fillStyle="#f3eddf",P.fillRect(nt+39,jt,6,181),P.fillRect(nt,jt+55,84,6)}for(let Et=0;Et<500;Et++)P.fillStyle=["#73864e86","#c8ce8282","#9ba96672"][Et%3],P.beginPath(),P.arc(p()*768,580+p()*245,p()*28+4,0,7),P.fill();P.fillStyle="#fffcee75",P.fillRect(0,0,H,st)});for(let P of[-3.25,.48,3.72]){S(l,-4.57,1.94,P,.28,2.59,2.34),F(w,-4.41,1.94,P,2.06,2.3,Math.PI/2,0,!0);for(let H of[-1,0,1])S(l,-4.38,1.94,P+H*1.02,.155,2.38,.069);S(l,-4.39,2.32,P,.106,.066,2.14),S(l,-4.35,.754,P,.43,.135,2.42);for(let H=0;H<5;H++){let st=-3.94+.17*H;T(st,P,1.4,3)}}for(let P of[-1,1]){let H=P*3.28;S(d,H,1.8,-1.31,2.96,3.62,.34),S(f,H,.11,-1.31,2.99,.22,.43),S(g,P*1.84,1.69,-1.31,.19,3.4,.49),S(g,P*1.84,3.09,-1.31,.36,.16,.64),o.push([H,-1.31,1.54,.25])}S(d,0,3.39,-1.31,3.74,.55,.35),S(g,0,3.14,-1.31,3.85,.09,.47),S("#674734",0,1.42,6.29,2.24,2.84,.23);for(let P of[-1,1])F(w,P*.51,1.75,6.16,.89,1.83,Math.PI,0,!0),S(h,P*.15,1.13,6.05,.04,.53,.085);function O(P,H,st,ft,Et){let Mt=I(420,564,(nt,jt,Gt)=>{let Ft="#182f37",Xt="#f9edda",ye="#cd4932",Ee="#edae37",on="#266c75",Yn="#ea9990",vi="#48683b",Bi="#31528a",le=(St,...Ce)=>{nt.fillStyle=St,nt.fillRect(...Ce)},ue=(St,Ce,We,fn,L=fn,Z=0)=>{nt.fillStyle=St,nt.beginPath(),nt.ellipse(Ce,We,fn,L,Z,0,Math.PI*2),nt.fill()},Ae=(St,Ce,We=0)=>{let fn=new Path2D(Ce);We?(nt.lineWidth=We,nt.strokeStyle=St,nt.stroke(fn)):(nt.fillStyle=St,nt.fill(fn))},Jl=["MINSK","LE H\xC9RON","ESPRESSO","FLEURS","LA MER","JAZZ","AGRUMES","LE CHAT","MINUIT","ALPES"][P],$l=[Yn,"#bcc9b7",Ee,"#f1b2a5","#f4d1a3",Ft,"#eadcbb",on,Bi,"#98c1bc"][P];if(le(Xt,0,0,jt,Gt),nt.save(),nt.translate(23,23),nt.beginPath(),nt.rect(0,0,374,436),nt.clip(),le($l,0,0,374,436),P===0){ue(Ee,259,94,65);for(let St=0;St<6;St++){let Ce=73*St-25,We=160+42*Math.sin(St*4);le([Xt,ye,"#ed9961"][St%3],Ce,We,75,239),Ae(Ft,"M"+Ce+" "+We+" l36 -40 39 40Z");for(let fn=0;fn<3;fn++)for(let L=0;L<3;L++)le(Ft,Ce+10+fn*20,We+15+L*36,9,22)}le(on,0,310,374,127),Ae(Ft,"M0 45L370 169M0 105L360 20M163 233l35 -45 21 45",4),le(ye,35,232,284,129),le(Xt,35,310,284,14);for(let St=0;St<6;St++)le(Ft,46+St*45,247,37,49);for(let St of[75,277])ue(Ft,St,362,19);Ae(Xt,"M-10 398L380 378M-10 420L380 396",4)}else if(P===1){ue(ye,241,134,92),le(on,0,327,374,109),Ae(Ft,"M129 288L114 403M172 287L198 415",7),Ae(Xt,"M25 281Q52 191 185 208 C247 209 110 91 206 80 Q239 75 259 98 Q167 81 222 174 Q268 300 138 308Z"),Ae(Ft,"M34 290Q78 199 192 231 Q143 313 34 290M238 87L360 101L249 104Z"),ue(Ft,219,89,5);for(let St=0;St<5;St++)le(Xt,35+65*St,349+St%3*22,43,4)}else if(P===2)le(ye,0,325,374,111),ue(Ft,199,357,138,24),Ae(Ft,"M226 118H312L300 221H260L278 142H217Z"),Ae(Xt,"M52 113H257L231 228L261 354H85L113 228L91 160Z"),Ae(on,"M145 113H214L198 225L222 354H137L157 225ZM51 113L170 70L257 113Z"),le(Ft,154,55,36,21),le(Ft,103,218,137,18),ue(Ft,118,154,10),ue(Xt,307,349,44,19),le(Xt,278,301,58,48),ue(Ft,307,301,29,9);else if(P===3){le(Xt,0,341,374,97),ue(ye,186,380,125,19);for(let St=0;St<9;St++){let Ce=63+St*103%252,We=51+St*73%157;Ae(vi,"M186 309L"+Ce+" "+We,5),ue(vi,(Ce+162)/2,We+72,15,47,St%2?.94:-.94);for(let fn=0;fn<7;fn++)ue([Xt,ye,Ee][St%3],Ce+Math.sin(.9*fn)*22,We+Math.cos(.9*fn)*22,16);ue(Ft,Ce,We,12)}Ae(Bi,"M115 243H252Q222 271 261 297Q289 387 187 387Q79 387 109 297Q139 271 115 243");for(let St=139;St<252;St+=24)le(Xt,St,300,6,63)}else if(P===4){ue(ye,115,160,81),le(on,0,231,374,205);for(let St=0;St<32;St++)le(St%3?Xt:Ee,St*77%350,234+6*St,10+St%7*7,3);Ae(Xt,"M221 37L99 266H221ZM234 105L312 266H234Z"),Ae(Ft,"M74 280H338L298 311H113Z"),le(Ft,223,33,6,259),Ae(Ft,"M25 86q20 -8 37 6q12 -23 36 -24M66 37q17 -5 28 7q7 -16 26 -19",5)}else if(P===5){ue(ye,170,205,143),ue(Ft,170,204,107),ue(Ee,170,204,34);for(let St=0;St<6;St++)nt.strokeStyle="#597982",nt.lineWidth=2,nt.beginPath(),nt.arc(170,204,45+St*10,0,6.29),nt.stroke();nt.save(),nt.rotate(-.36);for(let St=-4;St<8;St++)le(Xt,St*48,350,44,202);for(let St=-4;St<8;St++)St%3&&le(Ft,St*48-12,350,23,93);nt.restore(),Ae(Ee,"M297 180V46L348 32V154",10),ue(Ee,280,182,23,15,-.35),ue(Ee,332,155,23,15,-.35)}else if(P===6){Ae(vi,"M-9 397Q95 231 293 23",8);for(let St of[[88,269,-1],[160,151,-.76],[270,68,1.22],[260,211,1.2],[235,334,1.35]])ue(vi,St[0],St[1],31,81,St[2]);for(let[St,Ce]of[[131,318],[206,189],[85,102]])ue(ye,St,Ce,67),ue(Ee,St-7,Ce-6,62),ue(Xt,St-32,Ce-31,8,18,.7);ue(Xt,278,336,74);for(let St=0;St<10;St++)nt.beginPath(),nt.moveTo(278,336),nt.arc(278,336,65,St*.628,St*.628+.557),nt.fillStyle=ye,nt.fill()}else if(P===7){le(Ee,58,43,260,282),ue(Xt,224,135,53),le(Ft,183,43,10,285),le(Ft,58,203,260,10),Ae(Ft,"M80 356Q81 272 140 235L124 145L172 172L232 148L226 238Q266 289 245 356Z");for(let St of[157,202])ue(Xt,St,203,12,6),ue(Ft,St,203,3,6);le(ye,0,355,374,81),Ae(Ft,"M207 334C320 355 212 424 329 395",19)}else if(P===8){ue(Xt,262,81,52),ue(Bi,243,68,49);for(let St=0;St<29;St++)ue(Xt,St*137%367,13+St*87%169,2+St%3);for(let St=0;St<375;St+=43){let Ce=202+Math.cos(St)*48;le(Ft,St,Ce,44,174);for(let We=0;We<5;We++)le(We%2?Ee:Yn,St+13,Ce+10+18*We,11,11)}le(on,0,317,374,120);for(let St=0;St<44;St++)le(St%3?Bi:Ee,St*67%354,318+17*St%111,9+St%24,3)}else{ue(ye,111,131,74),Ae(Bi,"M-20 283L95 175L134 203L239 57L394 283V444H0Z"),Ae(Xt,"M134 203L239 57L339 204L262 160L237 193L208 134Z"),Ae(on,"M0 210L394 363V444H0Z");for(let St=7;St<375;St+=28){let Ce=277+Math.sin(St)*28;Ae(Ft,"M"+St+" "+Ce+"l-46 144h92Z")}}nt.restore(),nt.fillStyle=Ft,nt.font="bold 33px Georgia,serif",nt.textAlign="center",nt.fillText(Jl,210,512),nt.font="13px system-ui",nt.fillText("L E   G O S S E     /     "+String(P+1).padStart(2,"0"),210,540);for(let St=0;St<18500;St++)le(St%2?"#45231214":"#fffaec1c",p()*jt,p()*Gt,1.4,1.35)});S(u,H,st,ft,.88,1.17,.07,0,Et),F(Mt,H+.04*Math.sin(Et),st,ft+.04*Math.cos(Et),.817,1.104,Et)}for(let P=0;P<3;P++)O(P,4.55,2.04,3.72-1.26*P,-Math.PI/2),O(P+3,4.55,2.04,-2.34-1.26*P,-Math.PI/2);for(let P of[-1,1])for(let H of[-1,1])O(6+(P+1)+(H+1)/2,3.26*P+H*.51,2.06,-1.087,0);function Y(P,H,st){let ft=st*.32;x("#ae7456",P,ft/2,H,st*.166,ft),x("#d3936e",P,ft-.031,H,st*.184,.078),x("#4d3926",P,ft+.007,H,st*.149,.029);for(let Et=0;Et<9;Et++){let Mt=Et*2.4,nt=st*(.3+.69*p()),jt=Math.cos(Mt)*st*.29,Gt=Math.sin(Mt)*st*.29;C("#5e733e",P,ft,H,P+jt,ft+nt,H+Gt,.012);for(let Ft=2;Ft<=6;Ft++){let Xt=Ft/6;v(["#375432","#718244","#506739"][Ft%3],P+jt*Xt,ft+nt*Xt,H+Gt*Xt,.072*st,.018*st,.135*st,-.37,Mt+Ft*1.52,.32)}}T(P,H,1.38,1.38),o.push([P,H,.29,.29])}for(let[P,H]of[[-3.91,5.52],[3.95,5.49],[-3.81,-.69],[3.95,-.69],[-4,-4.87],[3.95,-4.88]])Y(P,H,1.51);function q(P,H,st){for(let ft of[-1,1]){for(let Et of[-1,1])C(c,P+ft*.24,.023,H+Et*.226,P+ft*.19,.49,H+Et*.186,.021);C(c,P+ft*.205,.441,H+.184*st,P+ft*.221,.946,H+.233*st,.024)}S(c,P,.46,H,.487,.076,.474),S("#876548",P,.504,H,.432,.046,.425),S(c,P,.867,H+st*.221,.506,.174,.061,-.11*st),T(P,H,.91,.94)}function G(P,H,st){r.push({x:P,z:H,guest:st}),o.push([P,H,.72,1.11]),T(P,H,2.43,2.38),x(c,P,.05,H,.359,.078),x(c,P,.389,H,.057,.732),S(l,P,.774,H,1.31,.077,1.137);for(let Et of[-1,1]){S("#f7f0e1",P+Et*.641,.658,H,.033,.302,1.155),S(l,P,.66,H+Et*.568,1.29,.295,.024);for(let Mt of[-1,1])S(l,P+.64*Et,.579,H+.561*Mt,.115,.42,.046,.08,Et*Mt*.73);q(P,H+Et*.89,Et),(!st||Et===-1)&&(x("#d3c5a6",P,.824,H+Et*.33,.177,.022),x("#fffef4",P,.84,H+Et*.33,.174,.02),S("#b0b6ad",P+.255,.828,H+Et*.32,.028,.014,.259),S("#b0b6ad",P-.25,.828,H+Et*.32,.023,.015,.258))}let ft=P+.41*(P>0?1:-1);x("#739991",ft,.939,H,.068,.24),x("#97aea7",ft,1.066,H,.047,.074);for(let Et=0;Et<7;Et++){let Mt=ft+Math.cos(Et*2.4)*.112,nt=H+Math.sin(Et*2.4)*.115,jt=1.29+p()*.16;C("#587244",ft,1.094,H,Mt,jt,nt,.006),v(Et%2?"#ba574a":"#f6d8ac",Mt,jt,nt,.055,.048,.046),v("#527544",(ft+Mt)/2,1.186,(H+nt)/2,.059,.016,.031,.1,Et,.52)}st&&Nr(st,"sit",[P,-(H-.89),0],a)}for(let P of[-1,1])G(P*2.53,3.49,0),G(P*2.53,.46,P>0?20:0),G(P*2.53,-3.19,P<0?22:0);S(M,0,1.8,-6.66,8.96,3.6,.23),S(M,0,.515,-5.23,7.15,1.04,.68);for(let P=-21;P<=21;P++)S("#354b56",P*.163,.52,-4.875,.035,.936,.05);S(u,0,1.062,-5.21,7.31,.127,.89),S(h,0,.161,-4.833,7.18,.035,.034);for(let P of[1.21,1.88,2.53])S(u,0,P,-6.34,8.45,.07,.48);for(let P=-19;P<=19;P++)for(let H of[0,1]){if(H===1&&Math.abs(P)<6)continue;let st=P*.204,ft=1.246+H*.67,Et=.064+p()*.025,Mt=.241+p()*.159,nt=["#664039","#46583b","#b97c48","#2d4235"][Math.floor(p()*4)];x(nt,st,ft+Mt/2,-6.22,Et,Mt),x(nt,st,ft+Mt+.055,-6.22,Et*.44,.143),x(P%2?"#d4b881":"#f3edcd",st,ft+Mt*.477,-6.22,Et+.003,Mt*.377)}let it=I(320,100,(P,H,st)=>{P.fillStyle=f,P.fillRect(0,0,H,st),P.fillStyle=l,P.font="bold 43px serif",P.textAlign="center",P.fillText("\u041D\u0410 \u0423\u041B\u0418\u0426\u0423",160,65)});F(it,0,3.06,6.28,.98,.303,Math.PI);let j=I(1024,242,(P,H,st)=>{P.fillStyle=M,P.fillRect(0,0,H,st),P.textAlign="center",P.fillStyle="#fce5b4",P.font="italic 142px Georgia,serif",P.fillText("Le Gosse",512,149),P.font="29px serif",P.fillText("B I S T R O    \xB7    M I N S K",512,210)});F(j,0,2.983,-6.48,3.15,.743,0,0,!0),S("#a79f92",-2.16,1.326,-5.25,.93,.41,.52),S(c,-2.16,1.392,-4.978,.81,.143,.09);for(let P=0;P<6;P++)x(l,-2.5+P*.14,1.594,-5.2,.057,.105);for(let P=0;P<9;P++)x(l,2.15,1.138+P*.026,-5.17,.245,.025);for(let P of[-1,1]){S(c,P*2.51,3.575,0,.052,.064,11.69);for(let H of[3.49,.46,-3.19])x(c,P*2.51,3.04,H,.012,1.01),x(h,P*2.51,2.56,H,.068,.12),v("#fff5d9",P*2.51,2.32,H,.224,.224,.224)}for(let P of[-2.5,-1.28,1.28,2.5])x(h,P,3.25,-5,.022,.67),v("#fff5d9",P,2.81,-5,.147,.15,.146);for(let P=-10;P<=10;P++)S("#5f7682",P*.402,.57,-4.881,.008,.88,.012);for(let P=0;P<5;P++)S("#5f7682",0,.16+.17*P,-4.881,7.04,.01,.012);x("#dad3b2",.77,1.16,-5.12,.25,.065);for(let P=-1;P<=1;P++)v("#c17f3b",.77+.134*P,1.248,-5.11,.073,.057,.113,.02,P*.37,.15);let ut=new ce(new ln(.264,20,12,0,6.283,0,1.571),new Ji({color:16776431,transparent:!0,opacity:.25}));ut.position.set(.77,1.184,-5.12),i.add(ut),x(h,.77,1.452,-5.12,.029,.069);for(let P of[-4.09,4.09])for(let H of[-3.25,.48,3.72])T(P,H,2.8,4.1);for(let P of[-2.53,2.53])for(let H of[3.49,.46,-3.19]){T(P,H,3.2,3.1);for(let st of[-1,1])T(P,H+st*.332,.55,.48,.816),S("#c3ad85",P-.369,.832,H+st*.33,.122,.022,.268),S("#fff4d8",P-.369,.848,H+st*.33,.12,.019,.259),S("#b79a57",P-.369,.867,H+st*.33,.127,.015,.041)}i.add(new ce(Dn(e),new He({vertexColors:!0}))),i.add(new ce(Dn(n),new gn({vertexColors:!0}))),i.add(new ce(Dn(s),Bh)),i.add(new ws(16775142,13284761,1.5));let K=new As(16775399,1.37);K.position.set(-6,5,3),i.add(K);for(let[P,H,st,ft]of[[-3,2,2,11],[-3,2,-3,9],[1,2.9,-4,12],[2.5,2.55,2,7]]){let Et=new Es(16769462,ft,6,2);Et.position.set(P,H,st),i.add(Et)}let et={x:0,z:-.68,angle:0,stride:0,walking:!1,carrying:!1,side:1};Nr(33,"server",et,a);let dt=["\u041A\u0430\u043F\u0443\u0447\u0438\u043D\u043E","\u0427\u0430\u0439 \u0441 \u043B\u0438\u043C\u043E\u043D\u043E\u043C","\u041B\u0438\u043C\u043E\u043D\u0430\u0434"],_t=new hi,xt=new hi;i.add(_t,xt);function gt(P,H,st,ft,Et,Mt){let nt=new ce(H,new Ji({color:st,shininess:47}));return nt.position.set(ft,Et,Mt),P.add(nt),nt}gt(_t,new ve(.226,.212,.026,32),u,0,0,0);let ot=[[0,-.068],[.059,-.068],[.063,-.061],[.098,.065],[.096,.071],[.089,.071],[.056,-.053],[0,-.053]],wt=gt(xt,new mo(ot.map(([P,H])=>new Lt(P,H)),36),l,0,.07,0),It=gt(xt,new Gn(.043,.011,8,20),l,.093,.075,0),yt=gt(xt,new ve(.09,.057,.126,30),"#995124",0,.074,0),kt=gt(xt,new ve(.082,.082,.006,32),"#e4af70",0,.14,0);for(let P=-3;P<=3;P++){let H=gt(xt,new ln(.01,10,7),l,0,.143,P*.013);H.scale.set(5.1-Math.abs(P)*.9,.33,1),H.rotation.y=P*.13}let At=gt(xt,new ve(.053,.053,.012,18),"#ffe275",-.074,.148,0);At.rotation.z=1.03;let Ut=gt(xt,new ve(.006,.006,.247,8),"#b04743",.047,.212,-.037);Ut.rotation.z=-.19;function Jt(P){wt.material.color.set([l,"#86a692","#edb845"][P]),wt.scale.y=P===2?1.47:1,wt.position.y=.07*wt.scale.y,yt.material.color.set(["#a8693c","#91441b","#f6ce70"][P]),It.visible=P!==2,Ut.visible=P===2,At.visible=P!==0,yt.position.y=P===2?.108:.073,At.position.y=.148+(P===2?.062:0),yt.scale.set(.972,P===2?1.446:1,.972),kt.scale.set(1,1,1);for(let H of xt.children.slice(3,11))H.visible=P===0,H.position.y=H===kt?.14:.143}let pt=0,mt=5.68,D=null,vt="walk",E=0,B=0,N=0,W=0,b=0,_,y=new z,R=!1,U=0,V=0,k=null,Q=!1,tt=()=>r.filter(P=>!P.guest).sort((P,H)=>Math.hypot(P.x-pt,P.z-mt)-Math.hypot(H.x-pt,H.z-mt))[0];function ht(){let P=vt==="walk";zt("stick").hidden=!P,zt("offer").hidden=R||vt==="bring"||vt==="sip"||vt==="placing",zt("getup").hidden=P||R,zt("card").hidden=!R,zt("progress").textContent=P?"\u0414\u0436\u043E\u0439\u0441\u0442\u0438\u043A \u2014 \u0445\u043E\u0434\u0438\u0442\u044C \xB7 \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443 \u2014 \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F":vt==="seated"?"\u0412\u044B \u0437\u0430 \u0441\u0442\u043E\u043B\u0438\u043A\u043E\u043C":vt==="placing"?"\u0412\u0430\u0448 \u0437\u0430\u043A\u0430\u0437":vt==="bring"?"\u041E\u0444\u0438\u0446\u0438\u0430\u043D\u0442 \u043D\u0435\u0441\u0451\u0442 \u0437\u0430\u043A\u0430\u0437":vt==="sip"?"\u041F\u0440\u0438\u044F\u0442\u043D\u043E\u0433\u043E \u043E\u0442\u0434\u044B\u0445\u0430":dt[B]+" \xB7 "+N+" \u0438\u0437 3 \u0433\u043B\u043E\u0442\u043A\u043E\u0432",zt("offer").textContent=P?k?.x<0?"\u0421\u0435\u0441\u0442\u044C \u0443 \u043E\u043A\u043D\u0430":"\u0421\u0435\u0441\u0442\u044C \u0437\u0430 \u0441\u0442\u043E\u043B\u0438\u043A":vt==="served"?"\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u0433\u043B\u043E\u0442\u043E\u043A":"\u0417\u0430\u043A\u0430\u0437\u0430\u0442\u044C"}function Ct(P){vt=P,E=0,ht()}function lt(P){hn(),R=P,ht()}function Tt(P){vt==="walk"&&(hn(),U=V=0,_=[pt,mt,pe,Me],D=P,pe=Math.sign(D.x)*.21,Me=-.31,Ct("seated"))}function Nt(){hn(),R=!1,[pt,mt,pe,Me]=_,et.carrying=!1,D=null,Ct("walk")}vn("getup",Nt),zt("offer").onclick=()=>{vt==="walk"?Tt(k||tt()):vt==="seated"?lt(!0):vt==="served"&&(pe=Math.sign(D.x)*.065,Me=-.41,Ct("sip"))},zt("cancelOrder").onclick=()=>lt(!1);for(let P=0;P<3;P++)zt("drink"+P).onclick=()=>{R&&(lt(!1),B=P,Jt(P),N=0,Q=!0,Ct("bring"))};for(let P of["offer","cancelOrder","drink0","drink1","drink2"])vn(P,zt(P).onclick);function Dt(P){let H=D?Math.sign(D.x):1,st=vt==="bring"&&et.carrying,ft=vt==="placing"||vt==="served"&&E<.84&&N===0,Et=.84,Mt=vt==="bring"&&!et.carrying,nt=st||ft?D.x-H*.97:Mt?0:Et,jt=st||ft?D.z-.55:Mt?-4.38:-.44;!st&&!ft&&Math.abs(et.x-nt)>.08&&(jt=et.z),st&&Math.abs(et.z-jt)>.06&&(nt=0);let Gt=nt-et.x,Ft=jt-et.z,Xt=Math.hypot(Gt,Ft),ye=Math.min(Xt,P*2.32);if(et.walking=Xt>.04,Xt>.04){let Yn=Math.atan2(Gt,Ft);et.angle+=Math.atan2(Math.sin(Yn-et.angle),Math.cos(Yn-et.angle))*Math.min(1,P*16),et.x+=Gt*ye/Xt,et.z+=Ft*ye/Xt,et.stride+=ye*6.6}else{let Yn=st||ft?H*.76:Math.atan2((D?.x??pt)-et.x,(D?D.z+.94:mt)-et.z);et.angle+=Math.atan2(Math.sin(Yn-et.angle),Math.cos(Yn-et.angle))*Math.min(1,P*9),Mt&&et.z<-4.3&&(et.carrying=!0,et.side=H),st&&Math.abs(et.x-nt)<.05&&Math.abs(et.z-jt)<.07&&Math.abs(Math.sin(Yn-et.angle))<.13&&(y.copy(xt.position),et.carrying=!1,Ct("placing"))}_t.visible=et.carrying;let Ee=Math.cos(et.angle),on=Math.sin(et.angle);_t.position.set(et.x+Ee*.245*H+on*.432,1.13,et.z-on*.245*H+Ee*.432)}let bt=P=>cn.smoothstep(P,0,1);function Yt(){if(xt.visible=et.carrying||vt==="placing"||vt==="served"||vt==="sip",!xt.visible)return;if(xt.rotation.set(0,0,0),et.carrying){xt.position.copy(_t.position),xt.position.y+=.016;return}let P=Math.sign(D.x),H=new z(D.x,.854,D.z+.33);if(vt==="placing"){let st=bt(E/.46);xt.position.lerpVectors(y,H,st),xt.position.y+=.06*Math.sin(st*Math.PI),E>=.46&&Ct("served")}else if(vt==="sip"){let st=bt(E/.59)*(1-bt((E-1.03)/.66)),ft=new z(.035,-.196,-.313).applyMatrix4(t.matrixWorld);if(xt.position.lerpVectors(H,ft,st),xt.position.y+=.067*Math.sin(Math.PI*st),xt.rotation.x=st*.52,E>1.73){N++,y.copy(H),kt.scale.set(1-N*.107,1,1-N*.107),yt.scale.set(.972-N*.074,(B===2?1.446:1)*(1-.23*N),.972-N*.074),yt.position.y-=B===2?.021:.0145;for(let Et of xt.children.slice(3,11))Et.position.y-=.029;Ct(N===3?"seated":"served")}}else xt.position.copy(H)}function qt(){Mn=Ol,hn(),Oe=un=0,Be.clearRect(0,0,Br,es),pt=0,mt=5.61,U=V=W=b=0,k=tt(),D=null,et.x=.87,et.z=-.44,et.angle=0,et.carrying=!1,pe=Ie=0,Me=sn=-.119,R=!1,document.body.className="inside",Ct("walk")}function Wt(){Mn=null,hn(),document.body.className="",zt("stick").hidden=!1,Zl(),Oe=un=0,Me=sn=.135,pe=Ie=0,In=!0}function X(P,H){if(R||vt!=="walk")return;let st=new Qi;st.setFromCamera({x:P/innerWidth*2-1,y:1-H/innerHeight*2},t);let ft=st.ray.intersectPlane(new Tn(kr,-.79),new z);if(!ft)return;let Et=r.find(Mt=>!Mt.guest&&Math.abs(ft.x-Mt.x)<.85&&Math.abs(ft.z-Mt.z)<.95);Et?Tt(Et):ft.z>5.94&&Math.abs(ft.x)<1.25&&Wt()}function Pt(P,H){return Math.abs(P)<4.08&&H>-4.51&&H<5.9&&!o.some(([st,ft,Et,Mt])=>Math.abs(P-st)<Et+.18&&Math.abs(H-ft)<Mt+.18)&&Math.hypot(P-et.x,H-et.z)>.48}function J(P,H){E+=H,(t.aspect!==_e.aspect||t.fov===68)&&(t.aspect=_e.aspect,t.fov=_e.aspect<1?80:63,t.updateProjectionMatrix());let st=vt==="walk";if(!R&&st){let ft=Ze?Wo:(An.Right||0)-(An.Left||0),Et=Ze?Or:(An.Up||0)-(An.Down||0),Mt=2.12/Math.max(1,Math.hypot(ft,Et)),nt=Math.sin(pe),jt=Math.cos(pe);U+=(Mt*(ft*jt-Et*nt)-U)*(1-Math.exp(-15*H)),V+=(Mt*(-ft*nt-Et*jt)-V)*(1-Math.exp(-15*H)),Pt(pt+U*H,mt)&&(pt+=U*H),Pt(pt,mt+V*H)&&(mt+=V*H),W+=Math.hypot(U,V)*H*4.64;let Gt=tt();Gt!==k&&(k=Gt,ht())}if(b+=((st?0:1)-b)*(1-Math.exp(-H*7)),t.position.set(pt,1.57+.018*Math.sin(W)*Math.min(1,Math.hypot(U,V)),mt),D){let ft=b,Et=D.x-Math.sign(D.x)*.92;t.position.set(vt==="seated"?cn.lerp(Et,D.x,ft):D.x,1.56-.33*b,D.z+.943)}if(Ue?.moved&&(Q=!1),vt==="bring"&&Q&&(pe=Math.atan2(D.x-et.x,D.z+.943-et.z),Me=-.105),(vt==="served"||vt==="placing")&&Q){let ft=bt((E+(vt==="served"?.46:0)-.16)/.67);pe=cn.lerp(Math.sign(D.x)*.58,Math.sign(D.x)*.075,ft),Me=cn.lerp(-.105,-.39,ft),ft===1&&(Q=!1)}Ie+=(pe-Ie)*(Ue?1:1-Math.exp(-H*11)),sn+=(Me-sn)*(Ue?1:1-Math.exp(-H*11)),t.rotation.set(sn,Ie,0,"YXZ"),t.updateMatrixWorld(),Dt(H),Yt();for(let ft of a.moving)ft.count=0;for(let ft of a.actors)ft(P/1e3);for(let ft of a.moving)ft.instanceMatrix.needsUpdate=!0,ft.instanceColor&&(ft.instanceColor.needsUpdate=!0);ti.render(i,t)}return{enter:qt,leave:Wt,draw:J,tap:X,escape(){R?lt(!1):D?Nt():Wt()}}}zt("enter").onclick=()=>{Ol||(Ol=Y2()),(!Nn||Math.abs(ie-185.34)>1)&&(ie=185.34,Rn=0),Ol.enter()};vn("outside",()=>Mn.leave());var Z2={next:[[378,-190,12,103],[687,-440,10,51],[692,-501,12,52],[858,-653,6,76],[956,-629,6,-30],[1032,-648,4,-119]],details:[[514,-291,1.41,87],[583,-366,3.74,100],[743,-541,1.49,82],[865,-653,5,70],[951,-629,4.55,-31],[1099,-628,4,-166]],jump:[[404,-273,6,77],[686,-472,6,76],[850,-637,6,54],[1156,-612,5,-230]]},Hf="";for(let[i,t]of Object.entries(Z2)){let e=zt(i).onclick;zt(i).onclick=()=>{if(Un!==li||ie<330){e();return}let n=t.findIndex(([h])=>h>=ie-(Nn&&Hf===i?-.5:12));n<0&&(n=0);let[s,r,o,a]=t[n],l=Un.getPointAt(s/qn),c=Un.getTangentAt(s/qn);hn(),Rn=un=Oe=0,ie=s,Nn=!0,Hf=i,In=!0;let u=Math.atan2(l.x-r,l.z-a)-Math.atan2(-c.x,-c.z);Ie=pe=Math.atan2(Math.sin(u),Math.cos(u)),sn=Me=Math.atan2(o-1.64,Math.hypot(r-l.x,a-l.z))}}for(let i of["front","cafe","again","enter","day","next","details","jump"])vn(i,zt(i).onclick);var Ie=0,sn=.135;function Rh(i){let t=Math.max(0,Math.min(.1,(i-Gf)/1e3));if(Gf=i,Mn){Mn.draw(i,t),requestAnimationFrame(Rh);return}if(In||Oe||An.Up||Or||t>0){let e=An.Down?0:An.Up?9:9*Or;e&&Nn&&(ie===303&&(sd(!0),Ie=0,sn=Me=.135),Zl(),pe=0,Me=.135),xe&&(e=Math.min(e,Math.sqrt(7*(xe.len-xe.distance)),6.2));let n=Oe;e===0?Oe=Math.max(0,Math.sqrt(Oe)-3.75*t)**2:Oe+=Fi(e-Oe,-12*t,6*t);let s=Ze?Wo:(An.Right||0)-(An.Left||0);un+=(s-un)*(1-Math.exp(-t*(s?10:16)));let r=Math.min(qn-ie,t*(n+Oe)*.5);Wl+=z2(t,s,r)*3,Ue&&(Ie=pe,sn=Me),Ie+=(pe-Ie)*(1-Math.exp(-t*18)),sn+=(Me-sn)*(1-Math.exp(-t*18)),V2(i,t),ti.render(Ge,_e),Be.clearRect(0,0,Br,es),!Nn&&Math.cos(Ie)>.6&&Me<.33&&W2(),zt("read").textContent=Math.round(Oe*3.6)+" \u043A\u043C/\u0447 \xB7 "+(xe?"\u041A \u043A\u043E\u0441\u0442\u0451\u043B\u0443":Un===li?Math.floor(ie)+" \u043C \xB7 \u043A\u0440\u0443\u0433 "+Fr:Math.floor(ie)+" \u043C / "+qn+" \u043C"),In=!1}requestAnimationFrame(Rh)}requestAnimationFrame(Rh);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
