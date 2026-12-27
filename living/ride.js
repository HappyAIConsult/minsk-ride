(()=>{var Su=0,Rh=1,Tu=2;var Ph=1,vl=2,Ii=3,Xi=0,bn=1,Ye=2,$i=0,Us=1,Jo=2,Ih=3,Lh=4,wu=5,fs=100,Eu=101,Au=102,Cu=103,Ru=104,Pu=200,Iu=201,Lu=202,Du=203,Ja=204,$a=205,Uu=206,Nu=207,Fu=208,Bu=209,Ou=210,ku=211,zu=212,Vu=213,Gu=214,Ml=0,bl=1,Sl=2,Ns=3,Tl=4,wl=5,El=6,Al=7,$o=0,Cl=1,Hu=2,Ki=0,Wu=1,Xu=2,qu=3,Yu=4,Zu=5,Ju=6,$u=7;var Dh=300,Ys=301,Zs=302,Rl=303,Pl=304,Ko=306,Si=1e3,hs=1001,Ka=1002,$n=1003,Ku=1004;var jo=1005;var ii=1006,Il=1007;var Ti=1008;var Li=1009,Uh=1010,Nh=1011,Kr=1012,Ll=1013,_s=1014,wi=1015,jr=1016,Dl=1017,Ul=1018,Js=1020,Fh=35902,Bh=1021,Oh=1022,gi=1023,kh=1024,zh=1025,Ds=1026,Fs=1027,Nl=1028,Fl=1029,Vh=1030,Bl=1031;var Ol=1033,Qo=33776,ta=33777,ea=33778,na=33779,kl=35840,zl=35841,Vl=35842,Gl=35843,Hl=36196,Wl=37492,Xl=37496,ql=37808,Yl=37809,Zl=37810,Jl=37811,$l=37812,Kl=37813,jl=37814,Ql=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,rc=37821,ia=36492,oc=36494,ac=36495,Gh=36283,lc=36284,cc=36285,hc=36286;var Eo=2300,ja=2301,Za=2302,mh=2400,gh=2401,_h=2402;var ju=3200,Qu=3201;var fc=0,td=1,ji="",He="srgb",Bs="srgb-linear",Ao="linear",Be="srgb";var Ls=7680;var xh=519,ed=512,nd=513,id=514,Hh=515,sd=516,rd=517,od=518,ad=519,yh=35044,Wh=35048;var Xh="300 es",Ri=2e3,Co=2001;var qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zf=1234567,bo=Math.PI/180,Nr=180/Math.PI;function $s(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[t&255]+Dn[t>>8&255]+"-"+Dn[t>>16&15|64]+Dn[t>>24&255]+"-"+Dn[e&63|128]+Dn[e>>8&255]+"-"+Dn[e>>16&255]+Dn[e>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function _e(n,t,e){return Math.max(t,Math.min(e,n))}function qh(n,t){return(n%t+t)%t}function zp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Vp(n,t,e){return n!==t?(e-n)/(t-n):0}function So(n,t,e){return(1-e)*n+e*t}function Gp(n,t,e,i){return So(n,t,1-Math.exp(-e*i))}function Hp(n,t=1){return t-Math.abs(qh(n,t*2)-t)}function Wp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Xp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function qp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Yp(n,t){return n+Math.random()*(t-n)}function Zp(n){return n*(.5-Math.random())}function Jp(n){n!==void 0&&(Zf=n);let t=Zf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $p(n){return n*bo}function Kp(n){return n*Nr}function jp(n){return(n&n-1)===0&&n!==0}function Qp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function tm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function em(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),f=o((t+i)/2),h=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*f,l*h,l*u,a*c);break;case"YZY":n.set(l*u,a*f,l*h,a*c);break;case"ZXZ":n.set(l*h,l*u,a*f,a*c);break;case"XZX":n.set(a*f,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*f,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ir(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Gn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Rn={DEG2RAD:bo,RAD2DEG:Nr,generateUUID:$s,clamp:_e,euclideanModulo:qh,mapLinear:zp,inverseLerp:Vp,lerp:So,damp:Gp,pingpong:Hp,smoothstep:Wp,smootherstep:Xp,randInt:qp,randFloat:Yp,randFloatSpread:Zp,seededRandom:Jp,degToRad:$p,radToDeg:Kp,isPowerOfTwo:jp,ceilPowerOfTwo:Qp,floorPowerOfTwo:tm,setQuaternionFromProperEuler:em,normalize:Gn,denormalize:Ir},Ut=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fe=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],d=i[5],m=i[8],y=s[0],g=s[3],p=s[6],S=s[1],x=s[4],_=s[7],R=s[2],v=s[5],A=s[8];return r[0]=o*y+a*S+l*R,r[3]=o*g+a*x+l*v,r[6]=o*p+a*_+l*A,r[1]=c*y+f*S+h*R,r[4]=c*g+f*x+h*v,r[7]=c*p+f*_+h*A,r[2]=u*y+d*S+m*R,r[5]=u*g+d*x+m*v,r[8]=u*p+d*_+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=f*o-a*c,u=a*l-f*r,d=c*r-o*l,m=e*h+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=h*y,t[1]=(s*c-f*i)*y,t[2]=(a*i-s*o)*y,t[3]=u*y,t[4]=(f*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wc.makeScale(t,e)),this}rotate(t){return this.premultiply(Wc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new fe;function Yh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Fr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ld(){let n=Fr("canvas");return n.style.display="block",n}var Jf={};function xs(n){n in Jf||(Jf[n]=!0,console.warn(n))}function cd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function hd(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fd(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var $f=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kf=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nm(){let n={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Be&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Be&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Ao:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bs]:{primaries:t,whitePoint:i,transfer:Ao,toXYZ:$f,fromXYZ:Kf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:i,transfer:Be,toXYZ:$f,fromXYZ:Kf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),n}var Ae=nm();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xr,Qa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xr===void 0&&(xr=Fr("canvas")),xr.width=t.width,xr.height=t.height;let i=xr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=xr}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wi(e[i]/255)*255):e[i]=Wi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},im=0,Br=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xc(s[o].image)):r.push(Xc(s[o]))}else r=Xc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Xc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sm=0,vn=class n extends qi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=hs,s=hs,r=ii,o=Ti,a=gi,l=Li,c=n.DEFAULT_ANISOTROPY,f=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=$s(),this.name="",this.source=new Br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Si:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Si:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Dh;vn.DEFAULT_ANISOTROPY=1;var Fe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,_=(d+1)/2,R=(p+1)/2,v=(f+u)/4,A=(h+y)/4,D=(m+g)/4;return x>_&&x>R?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=v/i,r=A/i):_>R?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=v/s,r=D/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=A/r,s=D/r),this.set(i,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(h-y)*(h-y)+(u-f)*(u-f));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(h-y)/S,this.z=(u-f)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends qi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new vn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Br(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends tl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ro=class extends vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3],u=r[o+0],d=r[o+1],m=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=y;return}if(h!==y||l!==u||c!==d||f!==m){let g=1-a,p=l*u+c*d+f*m+h*y,S=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let R=Math.sqrt(x),v=Math.atan2(R,p*S);g=Math.sin(g*v)/R,a=Math.sin(a*v)/R}let _=a*S;if(l=l*g+u*_,c=c*g+d*_,f=f*g+m*_,h=h*g+y*_,g===1-a){let R=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=R,c*=R,f*=R,h*=R}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],h=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+f*h+l*d-c*u,t[e+1]=l*m+f*u+c*h-a*d,t[e+2]=c*m+f*d+a*u-l*h,t[e+3]=f*m-a*h-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),h=a(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"YXZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"ZXY":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"ZYX":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"YZX":this._x=u*f*h+c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h-u*d*m;break;case"XZY":this._x=u*f*h-c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=i+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-e)*f)/c,u=Math.sin(e*f)/c;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),f=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*f,this.y=i+l*f+a*c-r*h,this.z=s+l*h+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qc.copy(this).projectOnVector(t),this.sub(qc)}reflect(t){return this.sub(qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qc=new z,jf=new Wn,pi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ea.copy(i.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),Aa.subVectors(this.max,mo),yr.subVectors(t.a,mo),vr.subVectors(t.b,mo),Mr.subVectors(t.c,mo),is.subVectors(vr,yr),ss.subVectors(Mr,vr),Cs.subVectors(yr,Mr);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Cs.z,Cs.y,is.z,0,-is.x,ss.z,0,-ss.x,Cs.z,0,-Cs.x,-is.y,is.x,0,-ss.y,ss.x,0,-Cs.y,Cs.x,0];return!Yc(e,yr,vr,Mr,Aa)||(e=[1,0,0,0,1,0,0,0,1],!Yc(e,yr,vr,Mr,Aa))?!1:(Ca.crossVectors(is,ss),e=[Ca.x,Ca.y,Ca.z],Yc(e,yr,vr,Mr,Aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ki=[new z,new z,new z,new z,new z,new z,new z,new z],vi=new z,Ea=new pi,yr=new z,vr=new z,Mr=new z,is=new z,ss=new z,Cs=new z,mo=new z,Aa=new z,Ca=new z,Rs=new z;function Yc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Rs.fromArray(n,r);let a=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=t.dot(Rs),c=e.dot(Rs),f=i.dot(Rs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var rm=new pi,go=new z,Zc=new z,us=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):rm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let e=go.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(go,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(Zc)),this.expandByPoint(go.copy(t.center).sub(Zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},zi=new z,Jc=new z,Ra=new z,rs=new z,$c=new z,Pa=new z,Kc=new z,Po=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Jc.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),rs.copy(this.origin).sub(Jc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ra),a=rs.dot(this.direction),l=-rs.dot(Ra),c=rs.lengthSq(),f=Math.abs(1-o*o),h,u,d,m;if(f>0)if(h=o*l-a,u=o*a-l,m=r*f,h>=0)if(u>=-m)if(u<=m){let y=1/f;h*=y,u*=y,d=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Jc).addScaledVector(Ra,u),d}intersectSphere(t,e){zi.subVectors(t.center,this.origin);let i=zi.dot(this.direction),s=zi.dot(zi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,o=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,o=(t.min.y-u.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,i,s,r){$c.subVectors(e,t),Pa.subVectors(i,t),Kc.crossVectors($c,Pa);let o=this.direction.dot(Kc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rs.subVectors(this.origin,t);let l=a*this.direction.dot(Pa.crossVectors(rs,Pa));if(l<0)return null;let c=a*this.direction.dot($c.cross(rs));if(c<0||l+c>o)return null;let f=-a*rs.dot(Kc);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class n{constructor(t,e,i,s,r,o,a,l,c,f,h,u,d,m,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,f,h,u,d,m,y,g)}set(t,e,i,s,r,o,a,l,c,f,h,u,d,m,y,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/br.setFromMatrixColumn(t,0).length(),r=1/br.setFromMatrixColumn(t,1).length(),o=1/br.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*f,d=o*h,m=a*f,y=a*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=d+m*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*f,d=l*h,m=c*f,y=c*h;e[0]=u+y*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=d*a-m,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*f,d=l*h,m=c*f,y=c*h;e[0]=u-y*a,e[4]=-o*h,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*f,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*f,d=o*h,m=a*f,y=a*h;e[0]=l*f,e[4]=m*c-d,e[8]=u*c+y,e[1]=l*h,e[5]=y*c+u,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,m=a*l,y=a*c;e[0]=l*f,e[4]=y-u*h,e[8]=m*h+d,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=d*h+m,e[10]=u-y*h}else if(t.order==="XZY"){let u=o*l,d=o*c,m=a*l,y=a*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+y,e[5]=o*f,e[9]=d*h-m,e[2]=m*h-d,e[6]=a*f,e[10]=y*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(om,t,am)}lookAt(t,e,i){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),os.crossVectors(i,ei),os.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),os.crossVectors(i,ei)),os.normalize(),Ia.crossVectors(ei,os),s[0]=os.x,s[4]=Ia.x,s[8]=ei.x,s[1]=os.y,s[5]=Ia.y,s[9]=ei.y,s[2]=os.z,s[6]=Ia.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],d=i[13],m=i[2],y=i[6],g=i[10],p=i[14],S=i[3],x=i[7],_=i[11],R=i[15],v=s[0],A=s[4],D=s[8],C=s[12],b=s[1],F=s[5],$=s[9],J=s[13],q=s[2],ot=s[6],Q=s[10],mt=s[14],et=s[3],at=s[7],gt=s[11],wt=s[15];return r[0]=o*v+a*b+l*q+c*et,r[4]=o*A+a*F+l*ot+c*at,r[8]=o*D+a*$+l*Q+c*gt,r[12]=o*C+a*J+l*mt+c*wt,r[1]=f*v+h*b+u*q+d*et,r[5]=f*A+h*F+u*ot+d*at,r[9]=f*D+h*$+u*Q+d*gt,r[13]=f*C+h*J+u*mt+d*wt,r[2]=m*v+y*b+g*q+p*et,r[6]=m*A+y*F+g*ot+p*at,r[10]=m*D+y*$+g*Q+p*gt,r[14]=m*C+y*J+g*mt+p*wt,r[3]=S*v+x*b+_*q+R*et,r[7]=S*A+x*F+_*ot+R*at,r[11]=S*D+x*$+_*Q+R*gt,r[15]=S*C+x*J+_*mt+R*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],d=t[14],m=t[3],y=t[7],g=t[11],p=t[15];return m*(+r*l*h-s*c*h-r*a*u+i*c*u+s*a*d-i*l*d)+y*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*f-r*l*f)+g*(+e*c*h-e*a*d-r*o*h+i*o*d+r*a*f-i*c*f)+p*(-s*a*f-e*l*h+e*a*u+s*o*h-i*o*u+i*l*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],d=t[11],m=t[12],y=t[13],g=t[14],p=t[15],S=h*g*c-y*u*c+y*l*d-a*g*d-h*l*p+a*u*p,x=m*u*c-f*g*c-m*l*d+o*g*d+f*l*p-o*u*p,_=f*y*c-m*h*c+m*a*d-o*y*d-f*a*p+o*h*p,R=m*h*l-f*y*l-m*a*u+o*y*u+f*a*g-o*h*g,v=e*S+i*x+s*_+r*R;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/v;return t[0]=S*A,t[1]=(y*u*r-h*g*r-y*s*d+i*g*d+h*s*p-i*u*p)*A,t[2]=(a*g*r-y*l*r+y*s*c-i*g*c-a*s*p+i*l*p)*A,t[3]=(h*l*r-a*u*r-h*s*c+i*u*c+a*s*d-i*l*d)*A,t[4]=x*A,t[5]=(f*g*r-m*u*r+m*s*d-e*g*d-f*s*p+e*u*p)*A,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*A,t[7]=(o*u*r-f*l*r+f*s*c-e*u*c-o*s*d+e*l*d)*A,t[8]=_*A,t[9]=(m*h*r-f*y*r-m*i*d+e*y*d+f*i*p-e*h*p)*A,t[10]=(o*y*r-m*a*r+m*i*c-e*y*c-o*i*p+e*a*p)*A,t[11]=(f*a*r-o*h*r-f*i*c+e*h*c+o*i*d-e*a*d)*A,t[12]=R*A,t[13]=(f*y*s-m*h*s+m*i*u-e*y*u-f*i*g+e*h*g)*A,t[14]=(m*a*s-o*y*s-m*i*l+e*y*l+o*i*g-e*a*g)*A,t[15]=(o*h*s-f*a*s+f*i*l-e*h*l-o*i*u+e*a*u)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,h=a+a,u=r*c,d=r*f,m=r*h,y=o*f,g=o*h,p=a*h,S=l*c,x=l*f,_=l*h,R=i.x,v=i.y,A=i.z;return s[0]=(1-(y+p))*R,s[1]=(d+_)*R,s[2]=(m-x)*R,s[3]=0,s[4]=(d-_)*v,s[5]=(1-(u+p))*v,s[6]=(g+S)*v,s[7]=0,s[8]=(m+x)*A,s[9]=(g-S)*A,s[10]=(1-(u+y))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=br.set(s[0],s[1],s[2]).length(),o=br.set(s[4],s[5],s[6]).length(),a=br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mi.copy(this);let c=1/r,f=1/o,h=1/a;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=f,Mi.elements[5]*=f,Mi.elements[6]*=f,Mi.elements[8]*=h,Mi.elements[9]*=h,Mi.elements[10]*=h,e.setFromRotationMatrix(Mi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ri){let l=this.elements,c=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),u=(i+s)/(i-s),d,m;if(a===Ri)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Co)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ri){let l=this.elements,c=1/(e-t),f=1/(i-s),h=1/(o-r),u=(e+t)*c,d=(i+s)*f,m,y;if(a===Ri)m=(o+r)*h,y=-2*h;else if(a===Co)m=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},br=new z,Mi=new Pe,om=new z(0,0,0),am=new z(1,1,1),os=new z,Ia=new z,ei=new z,Qf=new Pe,tu=new Wn,Nn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tu.setFromEuler(this),this.setFromQuaternion(tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lm=0,eu=new z,Sr=new Wn,Vi=new Pe,La=new z,_o=new z,cm=new z,hm=new Wn,nu=new z(1,0,0),iu=new z(0,1,0),su=new z(0,0,1),ru={type:"added"},fm={type:"removed"},Tr={type:"childadded",child:null},jc={type:"childremoved",child:null},hn=class n extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Nn,i=new Wn,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new fe}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(nu,t)}rotateY(t){return this.rotateOnAxis(iu,t)}rotateZ(t){return this.rotateOnAxis(su,t)}translateOnAxis(t,e){return eu.copy(t).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nu,t)}translateY(t){return this.translateOnAxis(iu,t)}translateZ(t){return this.translateOnAxis(su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?La.copy(t):La.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(_o,La,this.up):Vi.lookAt(La,_o,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(Vi),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ru),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fm),jc.child=t,this.dispatchEvent(jc),jc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ru),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,t,cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,hm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),h=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};hn.DEFAULT_UP=new z(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bi=new z,Gi=new z,Qc=new z,Hi=new z,wr=new z,Er=new z,ou=new z,th=new z,eh=new z,nh=new z,ih=new Fe,sh=new Fe,rh=new Fe,cs=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),bi.subVectors(t,e),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){bi.subVectors(s,e),Gi.subVectors(i,e),Qc.subVectors(t,e);let o=bi.dot(bi),a=bi.dot(Gi),l=bi.dot(Qc),c=Gi.dot(Gi),f=Gi.dot(Qc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-a*f)*u,m=(o*f-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return ih.setScalar(0),sh.setScalar(0),rh.setScalar(0),ih.fromBufferAttribute(t,e),sh.fromBufferAttribute(t,i),rh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ih,r.x),o.addScaledVector(sh,r.y),o.addScaledVector(rh,r.z),o}static isFrontFacing(t,e,i,s){return bi.subVectors(i,e),Gi.subVectors(t,e),bi.cross(Gi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),bi.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;wr.subVectors(s,i),Er.subVectors(r,i),th.subVectors(t,i);let l=wr.dot(th),c=Er.dot(th);if(l<=0&&c<=0)return e.copy(i);eh.subVectors(t,s);let f=wr.dot(eh),h=Er.dot(eh);if(f>=0&&h<=f)return e.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(i).addScaledVector(wr,o);nh.subVectors(t,r);let d=wr.dot(nh),m=Er.dot(nh);if(m>=0&&d<=m)return e.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Er,a);let g=f*m-d*h;if(g<=0&&h-f>=0&&d-m>=0)return ou.subVectors(r,s),a=(h-f)/(h-f+(d-m)),e.copy(s).addScaledVector(ou,a);let p=1/(g+y+u);return o=y*p,a=u*p,e.copy(i).addScaledVector(wr,o).addScaledVector(Er,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Da={h:0,s:0,l:0};function oh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var oe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ae.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ae.workingColorSpace){if(t=qh(t,1),e=_e(e,0,1),i=_e(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=oh(o,r,t+1/3),this.g=oh(o,r,t),this.b=oh(o,r,t-1/3)}return Ae.toWorkingColorSpace(this,s),this}setStyle(t,e=He){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let i=ud[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return Ae.fromWorkingColorSpace(Un.copy(this),t),Math.round(_e(Un.r*255,0,255))*65536+Math.round(_e(Un.g*255,0,255))*256+Math.round(_e(Un.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.fromWorkingColorSpace(Un.copy(this),e);let i=Un.r,s=Un.g,r=Un.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Ae.workingColorSpace){return Ae.fromWorkingColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=He){Ae.fromWorkingColorSpace(Un.copy(this),t);let e=Un.r,i=Un.g,s=Un.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(as),this.setHSL(as.h+t,as.s+e,as.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(as),t.getHSL(Da);let i=So(as.h,Da.h,e),s=So(as.s,Da.s,e),r=So(as.l,Da.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new oe;oe.NAMES=ud;var um=0,Yi=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=Us,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=$a,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==Xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ja&&(i.blendSrc=this.blendSrc),this.blendDst!==$a&&(i.blendDst=this.blendDst),this.blendEquation!==fs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},dn=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var cn=new z,Ua=new Ut,dm=0,yn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yh,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ua.fromBufferAttribute(this,e),Ua.applyMatrix3(t),this.setXY(e,Ua.x,Ua.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ir(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Gn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ir(e,this.array)),e}setX(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ir(e,this.array)),e}setY(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ir(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ir(e,this.array)),e}setW(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),i=Gn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),i=Gn(i,this.array),s=Gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),i=Gn(i,this.array),s=Gn(s,this.array),r=Gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yh&&(t.usage=this.usage),t}};var Io=class extends yn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Lo=class extends yn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Te=class extends yn{constructor(t,e,i){super(new Float32Array(t),e,i)}},pm=0,ui=new Pe,ah=new hn,Ar=new z,ni=new pi,xo=new pi,xn=new z,Mn=class n extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yh(t)?Lo:Io)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new fe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,i){return ui.makeTranslation(t,e,i),this.applyMatrix4(ui),this}scale(t,e,i){return ui.makeScale(t,e,i),this.applyMatrix4(ui),this}lookAt(t){return ah.lookAt(t),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Te(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];xo.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(ni.min,xo.min),ni.expandByPoint(xn),xn.addVectors(ni.max,xo.max),ni.expandByPoint(xn)):(ni.expandByPoint(xo.min),ni.expandByPoint(xo.max))}ni.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)xn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(xn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)xn.fromBufferAttribute(a,c),l&&(Ar.fromBufferAttribute(t,c),xn.add(Ar)),s=Math.max(s,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new z,l[D]=new z;let c=new z,f=new z,h=new z,u=new Ut,d=new Ut,m=new Ut,y=new z,g=new z;function p(D,C,b){c.fromBufferAttribute(i,D),f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),u.fromBufferAttribute(r,D),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,b),f.sub(c),h.sub(c),d.sub(u),m.sub(u);let F=1/(d.x*m.y-m.x*d.y);isFinite(F)&&(y.copy(f).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(F),g.copy(h).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(F),a[D].add(y),a[C].add(y),a[b].add(y),l[D].add(g),l[C].add(g),l[b].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,C=S.length;D<C;++D){let b=S[D],F=b.start,$=b.count;for(let J=F,q=F+$;J<q;J+=3)p(t.getX(J+0),t.getX(J+1),t.getX(J+2))}let x=new z,_=new z,R=new z,v=new z;function A(D){R.fromBufferAttribute(s,D),v.copy(R);let C=a[D];x.copy(C),x.sub(R.multiplyScalar(R.dot(C))).normalize(),_.crossVectors(v,C);let F=_.dot(l[D])<0?-1:1;o.setXYZW(D,x.x,x.y,x.z,F)}for(let D=0,C=S.length;D<C;++D){let b=S[D],F=b.start,$=b.count;for(let J=F,q=F+$;J<q;J+=3)A(t.getX(J+0)),A(t.getX(J+1)),A(t.getX(J+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,f=new z,h=new z;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(f),l.add(f),c.add(f),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,h=a.normalized,u=new c.constructor(l.length*f),d=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*f;for(let p=0;p<f;p++)u[m++]=c[d++]}return new yn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},au=new Pe,Ps=new Po,Na=new us,lu=new z,Fa=new z,Ba=new z,Oa=new z,lh=new z,ka=new z,cu=new z,za=new z,ue=class extends hn{constructor(t=new Mn,e=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ka.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],h=r[l];f!==0&&(lh.fromBufferAttribute(h,t),o?ka.addScaledVector(lh,f):ka.addScaledVector(lh.sub(e),f))}e.add(ka)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(r),Ps.copy(t.ray).recast(t.near),!(Na.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(Na,lu)===null||Ps.origin.distanceToSquared(lu)>(t.far-t.near)**2))&&(au.copy(r).invert(),Ps.copy(t.ray).applyMatrix4(au),!(i.boundingBox!==null&&Ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ps)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],p=o[g.materialIndex],S=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=S,R=x;_<R;_+=3){let v=a.getX(_),A=a.getX(_+1),D=a.getX(_+2);s=Va(this,p,t,i,c,f,h,v,A,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let S=a.getX(g),x=a.getX(g+1),_=a.getX(g+2);s=Va(this,o,t,i,c,f,h,S,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],p=o[g.materialIndex],S=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=S,R=x;_<R;_+=3){let v=_,A=_+1,D=_+2;s=Va(this,p,t,i,c,f,h,v,A,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let S=g,x=g+1,_=g+2;s=Va(this,o,t,i,c,f,h,S,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function mm(n,t,e,i,s,r,o,a){let l;if(t.side===bn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Xi,a),l===null)return null;za.copy(a),za.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(za);return c<e.near||c>e.far?null:{distance:c,point:za.clone(),object:n}}function Va(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Fa),n.getVertexPosition(l,Ba),n.getVertexPosition(c,Oa);let f=mm(n,t,e,i,Fa,Ba,Oa,cu);if(f){let h=new z;cs.getBarycoord(cu,Fa,Ba,Oa,h),s&&(f.uv=cs.getInterpolatedAttribute(s,a,l,c,h,new Ut)),r&&(f.uv1=cs.getInterpolatedAttribute(r,a,l,c,h,new Ut)),o&&(f.normal=cs.getInterpolatedAttribute(o,a,l,c,h,new z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new z,materialIndex:0};cs.getNormal(Fa,Ba,Oa,u.normal),f.face=u,f.barycoord=h}return f}var ds=class n extends Mn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],h=[],u=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(f,3)),this.setAttribute("uv",new Te(h,2));function m(y,g,p,S,x,_,R,v,A,D,C){let b=_/A,F=R/D,$=_/2,J=R/2,q=v/2,ot=A+1,Q=D+1,mt=0,et=0,at=new z;for(let gt=0;gt<Q;gt++){let wt=gt*F-J;for(let zt=0;zt<ot;zt++){let xt=zt*b-$;at[y]=xt*S,at[g]=wt*x,at[p]=q,c.push(at.x,at.y,at.z),at[y]=0,at[g]=0,at[p]=v>0?1:-1,f.push(at.x,at.y,at.z),h.push(zt/A),h.push(1-gt/D),mt+=1}}for(let gt=0;gt<D;gt++)for(let wt=0;wt<A;wt++){let zt=u+wt+ot*gt,xt=u+wt+ot*(gt+1),st=u+(wt+1)+ot*(gt+1),Tt=u+(wt+1)+ot*gt;l.push(zt,xt,Tt),l.push(xt,st,Tt),et+=6}a.addGroup(d,et,C),d+=et,u+=mt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ks(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Fn(n){let t={};for(let e=0;e<n.length;e++){let i=Ks(n[e]);for(let s in i)t[s]=i[s]}return t}function gm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var dd={clone:Ks,merge:Fn},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=gm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Do=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ls=new z,hu=new Ut,fu=new Ut,un=class extends Do{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,hu,fu),e.subVectors(fu,hu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Cr=-90,Rr=1,kr=class extends hn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Cr,Rr,t,e);s.layers=this.layers,this.add(s);let r=new un(Cr,Rr,t,e);r.layers=this.layers,this.add(r);let o=new un(Cr,Rr,t,e);o.layers=this.layers,this.add(o);let a=new un(Cr,Rr,t,e);a.layers=this.layers,this.add(a);let l=new un(Cr,Rr,t,e);l.layers=this.layers,this.add(l);let c=new un(Cr,Rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Co)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Uo=class extends vn{constructor(t,e,i,s,r,o,a,l,c,f){t=t!==void 0?t:[],e=e!==void 0?e:Ys,super(t,e,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zr=class extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Uo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ii}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ds(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:Ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:$i});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===Ti&&(e.minFilter=ii),new kr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},di=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ym={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ym)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new di;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},No=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new oe(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Os=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Gr=class extends vn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=$n,f=$n,h,u){super(null,o,a,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hr=class extends yn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pr=new Pe,uu=new Pe,Ga=[],du=new pi,vm=new Pe,yo=new ue,vo=new us,Zi=class extends ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,vm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Pr),du.copy(t.boundingBox).applyMatrix4(Pr),this.boundingBox.union(du)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Pr),vo.copy(t.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(vo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(i),t.ray.intersectsSphere(vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),uu.multiplyMatrices(i,Pr),yo.matrixWorld=uu,yo.raycast(t,Ga);for(let o=0,a=Ga.length;o<a;o++){let l=Ga[o];l.instanceId=r,l.object=this,e.push(l)}Ga.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gr(new Float32Array(s*this.count),s,this.count,Nl,wi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ch=new z,Mm=new z,bm=new fe,Hn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ch.subVectors(i,e).cross(Mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ch),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||bm.getNormalMatrix(t),s=this.coplanarPoint(ch).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Is=new us,Ha=new z,Wr=class{constructor(t=new Hn,e=new Hn,i=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ri){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],f=s[5],h=s[6],u=s[7],d=s[8],m=s[9],y=s[10],g=s[11],p=s[12],S=s[13],x=s[14],_=s[15];if(i[0].setComponents(l-r,u-c,g-d,_-p).normalize(),i[1].setComponents(l+r,u+c,g+d,_+p).normalize(),i[2].setComponents(l+o,u+f,g+m,_+S).normalize(),i[3].setComponents(l-o,u-f,g-m,_-S).normalize(),i[4].setComponents(l-a,u-h,g-y,_-x).normalize(),e===Ri)i[5].setComponents(l+a,u+h,g+y,_+x).normalize();else if(e===Co)i[5].setComponents(a,h,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){return Is.center.set(0,0,0),Is.radius=.7071067811865476,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ha.x=s.normal.x>0?t.max.x:t.min.x,Ha.y=s.normal.y>0?t.max.y:t.min.y,Ha.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cn=class extends vn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fo=class extends vn{constructor(t,e,i,s,r,o,a,l,c,f=Ds){if(f!==Ds&&f!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Ds&&(i=_s),i===void 0&&f===Fs&&(i=Js),super(null,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:$n,this.minFilter=l!==void 0?l:$n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let f=i[s],u=i[s+1]-f,d=(o-f)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ut:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,s=[],r=[],o=[],a=new z,l=new Pe;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(_e(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(_e(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Xr=class extends ri{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ut){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*f-d*h+this.aX,c=u*h+d*f+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nl=class extends Xr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Jh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,h){let u=(o-r)/c-(a-r)/(c+f)+(a-o)/f,d=(a-o)/f-(l-o)/(f+h)+(l-a)/h;u*=f,d*=f,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Wa=new z,hh=new Jh,fh=new Jh,uh=new Jh,ks=class extends ri{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(Wa.subVectors(s[0],s[1]).add(s[0]),c=Wa);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Wa.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Wa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),hh.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,m,y,g),fh.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,m,y,g),uh.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,m,y,g)}else this.curveType==="catmullrom"&&(hh.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),fh.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),uh.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return i.set(hh.calc(l),fh.calc(l),uh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Sm(n,t){let e=1-n;return e*e*t}function Tm(n,t){return 2*(1-n)*n*t}function wm(n,t){return n*n*t}function To(n,t,e,i){return Sm(n,t)+Tm(n,e)+wm(n,i)}function Em(n,t){let e=1-n;return e*e*e*t}function Am(n,t){let e=1-n;return 3*e*e*n*t}function Cm(n,t){return 3*(1-n)*n*n*t}function Rm(n,t){return n*n*n*t}function wo(n,t,e,i,s){return Em(n,t)+Am(n,e)+Cm(n,i)+Rm(n,s)}var Bo=class extends ri{constructor(t=new Ut,e=new Ut,i=new Ut,s=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ut){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(wo(t,s.x,r.x,o.x,a.x),wo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qr=class extends ri{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(wo(t,s.x,r.x,o.x,a.x),wo(t,s.y,r.y,o.y,a.y),wo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oo=class extends ri{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends ri{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends ri{constructor(t=new Ut,e=new Ut,i=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ut){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(To(t,s.x,r.x,o.x),To(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends ri{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(To(t,s.x,r.x,o.x),To(t,s.y,r.y,o.y),To(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(pu(a,l.x,c.x,f.x,h.x),pu(a,l.y,c.y,f.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ut().fromArray(s))}return this}},vh=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:ks,CubicBezierCurve:Bo,CubicBezierCurve3:qr,EllipseCurve:Xr,LineCurve:Oo,LineCurve3:il,QuadraticBezierCurve:ko,QuadraticBezierCurve3:sl,SplineCurve:zo}),rl=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new vh[s.type]().fromJSON(s))}return this}},Vo=class extends rl{constructor(t){super(),this.type="Path",this.currentPoint=new Ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Oo(this.currentPoint.clone(),new Ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ko(this.currentPoint.clone(),new Ut(t,e),new Ut(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Bo(this.currentPoint.clone(),new Ut(t,e),new Ut(i,s),new Ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new zo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Xr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Go=class n extends Mn{constructor(t=[new Ut(0,-.5),new Ut(.5,0),new Ut(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=_e(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],f=1/e,h=new z,u=new Ut,d=new z,m=new z,y=new z,g=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-g,d.z=p*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(m)}for(let S=0;S<=e;S++){let x=i+S*f*s,_=Math.sin(x),R=Math.cos(x);for(let v=0;v<=t.length-1;v++){h.x=t[v].x*_,h.y=t[v].y,h.z=t[v].x*R,o.push(h.x,h.y,h.z),u.x=S/e,u.y=v/(t.length-1),a.push(u.x,u.y);let A=l[3*v+0]*_,D=l[3*v+1],C=l[3*v+0]*R;c.push(A,D,C)}}for(let S=0;S<e;S++)for(let x=0;x<t.length-1;x++){let _=x+S*t.length,R=_,v=_+t.length,A=_+t.length+1,D=_+1;r.push(R,v,D),r.push(A,D,v)}this.setIndex(r),this.setAttribute("position",new Te(o,3)),this.setAttribute("uv",new Te(a,2)),this.setAttribute("normal",new Te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var we=class n extends Mn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],m=0,y=[],g=i/2,p=0;S(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(d,2));function S(){let _=new z,R=new z,v=0,A=(e-t)/i;for(let D=0;D<=r;D++){let C=[],b=D/r,F=b*(e-t)+t;for(let $=0;$<=s;$++){let J=$/s,q=J*l+a,ot=Math.sin(q),Q=Math.cos(q);R.x=F*ot,R.y=-b*i+g,R.z=F*Q,h.push(R.x,R.y,R.z),_.set(ot,A,Q).normalize(),u.push(_.x,_.y,_.z),d.push(J,1-b),C.push(m++)}y.push(C)}for(let D=0;D<s;D++)for(let C=0;C<r;C++){let b=y[C][D],F=y[C+1][D],$=y[C+1][D+1],J=y[C][D+1];(t>0||C!==0)&&(f.push(b,F,J),v+=3),(e>0||C!==r-1)&&(f.push(F,$,J),v+=3)}c.addGroup(p,v,0),p+=v}function x(_){let R=m,v=new Ut,A=new z,D=0,C=_===!0?t:e,b=_===!0?1:-1;for(let $=1;$<=s;$++)h.push(0,g*b,0),u.push(0,b,0),d.push(.5,.5),m++;let F=m;for(let $=0;$<=s;$++){let q=$/s*l+a,ot=Math.cos(q),Q=Math.sin(q);A.x=C*Q,A.y=g*b,A.z=C*ot,h.push(A.x,A.y,A.z),u.push(0,b,0),v.x=ot*.5+.5,v.y=Q*.5*b+.5,d.push(v.x,v.y),m++}for(let $=0;$<s;$++){let J=R+$,q=F+$;_===!0?f.push(q,q+1,J):f.push(q+1,q,J),D+=3}c.addGroup(p,D,_===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zs=class n extends we{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ol=class n extends Mn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),f(),this.setAttribute("position",new Te(r,3)),this.setAttribute("normal",new Te(r.slice(),3)),this.setAttribute("uv",new Te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let x=new z,_=new z,R=new z;for(let v=0;v<e.length;v+=3)d(e[v+0],x),d(e[v+1],_),d(e[v+2],R),l(x,_,R,S)}function l(S,x,_,R){let v=R+1,A=[];for(let D=0;D<=v;D++){A[D]=[];let C=S.clone().lerp(_,D/v),b=x.clone().lerp(_,D/v),F=v-D;for(let $=0;$<=F;$++)$===0&&D===v?A[D][$]=C:A[D][$]=C.clone().lerp(b,$/F)}for(let D=0;D<v;D++)for(let C=0;C<2*(v-D)-1;C++){let b=Math.floor(C/2);C%2===0?(u(A[D][b+1]),u(A[D+1][b]),u(A[D][b])):(u(A[D][b+1]),u(A[D+1][b+1]),u(A[D+1][b]))}}function c(S){let x=new z;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(S),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function f(){let S=new z;for(let x=0;x<r.length;x+=3){S.x=r[x+0],S.y=r[x+1],S.z=r[x+2];let _=g(S)/2/Math.PI+.5,R=p(S)/Math.PI+.5;o.push(_,1-R)}m(),h()}function h(){for(let S=0;S<o.length;S+=6){let x=o[S+0],_=o[S+2],R=o[S+4],v=Math.max(x,_,R),A=Math.min(x,_,R);v>.9&&A<.1&&(x<.2&&(o[S+0]+=1),_<.2&&(o[S+2]+=1),R<.2&&(o[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function d(S,x){let _=S*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function m(){let S=new z,x=new z,_=new z,R=new z,v=new Ut,A=new Ut,D=new Ut;for(let C=0,b=0;C<r.length;C+=9,b+=6){S.set(r[C+0],r[C+1],r[C+2]),x.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),v.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),D.set(o[b+4],o[b+5]),R.copy(S).add(x).add(_).divideScalar(3);let F=g(R);y(v,b+0,S,F),y(A,b+2,x,F),y(D,b+4,_,F)}}function y(S,x,_,R){R<0&&S.x===1&&(o[x]=S.x-1),_.x===0&&_.z===0&&(o[x]=R/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Vs=class extends Vo{constructor(t){super(t),this.uuid=$s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Vo().fromJSON(s))}return this}},Mh=class{static triangulate(t,e,i=2){let s=e&&e.length,r=s?e[0]*i:t.length,o=pd(t,0,r,i,!0),a=[];if(!o||o.next===o.prev)return a;let l,c,f,h,u,d,m;if(s&&(o=Um(t,e,o,i)),t.length>80*i){l=f=t[0],c=h=t[1];for(let y=i;y<r;y+=i)u=t[y],d=t[y+1],u<l&&(l=u),d<c&&(c=d),u>f&&(f=u),d>h&&(h=d);m=Math.max(f-l,h-c),m=m!==0?32767/m:0}return Ho(o,a,i,l,c,m,0),a}};function pd(n,t,e,i,s){let r,o;if(s===Xm(n,t,e,i)>0)for(r=t;r<e;r+=i)o=mu(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=mu(r,n[r],n[r+1],o);return o&&uc(o,o.next)&&(Xo(o),o=o.next),o}function Gs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(uc(e,e.next)||Ke(e.prev,e,e.next)===0)){if(Xo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ho(n,t,e,i,s,r,o){if(!n)return;!o&&r&&km(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Im(n,i,s,r):Pm(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Xo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Lm(Gs(n),t,e),Ho(n,t,e,i,s,r,2)):o===2&&Dm(n,t,e,i,s,r):Ho(Gs(n),t,e,i,s,r,1);break}}}function Pm(n){let t=n.prev,e=n,i=n.next;if(Ke(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,f=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,m=i.next;for(;m!==t;){if(m.x>=f&&m.x<=u&&m.y>=h&&m.y<=d&&Lr(s,a,r,l,o,c,m.x,m.y)&&Ke(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Im(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,h=r.y,u=o.y,d=a<l?a<c?a:c:l<c?l:c,m=f<h?f<u?f:u:h<u?h:u,y=a>l?a>c?a:c:l>c?l:c,g=f>h?f>u?f:u:h>u?h:u,p=bh(d,m,t,e,i),S=bh(y,g,t,e,i),x=n.prevZ,_=n.nextZ;for(;x&&x.z>=p&&_&&_.z<=S;){if(x.x>=d&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Lr(a,f,l,h,c,u,x.x,x.y)&&Ke(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Lr(a,f,l,h,c,u,_.x,_.y)&&Ke(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Lr(a,f,l,h,c,u,x.x,x.y)&&Ke(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=S;){if(_.x>=d&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Lr(a,f,l,h,c,u,_.x,_.y)&&Ke(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Lm(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!uc(s,r)&&md(s,i,i.next,r)&&Wo(s,r)&&Wo(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Xo(i),Xo(i.next),i=n=r),i=i.next}while(i!==n);return Gs(i)}function Dm(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gm(o,a)){let l=gd(o,a);o=Gs(o,o.next),l=Gs(l,l.next),Ho(o,t,e,i,s,r,0),Ho(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Um(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=pd(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Vm(c));for(s.sort(Nm),r=0;r<s.length;r++)e=Fm(s[r],e);return e}function Nm(n,t){return n.x-t.x}function Fm(n,t){let e=Bm(n,t);if(!e)return t;let i=gd(e,n);return Gs(i,i.next),Gs(e,e.next)}function Bm(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,f=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Lr(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),Wo(e,n)&&(h<f||h===f&&(e.x>s.x||e.x===s.x&&Om(s,e)))&&(s=e,f=h)),e=e.next;while(e!==a);return s}function Om(n,t){return Ke(n.prev,n,t.prev)<0&&Ke(t.next,n,n.next)<0}function km(n,t,e,i){let s=n;do s.z===0&&(s.z=bh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,zm(s)}function zm(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function bh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Vm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Lr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Gm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Hm(n,t)&&(Wo(n,t)&&Wo(t,n)&&Wm(n,t)&&(Ke(n.prev,n,t.prev)||Ke(n,t.prev,t))||uc(n,t)&&Ke(n.prev,n,n.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function uc(n,t){return n.x===t.x&&n.y===t.y}function md(n,t,e,i){let s=qa(Ke(n,t,e)),r=qa(Ke(n,t,i)),o=qa(Ke(e,i,n)),a=qa(Ke(e,i,t));return!!(s!==r&&o!==a||s===0&&Xa(n,e,t)||r===0&&Xa(n,i,t)||o===0&&Xa(e,n,i)||a===0&&Xa(e,t,i))}function Xa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function qa(n){return n>0?1:n<0?-1:0}function Hm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&md(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Wo(n,t){return Ke(n.prev,n,n.next)<0?Ke(n,t,n.next)>=0&&Ke(n,n.prev,t)>=0:Ke(n,t,n.prev)<0||Ke(n,n.next,t)<0}function Wm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function gd(n,t){let e=new Sh(n.i,n.x,n.y),i=new Sh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function mu(n,t,e,i){let s=new Sh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Xo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Sh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Xm(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ur=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];gu(t),_u(i,t);let o=t.length;e.forEach(gu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,_u(i,e[l]);let a=Mh.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function gu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function _u(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Yr=class n extends Mn{constructor(t=new Vs([new Ut(.5,.5),new Ut(-.5,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Te(s,3)),this.setAttribute("uv",new Te(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:qm,x,_=!1,R,v,A,D;p&&(x=p.getSpacedPoints(f),_=!0,u=!1,R=p.computeFrenetFrames(f,!1),v=new z,A=new z,D=new z),u||(g=0,d=0,m=0,y=0);let C=a.extractPoints(c),b=C.shape,F=C.holes;if(!Ur.isClockWise(b)){b=b.reverse();for(let yt=0,_t=F.length;yt<_t;yt++){let L=F[yt];Ur.isClockWise(L)&&(F[yt]=L.reverse())}}let J=Ur.triangulateShape(b,F),q=b;for(let yt=0,_t=F.length;yt<_t;yt++){let L=F[yt];b=b.concat(L)}function ot(yt,_t,L){return _t||console.error("THREE.ExtrudeGeometry: vec does not exist"),yt.clone().addScaledVector(_t,L)}let Q=b.length,mt=J.length;function et(yt,_t,L){let At,E,O,B=yt.x-_t.x,Y=yt.y-_t.y,H=L.x-yt.x,w=L.y-yt.y,T=B*B+Y*Y,Z=B*w-Y*H;if(Math.abs(Z)>Number.EPSILON){let nt=Math.sqrt(T),M=Math.sqrt(H*H+w*w),U=_t.x-Y/nt,W=_t.y+B/nt,N=L.x-w/M,G=L.y+H/M,it=((N-U)*w-(G-W)*H)/(B*w-Y*H);At=U+B*it-yt.x,E=W+Y*it-yt.y;let X=At*At+E*E;if(X<=2)return new Ut(At,E);O=Math.sqrt(X/2)}else{let nt=!1;B>Number.EPSILON?H>Number.EPSILON&&(nt=!0):B<-Number.EPSILON?H<-Number.EPSILON&&(nt=!0):Math.sign(Y)===Math.sign(w)&&(nt=!0),nt?(At=-Y,E=B,O=Math.sqrt(T)):(At=B,E=Y,O=Math.sqrt(T/2))}return new Ut(At/O,E/O)}let at=[];for(let yt=0,_t=q.length,L=_t-1,At=yt+1;yt<_t;yt++,L++,At++)L===_t&&(L=0),At===_t&&(At=0),at[yt]=et(q[yt],q[L],q[At]);let gt=[],wt,zt=at.concat();for(let yt=0,_t=F.length;yt<_t;yt++){let L=F[yt];wt=[];for(let At=0,E=L.length,O=E-1,B=At+1;At<E;At++,O++,B++)O===E&&(O=0),B===E&&(B=0),wt[At]=et(L[At],L[O],L[B]);gt.push(wt),zt=zt.concat(wt)}for(let yt=0;yt<g;yt++){let _t=yt/g,L=d*Math.cos(_t*Math.PI/2),At=m*Math.sin(_t*Math.PI/2)+y;for(let E=0,O=q.length;E<O;E++){let B=ot(q[E],at[E],At);Mt(B.x,B.y,-L)}for(let E=0,O=F.length;E<O;E++){let B=F[E];wt=gt[E];for(let Y=0,H=B.length;Y<H;Y++){let w=ot(B[Y],wt[Y],At);Mt(w.x,w.y,-L)}}}let xt=m+y;for(let yt=0;yt<Q;yt++){let _t=u?ot(b[yt],zt[yt],xt):b[yt];_?(A.copy(R.normals[0]).multiplyScalar(_t.x),v.copy(R.binormals[0]).multiplyScalar(_t.y),D.copy(x[0]).add(A).add(v),Mt(D.x,D.y,D.z)):Mt(_t.x,_t.y,0)}for(let yt=1;yt<=f;yt++)for(let _t=0;_t<Q;_t++){let L=u?ot(b[_t],zt[_t],xt):b[_t];_?(A.copy(R.normals[yt]).multiplyScalar(L.x),v.copy(R.binormals[yt]).multiplyScalar(L.y),D.copy(x[yt]).add(A).add(v),Mt(D.x,D.y,D.z)):Mt(L.x,L.y,h/f*yt)}for(let yt=g-1;yt>=0;yt--){let _t=yt/g,L=d*Math.cos(_t*Math.PI/2),At=m*Math.sin(_t*Math.PI/2)+y;for(let E=0,O=q.length;E<O;E++){let B=ot(q[E],at[E],At);Mt(B.x,B.y,h+L)}for(let E=0,O=F.length;E<O;E++){let B=F[E];wt=gt[E];for(let Y=0,H=B.length;Y<H;Y++){let w=ot(B[Y],wt[Y],At);_?Mt(w.x,w.y+x[f-1].y,x[f-1].x+L):Mt(w.x,w.y,h+L)}}}st(),Tt();function st(){let yt=s.length/3;if(u){let _t=0,L=Q*_t;for(let At=0;At<mt;At++){let E=J[At];Bt(E[2]+L,E[1]+L,E[0]+L)}_t=f+g*2,L=Q*_t;for(let At=0;At<mt;At++){let E=J[At];Bt(E[0]+L,E[1]+L,E[2]+L)}}else{for(let _t=0;_t<mt;_t++){let L=J[_t];Bt(L[2],L[1],L[0])}for(let _t=0;_t<mt;_t++){let L=J[_t];Bt(L[0]+Q*f,L[1]+Q*f,L[2]+Q*f)}}i.addGroup(yt,s.length/3-yt,0)}function Tt(){let yt=s.length/3,_t=0;Ht(q,_t),_t+=q.length;for(let L=0,At=F.length;L<At;L++){let E=F[L];Ht(E,_t),_t+=E.length}i.addGroup(yt,s.length/3-yt,1)}function Ht(yt,_t){let L=yt.length;for(;--L>=0;){let At=L,E=L-1;E<0&&(E=yt.length-1);for(let O=0,B=f+g*2;O<B;O++){let Y=Q*O,H=Q*(O+1),w=_t+At+Y,T=_t+E+Y,Z=_t+E+H,nt=_t+At+H;Kt(w,T,Z,nt)}}}function Mt(yt,_t,L){l.push(yt),l.push(_t),l.push(L)}function Bt(yt,_t,L){Wt(yt),Wt(_t),Wt(L);let At=s.length/3,E=S.generateTopUV(i,s,At-3,At-2,At-1);Rt(E[0]),Rt(E[1]),Rt(E[2])}function Kt(yt,_t,L,At){Wt(yt),Wt(_t),Wt(At),Wt(_t),Wt(L),Wt(At);let E=s.length/3,O=S.generateSideWallUV(i,s,E-6,E-3,E-2,E-1);Rt(O[0]),Rt(O[1]),Rt(O[3]),Rt(O[1]),Rt(O[2]),Rt(O[3])}function Wt(yt){s.push(l[yt*3+0]),s.push(l[yt*3+1]),s.push(l[yt*3+2])}function Rt(yt){r.push(yt.x),r.push(yt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ym(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new vh[s.type]().fromJSON(s)),new n(i,t.options)}},qm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],f=t[s*3+1];return[new Ut(r,o),new Ut(a,l),new Ut(c,f)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],f=t[i*3+1],h=t[i*3+2],u=t[s*3],d=t[s*3+1],m=t[s*3+2],y=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new Ut(o,1-l),new Ut(c,1-h),new Ut(u,1-m),new Ut(y,1-p)]:[new Ut(a,1-l),new Ut(f,1-h),new Ut(d,1-m),new Ut(g,1-p)]}};function Ym(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Zr=class n extends ol{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var We=class n extends Mn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,h=t/a,u=e/l,d=[],m=[],y=[],g=[];for(let p=0;p<f;p++){let S=p*u-o;for(let x=0;x<c;x++){let _=x*h-r;m.push(_,-S,0),y.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let x=S+c*p,_=S+c*(p+1),R=S+1+c*(p+1),v=S+1+c*p;d.push(x,_,v),d.push(_,R,v)}this.setIndex(d),this.setAttribute("position",new Te(m,3)),this.setAttribute("normal",new Te(y,3)),this.setAttribute("uv",new Te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var pn=class n extends Mn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,f=[],h=new z,u=new z,d=[],m=[],y=[],g=[];for(let p=0;p<=i;p++){let S=[],x=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){let v=R/e;h.x=-t*Math.cos(s+v*r)*Math.sin(o+x*a),h.y=t*Math.cos(o+x*a),h.z=t*Math.sin(s+v*r)*Math.sin(o+x*a),m.push(h.x,h.y,h.z),u.copy(h).normalize(),y.push(u.x,u.y,u.z),g.push(v+_,1-x),S.push(c++)}f.push(S)}for(let p=0;p<i;p++)for(let S=0;S<e;S++){let x=f[p][S+1],_=f[p][S],R=f[p+1][S],v=f[p+1][S+1];(p!==0||o>0)&&d.push(x,_,v),(p!==i-1||l<Math.PI)&&d.push(_,R,v)}this.setIndex(d),this.setAttribute("position",new Te(m,3)),this.setAttribute("normal",new Te(y,3)),this.setAttribute("uv",new Te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var oi=class n extends Mn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],f=new z,h=new z,u=new z;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let y=m/s*r,g=d/i*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(y),h.y=(t+e*Math.cos(g))*Math.sin(y),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),u.subVectors(h,f).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let y=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,S=(s+1)*d+m;o.push(y,g,S),o.push(g,p,S)}this.setIndex(o),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ps=class extends Yi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new oe(16777215),this.specular=new oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Xe=class extends Yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},al=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ll=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ya(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Zm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Hs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cl=class extends Hs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gh:r=t,a=2*e-i;break;case _h:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gh:o=t,l=2*i-e;break;case _h:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),y=m*m,g=y*m,p=-u*g+2*u*y-u*m,S=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,x=(-1-d)*g+(1.5+d)*y+.5*m,_=d*g-d*y;for(let R=0;R!==a;++R)r[R]=p*o[f+R]+S*o[c+R]+x*o[l+R]+_*o[h+R];return r}},hl=class extends Hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(i-e)/(s-e),h=1-f;for(let u=0;u!==a;++u)r[u]=o[c+u]*h+o[l+u]*f;return r}},fl=class extends Hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ya(e,this.TimeBufferType),this.values=Ya(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ya(t.times,Array),values:Ya(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Eo:e=this.InterpolantFactoryMethodDiscrete;break;case ja:e=this.InterpolantFactoryMethodLinear;break;case Za:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Za}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Zm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Za,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*i,u=h-i,d=h+i;for(let m=0;m!==i;++m){let y=e[h+m];if(y!==e[u+m]||y!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=ja;var ms=class extends mi{constructor(t,e,i){super(t,e,i)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Eo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends mi{};ul.prototype.ValueTypeName="color";var dl=class extends mi{};dl.prototype.ValueTypeName="number";var pl=class extends Hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)Wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},qo=class extends mi{InterpolantFactoryMethodLinear(t){return new pl(this.times,this.values,this.getValueSize(),t)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends mi{constructor(t,e,i){super(t,e,i)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Eo;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends mi{};ml.prototype.ValueTypeName="vector";var Th={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},gl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null}}},_d=new gl,Jr=class{constructor(t){this.manager=t!==void 0?t:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Jr.DEFAULT_MATERIAL_NAME="__DEFAULT";var _l=class extends Jr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Th.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Fr("img");function l(){f(),Th.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(h){f(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Yo=class extends Jr{constructor(t){super(t)}load(t,e,i,s){let r=new vn,o=new _l(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},$r=class extends hn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ws=class extends $r{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},dh=new Pe,xu=new z,yu=new z,xl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(xu),yu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yu),e.updateMatrixWorld(),dh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(dh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var vu=new Pe,Mo=new z,ph=new z,wh=class extends xl{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ut(4,2),this._viewportCount=6,this._viewports=[new Fe(2,1,1,1),new Fe(0,1,1,1),new Fe(3,1,1,1),new Fe(1,1,1,1),new Fe(3,0,1,1),new Fe(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Mo.setFromMatrixPosition(t.matrixWorld),i.position.copy(Mo),ph.copy(i.position),ph.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ph),i.updateMatrixWorld(),s.makeTranslation(-Mo.x,-Mo.y,-Mo.z),vu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vu)}},Xs=class extends $r{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new wh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Zo=class extends Do{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Eh=class extends xl{constructor(){super(new Zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends $r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Eh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var yl=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}};var $h="\\[\\]\\.:\\/",Jm=new RegExp("["+$h+"]","g"),Kh="[^"+$h+"]",$m="[^"+$h.replace("\\.","")+"]",Km=/((?:WC+[\/:])*)/.source.replace("WC",Kh),jm=/(WCOD+)?/.source.replace("WCOD",$m),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),t0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),e0=new RegExp("^"+Km+jm+Qm+t0+"$"),n0=["material","materials","bones","map"],Ah=class{constructor(t,e,i){let s=i||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jm,"")}static parseTrackName(t){let e=e0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);n0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Ah;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qx=new Float32Array(1);var Mu=new Pe,Ji=class{constructor(t,e,i=0,s=1/0){this.ray=new Po(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Mu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mu),this}intersectObject(t,e=!0,i=[]){return Ch(t,this,i,e),i.sort(bu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ch(t[s],this,i,e);return i.sort(bu),i}};function bu(n,t){return n.distance-t.distance}function Ch(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Ch(r[o],t,e,!0)}}function jh(n,t,e,i){let s=i0(i);switch(e){case Bh:return n*t;case kh:return n*t;case zh:return n*t*2;case Nl:return n*t/s.components*s.byteLength;case Fl:return n*t/s.components*s.byteLength;case Vh:return n*t*2/s.components*s.byteLength;case Bl:return n*t*2/s.components*s.byteLength;case Oh:return n*t*3/s.components*s.byteLength;case gi:return n*t*4/s.components*s.byteLength;case Ol:return n*t*4/s.components*s.byteLength;case Qo:case ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zl:case Gl:return Math.max(n,16)*Math.max(t,8)/4;case kl:case Vl:return Math.max(n,8)*Math.max(t,8)/2;case Hl:case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ia:case oc:case ac:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Gh:case lc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case cc:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i0(n){switch(n){case Li:case Uh:return{byteLength:1,components:1};case Kr:case Nh:case jr:return{byteLength:2,components:1};case Dl:case Ul:return{byteLength:2,components:4};case _s:case Ll:case wi:return{byteLength:4,components:1};case Fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function Vd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function h0(n){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let f=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,f);else{h.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<h.length;d++){let m=h[u],y=h[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++u,h[u]=y)}h.length=u+1;for(let d=0,m=h.length;d<m;d++){let y=h[d];n.bufferSubData(c,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var f0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u0=`#ifdef USE_ALPHAHASH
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
#endif`,d0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_0=`#ifdef USE_AOMAP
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
#endif`,x0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y0=`#ifdef USE_BATCHING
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
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T0=`#ifdef USE_IRIDESCENCE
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
#endif`,w0=`#ifdef USE_BUMPMAP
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,U0=`#define PI 3.141592653589793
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
} // validated`,N0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,F0=`vec3 transformedNormal = objectNormal;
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
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",G0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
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
}`,Q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n1=`uniform bool receiveShadow;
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
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,s1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l1=`PhysicalMaterial material;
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
#endif`,c1=`struct PhysicalMaterial {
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
}`,h1=`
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
#endif`,f1=`#if defined( RE_IndirectDiffuse )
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
#endif`,u1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v1=`#if defined( USE_POINTS_UV )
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
#endif`,M1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E1=`#ifdef USE_MORPHTARGETS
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
#endif`,A1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D1=`#ifdef USE_NORMALMAP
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
#endif`,U1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J1=`float getShadowMask() {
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
}`,$1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K1=`#ifdef USE_SKINNING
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
#endif`,j1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fg=`uniform sampler2D t2D;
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
}`,xg=`#define DISTANCE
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
}`,yg=`#define DISTANCE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,wg=`uniform vec3 diffuse;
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
}`,Eg=`#define LAMBERT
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
}`,Ag=`#define LAMBERT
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
}`,Cg=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Pg=`#define NORMAL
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
}`,Ig=`#define NORMAL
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
}`,Lg=`#define PHONG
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
}`,Dg=`#define PHONG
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
}`,Ug=`#define STANDARD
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
}`,Ng=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,Bg=`#define TOON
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
}`,Og=`uniform float size;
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
}`,kg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Gg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:f0,alphahash_pars_fragment:u0,alphamap_fragment:d0,alphamap_pars_fragment:p0,alphatest_fragment:m0,alphatest_pars_fragment:g0,aomap_fragment:_0,aomap_pars_fragment:x0,batching_pars_vertex:y0,batching_vertex:v0,begin_vertex:M0,beginnormal_vertex:b0,bsdfs:S0,iridescence_fragment:T0,bumpmap_pars_fragment:w0,clipping_planes_fragment:E0,clipping_planes_pars_fragment:A0,clipping_planes_pars_vertex:C0,clipping_planes_vertex:R0,color_fragment:P0,color_pars_fragment:I0,color_pars_vertex:L0,color_vertex:D0,common:U0,cube_uv_reflection_fragment:N0,defaultnormal_vertex:F0,displacementmap_pars_vertex:B0,displacementmap_vertex:O0,emissivemap_fragment:k0,emissivemap_pars_fragment:z0,colorspace_fragment:V0,colorspace_pars_fragment:G0,envmap_fragment:H0,envmap_common_pars_fragment:W0,envmap_pars_fragment:X0,envmap_pars_vertex:q0,envmap_physical_pars_fragment:i1,envmap_vertex:Y0,fog_vertex:Z0,fog_pars_vertex:J0,fog_fragment:$0,fog_pars_fragment:K0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:Q0,lights_lambert_fragment:t1,lights_lambert_pars_fragment:e1,lights_pars_begin:n1,lights_toon_fragment:s1,lights_toon_pars_fragment:r1,lights_phong_fragment:o1,lights_phong_pars_fragment:a1,lights_physical_fragment:l1,lights_physical_pars_fragment:c1,lights_fragment_begin:h1,lights_fragment_maps:f1,lights_fragment_end:u1,logdepthbuf_fragment:d1,logdepthbuf_pars_fragment:p1,logdepthbuf_pars_vertex:m1,logdepthbuf_vertex:g1,map_fragment:_1,map_pars_fragment:x1,map_particle_fragment:y1,map_particle_pars_fragment:v1,metalnessmap_fragment:M1,metalnessmap_pars_fragment:b1,morphinstance_vertex:S1,morphcolor_vertex:T1,morphnormal_vertex:w1,morphtarget_pars_vertex:E1,morphtarget_vertex:A1,normal_fragment_begin:C1,normal_fragment_maps:R1,normal_pars_fragment:P1,normal_pars_vertex:I1,normal_vertex:L1,normalmap_pars_fragment:D1,clearcoat_normal_fragment_begin:U1,clearcoat_normal_fragment_maps:N1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:B1,opaque_fragment:O1,packing:k1,premultiplied_alpha_fragment:z1,project_vertex:V1,dithering_fragment:G1,dithering_pars_fragment:H1,roughnessmap_fragment:W1,roughnessmap_pars_fragment:X1,shadowmap_pars_fragment:q1,shadowmap_pars_vertex:Y1,shadowmap_vertex:Z1,shadowmask_pars_fragment:J1,skinbase_vertex:$1,skinning_pars_vertex:K1,skinning_vertex:j1,skinnormal_vertex:Q1,specularmap_fragment:tg,specularmap_pars_fragment:eg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:sg,transmission_pars_fragment:rg,uv_pars_fragment:og,uv_pars_vertex:ag,uv_vertex:lg,worldpos_vertex:cg,background_vert:hg,background_frag:fg,backgroundCube_vert:ug,backgroundCube_frag:dg,cube_vert:pg,cube_frag:mg,depth_vert:gg,depth_frag:_g,distanceRGBA_vert:xg,distanceRGBA_frag:yg,equirect_vert:vg,equirect_frag:Mg,linedashed_vert:bg,linedashed_frag:Sg,meshbasic_vert:Tg,meshbasic_frag:wg,meshlambert_vert:Eg,meshlambert_frag:Ag,meshmatcap_vert:Cg,meshmatcap_frag:Rg,meshnormal_vert:Pg,meshnormal_frag:Ig,meshphong_vert:Lg,meshphong_frag:Dg,meshphysical_vert:Ug,meshphysical_frag:Ng,meshtoon_vert:Fg,meshtoon_frag:Bg,points_vert:Og,points_frag:kg,shadow_vert:zg,shadow_frag:Vg,sprite_vert:Gg,sprite_frag:Hg},Vt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Di={basic:{uniforms:Fn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Fn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new oe(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Fn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Fn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Fn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new oe(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Fn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Fn([Vt.points,Vt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Fn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Fn([Vt.common,Vt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Fn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Fn([Vt.sprite,Vt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:Fn([Vt.common,Vt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:Fn([Vt.lights,Vt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Di.physical={uniforms:Fn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var dc={r:0,b:0,g:0},js=new Nn,Wg=new Pe;function Xg(n,t,e,i,s,r,o){let a=new oe(0),l=r===!0?0:1,c,f,h=null,u=0,d=null;function m(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function y(x){let _=!1,R=m(x);R===null?p(a,l):R&&R.isColor&&(p(R,1),_=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,_){let R=m(_);R&&(R.isCubeTexture||R.mapping===Ko)?(f===void 0&&(f=new ue(new ds(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Ks(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(v,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),js.copy(_.backgroundRotation),js.x*=-1,js.y*=-1,js.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),f.material.uniforms.envMap.value=R,f.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(js)),f.material.toneMapped=Ae.getTransfer(R.colorSpace)!==Be,(h!==R||u!==R.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,h=R,u=R.version,d=n.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new ue(new We(2,2),new si({name:"BackgroundMaterial",uniforms:Ks(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ae.getTransfer(R.colorSpace)!==Be,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||u!==R.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=R,u=R.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,_){x.getRGB(dc,Zh(n)),i.buffers.color.setClear(dc.r,dc.g,dc.b,_,o)}function S(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:y,addToRenderList:g,dispose:S}}function qg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(b,F,$,J,q){let ot=!1,Q=h(J,$,F);r!==Q&&(r=Q,c(r.object)),ot=d(b,J,$,q),ot&&m(b,J,$,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(ot||o)&&(o=!1,_(b,F,$,J),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function f(b){return n.deleteVertexArray(b)}function h(b,F,$){let J=$.wireframe===!0,q=i[b.id];q===void 0&&(q={},i[b.id]=q);let ot=q[F.id];ot===void 0&&(ot={},q[F.id]=ot);let Q=ot[J];return Q===void 0&&(Q=u(l()),ot[J]=Q),Q}function u(b){let F=[],$=[],J=[];for(let q=0;q<e;q++)F[q]=0,$[q]=0,J[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:$,attributeDivisors:J,object:b,attributes:{},index:null}}function d(b,F,$,J){let q=r.attributes,ot=F.attributes,Q=0,mt=$.getAttributes();for(let et in mt)if(mt[et].location>=0){let gt=q[et],wt=ot[et];if(wt===void 0&&(et==="instanceMatrix"&&b.instanceMatrix&&(wt=b.instanceMatrix),et==="instanceColor"&&b.instanceColor&&(wt=b.instanceColor)),gt===void 0||gt.attribute!==wt||wt&&gt.data!==wt.data)return!0;Q++}return r.attributesNum!==Q||r.index!==J}function m(b,F,$,J){let q={},ot=F.attributes,Q=0,mt=$.getAttributes();for(let et in mt)if(mt[et].location>=0){let gt=ot[et];gt===void 0&&(et==="instanceMatrix"&&b.instanceMatrix&&(gt=b.instanceMatrix),et==="instanceColor"&&b.instanceColor&&(gt=b.instanceColor));let wt={};wt.attribute=gt,gt&&gt.data&&(wt.data=gt.data),q[et]=wt,Q++}r.attributes=q,r.attributesNum=Q,r.index=J}function y(){let b=r.newAttributes;for(let F=0,$=b.length;F<$;F++)b[F]=0}function g(b){p(b,0)}function p(b,F){let $=r.newAttributes,J=r.enabledAttributes,q=r.attributeDivisors;$[b]=1,J[b]===0&&(n.enableVertexAttribArray(b),J[b]=1),q[b]!==F&&(n.vertexAttribDivisor(b,F),q[b]=F)}function S(){let b=r.newAttributes,F=r.enabledAttributes;for(let $=0,J=F.length;$<J;$++)F[$]!==b[$]&&(n.disableVertexAttribArray($),F[$]=0)}function x(b,F,$,J,q,ot,Q){Q===!0?n.vertexAttribIPointer(b,F,$,q,ot):n.vertexAttribPointer(b,F,$,J,q,ot)}function _(b,F,$,J){y();let q=J.attributes,ot=$.getAttributes(),Q=F.defaultAttributeValues;for(let mt in ot){let et=ot[mt];if(et.location>=0){let at=q[mt];if(at===void 0&&(mt==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),mt==="instanceColor"&&b.instanceColor&&(at=b.instanceColor)),at!==void 0){let gt=at.normalized,wt=at.itemSize,zt=t.get(at);if(zt===void 0)continue;let xt=zt.buffer,st=zt.type,Tt=zt.bytesPerElement,Ht=st===n.INT||st===n.UNSIGNED_INT||at.gpuType===Ll;if(at.isInterleavedBufferAttribute){let Mt=at.data,Bt=Mt.stride,Kt=at.offset;if(Mt.isInstancedInterleavedBuffer){for(let Wt=0;Wt<et.locationSize;Wt++)p(et.location+Wt,Mt.meshPerAttribute);b.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Wt=0;Wt<et.locationSize;Wt++)g(et.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,xt);for(let Wt=0;Wt<et.locationSize;Wt++)x(et.location+Wt,wt/et.locationSize,st,gt,Bt*Tt,(Kt+wt/et.locationSize*Wt)*Tt,Ht)}else{if(at.isInstancedBufferAttribute){for(let Mt=0;Mt<et.locationSize;Mt++)p(et.location+Mt,at.meshPerAttribute);b.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Mt=0;Mt<et.locationSize;Mt++)g(et.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,xt);for(let Mt=0;Mt<et.locationSize;Mt++)x(et.location+Mt,wt/et.locationSize,st,gt,wt*Tt,wt/et.locationSize*Mt*Tt,Ht)}}else if(Q!==void 0){let gt=Q[mt];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(et.location,gt);break;case 3:n.vertexAttrib3fv(et.location,gt);break;case 4:n.vertexAttrib4fv(et.location,gt);break;default:n.vertexAttrib1fv(et.location,gt)}}}}S()}function R(){D();for(let b in i){let F=i[b];for(let $ in F){let J=F[$];for(let q in J)f(J[q].object),delete J[q];delete F[$]}delete i[b]}}function v(b){if(i[b.id]===void 0)return;let F=i[b.id];for(let $ in F){let J=F[$];for(let q in J)f(J[q].object),delete J[q];delete F[$]}delete i[b.id]}function A(b){for(let F in i){let $=i[F];if($[b.id]===void 0)continue;let J=$[b.id];for(let q in J)f(J[q].object),delete J[q];delete $[b.id]}}function D(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:v,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:g,disableUnusedAttributes:S}}function Yg(n,t,e){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),e.update(f,i,1)}function o(c,f,h){h!==0&&(n.drawArraysInstanced(i,c,f,h),e.update(f,i,h))}function a(c,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let d=0;for(let m=0;m<h;m++)d+=f[m];e.update(d,i,1)}function l(c,f,h,u){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],f[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,h);let m=0;for(let y=0;y<h;y++)m+=f[y]*u[y];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==gi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let D=A===jr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Li&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==wi&&!D)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,v=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:R,maxSamples:v}}function Jg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Hn,a=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){let m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?f(null):c();else{let S=r?0:i,x=S*4,_=p.clippingState||null;l.value=_,_=f(m,u,x,d);for(let R=0;R!==x;++R)_[R]=e[R];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,u,d,m){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let p=d+y*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,_=d;x!==y;++x,_+=4)o.copy(h[x]).applyMatrix4(S,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function $g(n){let t=new WeakMap;function e(o,a){return a===Rl?o.mapping=Ys:a===Pl&&(o.mapping=Zs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Rl||a===Pl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new zr(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var to=4,xd=[.125,.215,.35,.446,.526,.582],er=20,Qh=new Zo,yd=new oe,tf=null,ef=0,nf=0,sf=!1,tr=(1+Math.sqrt(5))/2,Qr=1/tr,vd=[new z(-tr,Qr,0),new z(tr,Qr,0),new z(-Qr,0,tr),new z(Qr,0,tr),new z(0,tr,-Qr),new z(0,tr,Qr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Kg=new z,gc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Kg}=r;tf=this._renderer.getRenderTarget(),ef=this._renderer.getActiveCubeFace(),nf=this._renderer.getActiveMipmapLevel(),sf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tf,ef,nf),this._renderer.xr.enabled=sf,t.scissorTest=!1,pc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ys||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tf=this._renderer.getRenderTarget(),ef=this._renderer.getActiveCubeFace(),nf=this._renderer.getActiveMipmapLevel(),sf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:jr,format:gi,colorSpace:Bs,depthBuffer:!1},s=Md(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Md(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jg(r)),this._blurMaterial=Qg(r,t,e)}return s}_compileMaterial(t){let e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,Qh)}_sceneToCubeUV(t,e,i,s,r){let l=new un(90,1,e,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(yd),h.toneMapping=Ki,h.autoClear=!1;let m=new dn({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),y=new ue(new ds,m),g=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(yd),g=!0);for(let S=0;S<6;S++){let x=S%3;x===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[S],r.y,r.z)):x===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[S]));let _=this._cubeSize;pc(s,x*_,S>2?_:0,_,_),h.setRenderTarget(s),g&&h.render(y,l),h.render(t,l)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ys||t.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;pc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Qh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vd[(s-r-1)%vd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new ue(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*er-1),y=r/m,g=isFinite(r)?1+Math.floor(f*y):er;g>er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${er}`);let p=[],S=0;for(let A=0;A<er;++A){let D=A/y,C=Math.exp(-D*D/2);p.push(C),A===0?S+=C:A<g&&(S+=2*C)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-i;let _=this._sizeLods[s],R=3*_*(s>x-to?s-x+to:0),v=4*(this._cubeSize-_);pc(e,R,v,3*_,2*_),l.setRenderTarget(e),l.render(h,Qh)}};function jg(n){let t=[],e=[],i=[],s=n,r=n-to+1+xd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-to?l=xd[o-n+to-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,m=6,y=3,g=2,p=1,S=new Float32Array(y*m*d),x=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let v=0;v<d;v++){let A=v%3*2/3-1,D=v>2?0:-1,C=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];S.set(C,y*m*v),x.set(u,g*m*v);let b=[v,v,v,v,v,v];_.set(b,p*m*v)}let R=new Mn;R.setAttribute("position",new yn(S,y)),R.setAttribute("uv",new yn(x,g)),R.setAttribute("faceIndex",new yn(_,p)),t.push(R),s>to&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Md(n,t,e){let i=new Pi(n,t,e);return i.texture.mapping=Ko,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function pc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Qg(n,t,e){let i=new Float32Array(er),s=new z(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pf(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function bd(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pf(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Sd(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function pf(){return`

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
	`}function t2(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Rl||l===Pl,f=l===Ys||l===Zs;if(c||f){let h=t.get(a),u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new gc(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new gc(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function e2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&xs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function n2(n,t,e,i){let s={},r=new WeakMap;function o(h){let u=h.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(h){let u=h.attributes;for(let d in u)t.update(u[d],n.ARRAY_BUFFER)}function c(h){let u=[],d=h.index,m=h.attributes.position,y=0;if(d!==null){let S=d.array;y=d.version;for(let x=0,_=S.length;x<_;x+=3){let R=S[x+0],v=S[x+1],A=S[x+2];u.push(R,v,v,A,A,R)}}else if(m!==void 0){let S=m.array;y=m.version;for(let x=0,_=S.length/3-1;x<_;x+=3){let R=x+0,v=x+1,A=x+2;u.push(R,v,v,A,A,R)}}else return;let g=new(Yh(u)?Lo:Io)(u,1);g.version=y;let p=r.get(h);p&&t.remove(p),r.set(h,g)}function f(h){let u=r.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function i2(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*o,m),e.update(d,i,m))}function f(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function h(u,d,m,y){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,y,0,m);let p=0;for(let S=0;S<m;S++)p+=d[S]*y[S];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function s2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function r2(n,t,e){let i=new WeakMap,s=new Fe;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(a);if(u===void 0||u.count!==h){let C=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],x=0;d===!0&&(x=1),m===!0&&(x=2),y===!0&&(x=3);let _=a.attributes.position.count*x,R=1;_>t.maxTextureSize&&(R=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let v=new Float32Array(_*R*4*h),A=new Ro(v,_,R,h);A.type=wi,A.needsUpdate=!0;let D=x*4;for(let b=0;b<h;b++){let F=g[b],$=p[b],J=S[b],q=_*R*4*b;for(let ot=0;ot<F.count;ot++){let Q=ot*D;d===!0&&(s.fromBufferAttribute(F,ot),v[q+Q+0]=s.x,v[q+Q+1]=s.y,v[q+Q+2]=s.z,v[q+Q+3]=0),m===!0&&(s.fromBufferAttribute($,ot),v[q+Q+4]=s.x,v[q+Q+5]=s.y,v[q+Q+6]=s.z,v[q+Q+7]=0),y===!0&&(s.fromBufferAttribute(J,ot),v[q+Q+8]=s.x,v[q+Q+9]=s.y,v[q+Q+10]=s.z,v[q+Q+11]=J.itemSize===4?s.w:1)}}u={count:h,texture:A,size:new Ut(_,R)},i.set(a,u),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function o2(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,f=l.geometry,h=t.get(l,f);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Gd=new vn,Td=new Fo(1,1),Hd=new Ro,Wd=new el,Xd=new Uo,wd=[],Ed=[],Ad=new Float32Array(16),Cd=new Float32Array(9),Rd=new Float32Array(4);function no(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=wd[s];if(r===void 0&&(r=new Float32Array(s),wd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function gn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function xc(n,t){let e=Ed[t];e===void 0&&(e=new Int32Array(t),Ed[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function a2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function l2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2fv(this.addr,t),gn(e,t)}}function c2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;n.uniform3fv(this.addr,t),gn(e,t)}}function h2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4fv(this.addr,t),gn(e,t)}}function f2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;Rd.set(i),n.uniformMatrix2fv(this.addr,!1,Rd),gn(e,i)}}function u2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;Cd.set(i),n.uniformMatrix3fv(this.addr,!1,Cd),gn(e,i)}}function d2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;Ad.set(i),n.uniformMatrix4fv(this.addr,!1,Ad),gn(e,i)}}function p2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function m2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2iv(this.addr,t),gn(e,t)}}function g2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3iv(this.addr,t),gn(e,t)}}function _2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4iv(this.addr,t),gn(e,t)}}function x2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function y2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2uiv(this.addr,t),gn(e,t)}}function v2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3uiv(this.addr,t),gn(e,t)}}function M2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4uiv(this.addr,t),gn(e,t)}}function b2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Td.compareFunction=Hh,r=Td):r=Gd,e.setTexture2D(t||r,s)}function S2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Wd,s)}function T2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Xd,s)}function w2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Hd,s)}function E2(n){switch(n){case 5126:return a2;case 35664:return l2;case 35665:return c2;case 35666:return h2;case 35674:return f2;case 35675:return u2;case 35676:return d2;case 5124:case 35670:return p2;case 35667:case 35671:return m2;case 35668:case 35672:return g2;case 35669:case 35673:return _2;case 5125:return x2;case 36294:return y2;case 36295:return v2;case 36296:return M2;case 35678:case 36198:case 36298:case 36306:case 35682:return b2;case 35679:case 36299:case 36307:return S2;case 35680:case 36300:case 36308:case 36293:return T2;case 36289:case 36303:case 36311:case 36292:return w2}}function A2(n,t){n.uniform1fv(this.addr,t)}function C2(n,t){let e=no(t,this.size,2);n.uniform2fv(this.addr,e)}function R2(n,t){let e=no(t,this.size,3);n.uniform3fv(this.addr,e)}function P2(n,t){let e=no(t,this.size,4);n.uniform4fv(this.addr,e)}function I2(n,t){let e=no(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function L2(n,t){let e=no(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function D2(n,t){let e=no(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function U2(n,t){n.uniform1iv(this.addr,t)}function N2(n,t){n.uniform2iv(this.addr,t)}function F2(n,t){n.uniform3iv(this.addr,t)}function B2(n,t){n.uniform4iv(this.addr,t)}function O2(n,t){n.uniform1uiv(this.addr,t)}function k2(n,t){n.uniform2uiv(this.addr,t)}function z2(n,t){n.uniform3uiv(this.addr,t)}function V2(n,t){n.uniform4uiv(this.addr,t)}function G2(n,t,e){let i=this.cache,s=t.length,r=xc(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Gd,r[o])}function H2(n,t,e){let i=this.cache,s=t.length,r=xc(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Wd,r[o])}function W2(n,t,e){let i=this.cache,s=t.length,r=xc(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Xd,r[o])}function X2(n,t,e){let i=this.cache,s=t.length,r=xc(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hd,r[o])}function q2(n){switch(n){case 5126:return A2;case 35664:return C2;case 35665:return R2;case 35666:return P2;case 35674:return I2;case 35675:return L2;case 35676:return D2;case 5124:case 35670:return U2;case 35667:case 35671:return N2;case 35668:case 35672:return F2;case 35669:case 35673:return B2;case 5125:return O2;case 36294:return k2;case 36295:return z2;case 36296:return V2;case 35678:case 36198:case 36298:case 36306:case 35682:return G2;case 35679:case 36299:case 36307:return H2;case 35680:case 36300:case 36308:case 36293:return W2;case 36289:case 36303:case 36311:case 36292:return X2}}var of=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=E2(e.type)}},af=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=q2(e.type)}},lf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},rf=/(\w+)(\])?(\[|\.)?/g;function Pd(n,t){n.seq.push(t),n.map[t.id]=t}function Y2(n,t,e){let i=n.name,s=i.length;for(rf.lastIndex=0;;){let r=rf.exec(i),o=rf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pd(e,c===void 0?new of(a,n,t):new af(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new lf(a),Pd(e,h)),e=h}}}var eo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Y2(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Id(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Z2=37297,J2=0;function $2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Ld=new fe;function K2(n){Ae._getMatrix(Ld,Ae.workingColorSpace,n);let t=`mat3( ${Ld.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(n)){case Ao:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Dd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+$2(n.getShaderSource(t),o)}else return s}function j2(n,t){let e=K2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Q2(n,t){let e;switch(t){case Wu:e="Linear";break;case Xu:e="Reinhard";break;case qu:e="Cineon";break;case Yu:e="ACESFilmic";break;case Ju:e="AgX";break;case $u:e="Neutral";break;case Zu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mc=new z;function t_(){Ae.getLuminanceCoefficients(mc);let n=mc.x.toFixed(4),t=mc.y.toFixed(4),e=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function n_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function i_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function sa(n){return n!==""}function Ud(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s_=/^[ \t]*#include +<([\w\d./]+)>/gm;function cf(n){return n.replace(s_,o_)}var r_=new Map;function o_(n,t){let e=me[t];if(e===void 0){let i=r_.get(t);if(i!==void 0)e=me[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return cf(e)}var a_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(n){return n.replace(a_,l_)}function l_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function c_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ph?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===vl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ii&&(t="SHADOWMAP_TYPE_VSM"),t}function h_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ys:case Zs:t="ENVMAP_TYPE_CUBE";break;case Ko:t="ENVMAP_TYPE_CUBE_UV";break}return t}function f_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Zs&&(t="ENVMAP_MODE_REFRACTION"),t}function u_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case $o:t="ENVMAP_BLENDING_MULTIPLY";break;case Cl:t="ENVMAP_BLENDING_MIX";break;case Hu:t="ENVMAP_BLENDING_ADD";break}return t}function d_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function p_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=c_(e),c=h_(e),f=f_(e),h=u_(e),u=d_(e),d=e_(e),m=n_(r),y=s.createProgram(),g,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(sa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(sa).join(`
`),p.length>0&&(p+=`
`)):(g=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),p=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?me.tonemapping_pars_fragment:"",e.toneMapping!==Ki?Q2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,j2("linearToOutputTexel",e.outputColorSpace),t_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sa).join(`
`)),o=cf(o),o=Ud(o,e),o=Nd(o,e),a=cf(a),a=Ud(a,e),a=Nd(a,e),o=Fd(o),a=Fd(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=S+g+o,_=S+p+a,R=Id(s,s.VERTEX_SHADER,x),v=Id(s,s.FRAGMENT_SHADER,_);s.attachShader(y,R),s.attachShader(y,v),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(F){if(n.debug.checkShaderErrors){let $=s.getProgramInfoLog(y).trim(),J=s.getShaderInfoLog(R).trim(),q=s.getShaderInfoLog(v).trim(),ot=!0,Q=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(ot=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,R,v);else{let mt=Dd(s,R,"vertex"),et=Dd(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+$+`
`+mt+`
`+et)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(J===""||q==="")&&(Q=!1);Q&&(F.diagnostics={runnable:ot,programLog:$,vertexShader:{log:J,prefix:g},fragmentShader:{log:q,prefix:p}})}s.deleteShader(R),s.deleteShader(v),D=new eo(s,y),C=i_(s,y)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let C;this.getAttributes=function(){return C===void 0&&A(this),C};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,Z2)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J2++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=v,this}var m_=0,hf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ff(t),e.set(t,i)),i}},ff=class{constructor(t){this.id=m_++,this.code=t,this.usedTimes=0}};function g_(n,t,e,i,s,r,o){let a=new Or,l=new hf,c=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(C){return c.add(C),C===0?"uv":`uv${C}`}function g(C,b,F,$,J){let q=$.fog,ot=J.geometry,Q=C.isMeshStandardMaterial?$.environment:null,mt=(C.isMeshStandardMaterial?e:t).get(C.envMap||Q),et=mt&&mt.mapping===Ko?mt.image.height:null,at=m[C.type];C.precision!==null&&(d=s.getMaxPrecision(C.precision),d!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",d,"instead."));let gt=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,wt=gt!==void 0?gt.length:0,zt=0;ot.morphAttributes.position!==void 0&&(zt=1),ot.morphAttributes.normal!==void 0&&(zt=2),ot.morphAttributes.color!==void 0&&(zt=3);let xt,st,Tt,Ht;if(at){let bt=Di[at];xt=bt.vertexShader,st=bt.fragmentShader}else xt=C.vertexShader,st=C.fragmentShader,l.update(C),Tt=l.getVertexShaderID(C),Ht=l.getFragmentShaderID(C);let Mt=n.getRenderTarget(),Bt=n.state.buffers.depth.getReversed(),Kt=J.isInstancedMesh===!0,Wt=J.isBatchedMesh===!0,Rt=!!C.map,yt=!!C.matcap,_t=!!mt,L=!!C.aoMap,At=!!C.lightMap,E=!!C.bumpMap,O=!!C.normalMap,B=!!C.displacementMap,Y=!!C.emissiveMap,H=!!C.metalnessMap,w=!!C.roughnessMap,T=C.anisotropy>0,Z=C.clearcoat>0,nt=C.dispersion>0,M=C.iridescence>0,U=C.sheen>0,W=C.transmission>0,N=T&&!!C.anisotropyMap,G=Z&&!!C.clearcoatMap,it=Z&&!!C.clearcoatNormalMap,X=Z&&!!C.clearcoatRoughnessMap,rt=M&&!!C.iridescenceMap,dt=M&&!!C.iridescenceThicknessMap,Et=U&&!!C.sheenColorMap,vt=U&&!!C.sheenRoughnessMap,It=!!C.specularMap,kt=!!C.specularColorMap,Jt=!!C.specularIntensityMap,V=W&&!!C.transmissionMap,St=W&&!!C.thicknessMap,ht=!!C.gradientMap,P=!!C.alphaMap,k=C.alphaTest>0,K=!!C.alphaHash,lt=!!C.extensions,ct=Ki;C.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(ct=n.toneMapping);let Xt={shaderID:at,shaderType:C.type,shaderName:C.name,vertexShader:xt,fragmentShader:st,defines:C.defines,customVertexShaderID:Tt,customFragmentShaderID:Ht,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:d,batching:Wt,batchingColor:Wt&&J._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&J.instanceColor!==null,instancingMorph:Kt&&J.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Mt===null?n.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Bs,alphaToCoverage:!!C.alphaToCoverage,map:Rt,matcap:yt,envMap:_t,envMapMode:_t&&mt.mapping,envMapCubeUVHeight:et,aoMap:L,lightMap:At,bumpMap:E,normalMap:O,displacementMap:u&&B,emissiveMap:Y,normalMapObjectSpace:O&&C.normalMapType===td,normalMapTangentSpace:O&&C.normalMapType===fc,metalnessMap:H,roughnessMap:w,anisotropy:T,anisotropyMap:N,clearcoat:Z,clearcoatMap:G,clearcoatNormalMap:it,clearcoatRoughnessMap:X,dispersion:nt,iridescence:M,iridescenceMap:rt,iridescenceThicknessMap:dt,sheen:U,sheenColorMap:Et,sheenRoughnessMap:vt,specularMap:It,specularColorMap:kt,specularIntensityMap:Jt,transmission:W,transmissionMap:V,thicknessMap:St,gradientMap:ht,opaque:C.transparent===!1&&C.blending===Us&&C.alphaToCoverage===!1,alphaMap:P,alphaTest:k,alphaHash:K,combine:C.combine,mapUv:Rt&&y(C.map.channel),aoMapUv:L&&y(C.aoMap.channel),lightMapUv:At&&y(C.lightMap.channel),bumpMapUv:E&&y(C.bumpMap.channel),normalMapUv:O&&y(C.normalMap.channel),displacementMapUv:B&&y(C.displacementMap.channel),emissiveMapUv:Y&&y(C.emissiveMap.channel),metalnessMapUv:H&&y(C.metalnessMap.channel),roughnessMapUv:w&&y(C.roughnessMap.channel),anisotropyMapUv:N&&y(C.anisotropyMap.channel),clearcoatMapUv:G&&y(C.clearcoatMap.channel),clearcoatNormalMapUv:it&&y(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&y(C.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&y(C.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&y(C.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&y(C.sheenColorMap.channel),sheenRoughnessMapUv:vt&&y(C.sheenRoughnessMap.channel),specularMapUv:It&&y(C.specularMap.channel),specularColorMapUv:kt&&y(C.specularColorMap.channel),specularIntensityMapUv:Jt&&y(C.specularIntensityMap.channel),transmissionMapUv:V&&y(C.transmissionMap.channel),thicknessMapUv:St&&y(C.thicknessMap.channel),alphaMapUv:P&&y(C.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(O||T),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!ot.attributes.uv&&(Rt||P),fog:!!q,useFog:C.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Bt,skinning:J.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:zt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:C.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:Rt&&C.map.isVideoTexture===!0&&Ae.getTransfer(C.map.colorSpace)===Be,decodeVideoTextureEmissive:Y&&C.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(C.emissiveMap.colorSpace)===Be,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Ye,flipSided:C.side===bn,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:lt&&C.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&C.extensions.multiDraw===!0||Wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return Xt.vertexUv1s=c.has(1),Xt.vertexUv2s=c.has(2),Xt.vertexUv3s=c.has(3),c.clear(),Xt}function p(C){let b=[];if(C.shaderID?b.push(C.shaderID):(b.push(C.customVertexShaderID),b.push(C.customFragmentShaderID)),C.defines!==void 0)for(let F in C.defines)b.push(F),b.push(C.defines[F]);return C.isRawShaderMaterial===!1&&(S(b,C),x(b,C),b.push(n.outputColorSpace)),b.push(C.customProgramCacheKey),b.join()}function S(C,b){C.push(b.precision),C.push(b.outputColorSpace),C.push(b.envMapMode),C.push(b.envMapCubeUVHeight),C.push(b.mapUv),C.push(b.alphaMapUv),C.push(b.lightMapUv),C.push(b.aoMapUv),C.push(b.bumpMapUv),C.push(b.normalMapUv),C.push(b.displacementMapUv),C.push(b.emissiveMapUv),C.push(b.metalnessMapUv),C.push(b.roughnessMapUv),C.push(b.anisotropyMapUv),C.push(b.clearcoatMapUv),C.push(b.clearcoatNormalMapUv),C.push(b.clearcoatRoughnessMapUv),C.push(b.iridescenceMapUv),C.push(b.iridescenceThicknessMapUv),C.push(b.sheenColorMapUv),C.push(b.sheenRoughnessMapUv),C.push(b.specularMapUv),C.push(b.specularColorMapUv),C.push(b.specularIntensityMapUv),C.push(b.transmissionMapUv),C.push(b.thicknessMapUv),C.push(b.combine),C.push(b.fogExp2),C.push(b.sizeAttenuation),C.push(b.morphTargetsCount),C.push(b.morphAttributeCount),C.push(b.numDirLights),C.push(b.numPointLights),C.push(b.numSpotLights),C.push(b.numSpotLightMaps),C.push(b.numHemiLights),C.push(b.numRectAreaLights),C.push(b.numDirLightShadows),C.push(b.numPointLightShadows),C.push(b.numSpotLightShadows),C.push(b.numSpotLightShadowsWithMaps),C.push(b.numLightProbes),C.push(b.shadowMapType),C.push(b.toneMapping),C.push(b.numClippingPlanes),C.push(b.numClipIntersection),C.push(b.depthPacking)}function x(C,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),C.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),C.push(a.mask)}function _(C){let b=m[C.type],F;if(b){let $=Di[b];F=dd.clone($.uniforms)}else F=C.uniforms;return F}function R(C,b){let F;for(let $=0,J=f.length;$<J;$++){let q=f[$];if(q.cacheKey===b){F=q,++F.usedTimes;break}}return F===void 0&&(F=new p_(n,b,C,r),f.push(F)),F}function v(C){if(--C.usedTimes===0){let b=f.indexOf(C);f[b]=f[f.length-1],f.pop(),C.destroy()}}function A(C){l.remove(C)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:v,releaseShaderCache:A,programs:f,dispose:D}}function __(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function x_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Od(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function kd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,u,d,m,y,g){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:u,material:d,groupOrder:m,renderOrder:h.renderOrder,z:y,group:g},n[t]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=y,p.group=g),t++,p}function a(h,u,d,m,y,g){let p=o(h,u,d,m,y,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(h,u,d,m,y,g){let p=o(h,u,d,m,y,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,u){e.length>1&&e.sort(h||x_),i.length>1&&i.sort(u||Od),s.length>1&&s.sort(u||Od)}function f(){for(let h=t,u=n.length;h<u;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function y_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new kd,n.set(i,[o])):s>=r.length?(o=new kd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function v_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new oe};break;case"SpotLight":e={position:new z,direction:new z,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function M_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var b_=0;function S_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function T_(n){let t=new v_,e=M_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new Pe,o=new Pe;function a(c){let f=0,h=0,u=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let d=0,m=0,y=0,g=0,p=0,S=0,x=0,_=0,R=0,v=0,A=0;c.sort(S_);for(let C=0,b=c.length;C<b;C++){let F=c[C],$=F.color,J=F.intensity,q=F.distance,ot=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)f+=$.r*J,h+=$.g*J,u+=$.b*J;else if(F.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(F.sh.coefficients[Q],J);A++}else if(F.isDirectionalLight){let Q=t.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let mt=F.shadow,et=e.get(F);et.shadowIntensity=mt.intensity,et.shadowBias=mt.bias,et.shadowNormalBias=mt.normalBias,et.shadowRadius=mt.radius,et.shadowMapSize=mt.mapSize,i.directionalShadow[d]=et,i.directionalShadowMap[d]=ot,i.directionalShadowMatrix[d]=F.shadow.matrix,S++}i.directional[d]=Q,d++}else if(F.isSpotLight){let Q=t.get(F);Q.position.setFromMatrixPosition(F.matrixWorld),Q.color.copy($).multiplyScalar(J),Q.distance=q,Q.coneCos=Math.cos(F.angle),Q.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Q.decay=F.decay,i.spot[y]=Q;let mt=F.shadow;if(F.map&&(i.spotLightMap[R]=F.map,R++,mt.updateMatrices(F),F.castShadow&&v++),i.spotLightMatrix[y]=mt.matrix,F.castShadow){let et=e.get(F);et.shadowIntensity=mt.intensity,et.shadowBias=mt.bias,et.shadowNormalBias=mt.normalBias,et.shadowRadius=mt.radius,et.shadowMapSize=mt.mapSize,i.spotShadow[y]=et,i.spotShadowMap[y]=ot,_++}y++}else if(F.isRectAreaLight){let Q=t.get(F);Q.color.copy($).multiplyScalar(J),Q.halfWidth.set(F.width*.5,0,0),Q.halfHeight.set(0,F.height*.5,0),i.rectArea[g]=Q,g++}else if(F.isPointLight){let Q=t.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),Q.distance=F.distance,Q.decay=F.decay,F.castShadow){let mt=F.shadow,et=e.get(F);et.shadowIntensity=mt.intensity,et.shadowBias=mt.bias,et.shadowNormalBias=mt.normalBias,et.shadowRadius=mt.radius,et.shadowMapSize=mt.mapSize,et.shadowCameraNear=mt.camera.near,et.shadowCameraFar=mt.camera.far,i.pointShadow[m]=et,i.pointShadowMap[m]=ot,i.pointShadowMatrix[m]=F.shadow.matrix,x++}i.point[m]=Q,m++}else if(F.isHemisphereLight){let Q=t.get(F);Q.skyColor.copy(F.color).multiplyScalar(J),Q.groundColor.copy(F.groundColor).multiplyScalar(J),i.hemi[p]=Q,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_FLOAT_1,i.rectAreaLTC2=Vt.LTC_FLOAT_2):(i.rectAreaLTC1=Vt.LTC_HALF_1,i.rectAreaLTC2=Vt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let D=i.hash;(D.directionalLength!==d||D.pointLength!==m||D.spotLength!==y||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==S||D.numPointShadows!==x||D.numSpotShadows!==_||D.numSpotMaps!==R||D.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=_+R-v,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=A,D.directionalLength=d,D.pointLength=m,D.spotLength=y,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=S,D.numPointShadows=x,D.numSpotShadows=_,D.numSpotMaps=R,D.numLightProbes=A,i.version=b_++)}function l(c,f){let h=0,u=0,d=0,m=0,y=0,g=f.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let x=c[p];if(x.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(x.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){let _=i.hemi[y];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:i}}function zd(n){let t=new T_(n),e=[],i=[];function s(f){c.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function o(f){i.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function w_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new zd(n),t.set(s,[a])):r>=o.length?(a=new zd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var E_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A_=`uniform sampler2D shadow_pass;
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
}`;function C_(n,t,e){let i=new Wr,s=new Ut,r=new Ut,o=new Fe,a=new al({depthPacking:Qu}),l=new ll,c={},f=e.maxTextureSize,h={[Xi]:bn,[bn]:Xi,[Ye]:Ye},u=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:E_,fragmentShader:A_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Mn;m.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ue(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ph;let p=this.type;this.render=function(v,A,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;let C=n.getRenderTarget(),b=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),$=n.state;$.setBlending($i),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let J=p!==Ii&&this.type===Ii,q=p===Ii&&this.type!==Ii;for(let ot=0,Q=v.length;ot<Q;ot++){let mt=v[ot],et=mt.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",mt,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);let at=et.getFrameExtents();if(s.multiply(at),r.copy(et.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/at.x),s.x=r.x*at.x,et.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/at.y),s.y=r.y*at.y,et.mapSize.y=r.y)),et.map===null||J===!0||q===!0){let wt=this.type!==Ii?{minFilter:$n,magFilter:$n}:{};et.map!==null&&et.map.dispose(),et.map=new Pi(s.x,s.y,wt),et.map.texture.name=mt.name+".shadowMap",et.camera.updateProjectionMatrix()}n.setRenderTarget(et.map),n.clear();let gt=et.getViewportCount();for(let wt=0;wt<gt;wt++){let zt=et.getViewport(wt);o.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),$.viewport(o),et.updateMatrices(mt,wt),i=et.getFrustum(),_(A,D,et.camera,mt,this.type)}et.isPointLightShadow!==!0&&this.type===Ii&&S(et,D),et.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(C,b,F)};function S(v,A){let D=t.update(y);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Pi(s.x,s.y)),u.uniforms.shadow_pass.value=v.map.texture,u.uniforms.resolution.value=v.mapSize,u.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(A,null,D,u,y,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(A,null,D,d,y,null)}function x(v,A,D,C){let b=null,F=D.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(F!==void 0)b=F;else if(b=D.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let $=b.uuid,J=A.uuid,q=c[$];q===void 0&&(q={},c[$]=q);let ot=q[J];ot===void 0&&(ot=b.clone(),q[J]=ot,A.addEventListener("dispose",R)),b=ot}if(b.visible=A.visible,b.wireframe=A.wireframe,C===Ii?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:h[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let $=n.properties.get(b);$.light=D}return b}function _(v,A,D,C,b){if(v.visible===!1)return;if(v.layers.test(A.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&b===Ii)&&(!v.frustumCulled||i.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,v.matrixWorld);let J=t.update(v),q=v.material;if(Array.isArray(q)){let ot=J.groups;for(let Q=0,mt=ot.length;Q<mt;Q++){let et=ot[Q],at=q[et.materialIndex];if(at&&at.visible){let gt=x(v,at,C,b);v.onBeforeShadow(n,v,A,D,J,gt,et),n.renderBufferDirect(D,null,J,gt,v,et),v.onAfterShadow(n,v,A,D,J,gt,et)}}}else if(q.visible){let ot=x(v,q,C,b);v.onBeforeShadow(n,v,A,D,J,ot,null),n.renderBufferDirect(D,null,J,ot,v,null),v.onAfterShadow(n,v,A,D,J,ot,null)}}let $=v.children;for(let J=0,q=$.length;J<q;J++)_($[J],A,D,C,b)}function R(v){v.target.removeEventListener("dispose",R);for(let D in c){let C=c[D],b=v.target.uuid;b in C&&(C[b].dispose(),delete C[b])}}}var R_={[Ml]:bl,[Sl]:El,[Tl]:Al,[Ns]:wl,[bl]:Ml,[El]:Sl,[Al]:Tl,[wl]:Ns};function P_(n,t){function e(){let V=!1,St=new Fe,ht=null,P=new Fe(0,0,0,0);return{setMask:function(k){ht!==k&&!V&&(n.colorMask(k,k,k,k),ht=k)},setLocked:function(k){V=k},setClear:function(k,K,lt,ct,Xt){Xt===!0&&(k*=ct,K*=ct,lt*=ct),St.set(k,K,lt,ct),P.equals(St)===!1&&(n.clearColor(k,K,lt,ct),P.copy(St))},reset:function(){V=!1,ht=null,P.set(-1,0,0,0)}}}function i(){let V=!1,St=!1,ht=null,P=null,k=null;return{setReversed:function(K){if(St!==K){let lt=t.get("EXT_clip_control");St?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT);let ct=k;k=null,this.setClear(ct)}St=K},getReversed:function(){return St},setTest:function(K){K?Mt(n.DEPTH_TEST):Bt(n.DEPTH_TEST)},setMask:function(K){ht!==K&&!V&&(n.depthMask(K),ht=K)},setFunc:function(K){if(St&&(K=R_[K]),P!==K){switch(K){case Ml:n.depthFunc(n.NEVER);break;case bl:n.depthFunc(n.ALWAYS);break;case Sl:n.depthFunc(n.LESS);break;case Ns:n.depthFunc(n.LEQUAL);break;case Tl:n.depthFunc(n.EQUAL);break;case wl:n.depthFunc(n.GEQUAL);break;case El:n.depthFunc(n.GREATER);break;case Al:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}P=K}},setLocked:function(K){V=K},setClear:function(K){k!==K&&(St&&(K=1-K),n.clearDepth(K),k=K)},reset:function(){V=!1,ht=null,P=null,k=null,St=!1}}}function s(){let V=!1,St=null,ht=null,P=null,k=null,K=null,lt=null,ct=null,Xt=null;return{setTest:function(bt){V||(bt?Mt(n.STENCIL_TEST):Bt(n.STENCIL_TEST))},setMask:function(bt){St!==bt&&!V&&(n.stencilMask(bt),St=bt)},setFunc:function(bt,Qt,$t){(ht!==bt||P!==Qt||k!==$t)&&(n.stencilFunc(bt,Qt,$t),ht=bt,P=Qt,k=$t)},setOp:function(bt,Qt,$t){(K!==bt||lt!==Qt||ct!==$t)&&(n.stencilOp(bt,Qt,$t),K=bt,lt=Qt,ct=$t)},setLocked:function(bt){V=bt},setClear:function(bt){Xt!==bt&&(n.clearStencil(bt),Xt=bt)},reset:function(){V=!1,St=null,ht=null,P=null,k=null,K=null,lt=null,ct=null,Xt=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,f={},h={},u=new WeakMap,d=[],m=null,y=!1,g=null,p=null,S=null,x=null,_=null,R=null,v=null,A=new oe(0,0,0),D=0,C=!1,b=null,F=null,$=null,J=null,q=null,ot=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,mt=0,et=n.getParameter(n.VERSION);et.indexOf("WebGL")!==-1?(mt=parseFloat(/^WebGL (\d)/.exec(et)[1]),Q=mt>=1):et.indexOf("OpenGL ES")!==-1&&(mt=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),Q=mt>=2);let at=null,gt={},wt=n.getParameter(n.SCISSOR_BOX),zt=n.getParameter(n.VIEWPORT),xt=new Fe().fromArray(wt),st=new Fe().fromArray(zt);function Tt(V,St,ht,P){let k=new Uint8Array(4),K=n.createTexture();n.bindTexture(V,K),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let lt=0;lt<ht;lt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(St,0,n.RGBA,1,1,P,0,n.RGBA,n.UNSIGNED_BYTE,k):n.texImage2D(St+lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,k);return K}let Ht={};Ht[n.TEXTURE_2D]=Tt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ht[n.TEXTURE_CUBE_MAP]=Tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[n.TEXTURE_2D_ARRAY]=Tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ht[n.TEXTURE_3D]=Tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(n.DEPTH_TEST),o.setFunc(Ns),E(!1),O(Rh),Mt(n.CULL_FACE),L($i);function Mt(V){f[V]!==!0&&(n.enable(V),f[V]=!0)}function Bt(V){f[V]!==!1&&(n.disable(V),f[V]=!1)}function Kt(V,St){return h[V]!==St?(n.bindFramebuffer(V,St),h[V]=St,V===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=St),V===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=St),!0):!1}function Wt(V,St){let ht=d,P=!1;if(V){ht=u.get(St),ht===void 0&&(ht=[],u.set(St,ht));let k=V.textures;if(ht.length!==k.length||ht[0]!==n.COLOR_ATTACHMENT0){for(let K=0,lt=k.length;K<lt;K++)ht[K]=n.COLOR_ATTACHMENT0+K;ht.length=k.length,P=!0}}else ht[0]!==n.BACK&&(ht[0]=n.BACK,P=!0);P&&n.drawBuffers(ht)}function Rt(V){return m!==V?(n.useProgram(V),m=V,!0):!1}let yt={[fs]:n.FUNC_ADD,[Eu]:n.FUNC_SUBTRACT,[Au]:n.FUNC_REVERSE_SUBTRACT};yt[Cu]=n.MIN,yt[Ru]=n.MAX;let _t={[Pu]:n.ZERO,[Iu]:n.ONE,[Lu]:n.SRC_COLOR,[Ja]:n.SRC_ALPHA,[Ou]:n.SRC_ALPHA_SATURATE,[Fu]:n.DST_COLOR,[Uu]:n.DST_ALPHA,[Du]:n.ONE_MINUS_SRC_COLOR,[$a]:n.ONE_MINUS_SRC_ALPHA,[Bu]:n.ONE_MINUS_DST_COLOR,[Nu]:n.ONE_MINUS_DST_ALPHA,[ku]:n.CONSTANT_COLOR,[zu]:n.ONE_MINUS_CONSTANT_COLOR,[Vu]:n.CONSTANT_ALPHA,[Gu]:n.ONE_MINUS_CONSTANT_ALPHA};function L(V,St,ht,P,k,K,lt,ct,Xt,bt){if(V===$i){y===!0&&(Bt(n.BLEND),y=!1);return}if(y===!1&&(Mt(n.BLEND),y=!0),V!==wu){if(V!==g||bt!==C){if((p!==fs||_!==fs)&&(n.blendEquation(n.FUNC_ADD),p=fs,_=fs),bt)switch(V){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jo:n.blendFunc(n.ONE,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}S=null,x=null,R=null,v=null,A.set(0,0,0),D=0,g=V,C=bt}return}k=k||St,K=K||ht,lt=lt||P,(St!==p||k!==_)&&(n.blendEquationSeparate(yt[St],yt[k]),p=St,_=k),(ht!==S||P!==x||K!==R||lt!==v)&&(n.blendFuncSeparate(_t[ht],_t[P],_t[K],_t[lt]),S=ht,x=P,R=K,v=lt),(ct.equals(A)===!1||Xt!==D)&&(n.blendColor(ct.r,ct.g,ct.b,Xt),A.copy(ct),D=Xt),g=V,C=!1}function At(V,St){V.side===Ye?Bt(n.CULL_FACE):Mt(n.CULL_FACE);let ht=V.side===bn;St&&(ht=!ht),E(ht),V.blending===Us&&V.transparent===!1?L($i):L(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let P=V.stencilWrite;a.setTest(P),P&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Y(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):Bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function E(V){b!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),b=V)}function O(V){V!==Su?(Mt(n.CULL_FACE),V!==F&&(V===Rh?n.cullFace(n.BACK):V===Tu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Bt(n.CULL_FACE),F=V}function B(V){V!==$&&(Q&&n.lineWidth(V),$=V)}function Y(V,St,ht){V?(Mt(n.POLYGON_OFFSET_FILL),(J!==St||q!==ht)&&(n.polygonOffset(St,ht),J=St,q=ht)):Bt(n.POLYGON_OFFSET_FILL)}function H(V){V?Mt(n.SCISSOR_TEST):Bt(n.SCISSOR_TEST)}function w(V){V===void 0&&(V=n.TEXTURE0+ot-1),at!==V&&(n.activeTexture(V),at=V)}function T(V,St,ht){ht===void 0&&(at===null?ht=n.TEXTURE0+ot-1:ht=at);let P=gt[ht];P===void 0&&(P={type:void 0,texture:void 0},gt[ht]=P),(P.type!==V||P.texture!==St)&&(at!==ht&&(n.activeTexture(ht),at=ht),n.bindTexture(V,St||Ht[V]),P.type=V,P.texture=St)}function Z(){let V=gt[at];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function nt(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function M(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function U(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function W(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function N(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function it(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rt(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function dt(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Et(V){xt.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),xt.copy(V))}function vt(V){st.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),st.copy(V))}function It(V,St){let ht=c.get(St);ht===void 0&&(ht=new WeakMap,c.set(St,ht));let P=ht.get(V);P===void 0&&(P=n.getUniformBlockIndex(St,V.name),ht.set(V,P))}function kt(V,St){let P=c.get(St).get(V);l.get(St)!==P&&(n.uniformBlockBinding(St,P,V.__bindingPointIndex),l.set(St,P))}function Jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},at=null,gt={},h={},u=new WeakMap,d=[],m=null,y=!1,g=null,p=null,S=null,x=null,_=null,R=null,v=null,A=new oe(0,0,0),D=0,C=!1,b=null,F=null,$=null,J=null,q=null,xt.set(0,0,n.canvas.width,n.canvas.height),st.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:Bt,bindFramebuffer:Kt,drawBuffers:Wt,useProgram:Rt,setBlending:L,setMaterial:At,setFlipSided:E,setCullFace:O,setLineWidth:B,setPolygonOffset:Y,setScissorTest:H,activeTexture:w,bindTexture:T,unbindTexture:Z,compressedTexImage2D:nt,compressedTexImage3D:M,texImage2D:rt,texImage3D:dt,updateUBOMapping:It,uniformBlockBinding:kt,texStorage2D:it,texStorage3D:X,texSubImage2D:U,texSubImage3D:W,compressedTexSubImage2D:N,compressedTexSubImage3D:G,scissor:Et,viewport:vt,reset:Jt}}function I_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,f=new WeakMap,h,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,T){return d?new OffscreenCanvas(w,T):Fr("canvas")}function y(w,T,Z){let nt=1,M=H(w);if((M.width>Z||M.height>Z)&&(nt=Z/Math.max(M.width,M.height)),nt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let U=Math.floor(nt*M.width),W=Math.floor(nt*M.height);h===void 0&&(h=m(U,W));let N=T?m(U,W):h;return N.width=U,N.height=W,N.getContext("2d").drawImage(w,0,0,U,W),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+U+"x"+W+")."),N}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),w;return w}function g(w){return w.generateMipmaps}function p(w){n.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(w,T,Z,nt,M=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let U=T;if(T===n.RED&&(Z===n.FLOAT&&(U=n.R32F),Z===n.HALF_FLOAT&&(U=n.R16F),Z===n.UNSIGNED_BYTE&&(U=n.R8)),T===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(U=n.R8UI),Z===n.UNSIGNED_SHORT&&(U=n.R16UI),Z===n.UNSIGNED_INT&&(U=n.R32UI),Z===n.BYTE&&(U=n.R8I),Z===n.SHORT&&(U=n.R16I),Z===n.INT&&(U=n.R32I)),T===n.RG&&(Z===n.FLOAT&&(U=n.RG32F),Z===n.HALF_FLOAT&&(U=n.RG16F),Z===n.UNSIGNED_BYTE&&(U=n.RG8)),T===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(U=n.RG8UI),Z===n.UNSIGNED_SHORT&&(U=n.RG16UI),Z===n.UNSIGNED_INT&&(U=n.RG32UI),Z===n.BYTE&&(U=n.RG8I),Z===n.SHORT&&(U=n.RG16I),Z===n.INT&&(U=n.RG32I)),T===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(U=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(U=n.RGB16UI),Z===n.UNSIGNED_INT&&(U=n.RGB32UI),Z===n.BYTE&&(U=n.RGB8I),Z===n.SHORT&&(U=n.RGB16I),Z===n.INT&&(U=n.RGB32I)),T===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(U=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(U=n.RGBA16UI),Z===n.UNSIGNED_INT&&(U=n.RGBA32UI),Z===n.BYTE&&(U=n.RGBA8I),Z===n.SHORT&&(U=n.RGBA16I),Z===n.INT&&(U=n.RGBA32I)),T===n.RGB&&Z===n.UNSIGNED_INT_5_9_9_9_REV&&(U=n.RGB9_E5),T===n.RGBA){let W=M?Ao:Ae.getTransfer(nt);Z===n.FLOAT&&(U=n.RGBA32F),Z===n.HALF_FLOAT&&(U=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(U=W===Be?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(U=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(U=n.RGB5_A1)}return(U===n.R16F||U===n.R32F||U===n.RG16F||U===n.RG32F||U===n.RGBA16F||U===n.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function _(w,T){let Z;return w?T===null||T===_s||T===Js?Z=n.DEPTH24_STENCIL8:T===wi?Z=n.DEPTH32F_STENCIL8:T===Kr&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===_s||T===Js?Z=n.DEPTH_COMPONENT24:T===wi?Z=n.DEPTH_COMPONENT32F:T===Kr&&(Z=n.DEPTH_COMPONENT16),Z}function R(w,T){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==$n&&w.minFilter!==ii?Math.log2(Math.max(T.width,T.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?T.mipmaps.length:1}function v(w){let T=w.target;T.removeEventListener("dispose",v),D(T),T.isVideoTexture&&f.delete(T)}function A(w){let T=w.target;T.removeEventListener("dispose",A),b(T)}function D(w){let T=i.get(w);if(T.__webglInit===void 0)return;let Z=w.source,nt=u.get(Z);if(nt){let M=nt[T.__cacheKey];M.usedTimes--,M.usedTimes===0&&C(w),Object.keys(nt).length===0&&u.delete(Z)}i.remove(w)}function C(w){let T=i.get(w);n.deleteTexture(T.__webglTexture);let Z=w.source,nt=u.get(Z);delete nt[T.__cacheKey],o.memory.textures--}function b(w){let T=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let M=0;M<T.__webglFramebuffer[nt].length;M++)n.deleteFramebuffer(T.__webglFramebuffer[nt][M]);else n.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)n.deleteFramebuffer(T.__webglFramebuffer[nt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Z=w.textures;for(let nt=0,M=Z.length;nt<M;nt++){let U=i.get(Z[nt]);U.__webglTexture&&(n.deleteTexture(U.__webglTexture),o.memory.textures--),i.remove(Z[nt])}i.remove(w)}let F=0;function $(){F=0}function J(){let w=F;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),F+=1,w}function q(w){let T=[];return T.push(w.wrapS),T.push(w.wrapT),T.push(w.wrapR||0),T.push(w.magFilter),T.push(w.minFilter),T.push(w.anisotropy),T.push(w.internalFormat),T.push(w.format),T.push(w.type),T.push(w.generateMipmaps),T.push(w.premultiplyAlpha),T.push(w.flipY),T.push(w.unpackAlignment),T.push(w.colorSpace),T.join()}function ot(w,T){let Z=i.get(w);if(w.isVideoTexture&&B(w),w.isRenderTargetTexture===!1&&w.version>0&&Z.__version!==w.version){let nt=w.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(Z,w,T);return}}e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+T)}function Q(w,T){let Z=i.get(w);if(w.version>0&&Z.__version!==w.version){st(Z,w,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+T)}function mt(w,T){let Z=i.get(w);if(w.version>0&&Z.__version!==w.version){st(Z,w,T);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+T)}function et(w,T){let Z=i.get(w);if(w.version>0&&Z.__version!==w.version){Tt(Z,w,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+T)}let at={[Si]:n.REPEAT,[hs]:n.CLAMP_TO_EDGE,[Ka]:n.MIRRORED_REPEAT},gt={[$n]:n.NEAREST,[Ku]:n.NEAREST_MIPMAP_NEAREST,[jo]:n.NEAREST_MIPMAP_LINEAR,[ii]:n.LINEAR,[Il]:n.LINEAR_MIPMAP_NEAREST,[Ti]:n.LINEAR_MIPMAP_LINEAR},wt={[ed]:n.NEVER,[ad]:n.ALWAYS,[nd]:n.LESS,[Hh]:n.LEQUAL,[id]:n.EQUAL,[od]:n.GEQUAL,[sd]:n.GREATER,[rd]:n.NOTEQUAL};function zt(w,T){if(T.type===wi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ii||T.magFilter===Il||T.magFilter===jo||T.magFilter===Ti||T.minFilter===ii||T.minFilter===Il||T.minFilter===jo||T.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,at[T.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,at[T.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,at[T.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,gt[T.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,gt[T.minFilter]),T.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,wt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$n||T.minFilter!==jo&&T.minFilter!==Ti||T.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function xt(w,T){let Z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,T.addEventListener("dispose",v));let nt=T.source,M=u.get(nt);M===void 0&&(M={},u.set(nt,M));let U=q(T);if(U!==w.__cacheKey){M[U]===void 0&&(M[U]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),M[U].usedTimes++;let W=M[w.__cacheKey];W!==void 0&&(M[w.__cacheKey].usedTimes--,W.usedTimes===0&&C(T)),w.__cacheKey=U,w.__webglTexture=M[U].texture}return Z}function st(w,T,Z){let nt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(nt=n.TEXTURE_3D);let M=xt(w,T),U=T.source;e.bindTexture(nt,w.__webglTexture,n.TEXTURE0+Z);let W=i.get(U);if(U.version!==W.__version||M===!0){e.activeTexture(n.TEXTURE0+Z);let N=Ae.getPrimaries(Ae.workingColorSpace),G=T.colorSpace===ji?null:Ae.getPrimaries(T.colorSpace),it=T.colorSpace===ji||N===G?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let X=y(T.image,!1,s.maxTextureSize);X=Y(T,X);let rt=r.convert(T.format,T.colorSpace),dt=r.convert(T.type),Et=x(T.internalFormat,rt,dt,T.colorSpace,T.isVideoTexture);zt(nt,T);let vt,It=T.mipmaps,kt=T.isVideoTexture!==!0,Jt=W.__version===void 0||M===!0,V=U.dataReady,St=R(T,X);if(T.isDepthTexture)Et=_(T.format===Fs,T.type),Jt&&(kt?e.texStorage2D(n.TEXTURE_2D,1,Et,X.width,X.height):e.texImage2D(n.TEXTURE_2D,0,Et,X.width,X.height,0,rt,dt,null));else if(T.isDataTexture)if(It.length>0){kt&&Jt&&e.texStorage2D(n.TEXTURE_2D,St,Et,It[0].width,It[0].height);for(let ht=0,P=It.length;ht<P;ht++)vt=It[ht],kt?V&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,vt.width,vt.height,rt,dt,vt.data):e.texImage2D(n.TEXTURE_2D,ht,Et,vt.width,vt.height,0,rt,dt,vt.data);T.generateMipmaps=!1}else kt?(Jt&&e.texStorage2D(n.TEXTURE_2D,St,Et,X.width,X.height),V&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,X.width,X.height,rt,dt,X.data)):e.texImage2D(n.TEXTURE_2D,0,Et,X.width,X.height,0,rt,dt,X.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){kt&&Jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Et,It[0].width,It[0].height,X.depth);for(let ht=0,P=It.length;ht<P;ht++)if(vt=It[ht],T.format!==gi)if(rt!==null)if(kt){if(V)if(T.layerUpdates.size>0){let k=jh(vt.width,vt.height,T.format,T.type);for(let K of T.layerUpdates){let lt=vt.data.subarray(K*k/vt.data.BYTES_PER_ELEMENT,(K+1)*k/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,K,vt.width,vt.height,1,rt,lt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,vt.width,vt.height,X.depth,rt,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ht,Et,vt.width,vt.height,X.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?V&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,vt.width,vt.height,X.depth,rt,dt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ht,Et,vt.width,vt.height,X.depth,0,rt,dt,vt.data)}else{kt&&Jt&&e.texStorage2D(n.TEXTURE_2D,St,Et,It[0].width,It[0].height);for(let ht=0,P=It.length;ht<P;ht++)vt=It[ht],T.format!==gi?rt!==null?kt?V&&e.compressedTexSubImage2D(n.TEXTURE_2D,ht,0,0,vt.width,vt.height,rt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,ht,Et,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?V&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,vt.width,vt.height,rt,dt,vt.data):e.texImage2D(n.TEXTURE_2D,ht,Et,vt.width,vt.height,0,rt,dt,vt.data)}else if(T.isDataArrayTexture)if(kt){if(Jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Et,X.width,X.height,X.depth),V)if(T.layerUpdates.size>0){let ht=jh(X.width,X.height,T.format,T.type);for(let P of T.layerUpdates){let k=X.data.subarray(P*ht/X.data.BYTES_PER_ELEMENT,(P+1)*ht/X.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,P,X.width,X.height,1,rt,dt,k)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,rt,dt,X.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Et,X.width,X.height,X.depth,0,rt,dt,X.data);else if(T.isData3DTexture)kt?(Jt&&e.texStorage3D(n.TEXTURE_3D,St,Et,X.width,X.height,X.depth),V&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,rt,dt,X.data)):e.texImage3D(n.TEXTURE_3D,0,Et,X.width,X.height,X.depth,0,rt,dt,X.data);else if(T.isFramebufferTexture){if(Jt)if(kt)e.texStorage2D(n.TEXTURE_2D,St,Et,X.width,X.height);else{let ht=X.width,P=X.height;for(let k=0;k<St;k++)e.texImage2D(n.TEXTURE_2D,k,Et,ht,P,0,rt,dt,null),ht>>=1,P>>=1}}else if(It.length>0){if(kt&&Jt){let ht=H(It[0]);e.texStorage2D(n.TEXTURE_2D,St,Et,ht.width,ht.height)}for(let ht=0,P=It.length;ht<P;ht++)vt=It[ht],kt?V&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,rt,dt,vt):e.texImage2D(n.TEXTURE_2D,ht,Et,rt,dt,vt);T.generateMipmaps=!1}else if(kt){if(Jt){let ht=H(X);e.texStorage2D(n.TEXTURE_2D,St,Et,ht.width,ht.height)}V&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,rt,dt,X)}else e.texImage2D(n.TEXTURE_2D,0,Et,rt,dt,X);g(T)&&p(nt),W.__version=U.version,T.onUpdate&&T.onUpdate(T)}w.__version=T.version}function Tt(w,T,Z){if(T.image.length!==6)return;let nt=xt(w,T),M=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+Z);let U=i.get(M);if(M.version!==U.__version||nt===!0){e.activeTexture(n.TEXTURE0+Z);let W=Ae.getPrimaries(Ae.workingColorSpace),N=T.colorSpace===ji?null:Ae.getPrimaries(T.colorSpace),G=T.colorSpace===ji||W===N?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let it=T.isCompressedTexture||T.image[0].isCompressedTexture,X=T.image[0]&&T.image[0].isDataTexture,rt=[];for(let P=0;P<6;P++)!it&&!X?rt[P]=y(T.image[P],!0,s.maxCubemapSize):rt[P]=X?T.image[P].image:T.image[P],rt[P]=Y(T,rt[P]);let dt=rt[0],Et=r.convert(T.format,T.colorSpace),vt=r.convert(T.type),It=x(T.internalFormat,Et,vt,T.colorSpace),kt=T.isVideoTexture!==!0,Jt=U.__version===void 0||nt===!0,V=M.dataReady,St=R(T,dt);zt(n.TEXTURE_CUBE_MAP,T);let ht;if(it){kt&&Jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,It,dt.width,dt.height);for(let P=0;P<6;P++){ht=rt[P].mipmaps;for(let k=0;k<ht.length;k++){let K=ht[k];T.format!==gi?Et!==null?kt?V&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,k,0,0,K.width,K.height,Et,K.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,k,It,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,k,0,0,K.width,K.height,Et,vt,K.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,k,It,K.width,K.height,0,Et,vt,K.data)}}}else{if(ht=T.mipmaps,kt&&Jt){ht.length>0&&St++;let P=H(rt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,It,P.width,P.height)}for(let P=0;P<6;P++)if(X){kt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,0,0,rt[P].width,rt[P].height,Et,vt,rt[P].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,It,rt[P].width,rt[P].height,0,Et,vt,rt[P].data);for(let k=0;k<ht.length;k++){let lt=ht[k].image[P].image;kt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,k+1,0,0,lt.width,lt.height,Et,vt,lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,k+1,It,lt.width,lt.height,0,Et,vt,lt.data)}}else{kt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,0,0,Et,vt,rt[P]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,It,Et,vt,rt[P]);for(let k=0;k<ht.length;k++){let K=ht[k];kt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,k+1,0,0,Et,vt,K.image[P]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,k+1,It,Et,vt,K.image[P])}}}g(T)&&p(n.TEXTURE_CUBE_MAP),U.__version=M.version,T.onUpdate&&T.onUpdate(T)}w.__version=T.version}function Ht(w,T,Z,nt,M,U){let W=r.convert(Z.format,Z.colorSpace),N=r.convert(Z.type),G=x(Z.internalFormat,W,N,Z.colorSpace),it=i.get(T),X=i.get(Z);if(X.__renderTarget=T,!it.__hasExternalTextures){let rt=Math.max(1,T.width>>U),dt=Math.max(1,T.height>>U);M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY?e.texImage3D(M,U,G,rt,dt,T.depth,0,W,N,null):e.texImage2D(M,U,G,rt,dt,0,W,N,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),O(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,M,X.__webglTexture,0,E(T)):(M===n.TEXTURE_2D||M>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,M,X.__webglTexture,U),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(w,T,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,w),T.depthBuffer){let nt=T.depthTexture,M=nt&&nt.isDepthTexture?nt.type:null,U=_(T.stencilBuffer,M),W=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,N=E(T);O(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,N,U,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,N,U,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,U,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,w)}else{let nt=T.textures;for(let M=0;M<nt.length;M++){let U=nt[M],W=r.convert(U.format,U.colorSpace),N=r.convert(U.type),G=x(U.internalFormat,W,N,U.colorSpace),it=E(T);Z&&O(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,it,G,T.width,T.height):O(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it,G,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,G,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(w,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=i.get(T.depthTexture);nt.__renderTarget=T,(!nt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ot(T.depthTexture,0);let M=nt.__webglTexture,U=E(T);if(T.depthTexture.format===Ds)O(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,M,0,U):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,M,0);else if(T.depthTexture.format===Fs)O(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,M,0,U):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,M,0);else throw new Error("Unknown depthTexture format")}function Kt(w){let T=i.get(w),Z=w.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==w.depthTexture){let nt=w.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),nt){let M=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,nt.removeEventListener("dispose",M)};nt.addEventListener("dispose",M),T.__depthDisposeCallback=M}T.__boundDepthTexture=nt}if(w.depthTexture&&!T.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Bt(T.__webglFramebuffer,w)}else if(Z){T.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[nt]),T.__webglDepthbuffer[nt]===void 0)T.__webglDepthbuffer[nt]=n.createRenderbuffer(),Mt(T.__webglDepthbuffer[nt],w,!1);else{let M=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=T.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,U),n.framebufferRenderbuffer(n.FRAMEBUFFER,M,n.RENDERBUFFER,U)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Mt(T.__webglDepthbuffer,w,!1);else{let nt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,M=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,M),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,M)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(w,T,Z){let nt=i.get(w);T!==void 0&&Ht(nt.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Kt(w)}function Rt(w){let T=w.texture,Z=i.get(w),nt=i.get(T);w.addEventListener("dispose",A);let M=w.textures,U=w.isWebGLCubeRenderTarget===!0,W=M.length>1;if(W||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=T.version,o.memory.textures++),U){Z.__webglFramebuffer=[];for(let N=0;N<6;N++)if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer[N]=[];for(let G=0;G<T.mipmaps.length;G++)Z.__webglFramebuffer[N][G]=n.createFramebuffer()}else Z.__webglFramebuffer[N]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let N=0;N<T.mipmaps.length;N++)Z.__webglFramebuffer[N]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(W)for(let N=0,G=M.length;N<G;N++){let it=i.get(M[N]);it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&O(w)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let N=0;N<M.length;N++){let G=M[N];Z.__webglColorRenderbuffer[N]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[N]);let it=r.convert(G.format,G.colorSpace),X=r.convert(G.type),rt=x(G.internalFormat,it,X,G.colorSpace,w.isXRRenderTarget===!0),dt=E(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,rt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.RENDERBUFFER,Z.__webglColorRenderbuffer[N])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),Mt(Z.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(U){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),zt(n.TEXTURE_CUBE_MAP,T);for(let N=0;N<6;N++)if(T.mipmaps&&T.mipmaps.length>0)for(let G=0;G<T.mipmaps.length;G++)Ht(Z.__webglFramebuffer[N][G],w,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+N,G);else Ht(Z.__webglFramebuffer[N],w,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);g(T)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(W){for(let N=0,G=M.length;N<G;N++){let it=M[N],X=i.get(it);e.bindTexture(n.TEXTURE_2D,X.__webglTexture),zt(n.TEXTURE_2D,it),Ht(Z.__webglFramebuffer,w,it,n.COLOR_ATTACHMENT0+N,n.TEXTURE_2D,0),g(it)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let N=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(N=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,nt.__webglTexture),zt(N,T),T.mipmaps&&T.mipmaps.length>0)for(let G=0;G<T.mipmaps.length;G++)Ht(Z.__webglFramebuffer[G],w,T,n.COLOR_ATTACHMENT0,N,G);else Ht(Z.__webglFramebuffer,w,T,n.COLOR_ATTACHMENT0,N,0);g(T)&&p(N),e.unbindTexture()}w.depthBuffer&&Kt(w)}function yt(w){let T=w.textures;for(let Z=0,nt=T.length;Z<nt;Z++){let M=T[Z];if(g(M)){let U=S(w),W=i.get(M).__webglTexture;e.bindTexture(U,W),p(U),e.unbindTexture()}}}let _t=[],L=[];function At(w){if(w.samples>0){if(O(w)===!1){let T=w.textures,Z=w.width,nt=w.height,M=n.COLOR_BUFFER_BIT,U=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=i.get(w),N=T.length>1;if(N)for(let G=0;G<T.length;G++)e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,W.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let G=0;G<T.length;G++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(M|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(M|=n.STENCIL_BUFFER_BIT)),N){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,W.__webglColorRenderbuffer[G]);let it=i.get(T[G]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,Z,nt,0,0,Z,nt,M,n.NEAREST),l===!0&&(_t.length=0,L.length=0,_t.push(n.COLOR_ATTACHMENT0+G),w.depthBuffer&&w.resolveDepthBuffer===!1&&(_t.push(U),L.push(U),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),N)for(let G=0;G<T.length;G++){e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,W.__webglColorRenderbuffer[G]);let it=i.get(T[G]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,W.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let T=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function E(w){return Math.min(s.maxSamples,w.samples)}function O(w){let T=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function B(w){let T=o.render.frame;f.get(w)!==T&&(f.set(w,T),w.update())}function Y(w,T){let Z=w.colorSpace,nt=w.format,M=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||Z!==Bs&&Z!==ji&&(Ae.getTransfer(Z)===Be?(nt!==gi||M!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),T}function H(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=$,this.setTexture2D=ot,this.setTexture2DArray=Q,this.setTexture3D=mt,this.setTextureCube=et,this.rebindTextures=Wt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=yt,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=Ht,this.useMultisampledRTT=O}function L_(n,t){function e(i,s=ji){let r,o=Ae.getTransfer(s);if(i===Li)return n.UNSIGNED_BYTE;if(i===Dl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ul)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uh)return n.BYTE;if(i===Nh)return n.SHORT;if(i===Kr)return n.UNSIGNED_SHORT;if(i===Ll)return n.INT;if(i===_s)return n.UNSIGNED_INT;if(i===wi)return n.FLOAT;if(i===jr)return n.HALF_FLOAT;if(i===Bh)return n.ALPHA;if(i===Oh)return n.RGB;if(i===gi)return n.RGBA;if(i===kh)return n.LUMINANCE;if(i===zh)return n.LUMINANCE_ALPHA;if(i===Ds)return n.DEPTH_COMPONENT;if(i===Fs)return n.DEPTH_STENCIL;if(i===Nl)return n.RED;if(i===Fl)return n.RED_INTEGER;if(i===Vh)return n.RG;if(i===Bl)return n.RG_INTEGER;if(i===Ol)return n.RGBA_INTEGER;if(i===Qo||i===ta||i===ea||i===na)if(o===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kl||i===zl||i===Vl||i===Gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hl||i===Wl||i===Xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hl||i===Wl)return o===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ql||i===Yl||i===Zl||i===Jl||i===$l||i===Kl||i===jl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ql)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$l)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ql)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ec)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ic)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ia||i===oc||i===ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ia)return o===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gh||i===lc||i===cc||i===hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ia)return r.COMPRESSED_RED_RGTC1_EXT;if(i===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var D_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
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

}`,uf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new si({vertexShader:D_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new We(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},df=class extends qi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,m=null,y=new uf,g=e.getContextAttributes(),p=null,S=null,x=[],_=[],R=new Ut,v=null,A=new un;A.viewport=new Fe;let D=new un;D.viewport=new Fe;let C=[A,D],b=new yl,F=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let Tt=x[st];return Tt===void 0&&(Tt=new Vr,x[st]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(st){let Tt=x[st];return Tt===void 0&&(Tt=new Vr,x[st]=Tt),Tt.getGripSpace()},this.getHand=function(st){let Tt=x[st];return Tt===void 0&&(Tt=new Vr,x[st]=Tt),Tt.getHandSpace()};function J(st){let Tt=_.indexOf(st.inputSource);if(Tt===-1)return;let Ht=x[Tt];Ht!==void 0&&(Ht.update(st.inputSource,st.frame,c||o),Ht.dispatchEvent({type:st.type,data:st.inputSource}))}function q(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ot);for(let st=0;st<x.length;st++){let Tt=_[st];Tt!==null&&(_[st]=null,x[st].disconnect(Tt))}F=null,$=null,y.reset(),t.setRenderTarget(p),d=null,u=null,h=null,s=null,S=null,xt.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ot),g.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ht=null,Mt=null,Bt=null;g.depth&&(Bt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ht=g.stencil?Fs:Ds,Mt=g.stencil?Js:_s);let Kt={colorFormat:e.RGBA8,depthFormat:Bt,scaleFactor:r};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(Kt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Pi(u.textureWidth,u.textureHeight,{format:gi,type:Li,depthTexture:new Fo(u.textureWidth,u.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,Ht),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Ht={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Pi(d.framebufferWidth,d.framebufferHeight,{format:gi,type:Li,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ot(st){for(let Tt=0;Tt<st.removed.length;Tt++){let Ht=st.removed[Tt],Mt=_.indexOf(Ht);Mt>=0&&(_[Mt]=null,x[Mt].disconnect(Ht))}for(let Tt=0;Tt<st.added.length;Tt++){let Ht=st.added[Tt],Mt=_.indexOf(Ht);if(Mt===-1){for(let Kt=0;Kt<x.length;Kt++)if(Kt>=_.length){_.push(Ht),Mt=Kt;break}else if(_[Kt]===null){_[Kt]=Ht,Mt=Kt;break}if(Mt===-1)break}let Bt=x[Mt];Bt&&Bt.connect(Ht)}}let Q=new z,mt=new z;function et(st,Tt,Ht){Q.setFromMatrixPosition(Tt.matrixWorld),mt.setFromMatrixPosition(Ht.matrixWorld);let Mt=Q.distanceTo(mt),Bt=Tt.projectionMatrix.elements,Kt=Ht.projectionMatrix.elements,Wt=Bt[14]/(Bt[10]-1),Rt=Bt[14]/(Bt[10]+1),yt=(Bt[9]+1)/Bt[5],_t=(Bt[9]-1)/Bt[5],L=(Bt[8]-1)/Bt[0],At=(Kt[8]+1)/Kt[0],E=Wt*L,O=Wt*At,B=Mt/(-L+At),Y=B*-L;if(Tt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(Y),st.translateZ(B),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),Bt[10]===-1)st.projectionMatrix.copy(Tt.projectionMatrix),st.projectionMatrixInverse.copy(Tt.projectionMatrixInverse);else{let H=Wt+B,w=Rt+B,T=E-Y,Z=O+(Mt-Y),nt=yt*Rt/w*H,M=_t*Rt/w*H;st.projectionMatrix.makePerspective(T,Z,nt,M,H,w),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function at(st,Tt){Tt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(Tt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let Tt=st.near,Ht=st.far;y.texture!==null&&(y.depthNear>0&&(Tt=y.depthNear),y.depthFar>0&&(Ht=y.depthFar)),b.near=D.near=A.near=Tt,b.far=D.far=A.far=Ht,(F!==b.near||$!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),F=b.near,$=b.far),A.layers.mask=st.layers.mask|2,D.layers.mask=st.layers.mask|4,b.layers.mask=A.layers.mask|D.layers.mask;let Mt=st.parent,Bt=b.cameras;at(b,Mt);for(let Kt=0;Kt<Bt.length;Kt++)at(Bt[Kt],Mt);Bt.length===2?et(b,A,D):b.projectionMatrix.copy(A.projectionMatrix),gt(st,b,Mt)};function gt(st,Tt,Ht){Ht===null?st.matrix.copy(Tt.matrixWorld):(st.matrix.copy(Ht.matrixWorld),st.matrix.invert(),st.matrix.multiply(Tt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(Tt.projectionMatrix),st.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Nr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(st){l=st,u!==null&&(u.fixedFoveation=st),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=st)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let wt=null;function zt(st,Tt){if(f=Tt.getViewerPose(c||o),m=Tt,f!==null){let Ht=f.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Mt=!1;Ht.length!==b.cameras.length&&(b.cameras.length=0,Mt=!0);for(let Wt=0;Wt<Ht.length;Wt++){let Rt=Ht[Wt],yt=null;if(d!==null)yt=d.getViewport(Rt);else{let L=h.getViewSubImage(u,Rt);yt=L.viewport,Wt===0&&(t.setRenderTargetTextures(S,L.colorTexture,u.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(S))}let _t=C[Wt];_t===void 0&&(_t=new un,_t.layers.enable(Wt),_t.viewport=new Fe,C[Wt]=_t),_t.matrix.fromArray(Rt.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(Rt.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(yt.x,yt.y,yt.width,yt.height),Wt===0&&(b.matrix.copy(_t.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Mt===!0&&b.cameras.push(_t)}let Bt=s.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let Wt=h.getDepthInformation(Ht[0]);Wt&&Wt.isValid&&Wt.texture&&y.init(t,Wt,s.renderState)}}for(let Ht=0;Ht<x.length;Ht++){let Mt=_[Ht],Bt=x[Ht];Mt!==null&&Bt!==void 0&&Bt.update(Mt,Tt,c||o)}wt&&wt(st,Tt),Tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Tt}),m=null}let xt=new Vd;xt.setAnimationLoop(zt),this.setAnimationLoop=function(st){wt=st},this.dispose=function(){}}},Qs=new Nn,N_=new Pe;function F_(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Zh(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,S,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===bn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===bn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=t.get(p),x=S.envMap,_=S.envMapRotation;x&&(g.envMap.value=x,Qs.copy(_),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),g.envMapRotation.value.setFromMatrix4(N_.makeRotationFromEuler(Qs)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function B_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,x){let _=x.program;i.uniformBlockBinding(S,_)}function c(S,x){let _=s[S.id];_===void 0&&(m(S),_=f(S),s[S.id]=_,S.addEventListener("dispose",g));let R=x.program;i.updateUBOMapping(S,R);let v=t.render.frame;r[S.id]!==v&&(u(S),r[S.id]=v)}function f(S){let x=h();S.__bindingPointIndex=x;let _=n.createBuffer(),R=S.__size,v=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,R,v),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,_),_}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let x=s[S.id],_=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let v=0,A=_.length;v<A;v++){let D=Array.isArray(_[v])?_[v]:[_[v]];for(let C=0,b=D.length;C<b;C++){let F=D[C];if(d(F,v,C,R)===!0){let $=F.__offset,J=Array.isArray(F.value)?F.value:[F.value],q=0;for(let ot=0;ot<J.length;ot++){let Q=J[ot],mt=y(Q);typeof Q=="number"||typeof Q=="boolean"?(F.__data[0]=Q,n.bufferSubData(n.UNIFORM_BUFFER,$+q,F.__data)):Q.isMatrix3?(F.__data[0]=Q.elements[0],F.__data[1]=Q.elements[1],F.__data[2]=Q.elements[2],F.__data[3]=0,F.__data[4]=Q.elements[3],F.__data[5]=Q.elements[4],F.__data[6]=Q.elements[5],F.__data[7]=0,F.__data[8]=Q.elements[6],F.__data[9]=Q.elements[7],F.__data[10]=Q.elements[8],F.__data[11]=0):(Q.toArray(F.__data,q),q+=mt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,$,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,x,_,R){let v=S.value,A=x+"_"+_;if(R[A]===void 0)return typeof v=="number"||typeof v=="boolean"?R[A]=v:R[A]=v.clone(),!0;{let D=R[A];if(typeof v=="number"||typeof v=="boolean"){if(D!==v)return R[A]=v,!0}else if(D.equals(v)===!1)return D.copy(v),!0}return!1}function m(S){let x=S.uniforms,_=0,R=16;for(let A=0,D=x.length;A<D;A++){let C=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,F=C.length;b<F;b++){let $=C[b],J=Array.isArray($.value)?$.value:[$.value];for(let q=0,ot=J.length;q<ot;q++){let Q=J[q],mt=y(Q),et=_%R,at=et%mt.boundary,gt=et+at;_+=at,gt!==0&&R-gt<mt.storage&&(_+=R-gt),$.__data=new Float32Array(mt.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=_,_+=mt.storage}}}let v=_%R;return v>0&&(_+=R-v),S.__size=_,S.__cache={},this}function y(S){let x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function g(S){let x=S.target;x.removeEventListener("dispose",g);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var _c=class{constructor(t={}){let{canvas:e=ld(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,p=null,S=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=He,this.toneMapping=Ki,this.toneMappingExposure=1;let _=this,R=!1,v=0,A=0,D=null,C=-1,b=null,F=new Fe,$=new Fe,J=null,q=new oe(0),ot=0,Q=e.width,mt=e.height,et=1,at=null,gt=null,wt=new Fe(0,0,Q,mt),zt=new Fe(0,0,Q,mt),xt=!1,st=new Wr,Tt=!1,Ht=!1;this.transmissionResolutionScale=1;let Mt=new Pe,Bt=new Pe,Kt=new z,Wt=new Fe,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function _t(){return D===null?et:1}let L=i;function At(I,j){return e.getContext(I,j)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"174"}`),e.addEventListener("webglcontextlost",P,!1),e.addEventListener("webglcontextrestored",k,!1),e.addEventListener("webglcontextcreationerror",K,!1),L===null){let j="webgl2";if(L=At(j,I),L===null)throw At(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let E,O,B,Y,H,w,T,Z,nt,M,U,W,N,G,it,X,rt,dt,Et,vt,It,kt,Jt,V;function St(){E=new e2(L),E.init(),kt=new L_(L,E),O=new Zg(L,E,t,kt),B=new P_(L,E),O.reverseDepthBuffer&&u&&B.buffers.depth.setReversed(!0),Y=new s2(L),H=new __,w=new I_(L,E,B,H,O,kt,Y),T=new $g(_),Z=new t2(_),nt=new h0(L),Jt=new qg(L,nt),M=new n2(L,nt,Y,Jt),U=new o2(L,M,nt,Y),Et=new r2(L,O,w),X=new Jg(H),W=new g_(_,T,Z,E,O,Jt,X),N=new F_(_,H),G=new y_,it=new w_(E),dt=new Xg(_,T,Z,B,U,d,l),rt=new C_(_,U,O),V=new B_(L,Y,O,B),vt=new Yg(L,E,Y),It=new i2(L,E,Y),Y.programs=W.programs,_.capabilities=O,_.extensions=E,_.properties=H,_.renderLists=G,_.shadowMap=rt,_.state=B,_.info=Y}St();let ht=new df(_,L);this.xr=ht,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let I=E.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=E.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(I){I!==void 0&&(et=I,this.setSize(Q,mt,!1))},this.getSize=function(I){return I.set(Q,mt)},this.setSize=function(I,j,ft=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=I,mt=j,e.width=Math.floor(I*et),e.height=Math.floor(j*et),ft===!0&&(e.style.width=I+"px",e.style.height=j+"px"),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(Q*et,mt*et).floor()},this.setDrawingBufferSize=function(I,j,ft){Q=I,mt=j,et=ft,e.width=Math.floor(I*ft),e.height=Math.floor(j*ft),this.setViewport(0,0,I,j)},this.getCurrentViewport=function(I){return I.copy(F)},this.getViewport=function(I){return I.copy(wt)},this.setViewport=function(I,j,ft,ut){I.isVector4?wt.set(I.x,I.y,I.z,I.w):wt.set(I,j,ft,ut),B.viewport(F.copy(wt).multiplyScalar(et).round())},this.getScissor=function(I){return I.copy(zt)},this.setScissor=function(I,j,ft,ut){I.isVector4?zt.set(I.x,I.y,I.z,I.w):zt.set(I,j,ft,ut),B.scissor($.copy(zt).multiplyScalar(et).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(I){B.setScissorTest(xt=I)},this.setOpaqueSort=function(I){at=I},this.setTransparentSort=function(I){gt=I},this.getClearColor=function(I){return I.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(I=!0,j=!0,ft=!0){let ut=0;if(I){let tt=!1;if(D!==null){let Lt=D.texture.format;tt=Lt===Ol||Lt===Bl||Lt===Fl}if(tt){let Lt=D.texture.type,qt=Lt===Li||Lt===_s||Lt===Kr||Lt===Js||Lt===Dl||Lt===Ul,Yt=dt.getClearColor(),Zt=dt.getClearAlpha(),ce=Yt.r,he=Yt.g,ie=Yt.b;qt?(m[0]=ce,m[1]=he,m[2]=ie,m[3]=Zt,L.clearBufferuiv(L.COLOR,0,m)):(y[0]=ce,y[1]=he,y[2]=ie,y[3]=Zt,L.clearBufferiv(L.COLOR,0,y))}else ut|=L.COLOR_BUFFER_BIT}j&&(ut|=L.DEPTH_BUFFER_BIT),ft&&(ut|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",P,!1),e.removeEventListener("webglcontextrestored",k,!1),e.removeEventListener("webglcontextcreationerror",K,!1),dt.dispose(),G.dispose(),it.dispose(),H.dispose(),T.dispose(),Z.dispose(),U.dispose(),Jt.dispose(),V.dispose(),W.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",ne),ht.removeEventListener("sessionend",Ot),Ft.stop()};function P(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let I=Y.autoReset,j=rt.enabled,ft=rt.autoUpdate,ut=rt.needsUpdate,tt=rt.type;St(),Y.autoReset=I,rt.enabled=j,rt.autoUpdate=ft,rt.needsUpdate=ut,rt.type=tt}function K(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function lt(I){let j=I.target;j.removeEventListener("dispose",lt),ct(j)}function ct(I){Xt(I),H.remove(I)}function Xt(I){let j=H.get(I).programs;j!==void 0&&(j.forEach(function(ft){W.releaseProgram(ft)}),I.isShaderMaterial&&W.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,ft,ut,tt,Lt){j===null&&(j=Rt);let qt=tt.isMesh&&tt.matrixWorld.determinant()<0,Yt=Vc(I,j,ft,ut,tt);B.setMaterial(ut,qt);let Zt=ft.index,ce=1;if(ut.wireframe===!0){if(Zt=M.getWireframeAttribute(ft),Zt===void 0)return;ce=2}let he=ft.drawRange,ie=ft.attributes.position,Ee=he.start*ce,Ue=(he.start+he.count)*ce;Lt!==null&&(Ee=Math.max(Ee,Lt.start*ce),Ue=Math.min(Ue,(Lt.start+Lt.count)*ce)),Zt!==null?(Ee=Math.max(Ee,0),Ue=Math.min(Ue,Zt.count)):ie!=null&&(Ee=Math.max(Ee,0),Ue=Math.min(Ue,ie.count));let ln=Ue-Ee;if(ln<0||ln===1/0)return;Jt.setup(tt,ut,Yt,ft,Zt);let en,Re=vt;if(Zt!==null&&(en=nt.get(Zt),Re=It,Re.setIndex(en)),tt.isMesh)ut.wireframe===!0?(B.setLineWidth(ut.wireframeLinewidth*_t()),Re.setMode(L.LINES)):Re.setMode(L.TRIANGLES);else if(tt.isLine){let se=ut.linewidth;se===void 0&&(se=1),B.setLineWidth(se*_t()),tt.isLineSegments?Re.setMode(L.LINES):tt.isLineLoop?Re.setMode(L.LINE_LOOP):Re.setMode(L.LINE_STRIP)}else tt.isPoints?Re.setMode(L.POINTS):tt.isSprite&&Re.setMode(L.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Re.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(E.get("WEBGL_multi_draw"))Re.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let se=tt._multiDrawStarts,An=tt._multiDrawCounts,Ne=tt._multiDrawCount,yi=Zt?nt.get(Zt).bytesPerElement:1,_r=H.get(ut).currentProgram.getUniforms();for(let ti=0;ti<Ne;ti++)_r.setValue(L,"_gl_DrawID",ti),Re.render(se[ti]/yi,An[ti])}else if(tt.isInstancedMesh)Re.renderInstances(Ee,ln,tt.count);else if(ft.isInstancedBufferGeometry){let se=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,An=Math.min(ft.instanceCount,se);Re.renderInstances(Ee,ln,An)}else Re.render(Ee,ln)};function bt(I,j,ft){I.transparent===!0&&I.side===Ye&&I.forceSinglePass===!1?(I.side=bn,I.needsUpdate=!0,de(I,j,ft),I.side=Xi,I.needsUpdate=!0,de(I,j,ft),I.side=Ye):de(I,j,ft)}this.compile=function(I,j,ft=null){ft===null&&(ft=I),p=it.get(ft),p.init(j),x.push(p),ft.traverseVisible(function(tt){tt.isLight&&tt.layers.test(j.layers)&&(p.pushLight(tt),tt.castShadow&&p.pushShadow(tt))}),I!==ft&&I.traverseVisible(function(tt){tt.isLight&&tt.layers.test(j.layers)&&(p.pushLight(tt),tt.castShadow&&p.pushShadow(tt))}),p.setupLights();let ut=new Set;return I.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Lt=tt.material;if(Lt)if(Array.isArray(Lt))for(let qt=0;qt<Lt.length;qt++){let Yt=Lt[qt];bt(Yt,ft,tt),ut.add(Yt)}else bt(Lt,ft,tt),ut.add(Lt)}),p=x.pop(),ut},this.compileAsync=function(I,j,ft=null){let ut=this.compile(I,j,ft);return new Promise(tt=>{function Lt(){if(ut.forEach(function(qt){H.get(qt).currentProgram.isReady()&&ut.delete(qt)}),ut.size===0){tt(I);return}setTimeout(Lt,10)}E.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Qt=null;function $t(I){Qt&&Qt(I)}function ne(){Ft.stop()}function Ot(){Ft.start()}let Ft=new Vd;Ft.setAnimationLoop($t),typeof self<"u"&&Ft.setContext(self),this.setAnimationLoop=function(I){Qt=I,ht.setAnimationLoop(I),I===null?Ft.stop():Ft.start()},ht.addEventListener("sessionstart",ne),ht.addEventListener("sessionend",Ot),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(j),j=ht.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,j,D),p=it.get(I,x.length),p.init(j),x.push(p),Bt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),st.setFromProjectionMatrix(Bt),Ht=this.localClippingEnabled,Tt=X.init(this.clippingPlanes,Ht),g=G.get(I,S.length),g.init(),S.push(g),ht.enabled===!0&&ht.isPresenting===!0){let Lt=_.xr.getDepthSensingMesh();Lt!==null&&De(Lt,j,-1/0,_.sortObjects)}De(I,j,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(at,gt),yt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,yt&&dt.addToRenderList(g,I),this.info.render.frame++,Tt===!0&&X.beginShadows();let ft=p.state.shadowsArray;rt.render(ft,I,j),Tt===!0&&X.endShadows(),this.info.autoReset===!0&&this.info.reset();let ut=g.opaque,tt=g.transmissive;if(p.setupLights(),j.isArrayCamera){let Lt=j.cameras;if(tt.length>0)for(let qt=0,Yt=Lt.length;qt<Yt;qt++){let Zt=Lt[qt];le(ut,tt,I,Zt)}yt&&dt.render(I);for(let qt=0,Yt=Lt.length;qt<Yt;qt++){let Zt=Lt[qt];re(g,I,Zt,Zt.viewport)}}else tt.length>0&&le(ut,tt,I,j),yt&&dt.render(I),re(g,I,j);D!==null&&A===0&&(w.updateMultisampleRenderTarget(D),w.updateRenderTargetMipmap(D)),I.isScene===!0&&I.onAfterRender(_,I,j),Jt.resetDefaultState(),C=-1,b=null,x.pop(),x.length>0?(p=x[x.length-1],Tt===!0&&X.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function De(I,j,ft,ut){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)ft=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||st.intersectsSprite(I)){ut&&Wt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Bt);let qt=U.update(I),Yt=I.material;Yt.visible&&g.push(I,qt,Yt,ft,Wt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||st.intersectsObject(I))){let qt=U.update(I),Yt=I.material;if(ut&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Wt.copy(I.boundingSphere.center)):(qt.boundingSphere===null&&qt.computeBoundingSphere(),Wt.copy(qt.boundingSphere.center)),Wt.applyMatrix4(I.matrixWorld).applyMatrix4(Bt)),Array.isArray(Yt)){let Zt=qt.groups;for(let ce=0,he=Zt.length;ce<he;ce++){let ie=Zt[ce],Ee=Yt[ie.materialIndex];Ee&&Ee.visible&&g.push(I,qt,Ee,ft,Wt.z,ie)}}else Yt.visible&&g.push(I,qt,Yt,ft,Wt.z,null)}}let Lt=I.children;for(let qt=0,Yt=Lt.length;qt<Yt;qt++)De(Lt[qt],j,ft,ut)}function re(I,j,ft,ut){let tt=I.opaque,Lt=I.transmissive,qt=I.transparent;p.setupLightsView(ft),Tt===!0&&X.setGlobalState(_.clippingPlanes,ft),ut&&B.viewport(F.copy(ut)),tt.length>0&&Le(tt,j,ft),Lt.length>0&&Le(Lt,j,ft),qt.length>0&&Le(qt,j,ft),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function le(I,j,ft,ut){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ut.id]===void 0&&(p.state.transmissionRenderTarget[ut.id]=new Pi(1,1,{generateMipmaps:!0,type:E.has("EXT_color_buffer_half_float")||E.has("EXT_color_buffer_float")?jr:Li,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));let Lt=p.state.transmissionRenderTarget[ut.id],qt=ut.viewport||F;Lt.setSize(qt.z*_.transmissionResolutionScale,qt.w*_.transmissionResolutionScale);let Yt=_.getRenderTarget();_.setRenderTarget(Lt),_.getClearColor(q),ot=_.getClearAlpha(),ot<1&&_.setClearColor(16777215,.5),_.clear(),yt&&dt.render(ft);let Zt=_.toneMapping;_.toneMapping=Ki;let ce=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),p.setupLightsView(ut),Tt===!0&&X.setGlobalState(_.clippingPlanes,ut),Le(I,ft,ut),w.updateMultisampleRenderTarget(Lt),w.updateRenderTargetMipmap(Lt),E.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let ie=0,Ee=j.length;ie<Ee;ie++){let Ue=j[ie],ln=Ue.object,en=Ue.geometry,Re=Ue.material,se=Ue.group;if(Re.side===Ye&&ln.layers.test(ut.layers)){let An=Re.side;Re.side=bn,Re.needsUpdate=!0,zn(ln,ft,ut,en,Re,se),Re.side=An,Re.needsUpdate=!0,he=!0}}he===!0&&(w.updateMultisampleRenderTarget(Lt),w.updateRenderTargetMipmap(Lt))}_.setRenderTarget(Yt),_.setClearColor(q,ot),ce!==void 0&&(ut.viewport=ce),_.toneMapping=Zt}function Le(I,j,ft){let ut=j.isScene===!0?j.overrideMaterial:null;for(let tt=0,Lt=I.length;tt<Lt;tt++){let qt=I[tt],Yt=qt.object,Zt=qt.geometry,ce=ut===null?qt.material:ut,he=qt.group;Yt.layers.test(ft.layers)&&zn(Yt,j,ft,Zt,ce,he)}}function zn(I,j,ft,ut,tt,Lt){I.onBeforeRender(_,j,ft,ut,tt,Lt),I.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),tt.onBeforeRender(_,j,ft,ut,I,Lt),tt.transparent===!0&&tt.side===Ye&&tt.forceSinglePass===!1?(tt.side=bn,tt.needsUpdate=!0,_.renderBufferDirect(ft,j,ut,tt,I,Lt),tt.side=Xi,tt.needsUpdate=!0,_.renderBufferDirect(ft,j,ut,tt,I,Lt),tt.side=Ye):_.renderBufferDirect(ft,j,ut,tt,I,Lt),I.onAfterRender(_,j,ft,ut,tt,Lt)}function de(I,j,ft){j.isScene!==!0&&(j=Rt);let ut=H.get(I),tt=p.state.lights,Lt=p.state.shadowsArray,qt=tt.state.version,Yt=W.getParameters(I,tt.state,Lt,j,ft),Zt=W.getProgramCacheKey(Yt),ce=ut.programs;ut.environment=I.isMeshStandardMaterial?j.environment:null,ut.fog=j.fog,ut.envMap=(I.isMeshStandardMaterial?Z:T).get(I.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,ce===void 0&&(I.addEventListener("dispose",lt),ce=new Map,ut.programs=ce);let he=ce.get(Zt);if(he!==void 0){if(ut.currentProgram===he&&ut.lightsStateVersion===qt)return ze(I,Yt),he}else Yt.uniforms=W.getUniforms(I),I.onBeforeCompile(Yt,_),he=W.acquireProgram(Yt,Zt),ce.set(Zt,he),ut.uniforms=Yt.uniforms;let ie=ut.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ie.clippingPlanes=X.uniform),ze(I,Yt),ut.needsLights=Ct(I),ut.lightsStateVersion=qt,ut.needsLights&&(ie.ambientLightColor.value=tt.state.ambient,ie.lightProbe.value=tt.state.probe,ie.directionalLights.value=tt.state.directional,ie.directionalLightShadows.value=tt.state.directionalShadow,ie.spotLights.value=tt.state.spot,ie.spotLightShadows.value=tt.state.spotShadow,ie.rectAreaLights.value=tt.state.rectArea,ie.ltc_1.value=tt.state.rectAreaLTC1,ie.ltc_2.value=tt.state.rectAreaLTC2,ie.pointLights.value=tt.state.point,ie.pointLightShadows.value=tt.state.pointShadow,ie.hemisphereLights.value=tt.state.hemi,ie.directionalShadowMap.value=tt.state.directionalShadowMap,ie.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,ie.spotShadowMap.value=tt.state.spotShadowMap,ie.spotLightMatrix.value=tt.state.spotLightMatrix,ie.spotLightMap.value=tt.state.spotLightMap,ie.pointShadowMap.value=tt.state.pointShadowMap,ie.pointShadowMatrix.value=tt.state.pointShadowMatrix),ut.currentProgram=he,ut.uniformsList=null,he}function ye(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=eo.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function ze(I,j){let ft=H.get(I);ft.outputColorSpace=j.outputColorSpace,ft.batching=j.batching,ft.batchingColor=j.batchingColor,ft.instancing=j.instancing,ft.instancingColor=j.instancingColor,ft.instancingMorph=j.instancingMorph,ft.skinning=j.skinning,ft.morphTargets=j.morphTargets,ft.morphNormals=j.morphNormals,ft.morphColors=j.morphColors,ft.morphTargetsCount=j.morphTargetsCount,ft.numClippingPlanes=j.numClippingPlanes,ft.numIntersection=j.numClipIntersection,ft.vertexAlphas=j.vertexAlphas,ft.vertexTangents=j.vertexTangents,ft.toneMapping=j.toneMapping}function Vc(I,j,ft,ut,tt){j.isScene!==!0&&(j=Rt),w.resetTextureUnits();let Lt=j.fog,qt=ut.isMeshStandardMaterial?j.environment:null,Yt=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Bs,Zt=(ut.isMeshStandardMaterial?Z:T).get(ut.envMap||qt),ce=ut.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,he=!!ft.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),ie=!!ft.morphAttributes.position,Ee=!!ft.morphAttributes.normal,Ue=!!ft.morphAttributes.color,ln=Ki;ut.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ln=_.toneMapping);let en=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Re=en!==void 0?en.length:0,se=H.get(ut),An=p.state.lights;if(Tt===!0&&(Ht===!0||I!==b)){let Vn=I===b&&ut.id===C;X.setState(ut,I,Vn)}let Ne=!1;ut.version===se.__version?(se.needsLights&&se.lightsStateVersion!==An.state.version||se.outputColorSpace!==Yt||tt.isBatchedMesh&&se.batching===!1||!tt.isBatchedMesh&&se.batching===!0||tt.isBatchedMesh&&se.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&se.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&se.instancing===!1||!tt.isInstancedMesh&&se.instancing===!0||tt.isSkinnedMesh&&se.skinning===!1||!tt.isSkinnedMesh&&se.skinning===!0||tt.isInstancedMesh&&se.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&se.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&se.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&se.instancingMorph===!1&&tt.morphTexture!==null||se.envMap!==Zt||ut.fog===!0&&se.fog!==Lt||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==X.numPlanes||se.numIntersection!==X.numIntersection)||se.vertexAlphas!==ce||se.vertexTangents!==he||se.morphTargets!==ie||se.morphNormals!==Ee||se.morphColors!==Ue||se.toneMapping!==ln||se.morphTargetsCount!==Re)&&(Ne=!0):(Ne=!0,se.__version=ut.version);let yi=se.currentProgram;Ne===!0&&(yi=de(ut,j,tt));let _r=!1,ti=!1,po=!1,qe=yi.getUniforms(),hi=se.uniforms;if(B.useProgram(yi.program)&&(_r=!0,ti=!0,po=!0),ut.id!==C&&(C=ut.id,ti=!0),_r||b!==I){B.buffers.depth.getReversed()?(Mt.copy(I.projectionMatrix),hd(Mt),fd(Mt),qe.setValue(L,"projectionMatrix",Mt)):qe.setValue(L,"projectionMatrix",I.projectionMatrix),qe.setValue(L,"viewMatrix",I.matrixWorldInverse);let Jn=qe.map.cameraPosition;Jn!==void 0&&Jn.setValue(L,Kt.setFromMatrixPosition(I.matrixWorld)),O.logarithmicDepthBuffer&&qe.setValue(L,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&qe.setValue(L,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,ti=!0,po=!0)}if(tt.isSkinnedMesh){qe.setOptional(L,tt,"bindMatrix"),qe.setOptional(L,tt,"bindMatrixInverse");let Vn=tt.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),qe.setValue(L,"boneTexture",Vn.boneTexture,w))}tt.isBatchedMesh&&(qe.setOptional(L,tt,"batchingTexture"),qe.setValue(L,"batchingTexture",tt._matricesTexture,w),qe.setOptional(L,tt,"batchingIdTexture"),qe.setValue(L,"batchingIdTexture",tt._indirectTexture,w),qe.setOptional(L,tt,"batchingColorTexture"),tt._colorsTexture!==null&&qe.setValue(L,"batchingColorTexture",tt._colorsTexture,w));let fi=ft.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&Et.update(tt,ft,yi),(ti||se.receiveShadow!==tt.receiveShadow)&&(se.receiveShadow=tt.receiveShadow,qe.setValue(L,"receiveShadow",tt.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(hi.envMap.value=Zt,hi.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&j.environment!==null&&(hi.envMapIntensity.value=j.environmentIntensity),ti&&(qe.setValue(L,"toneMappingExposure",_.toneMappingExposure),se.needsLights&&Gc(hi,po),Lt&&ut.fog===!0&&N.refreshFogUniforms(hi,Lt),N.refreshMaterialUniforms(hi,ut,et,mt,p.state.transmissionRenderTarget[I.id]),eo.upload(L,ye(se),hi,w)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(eo.upload(L,ye(se),hi,w),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&qe.setValue(L,"center",tt.center),qe.setValue(L,"modelViewMatrix",tt.modelViewMatrix),qe.setValue(L,"normalMatrix",tt.normalMatrix),qe.setValue(L,"modelMatrix",tt.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){let Vn=ut.uniformsGroups;for(let Jn=0,Hc=Vn.length;Jn<Hc;Jn++){let As=Vn[Jn];V.update(As,yi),V.bind(As,yi)}}return yi}function Gc(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function Ct(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(I,j,ft){H.get(I.texture).__webglTexture=j,H.get(I.depthTexture).__webglTexture=ft;let ut=H.get(I);ut.__hasExternalTextures=!0,ut.__autoAllocateDepthBuffer=ft===void 0,ut.__autoAllocateDepthBuffer||E.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ut.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,j){let ft=H.get(I);ft.__webglFramebuffer=j,ft.__useDefaultFramebuffer=j===void 0};let Ve=L.createFramebuffer();this.setRenderTarget=function(I,j=0,ft=0){D=I,v=j,A=ft;let ut=!0,tt=null,Lt=!1,qt=!1;if(I){let Zt=H.get(I);if(Zt.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(L.FRAMEBUFFER,null),ut=!1;else if(Zt.__webglFramebuffer===void 0)w.setupRenderTarget(I);else if(Zt.__hasExternalTextures)w.rebindTextures(I,H.get(I.texture).__webglTexture,H.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ie=I.depthTexture;if(Zt.__boundDepthTexture!==ie){if(ie!==null&&H.has(ie)&&(I.width!==ie.image.width||I.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(I)}}let ce=I.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(qt=!0);let he=H.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(he[j])?tt=he[j][ft]:tt=he[j],Lt=!0):I.samples>0&&w.useMultisampledRTT(I)===!1?tt=H.get(I).__webglMultisampledFramebuffer:Array.isArray(he)?tt=he[ft]:tt=he,F.copy(I.viewport),$.copy(I.scissor),J=I.scissorTest}else F.copy(wt).multiplyScalar(et).floor(),$.copy(zt).multiplyScalar(et).floor(),J=xt;if(ft!==0&&(tt=Ve),B.bindFramebuffer(L.FRAMEBUFFER,tt)&&ut&&B.drawBuffers(I,tt),B.viewport(F),B.scissor($),B.setScissorTest(J),Lt){let Zt=H.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+j,Zt.__webglTexture,ft)}else if(qt){let Zt=H.get(I.texture),ce=j;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Zt.__webglTexture,ft,ce)}else if(I!==null&&ft!==0){let Zt=H.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Zt.__webglTexture,ft)}C=-1},this.readRenderTargetPixels=function(I,j,ft,ut,tt,Lt,qt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=H.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qt!==void 0&&(Yt=Yt[qt]),Yt){B.bindFramebuffer(L.FRAMEBUFFER,Yt);try{let Zt=I.texture,ce=Zt.format,he=Zt.type;if(!O.textureFormatReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-ut&&ft>=0&&ft<=I.height-tt&&L.readPixels(j,ft,ut,tt,kt.convert(ce),kt.convert(he),Lt)}finally{let Zt=D!==null?H.get(D).__webglFramebuffer:null;B.bindFramebuffer(L.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(I,j,ft,ut,tt,Lt,qt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=H.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qt!==void 0&&(Yt=Yt[qt]),Yt){let Zt=I.texture,ce=Zt.format,he=Zt.type;if(!O.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=I.width-ut&&ft>=0&&ft<=I.height-tt){B.bindFramebuffer(L.FRAMEBUFFER,Yt);let ie=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ie),L.bufferData(L.PIXEL_PACK_BUFFER,Lt.byteLength,L.STREAM_READ),L.readPixels(j,ft,ut,tt,kt.convert(ce),kt.convert(he),0);let Ee=D!==null?H.get(D).__webglFramebuffer:null;B.bindFramebuffer(L.FRAMEBUFFER,Ee);let Ue=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await cd(L,Ue,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ie),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Lt),L.deleteBuffer(ie),L.deleteSync(Ue),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,j=null,ft=0){I.isTexture!==!0&&(xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,I=arguments[1]);let ut=Math.pow(2,-ft),tt=Math.floor(I.image.width*ut),Lt=Math.floor(I.image.height*ut),qt=j!==null?j.x:0,Yt=j!==null?j.y:0;w.setTexture2D(I,0),L.copyTexSubImage2D(L.TEXTURE_2D,ft,0,0,qt,Yt,tt,Lt),B.unbindTexture()};let an=L.createFramebuffer(),Ln=L.createFramebuffer();this.copyTextureToTexture=function(I,j,ft=null,ut=null,tt=0,Lt=null){I.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture function signature has changed."),ut=arguments[0]||null,I=arguments[1],j=arguments[2],Lt=arguments[3]||0,ft=null),Lt===null&&(tt!==0?(xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Lt=tt,tt=0):Lt=0);let qt,Yt,Zt,ce,he,ie,Ee,Ue,ln,en=I.isCompressedTexture?I.mipmaps[Lt]:I.image;if(ft!==null)qt=ft.max.x-ft.min.x,Yt=ft.max.y-ft.min.y,Zt=ft.isBox3?ft.max.z-ft.min.z:1,ce=ft.min.x,he=ft.min.y,ie=ft.isBox3?ft.min.z:0;else{let fi=Math.pow(2,-tt);qt=Math.floor(en.width*fi),Yt=Math.floor(en.height*fi),I.isDataArrayTexture?Zt=en.depth:I.isData3DTexture?Zt=Math.floor(en.depth*fi):Zt=1,ce=0,he=0,ie=0}ut!==null?(Ee=ut.x,Ue=ut.y,ln=ut.z):(Ee=0,Ue=0,ln=0);let Re=kt.convert(j.format),se=kt.convert(j.type),An;j.isData3DTexture?(w.setTexture3D(j,0),An=L.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(w.setTexture2DArray(j,0),An=L.TEXTURE_2D_ARRAY):(w.setTexture2D(j,0),An=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,j.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,j.unpackAlignment);let Ne=L.getParameter(L.UNPACK_ROW_LENGTH),yi=L.getParameter(L.UNPACK_IMAGE_HEIGHT),_r=L.getParameter(L.UNPACK_SKIP_PIXELS),ti=L.getParameter(L.UNPACK_SKIP_ROWS),po=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,en.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,en.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ce),L.pixelStorei(L.UNPACK_SKIP_ROWS,he),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ie);let qe=I.isDataArrayTexture||I.isData3DTexture,hi=j.isDataArrayTexture||j.isData3DTexture;if(I.isDepthTexture){let fi=H.get(I),Vn=H.get(j),Jn=H.get(fi.__renderTarget),Hc=H.get(Vn.__renderTarget);B.bindFramebuffer(L.READ_FRAMEBUFFER,Jn.__webglFramebuffer),B.bindFramebuffer(L.DRAW_FRAMEBUFFER,Hc.__webglFramebuffer);for(let As=0;As<Zt;As++)qe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,H.get(I).__webglTexture,tt,ie+As),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,H.get(j).__webglTexture,Lt,ln+As)),L.blitFramebuffer(ce,he,qt,Yt,Ee,Ue,qt,Yt,L.DEPTH_BUFFER_BIT,L.NEAREST);B.bindFramebuffer(L.READ_FRAMEBUFFER,null),B.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(tt!==0||I.isRenderTargetTexture||H.has(I)){let fi=H.get(I),Vn=H.get(j);B.bindFramebuffer(L.READ_FRAMEBUFFER,an),B.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ln);for(let Jn=0;Jn<Zt;Jn++)qe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,fi.__webglTexture,tt,ie+Jn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,fi.__webglTexture,tt),hi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Vn.__webglTexture,Lt,ln+Jn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Vn.__webglTexture,Lt),tt!==0?L.blitFramebuffer(ce,he,qt,Yt,Ee,Ue,qt,Yt,L.COLOR_BUFFER_BIT,L.NEAREST):hi?L.copyTexSubImage3D(An,Lt,Ee,Ue,ln+Jn,ce,he,qt,Yt):L.copyTexSubImage2D(An,Lt,Ee,Ue,ce,he,qt,Yt);B.bindFramebuffer(L.READ_FRAMEBUFFER,null),B.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else hi?I.isDataTexture||I.isData3DTexture?L.texSubImage3D(An,Lt,Ee,Ue,ln,qt,Yt,Zt,Re,se,en.data):j.isCompressedArrayTexture?L.compressedTexSubImage3D(An,Lt,Ee,Ue,ln,qt,Yt,Zt,Re,en.data):L.texSubImage3D(An,Lt,Ee,Ue,ln,qt,Yt,Zt,Re,se,en):I.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Lt,Ee,Ue,qt,Yt,Re,se,en.data):I.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Lt,Ee,Ue,en.width,en.height,Re,en.data):L.texSubImage2D(L.TEXTURE_2D,Lt,Ee,Ue,qt,Yt,Re,se,en);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ne),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yi),L.pixelStorei(L.UNPACK_SKIP_PIXELS,_r),L.pixelStorei(L.UNPACK_SKIP_ROWS,ti),L.pixelStorei(L.UNPACK_SKIP_IMAGES,po),Lt===0&&j.generateMipmaps&&L.generateMipmap(An),B.unbindTexture()},this.copyTextureToTexture3D=function(I,j,ft=null,ut=null,tt=0){return I.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ft=arguments[0]||null,ut=arguments[1]||null,I=arguments[2],j=arguments[3],tt=arguments[4]||0),xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,j,ft,ut,tt)},this.initRenderTarget=function(I){H.get(I).__webglFramebuffer===void 0&&w.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?w.setTextureCube(I,0):I.isData3DTexture?w.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?w.setTexture2DArray(I,0):w.setTexture2D(I,0),B.unbindTexture()},this.resetState=function(){v=0,A=0,D=null,B.reset(),Jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};function Kn(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Mn,c=0;for(let f=0;f<n.length;++f){let h=n[f],u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,f),c+=d}}if(e){let f=0,h=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+f);f+=n[u].attributes.position.count}l.setIndex(h)}for(let f in r){let h=qd(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(let f in o){let h=o[f][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<h;++u){let d=[];for(let y=0;y<o[f].length;++y)d.push(o[f][y][u]);let m=qd(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(m)}}return l}function qd(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let f=n[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let o=new t(r),a=new yn(o,e,i),l=0;for(let c=0;c<n.length;++c){let f=n[c];if(f.isInterleavedBufferAttribute){let h=l/e;for(let u=0,d=f.count;u<d;u++)for(let m=0;m<e;m++){let y=f.getComponent(u,m);a.setComponent(u+h,m,y)}}else o.set(f.array,l);l+=f.count*e}return s!==void 0&&(a.gpuType=s),a}var Pt=n=>document.getElementById(n),ns=Pt("game"),xi=new _c({canvas:ns,antialias:!0}),Je=new Os,te=new un(68,1,.155,495);xi.setPixelRatio(Math.min(1.25,devicePixelRatio,Math.sqrt(11e5/(innerWidth*innerHeight))));Je.fog=new No(16773080,.00242);function k_(){let n=1621;function t(){return n=n*16807%2147483647,n/2147483647}let e=512,i=new Uint8Array(e*e*4),s=o=>o*o*(3-2*o);for(let o=0;o<2;o++){let a=new Float32Array(e*e);for(let l=0;l<6;l++){let c=7<<l,f=Float32Array.from({length:c*c},t),h=.47*Math.pow(.55,l);for(let u=0;u<e;u++){let d=u*c/e,m=Math.floor(d),y=s(d-m),g=m*c,p=(m+1)%c*c;for(let S=0;S<e;S++){let x=S*c/e,_=Math.floor(x),R=s(x-_),v=(_+1)%c;a[u*e+S]+=h*((1-y)*(f[g+_]*(1-R)+f[g+v]*R)+y*(f[p+_]*(1-R)+f[p+v]*R))}}}for(let l=0;l<e*e;l++)i[4*l+o]=Math.min(255,a[l]*250),i[4*l+3]=255}let r=new Gr(i,e,e);return r.wrapS=r.wrapT=Si,r.generateMipmaps=!0,r.minFilter=Ti,r.magFilter=ii,r.needsUpdate=!0,r}var ys=new ue(new pn(460,24,24),new si({uniforms:{dusk:{value:0},seconds:{value:0},cloudNoise:{value:k_()}},side:bn,depthWrite:!1,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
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
 }`}));Je.add(ys);var mf=43;function pe(){return mf=mf*16807%2147483647,mf/2147483647}var ca=new Map,rp=[],ur=new Zr(1,0),op=new we(.84,1,1,6),Sc=new pn(1,9,6),fo=new z(0,1,0),Uc=[],Ci=new ds,wf=new Xe({vertexColors:!0,emissive:16777215,emissiveIntensity:0});function Qe(n,t,e,i,s,r=0,o=0,a=0){n.rotateX(r),n.rotateY(o),n.rotateZ(a),n.translate(e,i,-s);let l=new oe(t),c=n.attributes.normal,f=[];for(let u=0;u<c.count;u++){let d=1;f.push(l.r*d,l.g*d,l.b*d)}let h=new Float32Array(f.length);if(["#ffec93","#ffedae","#d4a46e"].includes(t))for(let u=0;u<h.length;u+=3)h[u]=1,h[u+1]=.56,h[u+2]=.21;n.setAttribute("glow",new Te(h,3)),n.setAttribute("color",new Te(f,3)),Uc.push(n)}function pt(n,t,e,i,s,r,o,a=0){Qe(Ci.clone().scale(i,s,r),o,n,t,e,0,0,a)}function Bi(n,t,e,i,s,r,o,a=0){n.colorSpace=He,n.anisotropy=Math.min(8,xi.capabilities.getMaxAnisotropy());let l=new ue(new We(s,r),new Xe({map:n,side:Ye}));return l.position.set(t,e,-i),l.rotation.set(o,a,0),l.receiveShadow=!0,Je.add(l),l}function Ms(n){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d");e.fillStyle=n?"#908779":"#5d534b",e.fillRect(0,0,1024,1024);let i=n?9:27,s=n?9:18,r=1024/s,o=1024/i;for(let c=0;c<i;c++)for(let f=-1;f<s;f++){let h=(f+c%2*.5)*r,u=c*o,d=(n?153:116)+pe()*(n?29:47);e.save(),e.translate(h+r/2,u+o/2),e.rotate((pe()-.5)*.042);let m=pe()*10;if(e.fillStyle="rgb("+(d+m)+","+(d-4)+","+(d-m-7)+")",e.beginPath(),e.roundRect(-r/2+.75,-o/2+.9,r-1.5,o-1.8,[1+pe()*5,2+pe()*2,1+pe()*3,1+pe()*4]),e.fill(),e.strokeStyle="#28252666",e.lineWidth=1,e.stroke(),e.fillStyle="#fff4d950",e.fillRect(-r/2+4,-o/2+1.8,r-8,1.4),pe()<.15&&(e.fillStyle="#59493591",e.beginPath(),e.moveTo(r/2-11,o/2),e.lineTo(r/2-6,o/2-6),e.lineTo(r/2,o/2-10),e.lineTo(r/2,o/2),e.fill()),pe()<.039){e.beginPath(),e.moveTo(-r/2,o*.12);for(let y=1;y<=7;y++)e.lineTo((y/7-.5)*r,(pe()-.6)*o*.45);e.lineWidth=1.1,e.strokeStyle="#4b403acc",e.stroke()}e.restore()}let a=e.getImageData(0,0,1024,1024);for(let c=0;c<a.data.length;c+=4){let f=pe()*28-14+Math.sin(c/4%1024*.04)*3;for(let h=0;h<3;h++)a.data[c+h]+=f}e.putImageData(a,0,0);let l=new Cn(t);return l.wrapS=l.wrapT=Si,l.repeat.set(2,70),l}function z_(n){n.material.onBeforeCompile=t=>{t.vertexShader=`varying vec3 paving;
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
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.041,.03),smoothstep(.68,.94,patina(p*1.43)+patina(p*23.)*.13)*.42);`)}}z_(Bi(Ms(!1),0,0,48,7,263,-Math.PI/2));var V_=Ms(!0),ae="#283437",hr="#fff2d4";function ap(n,t,e,i,s,r=.008,o=0){let a=document.createElement("canvas");a.width=512,a.height=512;let l=a.getContext("2d");s(l);let c=Bi(new Cn(a),n,r,t,e,i,-Math.PI/2);return c.rotateZ(o),Object.assign(c.material,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),c}function G_(n){function t(e,i,s,r,o){let a=[[e,i]];for(let l=0;l<r;l++)s+=(pe()-.5)*.92,e+=Math.cos(s)*(8+pe()*12),i+=Math.sin(s)*(8+pe()*12),a.push([e,i]),r>12&&pe()<.11&&t(e,i,s+.95,7,1.4);for(let[l,c,f]of[[2,o+1,"#f7d6aa95"],[0,o,"#302a24ce"]]){n.beginPath();for(let[h,u]of a)n.lineTo(h,u+l);n.lineWidth=c,n.strokeStyle=f,n.stroke()}}t(34,218,(pe()-.5)*.25,30,3.9)}for(let n of[118,101,83,78,66,39,12,-17,-44])ap((pe()-.5)*4,n,1.05+pe(),1.22,G_,.009,pe()*2.2);for(let[n,t]of[[-1.7,116],[1.48,62],[-.68,28],[1.28,-34]])ap(n,t,.85,.85,e=>{e.translate(256,256);for(let[i,s]of[[248,"#766c5c"],[221,"#292725"],[216,"#534c44"],[191,"#282624"],[187,"#635b52"],[77,"#383533"]])e.beginPath(),e.arc(0,0,i,0,7),e.fillStyle=s,e.fill(),e.strokeStyle="#b1a28d",e.lineWidth=3,e.stroke();e.fillStyle="#332e29";for(let i=0;i<32;i++)e.rotate(Math.PI/16),e.fillRect(87,-5,84,10);e.textAlign="center",e.fillStyle="#bfac8f",e.font="bold 32px serif",e.fillText("\u041C\u0406\u041D\u0421\u041A",0,11)});for(let n of[-1,1])for(let t=-57;t<125;t+=17){pt(n*2.78,.011,t,.38,.02,.65,"#655d54");for(let e=-5;e<=5;e++)pt(n*2.78,.023,t+e*.051,.303,.008,.029,"#25262a")}for(let n=0;n<6;n++){let t=(n%2?1:-1)*(1+pe()),e=4+n*21;for(let i=0;i<3;i++)for(let s=-1;s<2;s++)pe()>.22&&pt(t+.191*s+.095*(i%2),.006,e+i*.14,.184,.013,.131,["#837566","#a0988b","#736d63"][Math.floor(pe()*3)])}for(let n of[-1,1]){let t=Bi(V_,n*8,.055,48,9.5,263,-Math.PI/2);t.material.onBeforeCompile=e=>{e.vertexShader=`varying vec3 surfacePoint;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surfacePoint=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=`varying vec3 surfacePoint;
`+e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 float s=-surfacePoint.z, x=surfacePoint.x;
 float wallLine=x>0.?(s<32.?5.2:(s<50.?5.55:6.)):(s>53.&&s<94.?10.:7.);
 float ao=1.-.42*exp(-max(0.,wallLine-abs(x))*2.7);
 if(x< -5.5&&s>54.&&s<91.)ao*=1.-.27*exp(-.65*pow(abs(x+7.54),2.));
 diffuseColor.rgb*=ao;`)},pt(n*3.21,.03,48,.18,.09,263,"#eadcc7"),pt(n*2.98,.005,48,.07,.01,263,"#645e55");for(let e=-64;e<125;e+=3){let i=3.46*n;if(xe(i,.43,e,.078,.753,ae,.052),xe(i,.158,e,.114,.191,ae,.092),xe(i,.728,e,.094,.055,"#bfa477"),qn(i,.814,e,.083,ae),xe(i,.278,e,.087,.05,ae),!((e+64)%12===0||n===1&&e===-37))for(let s=0;s<5;s++){let r=s/5;pt(i,.73-.76*(r+.1)*(1-r-.1),e+3*r+.3,.024,.027,.63,ae),Uc.at(-1).translate(-i,-(.73-.76*(r+.1)*(1-r-.1)),e+3*r+.3).rotateX(.25*(2*r-.8)).translate(i,.73-.76*(r+.1)*(1-r-.1),-e-3*r-.3)}}for(let e=n==1?-44:-52;e<126;e+=18){if(n<0&&e===74||n===1&&e===64)continue;let i=3.81*n;pt(i,2.13,e,.09,4.2,.09,ae),pt(i,.47,e,.23,.9,.23,ae);for(let[s,r]of[[.95,.2],[3.7,.17],[4.1,.46],[4.82,.65]])pt(i,s,e,r,.08,r,ae);pt(i,4.45,e,.4,.7,.4,"#ffedae");for(let s of[-.21,.21])for(let r of[-.21,.21])pt(i+s,4.46,e+r,.035,.7,.035,ae);Qe(new zs(.52,.35,4),ae,i,5,e,0,.785),pt(i,5.22,e,.054,.2,.054,ae)}}var H_=new Yo;var Tc=0;wf.onBeforeCompile=n=>{n.vertexShader=`varying vec3 facadePos; attribute vec3 glow; varying vec3 lit;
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
 }`)};var ai="#304448",Qi="#fff4dc",sn="#ddc5a5",ha="#577c78";function xe(n,t,e,i,s,r,o=i,a=10){Qe(new we(o,i,s,a),r,n,t,e)}function qn(n,t,e,i,s,r=1){Qe(new pn(i,10,7).scale(1,r,1),s,n,t,e)}function bs(n,t,e,i,s,r=0,o="#163d45",a=5){let l=document.createElement("canvas");l.width=512,l.height=512/a;let c=l.getContext("2d");c.fillStyle=o,c.fillRect(0,0,512,l.height),c.strokeStyle="#ffebbf",c.lineWidth=4,c.strokeRect(6,6,500,l.height-12),c.textAlign="center",c.textBaseline="middle",c.fillStyle="#fff6dd",c.font="bold "+Math.floor(l.height*.58)+"px Arial",c.fillText(i,256,l.height*.53,475),Bi(new Cn(l),n,t,e,s,s/a,0,r)}var Nc=[],Ui="#452d27",vs="#ffefd3",Ss="#405160";function or(n,t,e,i,s,r,o,a,l=!1,c=!1){let f=Math.hypot(e-n,i-t),h=(n+e)/2,u=(t+i)/2,d=Math.atan2(s,-r),m=Math.cos(d),y=Math.sin(d),g=o*3.42+.26,p=l?1:Math.round(f/(c?3.55:3.02)),S=f/p,[x,_,R,v]=[["#f3deb2","#bd9887","#fae6c3","#432f23"],["#e9e2d4","#d8c6ae","#fff4df","#624c3e"],["#c6d0a7","#acb394","#fff2d1","#404e49"],["#dfa77c","#b06a52","#f8deb6","#67412c"],["#dfb87a","#bb9172","#f6dcb4","#52342c"]][a];function A(b,F,$,J,q,ot,Q,mt=0){if(J<.001||q<.001)return;let et=Ci.clone().scale(J,q,ot);mt&&et.rotateZ(mt),Qe(et,Q,h+m*b+s*$,F,u+y*b+r*$,0,d)}function D(b,F,$,J){A(0,b,$/2-.14,f+$*.65,F,$+.28,J)}let C=a===0?2:1;for(let b=0;b<o;b++){let F=.26+b*3.42,$=b<C?_:x;for(let J=0;J<p;J++){let q=(J+.5)*S-f/2,ot=b===0&&(l||!c&&J===Math.floor(p/2)&&p>=5),Q=!b&&!ot&&a!==0&&a!==1,mt=ot?1.67:Q?2.02:a===0&&b<2?1.16:1.39,et=ot?.095:F+(Q?.32:.71),at=F+(ot?2.76:2.86),gt=(at+et)/2,wt=.56,zt=(S-mt)/2;for(let xt of[-1,1])A(q+xt*(mt+zt)/2,F+1.71,-wt/2,zt,3.42,wt,$);if(A(q,(et+F)/2,-wt/2,mt,et-F,wt,$),A(q,(F+3.42+at)/2,-wt/2,mt,F+3.42-at,wt,$),A(q,gt,-.46,mt+.03,at-et+.04,.11,ot?Ui:pe()>.64?"#d4a46e":"#283036"),!ot){let xt=new We(mt-.08,at-et-.1);xt.rotateY(d),xt.translate(h+m*q-s*.285,gt,-u-y*q+r*.285),Nc.push(xt)}if(n===-10&&b===0){A(q,gt,-.389,mt-.02,at-et-.03,.023,"#422521");for(let xt=0;xt<7;xt++)A(q,at-.076-.066*xt,-.326,mt-.035,.043,.035,"#c9a274");A(q-.244,at-.304,-.359,.019,.61,.019,ae),A(q-.244,at-.641,-.355,.285,.114,.101,"#d4a46e"),A(q-.244,at-.72,-.354,.102,.084,.086,"#ffec93"),A(q,et+.554,-.345,mt-.049,.045,.096,Ui);for(let xt=-2;xt<=2;xt++){let st=.12+.084*Math.sin(xt*3.71+J);A(q+xt*.167,et+.58+st/2,-.348,.097,st,.065,xt%2?"#bd7751":"#528274"),A(q+xt*.167,et+.6+st,-.349,.051,.066,.047,"#cfab6b")}for(let xt of[-1,1]){A(q+xt*(mt*.5+.05),gt,.042,.106,at-et+.2,.151,"#e0c0a3");for(let st=0;st<6;st++)A(q+xt*(mt*.5+zt*.5),.53+st*.47,.004,zt-.009,.012,.013,"#ab8372")}A(q,at+.083,.081,mt+.398,.125,.265,"#f2d5b2"),A(q,at+.212,.023,.179,.205,.295,"#dfbb94")}for(let xt of[-1,1])A(q+xt*(mt/2-.048),gt,-.244,.096,at-et,.118,v);if(A(q,gt,-.235,.068,at-et,.12,v),A(q,at-.54,-.221,mt,.078,.127,v),A(q,at-.05,-.22,mt,.105,.12,v),!c){if(A(q,et+.05,-.221,mt,.11,.13,v),(a==0&&b<2||a==2)&&A(q,gt,-.23,mt,.052,.11,v),ot){for(let xt of[-1,1]){A(q+xt*.389,1.08,-.32,.69,1.85,.19,v);for(let st of[.67,1.49])A(q+xt*.389,st,-.2,.55,.68,.06,"#835536"),A(q+xt*.389,st,-.16,.443,.55,.04,Ui);A(q+xt*.12,1.08,-.123,.045,.29,.04,"#edbb66"),A(q+xt*.943,1.2,.1,.235,2.42,.33,R)}for(let xt=0;xt<15;xt++){let st=(xt+.5)*Math.PI/15;A(q+Math.cos(st)*.914,2.36+.914*Math.sin(st),.13,.19,xt==7?.33:.22,.26,R,st-Math.PI/2)}A(q,.135,.23,mt+.56,.15,.59,sn)}else if(A(q,et-.07,.016,mt+.35,.14,.42,R),A(q,et-.18,.025,mt+.12,.083,.17,_),b>=C||a==1){for(let xt of[-1,1])A(q+xt*(mt+.125)/2,gt,.055,.126,at-et,.155,R);if(A(q,at+.055,.07,mt+.35,.15,.21,R),J%3==1||l){A(q,at+.22,.125,mt+.57,.107,.36,R);for(let xt of[-1,1])A(q+xt*.49,at+.36,.12,1.04,.105,.25,R,-xt*.25)}}if(!b&&Q)for(let xt=0;xt<9;xt++){let st=xt%2?vs:a==2?"#365b53":"#933e33";Qe(Ci.clone().scale(.262,.055,1.04).rotateX(.35),st,h+m*(q+.26*(xt-4))+s*.48,at+.08,u+y*(q+.26*(xt-4))+r*.48,0,d),A(q+.26*(xt-4),at-.19,.955,.262,.2,.064,st)}if(b===1&&!l&&(J===2||J===p-3)&&p>=5){A(q,et-.15,.49,2.44,.21,1.14,R),A(q,et+.82,1.01,2.36,.068,.07,ae);for(let xt=-8;xt<=8;xt++)A(q+xt*.14,et+.38,1,.034,.88,.035,ae),A(q+xt*.14,et+.43,1,.072,.07,.07,ae);for(let xt of[-1,1])A(q+xt*1.11,et+.82,.52,.06,.06,1,ae),A(q+xt*.76,et-.4,.3,.17,.38,.56,R)}}}}if(D(.163,.245,.125,"#827366"),D(.26+C*3.42,.19,.21,R),D(g-.26,.23,.16,R),D(g-.065,.14,.31,R),D(g+.06,.14,.45,vs),A(0,g+.183,.09,f+.32,.12,.86,Ss),!c){for(let b=.29;b<f-.15;b+=.49)A(b-f/2,g-.43,.116,.16,.19,.273,R);for(let b of[-1,1]){A(b*(f/2-.22),g/2,.039,.33,g-.48,.141,R);for(let F=0;F<C*7;F++)A(b*(f/2-.22),.54+F*.48,.122,.4,.405,.095,_)}l||A(-f/2+.53,g*.5,.112,.102,g,.102,Ss)}}function oo(n,t,e,i,s,r,o,a){let l=[[0,a],[0,r],[s,r],[s,0],[a,0]];a||l.pop();let c=Math.min(3,Math.min(s,r)*.235),f=Math.min(s,r)*.385,h=l.map(([m,y])=>[n+e*(m*(1+.68/s)-.34),o+.22,-t-i*(y*(1+.68/r)-.34)]),u=l.map(([m,y])=>[n+e*(f+m*(s-2*f)/s),o+.22+c,-t-i*(f+y*(r-2*f)/r)]);function d(m,y,g){let p=new Mn;p.setAttribute("position",new Te([...m,...y,...g],3)),p.setIndex([0,1,2]),p.computeVertexNormals(),p.attributes.normal.getY(0)<0&&(p.setIndex([2,1,0]),p.computeVertexNormals()),p.setAttribute("uv",new Te([0,0,1,0,1,1],2)),Qe(p,Ss,0,0,0)}for(let m=0;m<l.length;m++){let y=(m+1)%l.length;d(h[m],h[y],u[y]),d(h[m],u[y],u[m]),m>0&&y>0&&d(u[0],u[m],u[y])}for(let m of[.27,.72]){let y=n+e*s*m,g=t+i*r*.26;pt(y,o+2.42,g,.83,2.98,.81,"#aa7963"),pt(y,o+3.9,g,.99,.18,.95,sn),pt(y,o+4.07,g,.78,.19,.68,Ss)}}var W_={3:[[.13,.48,.034,[.048,.109,.19,.296,.371,.453,.526,.595,.678,.749,.817,.89,.958]],[.705,.996,.038,[.042,.104,.295,.375,.454,.531,.602,.682,.755,.823,.897,.96]]],4:[[.19,.47,.032,[.022,.118,.211,.319,.392,.466,.536,.617,.704,.794,.875,.957]],[.72,.995,.035,[.014,.115,.22,.318,.394,.709,.794,.887,.971]]],6:[[.113,.35,.052,[.087,.204,.324,.435,.558,.687,.797,.896]],[.63,.887,.052,[.08,.203,.32,.438,.555]],[.57,.743,.042,[.816,.914]]],8:[[.075,.173,.044,[.14,.22,.303,.46,.547,.64,.783,.865,.946]],[.34,.48,.045,[.138,.222,.306,.463,.55,.632,.787,.867,.949]],[.61,.741,.045,[.137,.221,.303,.461,.546,.63,.782,.87,.95]],[.879,.998,.075,[.476,.605,.864]]],10:[[.158,.383,.087,[.21,.404,.604,.805]],[.674,.914,.079,[.206,.407,.604,.803]]],12:[[.124,.377,.136,[.229,.529,.815]],[.59,.864,.16,[.174,.491,.794]]]};function X_(n,t,e,i,s){let r=n-.29;pt(r,i,t,.018,s,e,"#33271f");let o=["#c4673e","#bb8e47","#648078","#445774","#954040","#f4dcb1"];for(let a=0;a<4;a++){let l=i-s*.5+a*s/4;pt(r+.035,l,t,.072,.039,e,"#ae7246");let c=-e/2+.09;for(;c<e/2-.11;){let f=.043+pe()*.087,h=s*(.11+pe()*.099);pt(r+.013,l+.02+h*.5,t+c,.026,h,f,o[Math.floor(pe()*6)]),pt(r+.031,l+.041+h*.7,t+c,.005,.025,f*.72,"#dac898"),c+=f+.011}}}function q_(n,t,e){let i=Math.sign(n);pt(n-i*.16,1.624,t,.067,.407,.562,"#4e3a2b"),bs(n-i*.201,1.629,t,e,.51,-i*Math.PI/2,"#325650",1.59);for(let s of[-1,1])for(let r of[-1,1])_i(Sc,n-i*.21,1.62+s*.181,t+.244*r,.018,.018,.018,"#dbac62")}function Y_(n,t,e,i,s,r,o){let a=Math.sign(i),l=e-t,c=(e+t)/2,f=R=>c-a*(R-.5)*l,h=R=>s-R*(s-r),u=-a*Math.PI/2,d=H_.load("../upper/"+n+".webp",()=>{Tc++,kn=!0,Tc===6&&_x()},void 0,()=>{Pt("note").textContent="\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F \u0444\u0430\u0441\u0430\u0434 \u2116 "+n});d.colorSpace=He,d.anisotropy=Math.min(8,xi.capabilities.getMaxAnisotropy());let m=[];function y(R,v,A,D,C=0){if(A-R<1e-5||D-v<1e-5)return;let b=new We((A-R)*l,h(v)-h(D)),F=b.attributes.uv;for(let $=0;$<4;$++)F.setXY($,$%2?A:R,$<2?1-v:1-D);b.rotateY(u),b.translate(i+a*C,(h(v)+h(D))/2,-f((R+A)/2)),m.push(b)}let g=n==12?"#d7a48a":n==8?"#dfc9af":"#f5e1be",p=n==6?"#ede1ce":"#4f3527",S=0;for(let[R,v,A,D]of W_[n]){y(0,S,1,R),S=v;let C=0;for(let b of D){let F=Math.max(0,b-A/2),$=Math.min(1,b+A/2);y(C,R,F,v),C=$,y(F,R,$,v,.308);let J=f((F+$)/2),q=($-F)*l,ot=h(R)-h(v),Q=(h(R)+h(v))/2;for(let et of[-1,1])pt(i+a*.155,Q,J+et*(q/2+.015),.326,ot+.04,.048,o),pt(i+a*.155,Q+et*ot/2,J,.326,.056,q+.05,o),pt(i-a*.04,Q,J+et*(q/2+.051),.113,ot+.08,.091,g),pt(i+a*.207,Q,J+et*(q/2-.045),.09,ot,.076,p);n===3&&R>.6&&b<.12&&X_(i,J,q-.06,Q,ot-.1);let mt=new We(q-.08,ot-.06);mt.rotateY(u),mt.translate(i+a*.249,Q,-J),Nc.push(mt),pt(i+a*.194,Q,J,.079,ot,.049,p),pt(i+a*.185,Q+ot*.199,J,.081,.065,q,p),pt(i-a*.064,h(v)-.058,J,.42,.119,q+.39,g),pt(i-a*.049,h(R)+.06,J,.207,.123,q+.28,g),R<.44&&n!=6&&pt(i-a*.094,h(R)+.152,J,.328,.085,q+.44,g)}y(C,R,1,v)}y(0,S,1,1);let x=new ue(Kn(m),new Xe({map:d,side:Ye}));x.receiveShadow=x.castShadow=!0,Je.add(x),pt(i+a*5.38,s/2,c,9.96,s,l,o),pt(i-a*.025,r/2,c,.16,r,l,n==8?"#905441":"#ad8066");let _={3:.55,4:.57,6:.48,8:.52,10:.55,12:.51}[n];for(let[R,v,A]of[[.16,.18,.22],[r,.17,.074],[h(_),.217,.12],[s-.22,.29,.18],[s,.48,.16],[s+.15,.63,.16]])pt(i-a*.067,R,c,v,A,l,R==.16?"#82756a":g);for(let R=t+.3;R<e;R+=.52)pt(i-a*.124,s-.39,R,.24,.2,.156,g);for(let R of[-1,1]){let v=c+R*(l/2-.22);pt(i-a*.062,s*.49,v,.17,s*.974,.37,g),xe(i-a*.19,s*.493,v-R*.21,.063,s*.98,"#665c50"),pt(i+a*.21,s*.5,c+R*(l/2-.055),.46,s,.11,o)}if(oo(i,t,a,1,10.4,l,s,0),n===8)for(let R of[.055,.368,.704,.989])pt(i-.14,6.97,f(R),.42,13.7,.79,g),pt(i-.22,13.61,f(R),.72,.39,1.16,g);if(n===10){let R=new Vs;R.moveTo(-6,0),R.lineTo(0,3.6),R.lineTo(6,0),R.closePath();let v=new ue(new Yr(R,{depth:1.7,bevelEnabled:!1}),new Xe({color:16172650,side:Ye}));v.position.set(i+1.38,s,-c),v.rotation.y=-Math.PI/2,v.castShadow=v.receiveShadow=!0,Je.add(v);for(let A of[-1,1])Qe(Ci.clone().scale(.58,.26,7.12),hr,i-.32,s+1.8,c+A*3,A*.54);Qe(new we(.73,.73,.16,24),ai,i-.36,s+1.15,c,0,0,Math.PI/2)}if(n==3||n==4)for(let R of n==4?[.55]:[.19,.378,.532]){let v=f(R),A=h(.549),D=n==4?5.45:2.91;pt(i-a*.55,A,v,1.19,.17,D,g);for(let C=-D/2;C<=D/2;C+=.143)pt(i-a*1.08,A+.53,v+C,.041,1,.041,ae);for(let C of[-1,1])pt(i-a*.56,A+1.03,v+C*D*.49,1.08,.075,.066,ae),pt(i-a*.31,A-.32,v+C*D*.369,.62,.51,.22,g);for(let C of[.19,1.03])pt(i-a*1.08,A+C,v,.077,.079,D,ae);if(n===4)for(let C=-2;C<=2;C++){pt(i-a*1.15,A+.84,v+C,.34,.28,.91,"#8e4530");for(let b=-1;b<=1;b++)qn(i-a*1.18,A+1.02,v+C+b*.27,.198,b?"#466c32":"#be4940")}}for(let R of{3:[.19],4:[.532],6:[.69],8:[.17,.87]}[n]||[]){let v=f(R),A=n==4?2.64:2.25;for(let D of[-1,1])pt(i-a*.143,1.48,v+D*A/2,.38,2.93,.216,g),pt(i-a*.19,2.91,v+D*A/2,.49,.18,.4,g);if(n==4)for(let D=0;D<19;D++){let C=(D+.5)*Math.PI/19;Qe(Ci.clone().scale(.44,.24,.235),"#ffe5bd",i-a*.17,2.91+Math.sin(C)*A/2,v+Math.cos(C)*A/2,C)}else pt(i-a*.21,3.078,v,.68,.238,A+.51,g)}}for(let[n,t,e,i,s,r,o]of[[12,80,89,6,8.6,.35,"#bd5d40"],[3,1,53,-7.3,10,.25,"#e6dac2"],[4,-3,32,5.2,8.6,.65,"#e6ae80"],[6,32,50,5.55,8.2,1.35,"#e9bba6"],[8,50,68,5.94,16,1.3,"#d2a58f"],[10,68,80,6,8.5,.95,"#f9cf72"]])Y_(n,t,e,i,s,r,o);function Ef(n,t,e,i,s){let r=Math.sign(n),o=Math.max(2,Math.round(i/3.42)),a=3.42*o+.26,l=11,c=Math.abs(n)>15,f=Math.ceil((e-t)/(c?40:25)),h=(e-t)/f;for(let u=0;u<f;u++){let d=t+u*h,m=Math.abs(Math.floor(d/6)+u+5)%5;n===-10&&(m=0),or(n,d,n,d+h,-r,0,o,m,!1,c),pt(n+r*(l+.72)/2,a/2,d+h/2,l-.72,a,h,s),oo(n,d,r,1,l,h,a,0)}for(let u of[-1,1]){let d=u<0?t:e;pt(n+r*.36,a/2,d-u*.11,.72,a,.23,sn);for(let m=0;m<o;m++)pt(n+r*l/2,3.42*m+.31,d+u*.021,l,.174,.23,sn)}}for(let n of[[-10,53,94,20.5,"#cba88a"],[6.1,89,107,8,"#efc99c"],[-13,-56,1,14,"#dfac82"],[5.45,-68,-3,10.6,"#efd792"]])Ef(...n);for(let[n,t,e,i,s,r,o,a,l]of[[1,1,6.8,144,21,20,4,0,3.2],[-1,1,6,146,19,21,4,3,1.95],[1,-1,6,125,18,23,2,2,0],[-1,-1,7,126,32,26,3,1,0]]){let c=n*e,f=o*3.42+.26;or(c,i+t*l,c,i+t*s,-n,0,o,a),or(c+n*l,i,c+n*r,i,0,-t,o,a),l&&or(c,i+t*l,c+n*l,i,-n*Math.SQRT1_2,-t*Math.SQRT1_2,o,a,!0),oo(c,i,n,t,r,s,f,l),pt(c+n*(r/2+2.4),f/2,i+t*(s/2+2.4),r-4.8,f,s-4.8,sn),pt(c+n*r/2,f+1.17,i+t*s/2,r-5.6,1.7,s-5.6,Ss);for(let h=0;h<3;h++){let u=e+r+18*h,d=[3,2,4][(h+a)%3];or(n*u,i,n*(u+18),i,0,-t,d,(a+h+1)%5,!1,!0),oo(n*u,i,n,t,18,13,d*3.42+.26,0),pt(n*(u+9),1.71*d+.25,i+t*6.6,18,3.42*d+.5,12,sn)}if(t>0){Ef(c,i+s,211,10.7,sn);for(let h=0;h<3;h++)ts(n*(5.2+h*2),189+h*6)}bs(c+n*(l+2.1),3.55,i-t*.24,"\u041A\u0410\u041C\u0421\u0410\u041C\u041E\u041B\u042C\u0421\u041A\u0410\u042F",3.1,t===1?0:Math.PI,"#094363",6),bs(c-n*.26,3.55,i+t*(l+2.1),"\u0420\u042D\u0412\u0410\u041B\u042E\u0426\u042B\u0419\u041D\u0410\u042F",3,-n*Math.PI/2,"#094363",6)}for(let n of[-1,1]){for(let t=0;t<8;t++){let e=n*(14+8*t);if(t%2===0){let i=t%4?141:129;xe(e,1.88,i,.138,3.76,"#65503e"),Af(e,i,4.07,1.71)}xe(e,2.1,135+(t%2?-6:6),.067,4.3,ae),qn(e,4.32,135+(t%2?-6:6),.26,"#ffedae")}for(let t=-3;t<=3;t++){let e=n*(82+pe()*8);(n>0||Math.abs(t)>1)&&ts(e,135+t*4)}if(!(n<0)){pt(95*n,8,135,12,16,72,"#cba983");for(let t=2;t<16;t+=3.4)for(let e=105;e<165;e+=3)pt(89*n,t,e,.15,2,1.4,ai)}}for(let n=0;n<5;n++){let t=(n-2)*11;pt(t,6,236,11,12,14,n%2?sn:vs);for(let e of[2,5.8,9.6])for(let i of[-3,0,3])pt(t+i,e,228.96,1.5,2.31,.14,Ss)}var lp=Ms(!1);lp.repeat.set(36,3);Bi(lp,0,.079,135,180,11,-Math.PI/2);for(let n of[127.8,142.2])for(let t of[-1,1]){let e=Ms(!0);e.repeat.set(20,1),Bi(e,t*44,.137,n,80,3.42,-Math.PI/2),pt(t*44,.085,n+(n<130?1.68:-1.68),80,.146,.18,hr)}for(let n of[-10,10])for(let t=131;t<140;t+=1.3)pt(n,.085,t,2.7,.009,.57,"#e9ddc3");for(let[n,t,e,i]of[[-146,-275,-109,15],[177,-270,-60,22],[45,-189,-135,13],[-111,-267,-200,11],[-31,-237,-202,11],[-97,-59,-20,9],[68,-76,-31,13]])Ef(n,t,e,i,sn);var ir=new ue(Kn(Nc),new ps({color:7901857,transparent:!0,opacity:.54,specular:15658734,shininess:32,side:Ye,depthWrite:!1}));Je.add(ir);for(let[n,t,e]of[[5.2,26,4],[-7.3,50,3],[5.55,48,6],[5.94,66,8],[6,79,10],[6,88,12]]){let i=Math.sign(n);bs(n-i*.32,2.75,t,"\u0420\u042D\u0412\u0410\u041B\u042E\u0426\u042B\u0419\u041D\u0410\u042F  "+e,2,-i*Math.PI/2,"#134b69",6)}function _i(n,t,e,i,s,r,o,a,l){let c=Math.round(t/25)+":"+Math.round(i/30)+":"+n.id;ca.has(c)||ca.set(c,{shape:n,items:[]}),ca.get(c).items.push([new Pe().compose(new z(t,e,-i),l||new Wn,new z(s,r,o)),a])}function Xn(n=0,t=0,e=0){return new Wn().setFromEuler(new Nn(n,t,e))}function En(n,t,e,i,s,r,o,a){let l=new z(i-n,s-t,e-r),c=l.length();_i(op,(n+i)/2,(t+s)/2,(e+r)/2,o,c,o,a,new Wn().setFromUnitVectors(fo,l.normalize()))}function Z_(){for(let{shape:n,items:t}of ca.values()){let e=new Zi(n,n===ma?cp:new Xe({side:Ye}),t.length);t.forEach(([i,s],r)=>{e.setMatrixAt(r,i),e.setColorAt(r,new oe(s))}),e.computeBoundingSphere(),e.userData.range=n===ur||n===op?145:82,e.castShadow=n!==ma,e.receiveShadow=!0,Je.add(e),rp.push(e)}ca.clear()}function J_(){let n=document.createElement("canvas");n.width=128,n.height=192;let t=n.getContext("2d");t.translate(64,188);let e=t.createLinearGradient(-61,0,61,-8);e.addColorStop(0,"#91ad68"),e.addColorStop(.46,"#f6ffbd"),e.addColorStop(.54,"#c8e199"),e.addColorStop(1,"#6a994c"),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-75,-52,-82,-108,0,-184),t.bezierCurveTo(72,-127,79,-44,0,0),t.fillStyle=e,t.fill(),t.clip(),t.strokeStyle="#f5ffbcaa",t.lineWidth=3,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-177),t.stroke();for(let s of[-1,1])for(let r=19;r<170;r+=16)t.lineWidth=1.6,t.beginPath(),t.moveTo(0,-r),t.quadraticCurveTo(s*31,-r-8,s*59,-r-50),t.stroke();let i=new Cn(n);return i.colorSpace=He,i.anisotropy=4,i}var ma=new We(1,1,2,2),$_=ma.attributes.position;for(let n=0;n<9;n++)$_.setZ(n,(n%3===1?.075:0)-(n<3?.155:0));ma.computeVertexNormals();var cp=new Xe({map:J_(),alphaTest:.4,side:Ye});cp.onBeforeCompile=n=>{n.uniforms.seconds=ys.material.uniforms.seconds,n.vertexShader=`uniform float seconds;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float wave=seconds*1.24+instanceMatrix[3].x*.72+instanceMatrix[3].z*.89+instanceMatrix[3].y*3.;
 transformed.x+=uv.y*(.034*sin(wave)+.014*sin(2.2*wave));`)};function io(n,t,e,i,s=!1){let r=["#224d28","#417c36","#528039","#649932","#84b638","#bfd85c"];_i(ur,n,t,e,i*.8,i*.84,i*.83,r[0]);for(let o=0;o<46;o++){let a=pe()*1.69-.69,l=o*2.39996,c=Math.sqrt(1-a*a),f=i*(.67+pe()*.25),h=Math.sin(l),u=Math.cos(l),d=n+h*c*f,m=e+u*c*f,y=Math.min(5,Math.max(0,Math.floor((a+.71)*2.1+pe()*1.6)));_i(ur,d,t+f*a,m,i*.29,i*.18,i*.31,r[Math.max(y-1,0)],Xn(a,l,pe()));for(let g=0;g<4;g++){let p=i*(.39+.24*pe());_i(ma,d+h*i*.188,t+f*a+(pe()-.29)*i*.3,m+u*i*.188,p*.68,p,p,r[y],Xn(.21+a*.76,Math.PI-l+g*1.55,pe()*2-1))}if(s&&o%5===0&&a>.1){let g=t+f*a+.131;for(let p=0;p<5;p++)_i(Sc,d+Math.cos(p*1.257)*.032,g,m+Math.sin(p*1.257)*.032,.026,.028,.029,o%2?"#fa5354":"#ffe7c1");_i(Sc,d,g+.021,m,.017,.022,.017,"#fac74a")}}}function Af(n,t,e,i){for(let s=0;s<11;s++){let r=s*2.399,o=i*(.35+.48*pe()),a=n+o*Math.sin(r),l=t+o*Math.cos(r),c=e+i*(pe()-.36);En(n,e-2,t,a,c,l,.083,"#5f4936"),_i(ur,a,c,l,.64*i,.69*i,.64*i,"#405f33",Xn(r,.4));for(let f=0;f<42;f++){let h=pe()*2-1,u=Math.sqrt(1-h*h)*i*.62,d=f*2.4;_i(ur,a+u*Math.sin(d),c+h*.59*i,l+u*Math.cos(d),.28*i,.126*i,.199*i,["#344e2c","#476932","#618335","#84a244","#a4b34d"][Math.min(4,Math.floor((h+1)*1.55+pe()*2))],Xn(h,d,r))}}}function Cf(n,t){pt(n,.32,t,.69,.48,1.49,"#523325");for(let e of[-1,1])for(let i=0;i<4;i++)pt(n+e*.347,.165+.112*i,t,.048,.096,1.49,i%2?"#ad6741":"#985436");for(let e of[-1,1])pt(n,.34,t+e*.67,.774,.635,.074,ai);for(let e=-1;e<=1;e++)io(n,.71,t+e*.49,.35,!0)}function Rf(n,t,e){for(let i=0;i<6;i++)pt(n+(i-2.5)*.091,.51,t,.078,.066,2.01,i%2?"#aa633c":"#bb7642");for(let i=0;i<4;i++)pt(n+e*(.25+i*.02),.67+.105*i,t,.066,.085,2.01,i%2?"#b26839":"#d18a53",-e*.17);for(let i of[-1,1]){let s=t+i*.799;for(let r of[-1,1])En(n+r*.236,.055,s,n+r*.142,.477,s,.047,ae),_i(Sc,n+e*.208,.76,s,.024,.024,.024,"#b9914c");pt(n,.442,s,.57,.063,.079,ae),En(n+e*.174,.402,s,n+e*.337,1.07,s,.04,ae),En(n-e*.188,.5,s,n-e*.188,.756,s,.027,ae),En(n-e*.19,.75,s,n+e*.27,.75,s,.031,ae)}}function K_(n,t,e,i,s=Math.PI/2){let r=Math.sin(s),o=Math.cos(s);for(let c of[-1,1])for(let f of[-1,1])En(n+c*.275*o+f*.23*r,.062,t+c*.275*r-f*.23*o,n+c*.275*o,1.14,t+c*.275*r,.029,"#97512a");let a=document.createElement("canvas");a.width=320,a.height=460;let l=a.getContext("2d");l.fillStyle="#1c3531",l.fillRect(0,0,320,460),l.strokeStyle="#d5a878",l.lineWidth=9,l.strokeRect(5,5,310,450),l.textAlign="center",l.fillStyle="#f2e7ca",l.font="italic bold 43px serif",l.fillText(e,160,77,270),l.fillStyle=i,l.font="bold 27px serif",l.fillText("\u2727   \u2727   \u2727",160,121),l.strokeStyle="#ffefce",l.lineWidth=4,l.beginPath(),l.arc(151,183,47,0,Math.PI),l.closePath(),l.stroke(),l.beginPath(),l.arc(206,197,15,-Math.PI/2,Math.PI/2),l.stroke();for(let c of[-1,0,1])l.beginPath(),l.moveTo(150+c*19,174),l.bezierCurveTo(138+c*19,156,165+c*19,154,152+c*19,137),l.stroke();l.font="italic 32px serif",["\u042D\u0441\u043F\u0440\u044D\u0441\u0430","\u041A\u0430\u043F\u0443\u0447\u044B\u043D\u0430","\u041A\u0440\u0443\u0430\u0441\u0430\u043D\u044B"].forEach((c,f)=>l.fillText(c,160,296+f*55)),Bi(new Cn(a),n+r*.16,.673,t-o*.16,.55,.842,0,s)}function j_(n,t,e,i){for(let s of[-1,1])En(n+s*.24,.058,t-e*.208,n+s*.183,.478,t+e*.157,.022,ae),En(n+s*.236,.058,t+e*.21,n+s*.19,.474,t-e*.148,.022,ae),En(n+s*.185,.45,t+e*.16,n+s*.19,.977,t+e*.23,.021,ae);for(let s=0;s<4;s++)pt(n,.49,t+(s-1.5)*.089,.455,.047,.082,i);for(let s=0;s<3;s++)pt(n,.74+s*.092,t+e*(.193+.011*s),.452,.073,.039,i)}function Q_(){let n=document.createElement("canvas");n.width=1024,n.height=256;let t=n.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#570e22"),e.addColorStop(.08,"#8f1628"),e.addColorStop(.81,"#aa2430"),e.addColorStop(1,"#6d0b1d"),t.fillStyle=e,t.fillRect(0,0,1024,256),t.fillStyle="#f1c577",t.fillRect(0,12,1024,6),t.fillRect(0,234,1024,6),t.font='bold 167px Georgia, "Times New Roman", serif',t.textAlign="center",t.textBaseline="middle",t.fillStyle="#531328",t.fillText("\u0410\u043B\u0438\u0432\u0430\u0440\u0438\u044F",516,139,827),t.fillStyle="#fff6d8",t.fillText("\u0410\u043B\u0438\u0432\u0430\u0440\u0438\u044F",512,133,827);for(let s of[55,969])t.fillStyle="#ebc56a",t.beginPath(),t.moveTo(s,90),t.lineTo(s+21,128),t.lineTo(s,166),t.lineTo(s-21,128),t.fill();for(let s=0;s<1024;s+=3)t.fillStyle=s%2?"#00000009":"#ffffff0c",t.fillRect(s,0,1,256);let i=new Cn(n);return i.colorSpace=He,i.anisotropy=8,i}var hp=[],fp=[[19,59,1],[20,59,-1],[21,72,1],[22,82,-1],[23,85,1],[27,75,-1],[28,88,1]];function tx(n,t){let i=Math.PI/4,s=1.422*Math.cos(i/2);for(let r=0;r<8;r++){let o=r*i,a=o-i/2,l=r%2?"#a1192c":"#bd2632";Qe(new we(.048,1.422,.595,1,1,!0,a,i),l,n,2.856,t);let c=new we(.048,1.422,.595,1,1,!0,a,i),f=c.index.array;for(let u=0;u<f.length;u+=3){let d=f[u];f[u]=f[u+1],f[u+1]=d}c.computeVertexNormals(),Qe(c,"#a93037",n,2.848,t),En(n,3.11,t,n+1.422*Math.sin(a),2.544,t-1.422*Math.cos(a),.018,"#ecd49a"),En(n,2.13,t,n+.846*Math.sin(a),2.758,t-.846*Math.cos(a),.014,"#72543b");let h=new We(2*1.422*Math.sin(i/2)+.002,.263);h.rotateY(o),h.translate(n+s*Math.sin(o),2.432,-t+s*Math.cos(o)),hp.push(h)}xe(n,2.167,t,.068,.136,"#694932")}function ex(){let n=new ue(Kn(hp),new dn({map:Q_()}));n.castShadow=!0,Je.add(n),Je.add(new ue(n.geometry,new Xe({side:bn,color:"#831b29"})))}function nx(n,t,e){for(let s of[-1,1])pt(-9.42,3.866,n+s*1.45,1.23,.064,.067,ae);pt(-8.772,3.866,n,.139,.596,3.76,"#543421"),bs(-8.689,3.866,n,e,3.71,Math.PI/2,t,6.4);for(let s of[-3,0,3]){let r=n+s;xe(-7.54,1.478,r,.036,2.84,"#795130"),xe(-7.54,.427,r,.052,.79,ae),xe(-7.54,.109,r,.29,.092,ae),xe(-7.54,.829,r,.56,.065,"#ad734c",.56,24),tx(-7.54,r),qn(-7.54,3.16,r,.064,"#b48144");for(let o of[-1,1]){j_(-7.54,r+o*.865,o,s===0?"#be7a4c":t);let a=-7.54+o*.129,l=r+o*.332;xe(a,.884,l,.104,.019,"#f7ead5"),fp.some(([,c,f])=>c===r&&f===o)||(xe(a,.936,l,.053,.089,"#ffefd8",.068),xe(a,.982,l,.058,.005,"#542512"),Qe(new oi(.036,.009,5,10),"#f8ead3",a+.063,.939,l))}xe(-7.54+.257,.956,r,.052,.196,"#498485",.036);for(let o=0;o<3;o++)En(-7.54+.257,1.01,r,-7.54+.211+o*.043,1.184,r,.008,"#607832");qn(-7.54+.263,1.19,r,.055,"#ffbd4f")}K_(-5.89,n+2.61,"\u041A\u0430\u0432\u0430",t,2.36)}for(let[n,t,e]of[[59,"#9a402a","\u041A\u0410\u0412\u042F\u0420\u041D\u042F"],[72,"#1f665b","\u0417\u042F\u041B\u0401\u041D\u042B \u0414\u0412\u041E\u0420"],[85,"#354e65","\u041F\u042F\u041A\u0410\u0420\u041D\u042F"]])nx(n,t,e);ex();for(let n of[20,32,48,55,64,78,90,95,112,122])Cf(-5.86,n);for(let n of[96,116,56])Cf(5.12,n);for(let n of[4,24,42,102,118,-32,-54])Rf(-6.02,n,-1);for(let n of[94,112,-44])Rf(5.25,n,1);for(let[n,t]of[[-5.95,8],[-5.8,38],[-6,108],[5.36,100],[5.45,119],[-5.8,-28],[-6,-46]])xe(n,.39,t,.3,.65,"#905439",.46),xe(n,.71,t,.49,.08,"#ae6845"),io(n,1.054,t,.541),io(n,1.54,t,.38),io(n,1.893,t,.257);function up(n,t,e,i){let s=document.createElement("canvas");s.width=512,s.height=704;let r=s.getContext("2d");r.fillStyle=e,r.fillRect(0,0,512,704),r.strokeStyle="#f5ce87",r.lineWidth=5,r.strokeRect(12,12,488,680),r.fillStyle="#f2b35d",r.beginPath(),r.arc(338,206,116,0,7),r.fill();for(let o=0;o<10;o++){let a=21+o*53,l=390+Math.sin(o*7)*48;r.fillStyle=["#d27852","#b0c1ac","#fff0c9"][o%3],r.fillRect(a,l,54,157),r.beginPath(),r.moveTo(a,l),r.lineTo(a+26,l-39),r.lineTo(a+54,l),r.fill(),r.fillStyle="#273847";for(let c=0;c<4;c++)r.fillRect(a+9+c%2*23,l+13+(c>>1)*42,10,21)}r.fillStyle="#fff4d3",r.fillRect(151,271,81,236),r.beginPath(),r.moveTo(144,271),r.lineTo(191,122),r.lineTo(239,271),r.fill(),r.fillStyle="#274150",r.beginPath(),r.arc(192,310,26,0,7),r.fill(),r.strokeStyle="#fff6d4",r.beginPath(),r.moveTo(191,288),r.lineTo(191,311),r.lineTo(209,316),r.stroke();for(let o=0;o<4;o++){let a=61+o*104,l=96+Math.cos(o*4)*38;r.beginPath(),r.moveTo(a-35,l-12),r.quadraticCurveTo(a-14,l-21,a,l),r.quadraticCurveTo(a+11,l-21,a+37,l-17),r.stroke()}r.fillStyle=e,r.fillRect(0,521,512,160),r.fillStyle="#ffeac5",r.textAlign="center",r.font="bold 62px serif",r.fillText(i,256,603,442),r.font="28px serif",r.fillText("\u0412\u0415\u0420\u0425\u041D\u0406 \u0413\u041E\u0420\u0410\u0414",256,651),Bi(new Cn(s),n,1.94,t,1.24,1.71,0,n<0?Math.PI/2:-Math.PI/2)}up(-9.76,73.5,"#285053","\u041C\u0406\u041D\u0421\u041A");up(-9.76,88.5,"#84432e","\u041C\u0406\u041D\u0421\u041A");for(let[n,t,e,i]of[[-7.3,6,"\u041A\u041D\u0406\u0413\u0406","#624b3c"],[-7.3,45,"\u041A\u0412\u0415\u0422\u041A\u0406","#32574c"],[6.1,102,"\u041A\u0410\u0412\u0410","#844838"],[-7,115,"\u0427\u0410\u0419","#5a5236"],[5.94,63,"\u041C\u0410\u0421\u0422\u0410\u0426\u0422\u0412\u0410","#394761"],[5.45,-16,"\u041A\u0420\u0410\u041C\u0410","#924933"],[-13,-31,"\u0425\u041B\u0415\u0411","#854836"]]){let s=Math.sign(n);pt(n-s*.85,3.65,t,1.77,.063,.062,ae);for(let r of[.49,1.47])pt(n-s*r,3.51,t,.034,.34,.034,ae);pt(n-s*.98,3.05,t,1.36,.67,.123,Ui);for(let r of[-1,1])bs(n-s*.98,3.05,t+r*.07,e,1.32,r===1?Math.PI:0,i,2.15)}for(let[n,t]of[[-7.3,18],[5.55,37.5],[5.94,52.55],[6,86]]){let e=Math.sign(n);for(let i=0;i<3;i++)pt(n-e*(.47-i*.109),.106+.102*i,t,1.08-i*.235,.113,2.17-i*.084,"#a89780");for(let i of[-1,1]){pt(n-e*.11,1.462,t+i*.414,.151,2.37,.784,Ui),pt(n-e*.206,1.824,t+i*.414,.07,1.399,.604,"#35505b");for(let s of[1.26,1.83,2.37])pt(n-e*.259,s,t+i*.414,.041,.057,.633,"#a77143");pt(n-e*.238,1.816,t+i*.414,.052,1.43,.045,Ui),pt(n-e*.221,.729,t+i*.414,.075,.57,.643,"#925832"),pt(n-e*.265,.729,t+i*.414,.044,.436,.516,Ui),pt(n-e*.316,1.136,t+i*.136,.058,.348,.049,"#deb365")}}for(let n=-54;n<127;n+=9)for(let t=n<0?-25:-10;t<=10;t++){let e=n<0?t+7.5:t,i=n<0?.004:.012,s=7.1+i*e**2;pt(t*.52,s,n,.55,.025,.025,ae,e*i*3.8),t%2==0&&pt(t*.52,s-.09,n,.094,.16,.094,"#ffec93")}var dp=Ms(!0);dp.repeat.set(105,80);Bi(dp,0,-.16,-45,450,500,-Math.PI/2);pt(157,-.13,-190,24,.11,280,"#6c777a");for(let n=-315;n<-60;n+=7)pt(157,-.064,n,.19,.04,4,hr);function ts(n,t){xe(n,2,t,.174,4.2,"#584534"),Af(n,t,4.56,1.95)}for(let n=0;n<15;n++)n!==12&&n!==13&&ts(127,-80-n*11),n>2&&ts(-134,-70-n*13),ts(-100+n*12,-285);for(let n=0;n<8;n++)n!==3&&n!==4&&ts(-105+n*10,-191),ts(74,-102-n*10);function wc(n,t,e){pt(n,t,e,.15,2,.15,"#bc9038"),pt(n,t+.25,e,1.16,.14,.15,"#bc9038")}function ix(n,t,e,i){pt(n,7,t,22,14,32,Qi),pt(n,14,t,22.64,.45,33,sn);for(let r of[-1,1])pt(n+r*5.52,16.09,t,12,.39,33,i,-r*.34);for(let r of[-1,1])for(let o of[-14,-10,-6,-2,2,6,10,14])pt(n+r*11.08,6.68,t+o,.47,13.4,.56,vs),pt(n+r*11.12,12.93,t+o,.75,.45,.92,sn),pt(n+r*11.12,.69,t+o,.78,1.53,.97,sn);let s=t+e*16;for(let r of[-8,8]){for(let o=0;o<3;o++){let a=9+o*6,l=6-o*.55;pt(n+r,a,s,l,6,l,Qi),pt(n+r,a+3,s,l+.55,.48,l+.55,sn);for(let c of[-1,1])pt(n+r,a,s+c*(l/2+.05),1.6,3,.16,ai),qn(n+r,a+1.48,s+c*l/2,.8,ai),pt(n+r+c*l/2,a,s,.19,3,1.65,ai)}xe(n+r,25,s,3.7,2.25,i,1.3,8),qn(n+r,26.6,s,1.5,i,1.2),xe(n+r,29,s,1.1,3,i,.1),wc(n+r,31,s)}for(let r of[-4,-2,2,4])xe(n+r,6.2,s+e*.52,.46,12.4,Qi);for(let[r,o]of[[13,12],[15,9],[17,6],[19,3]])pt(n,r,s,o,2.2,2,Qi),pt(n,r+1,s,o+.8,.24,2.3,sn);wc(n,21,s),pt(n,2.8,s+e*1.1,3.4,5.6,.4,"#664735"),qn(n,5.5,s+e*1.2,1.67,"#664735"),qn(n,10.2,s+e*1.12,1.3,"#af883b");for(let r=-12;r<=12;r+=4)for(let o of[-1,1]){pt(n+o*11,8,t+r,.3,6,1.95,ai),Qe(new we(.98,.98,.28,16),ai,n+o*11,11,t+r,0,0,Math.PI/2),pt(n+o*11.18,8,t+r,.066,6,.096,ha);for(let a of[6.5,8.5,10.5])pt(n+o*11.18,a,t+r,.066,.094,1.95,ha)}}or(-56,-56,-13,-56,0,-1,3,1);pt(-40,5.17,-49.5,32,10.64,11.9,"#f2d8ae");oo(-56,-56,1,1,32,12,10.52,0);or(5.45,-68,26,-68,0,-1,3,0);pt(21.56,5.24,-61.84,9,10.64,11.52,"#e6d6b5");oo(16.45,-68,1,1,9.55,12,10.52,0);function sx(){let n="#ffefd0",t="#fff9ec",e="#d3b798",i="#384452",s="#d5a34d",r="#293142",o=(h,u,d,m,y,g,p,S=0)=>pt(-68+h,u,-55-d,m,y,g,p,S),a=(h,u,d,m,y,g,p=Math.PI)=>Qe(new oi(m,y,6,32,p),g,h-68,u,-55-d),l=(h,u,d,m,y,g,p=m)=>xe(h-68,u,-55-d,m,y,g,p,16);function c(h,u,d,m,y=.34){o(h,u,d,m,y,.52,e),o(h,u+y*.54,d+.06,m+.27,y*.46,.72,t),o(h,u-y*.51,d,m-.14,.09,.64,t)}function f(h,u,d,m,y,g=!0,p=!1){let S=m/2,x=u+y;o(h,u+y/2,d,m,y,.16,r),g&&(Qe(new we(S,S,.15,24),r,h-68,x,-55-d,Math.PI/2),a(h,x,d+.12,S+.05,.113,t));for(let _ of[-1,1])o(h+_*(S+.06),u+y/2,d+.1,.17,y,.23,t);if(o(h,u,d+.12,m+.46,.14,.36,t),p)l(h,u+y*.48,d+.17,.5,.83,"#55483d",.21),l(h,u+y*.48+.72,d+.15,.055,.8,i),l(h,u+y*.48-.43,d+.17,.52,.08,s);else{for(let _=-1;_<=1;_++)o(h+_*m*.25,u+y/2,d+.11,.077,y,.08,"#604536");for(let _=1;_<=5;_++)o(h,u+_*y/5,d+.12,m,.068,.084,"#604536")}}o(0,8,-19,22,16,38,n);for(let h of[-1,1])o(h*5.46,17.74,-19,11.78,.48,38,i,-h*.33);for(let h of[.64,8.9,16.4])c(0,h,.24,22.25);for(let h of[-1,1]){let u=h*8.24;o(u,8.2,.12,5.4,16.4,.32,n);for(let d of[11.7,14.4])o(u,d,.38,1.72,1.52,.19,"#f7e2c0");a(u,11.98,.55,.88,.11,t),a(u,6.16,.48,.8,.145,e,Math.PI*2),Qe(new we(.76,.76,.17,20),r,u-68,6.16,-55.46,Math.PI/2);for(let d of[-1,1])for(let m of[0,.55]){let y=u+d*(2.43-m);o(y,8.47,.46,.46,15.35,.61,t),c(y,15.63,.67,.66,.21)}for(let[d,m,y]of[[16.8,6.18,5.36],[23,4.44,4.42],[27.44,2.42,3.41]]){o(u,d+m/2,-2.18,y,m,5.12,n);for(let g of[-1,1])o(u+g*(y/2-.35),d+m/2,.49,.46,m,.46,t),l(u+g*(y/2-.31),d+m+.64,.39,.193,.72,i,.044);c(u,d+m,.52,y+.39),o(u,d+m,-2.3,y+.37,.32,5.49,t)}f(u,17.56,.52,1.7,3.27,!0,!0),f(u,23.73,.52,1.15,2.37,!0,!0),a(u,28.77,.53,.61,.1,t,Math.PI*2),Qe(new we(.58,.58,.13,20),r,u-68,28.77,-55.46,Math.PI/2),qn(u-68,30.93,-54.08,1.72,i,1.34),l(u,33.35,-.92,.23,.62,s,.1),wc(u-68,34.45,-54.08);for(let d=0;d<42;d++){let m=d/41,y=h*(1.87+3.6*m),g=3.58*(1-m)**2+.42;o(y,16.49+g/2,-.33,.101,g,.8,n),o(y,16.49+g,.084,.119,.22,.44,t)}}o(0,18.55,-.18,3.88,4.36,1.12,n),Qe(new we(1.96,1.96,1.09,28),n,-68,20.66,-54.82,Math.PI/2),a(0,20.63,.46,1.94,.22,t),wc(-68,23.44,-54.7);for(let h of[-1,1]){for(let u=0;u<3;u++)o(h*(1.85-u*.24),20.42+u*.25,.4,.31,.166,.53,t);l(h*2.06,21.11,.4,.25,.65,i,.031),o(h*.232,18.45,.827,.125,.91,.172,t,h*.47)}o(0,18.18,.45,1.47,2.1,.2,e),a(0,19.2,.58,.75,.137,t),l(0,18.07,.69,.5,1.76,t,.2),qn(-68,19.12,-55.69,.224,t);for(let h of[-5.2,-4.3,-2.61,-1.95,1.95,2.61,4.3,5.2])l(h,12.6,.66,.291,6.48,t),c(h,15.56,.69,.71,.27);a(0,14.93,.66,3.43,.192,t),f(0,10.11,.36,2.68,3.27,!1),o(0,4.61,1.28,10,9.21,2.42,n);for(let h of[-4.73,-2.39,2.39,4.73])l(h,4.45,2.61,.33,8,t),c(h,8.25,2.67,.8),o(h,.55,2.59,.86,1.15,.94,e);c(0,9.11,2.64,10.7,.57);for(let h of[-3.56,3.56])f(h,4.75,2.55,1.3,2.84,!1);f(0,5.04,2.55,2.18,2.02);for(let h=-18;h<=18;h++)o(h*.25,9.96,2.74,.047,1,.05,i);o(0,10.51,2.74,9.18,.089,.1,i),o(0,2.13,2.59,3.19,3.46,.21,"#4c3024");for(let h of[-1,1]){o(h*.81,2.09,2.71,1.43,3.18,.1,"#784431");for(let u of[1.34,2.84])o(h*.81,u,2.79,1.16,1.19,.075,"#563323");o(h*.14,2.06,2.87,.061,.49,.065,s),o(h*.83,4.51,2.68,2.07,.195,.45,t,-h*.34)}c(0,3.98,2.72,3.81);for(let h=0;h<4;h++)o(0,.05+.109*h,4.52-.45*h,6.1-.33*h,.19+.102*h,.55,"#ae9c92");for(let h of[-1,1]){for(let u=0;u<3;u++){let d=h*(3.43+3.46*u);if(o(d,1.51,4.04,.6,3.08,.6,n),c(d,3,4.04,.75,.2),u<2)for(let m=1;m<15;m++)o(d+h*.23*m,1.18,4.03,.056,2.35,.061,i)}for(let u of[.37,1.98])o(h*6.87,u,4.04,7,.087,.08,i)}o(-19,6.3,-5,16,12.6,14,"#d68959");for(let h=0;h<5;h++)for(let u of[1,5,9])f(-12.84-3*h,u,2.05,1.51,2.29,u===1);c(-19,12.61,2.15,16.17),o(-19,13.55,-5,16,1.71,14,"#714233");for(let h of[-9.3,9.47]){l(h,2.39,6,.18,4.8,"#634e41");for(let u=0;u<15;u++){let d=1.66-u*.103;l(h,2.14+u*.55,6,d,2.21,"#30533a",.028);for(let m=0;m<10;m++){let y=m*.628+u*3.21;Qe(new zs(d*.255,1.42,5),["#294535","#3b5a38","#49633f"][(m+u)%3],h-68+.72*d*Math.cos(y),1.72+u*.55+.18*Math.sin(u+m),-61-.72*d*Math.sin(y),-.51*Math.sin(y),0,.51*Math.cos(y))}}}}sx();ix(33,-242,1,"#538b77");function rx(){let n=-90,t=-135;for(let e=-12;e<=12;e+=4)for(let i of[-1,1])for(let s of[2.5,7])pt(n+i*9.69,s,t+e,.088,2.86,.097,"#bfa990"),pt(n+i*9.69,s+.43,t+e,.088,.123,1.54,"#bfa990"),pt(n+i*9.64,s-1.54,t+e,.44,.158,1.98,sn),pt(n+i*9.64,s+1.54,t+e,.42,.15,1.92,vs);for(let e of[-1,1])for(let i=-14;i<=14;i+=4)pt(n+e*9.58,5,t+i,.38,9.85,.59,vs);pt(n,5,t,19,10,30,Qi),pt(n,10.25,t,20,.6,31,sn),pt(n,11,t,19,1,30,ha);for(let e=-12;e<=12;e+=4)for(let i of[-1,1])for(let s of[2.5,7])pt(n+i*9.55,s,t+e,.17,2.9,1.52,ai);for(let e of[-6,-2,2,6])xe(n+e,4.77,-116,.58,9.6,Qi),pt(n+e,9.27,-116,1.65,.57,1.65,sn);pt(n,10,-118,16,.9,7,Qi),pt(n,3,-119.9,4,6,.35,"#674333");for(let e=0;e<12;e++)pt(n,10.6+e*.22,-118,16-e*1.3,.24,6,Qi);pt(n,15,-122,6,12,6,Qi),pt(n,20.7,-122,7,.8,7,sn);for(let e=0;e<4;e++){let i=e*Math.PI/2,s=Math.sin(i),r=Math.cos(i);Qe(new we(1.64,1.64,.18,32),vs,n+s*3,17,-122-r*3,Math.PI/2,i)}xe(n,22.8,-122,3.8,4.2,ha,1.1,8),xe(n,26,-122,1.06,4,ha,.1),qn(n,28,-122,.56,"#dba345")}rx();for(let[n,t,e]of[[-47,-66,"\u041F\u041B\u041E\u0428\u0427\u0410 \u0421\u0412\u0410\u0411\u041E\u0414\u042B"],[-4,-193,"\u0412\u0415\u0420\u0425\u041D\u0406 \u0413\u041E\u0420\u0410\u0414"],[137,-205,"\u041C   \u041D\u042F\u041C\u0406\u0413\u0410"]]){xe(n,1.65,t,.076,3.6,ae),pt(n,3.3,t,4.79,1.02,.15,ae);for(let i of[-1,1])bs(n,3.3,t+i*.082,e,4.7,i===1?Math.PI:0,"#186081")}for(let[n,t,e,i]of[[-108,-136,12,68],[37,-138,11,38],[-51,-114,12,8],[91,-169,17,51],[96,-247,52,16],[-9,-253,23,8]]){pt(n,-.04,t,e,.22,i,sn),pt(n,.08,t,e-.55,.21,i-.55,"#749648");for(let s of[-1,1])ts(n,t+s*(i/2-3))}for(let[n,t]of[[-63,-122],[-64,-132],[-52,-119],[-37,-116],[5,-174],[33,-186],[67,-198],[109,-200],[124,-231]])xe(n,2.1,t,.08,4.3,ae),qn(n,4.45,t,.36,"#ffedae"),Cf(n,t+2),Rf(n,t-2,1);function ox(){let n=[23.7,142.9],t=[-31,133],e=-Math.atan2(n[1]-t[1],n[0]-t[0]),i=Math.cos(e),s=Math.sin(e),r=(x,_)=>-3.65+i*x+s*_,o=(x,_)=>-137.95+s*x-i*_,a="#f3f0e8",l="#fffaf0",c="#c2d0d7",f="#554447",h="#4c3128",u="#465964";function d(x,_,R,v,A){x.index||x.setIndex(Array.from({length:x.attributes.position.count},(D,C)=>C)),Qe(x,A,r(_,v),R,o(_,v),0,e)}function m(x,_,R,v,A,D,C,b=0){d(Ci.clone().scale(v,A,D).rotateZ(b),x,_,R,C)}function y(x,_,R,v,A,D,C=.13){m(x,_,-A,R,v,C,D)}function g(x,_,R){y(x,_,R+.3,.19,.81,l,1.53);for(let v of[.19,1.04])y(x,_+v,R,.133,1.51,h,.14);for(let v=0;v<=10;v++)y(x+R*(v/10-.5),_+.59,.072,.93,1.51,h,.09);for(let v of[-1,1]){y(x+v*R*.49,_+.57,.17,1.04,1.47,h,.19);for(let A of[.2,1.04])y(x+v*R*.49,_+A,.128,.12,.85,h,1.36)}}function p(x,_,R,v,A){y(x,_,R+.24,2.65+.21,v,l,.22),y(x,_,R+.085,2.65+.08,v+.119,h),y(x,_,R-.126,2.65-.14,v+.166,A?"#d4a46e":u),y(x,_+.96,R-.13,.6,v+.231,A?"#bca886":"#698192",.048),y(x,_,.062,2.65,v+.244,h,.056),y(x,_+.595,R,.105,v+.244,h,.055),y(x,_-1.42,R+.31,.136,v+.217,l,.3)}m(0,8.14,11.4,55.58,16.6,22.8,a),m(0,17.37,11.4,55.9,2,22.95,f),m(0,18.45,11.4,53,.26,21,f),m(0,17.48,1.43,55.72,.27,4.15,f);for(let x of[-19,-8,8,16])m(x,18.81,4,1.08,2.14,1.26,a),m(x,19.9,4,1.32,.18,1.49,f);for(let x=-9;x<=9;x++){let _=x*2.42,R=Math.abs(x)<=2?.5:.13;y(_,10.7,1.69,11.1,R,c,.22);for(let v of[7.96,13.42])p(_,v,1.3,R+.12,(x*7+Math.floor(v))%5===0);for(let v of[-1,1])y(_+.91*v,10.62,.24,10.98,R+.085,l,.28);for(let v=-1;v<=1;v++)y(_+v*.32,10.7,.18,1.96,R+.16,a);y(_,3.11,2.29,3.97,.14,h,.3),y(_,3.1,1.94,3.52,.32,x%4===0?"#715147":u),y(_,3.1,.085,3.57,.43,h),y(_,4.04,2.12,.093,.43,h),x%2===0&&(d(new pn(.41,10,6).scale(1,.6,1),_,16.94,-.055,"#864d38"),y(_,16.9,.43,.18,.43,u))}for(let x of[1.05,5.19,15.8,16.35])y(0,x,55.92,.22,.25,l,.65);for(let x of[-1,1]){let _=x*25.47;y(_,8.75,4.12,16.67,.32,c,.87);for(let R of[-1,1])y(_+1.75*R,8.74,.42,16.7,.81,l,.31);y(_,3.1,2.67,3.91,.82,h);for(let R of[7.96,13.42])p(_,R,1.51,.85,!1);y(_,17.23,4.67,.46,.57,l,1.39),d(new we(2.05,2.12,.91,16),_,17.88,1.28,f),d(new pn(2.06,16,10,0,Math.PI*2,0,Math.PI/2).scale(1,.89,1),_,18.31,1.28,f),d(new we(.054,.158,3.67,8),_,21.46,1.28,f),d(new pn(.21,8,6),_,20.36,1.28,"#aa8551");for(let R of[4,8])g(x*R*2.42,11.66,2.83);g(x*14.52,5.3,3.08),d(Ci.clone().scale(6.63,.15,3.04).rotateX(-.242),x*4.6,4.57,-1.69,"#49b7c8"),y(x*4.6,4.156,6.65,.36,3.18,"#398695");for(let R of[-1,1])y(x*4.6+3.19*R,2.78,.063,3.29,3,ae,.064)}let S=new Vs;S.moveTo(-6.26,15.65),S.lineTo(-6.17,17.33),S.quadraticCurveTo(-6.1,18,-5.42,18.36),S.lineTo(-.73,20.69),S.quadraticCurveTo(0,21.05,.73,20.69),S.lineTo(5.42,18.36),S.quadraticCurveTo(6.1,18,6.17,17.33),S.lineTo(6.26,15.65),S.closePath(),d(new Yr(S,{depth:2.28,bevelEnabled:!1}),0,0,-.78,l);for(let x of[-1,1])m(x*3.03,19.44,-.69,6.6,.17,.37,f,-x*.452);for(let x of[-1,0,1]){let _=x===0?1.11:.54;y(x*1.36,17.39,_,1.64,.89,h),d(new we(_/2,_/2,.16,16).rotateX(Math.PI/2),x*1.36,18.21,-.89,h),y(x*1.36,17.51,_-.17,1.42,.98,u,.064)}g(0,5.32,5.24),m(-37.15,6.02,10.4,18.7,12.32,20.8,"#f2d6a5"),m(-37.15,12.87,10.35,18.94,1.47,21.37,"#a15038");for(let x of[4.2,11.88])y(-37.15,x,18.87,.31,.15,l,.51);for(let x=0;x<6;x++)for(let _ of[2.14,6.35,10.13])p(-29.53-x*3.02,_,1.41,.12,!1);for(let x of[-1,1]){let _=x<0?-46.5:27.79,R=x<0?12:16.3;for(let v=1.6;v<20.5;v+=2.9){m(_+x*.12,R*.49,v+1.32,.24,R,.32,l);for(let A of[2.38,6.45,10.29])m(_+x*.045,A,v,.16,2.77,1.65,l),m(_+x*.149,A,v,.1,2.54,1.4,u),m(_+x*.228,A,v,.09,2.6,.085,h),m(_+x*.228,A+.59,v,.09,.09,1.48,h)}}for(let x=0;x<2;x++){let _=x?20.8:22.8,R=x?-46.5:-27.79,v=x?-27.79:27.79,A=x?3:4;m((R+v)/2,2*A,_+.06,v-R,4*A,.18,x?"#efd5ac":"#e3d6bd");for(let D=0;D<A;D++){let C=2+4*D;m((R+v)/2,C+1.86,_+.18,v-R,.23,.42,l);for(let b=R+1.55;b<v-.66;b+=3.08)m(b,C,_+.19,1.71,2.69,.24,l),m(b,C,_+.35,1.43,2.47,.1,(D+Math.round(b))%6===0?"#d4a46e":"#394952"),m(b,C,_+.44,.075,2.46,.084,h),m(b,C+.54,_+.44,1.47,.077,.083,h),m(b,C-1.41,_+.37,2,.14,.43,l)}}m(-8.5,.39,-5.7,76.3,1.07,11.4,"#c4aea1");for(let x of[-1,1]){m(x*18,.65,-10.52,19.6,.62,2.72,"#8a9750"),m(x*18,1.54,-10.53,19.51,1.31,1.7,"#435f2a");for(let _=0;_<44;_++){let R=x*(8.52+_*.443),v=-10.76+.22*Math.sin(_);_i(ur,r(R,v),1.83,o(R,v),.68,.42+.14*Math.sin(_*5),.84,_%3?"#547130":"#6f8a35")}for(let _=0;_<3;_++){let R=x*(7.65+_*.45),v=-14.3+_*1.46;m(R,.54+_*.14,v,.76,1.34+_*.25,.76,"#c1aa8e"),d(new pn(.357,10,7),R,1.59+_*.27,v,"#ffedae")}}for(let x=0;x<8;x++)m(0,-.062+x*.07,-15.64+x*.565,14.87,.18+.14*x,.583,"#bd8d72");for(let x of[-13,23]){let _=r(x,-9.5),R=o(x,-9.5);xe(_,3.69,R,.202,6.64,"#6d5644",.13),Af(_,R,7.3,3.28)}}ox();function ax(){let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d"),e=[],i=(h,u,d,m,y)=>{t.fillStyle=y,t.fillRect(h,u,d,m)};i(0,0,256,256,"#f4ecdd"),i(0,235,256,10,"#fff9ef"),i(0,245,256,9,"#beb9ae"),i(59,38,138,180,"#fff9e8"),i(69,49,118,153,"#3e4343"),i(77,60,103,137,"#607182"),i(76,59,105,26,"#404b56"),i(125,50,6,150,"#342e2e"),i(69,98,117,8,"#403832"),i(48,204,160,11,"#fffaec"),i(52,215,152,7,"#a79f93");let s=new Cn(n);s.wrapS=s.wrapT=Si,s.colorSpace=He,s.anisotropy=4;function r(h,u,d,m,y,g,p="#64595a"){let S=3.55*y;pt(h,S/2-.18,-u,d-.3,S+.1,m-.3,g);for(let x of[-1,1])for(let _ of[!1,!0]){let R=_?m:d,v=new We(R,S),A=v.attributes.uv,D=[],C=new oe(g);for(let b=0;b<4;b++)A.setXY(b,A.getX(b)*Math.max(2,Math.round(R/3.2)),A.getY(b)*y),D.push(C.r,C.g,C.b);v.setAttribute("color",new Te(D,3)),v.rotateY(_?x*Math.PI/2:x>0?0:Math.PI),v.translate(h+(_?x*d/2:0),S/2-.14,u+(_?0:x*m/2)),e.push(v)}pt(h,S,-u,d+.48,.47,m+.48,hr),pt(h,S+1,-u,d+.24,1.63,m+.24,p),pt(h,S+2,-u,d-.89,.84,m-1.68,p);for(let x of[-1,1])pt(h+x*d*.28,S+2.28,-u,1.38,2.53,1.28,"#bfa28a")}let o="#ffdfa3",a="#fff4e5",l="#ebb79d",c="#d1decd";for(let h of[[-43,242,28,14,2,o],[-25,262,29,21,3,a],[-98,271,59,21,3,l],[2,298,33,38,4,a],[64,279,28,21,3,o],[91,302,24,43,3,c],[121,302,30,46,3,l],[-76,332,29,51,3,o],[-47,334,26,19,2,l],[-128,312,36,53,3,c],[50,335,57,29,3,a],[118,66,67,23,8,a],[199,249,38,85,6,o],[195,304,54,25,5,c],[33,369,72,21,6,a],[-71,368,82,18,5,l],[-163,261,25,93,5,a]])r(...h);let f=new ue(Kn(e),new Xe({map:s,vertexColors:!0}));f.receiveShadow=!0,Je.add(f)}ax();function lx(){let e="#fff6e2",i="#fffbed",s="#c7b6a3",r="#9d5046";function o(a,l,c,f,h,u,d,m=0){pt(-72+a,l,-193-c,f,h,u,d,m)}o(0,6.74,15,18.5,13.84,30,e),o(-15.6,4.36,18,12.7,9.12,34,"#f3e1c9");for(let a of[-1,1]){o(4.7*a,15.6,15.6,10.55,.34,29.5,r,-a*.41);for(let l=0;l<6;l++)o(a*9.31,6.57,2+l*4.94,.41,13.25,.51,i),o(a*9.31,7.59,4+l*4.94,.18,5.55,1.62,"#4e5758")}for(let a=0;a<5;a++)o(-20.74+2.52*a,5.25,.87,1.37,2.93,.39,Ss),o(-20.74+2.52*a,1.84,.87,1.37,2.93,.39,Ss);o(-15.6,9.46,18,13.04,1.77,34.56,r);for(let[a,l,c]of[[14.35,17,1.43],[15.6,14.8,1.26],[17.33,11.3,2.56],[19.37,9.62,1.7],[21,7.1,1.74],[22.39,5.65,1.09],[23.58,3.18,1.39],[24.55,1.4,.66]]){o(0,a,.27,l,c+.16,1.23,e);for(let f of[-1,1])o(f*(l/2-.28),a,-.39,.41,c+.16,.41,i)}for(let[a,l]of[[12.55,19.25],[13.17,19.56],[18.39,11.97],[21.97,7.34],[23.06,5.82]])o(0,a,-.54,l,.33,.61,i),o(0,a+.23,-.56,l+.12,.16,.7,a===13.17?r:s);for(let a of[15.63,19.63]){o(0,a,-.41,1.51,2.18,.29,Ui),Qe(new we(.75,.75,.29,14),Ui,-72,a+1.09,-193+.41,Math.PI/2);for(let l of[-1,1])for(let c of[1.34,2.2,3.14])o(c*l,a,-.5,.25,3.38,.245,i),o(c*l+.2,a,-.422,.18,3.38,.146,s)}for(let a of[-8,-5.2,-2.65,0,2.65,5.2,8])o(a,6.58,-.33,2.16,10.72,.73,i),o(a,6.58,-.725,1.62,9.97,.12,s),o(a,6.58,-.793,1.4,9.65,.08,e);o(0,3.1,-.89,3.84,6.29,.47,Ui),o(0,6.5,-.9,5.74,.58,.9,sn);for(let a of[-1,1])o(a*2.24,3.28,-.87,.67,6.46,.83,i);for(let a=0;a<5;a++)o(0,.03+a*.086,-3.4+a*.45,7.39-a*.26,.28+a*.17,.48,"#bda590")}lx();for(let[n,t]of[[-35,110],[-50,111],[31,118],[36,130],[37,144],[-53,184],[-42,187],[-30,190],[4,220],[16,216],[57,232],[67,231],[90,242],[116,244]])pt(n,-.039,-t,4,.22,4,"#c7b79c"),pt(n,.083,-t,3.69,.14,3.69,"#749047"),ts(n,-t);for(let[n,t]of[[-22,114],[15,116],[-57,121],[-56,134],[-54,175],[-37,184],[-23,187],[10,205],[49,193],[57,216]]){xe(n,2.29,-t,.108,4.7,ae,.07),xe(n,.36,-t,.25,.82,ae,.157),xe(n,4.5,-t,.18,.13,"#b89660");for(let e of[-1,1])En(n,3.76,-t,n+e*.59,4.21,-t,.059,ae),qn(n+.59*e,4.44,-t,.249,"#ffedae");qn(n,4.89,-t,.314,"#ffedae")}for(let n of[-90,-99])pt(0,-.087,n,220,.08,8.96,"#787676");for(let n=-106;n<110;n+=6)for(let t of[-90,-94.5,-99])Math.abs(n+70)>6&&pt(n,-.042,t,3.4,.009,.137,"#fff2cd");for(let n=0;n<13;n++)pt(-5.7,-.04,-86.5-n*1.31,3.44,.01,.72,"#faf1df");for(let n of[-43,-10,17,47])for(let t of[-85.8,-104.1]){xe(n,4.92,t,.151,10.07,"#696463",.084);for(let e of[-1,1])En(n,8.25,t,n+e*1.68,10.15,t,.057,ae),pt(n+e*1.68,10.21,t,.87,.19,.42,"#585554"),pt(n+e*1.68,10.09,t,.79,.08,.35,"#ffedae")}for(let n=-260;n<-150;n+=10)pt(166,1.3,n,.25,2.8,.25,ai),pt(164,3.1,n,4.5,.23,.35,ai);for(let n=0;n<4;n++){let t=-90,e=-122,i=n*Math.PI/2,s=Math.sin(i),r=Math.cos(i),o=document.createElement("canvas");o.width=o.height=256;let a=o.getContext("2d");a.translate(128,128),a.fillStyle="#263338",a.beginPath(),a.arc(0,0,125,0,Math.PI*2),a.fill(),a.fillStyle="#ffe6a8";for(let c=0;c<12;c++)a.fillRect(-4,-114,8,19),a.rotate(Math.PI/6);a.rotate(.93),a.fillRect(-5,-91,10,93),a.rotate(-1.9),a.fillRect(-7,-67,14,70);let l=Bi(new Cn(o),t+s*3.14,17,e-r*3.14,3.1,3.1,0,i);l.material.alphaTest=.4}var ga=-35.5;pt(5.01,3.79,ga,.27,.83,3.65,"#51352b");bs(4.865,3.79,ga,"Le Gosse",3.54,-Math.PI/2,"#592033",4.62);for(let n of[-1,1])xe(4.91,.41,ga+1.62*n,.204,.73,"#79533b",.317),io(4.91,1.043,ga+1.62*n,.364);for(let n of[[-7.3,11.89,"\u041A\u043D\u0456\u0433\u0456"],[-7.3,40,"\u041A\u0432\u0435\u0442\u043A\u0456"],[5.94,54.74,"\u2116 8"],[6,75.11,"\u2116 10"],[5.55,39.42,"\u2116 6"],[5.2,15.21,"\u0410\u0440\u043A\u0430"]])q_(...n);for(let[n,t]of[[-7.3,42],[6.1,99],[5.2,18],[5.55,44],[6,84],[-7,110],[-13,-22],[5.45,-40]]){let e=Math.sign(n);En(n,4.11,t,n-e*.69,4.11,t,.028,ae),En(n-e*.04,3.79,t,n-e*.48,4.11,t,.021,ae);for(let i of[-1,1])En(n-e*.59,4.1,t,n-e*.59,3.44,t+i*.235,.009,ae);xe(n-e*.59,3.33,t,.176,.26,"#694024",.277),io(n-e*.59,3.5,t,.337,!0)}for(let[n,t]of[[-5.84,15],[-5.81,46],[-5.86,115],[5.2,105],[-5.85,-24]]){xe(n,.451,t,.227,.768,ai,.283),xe(n,.838,t,.295,.05,"#1c2c2b"),xe(n,.867,t,.211,.012,"#121916");for(let e=0;e<16;e++){let i=e*Math.PI/8;En(n+.226*Math.sin(i),.149,t+.226*Math.cos(i),n+.272*Math.sin(i),.775,t+.272*Math.cos(i),.022,"#905233")}}for(let[n,t]of[[-6,104],[5,93],[-5,55],[-5,20],[-5,-29]])for(let e=0;e<12;e++){let i=n*.65+(pe()-.5)*1.6,s=t+pe()*4;_i(ur,i,Math.abs(i)<3.14?.012:.07,s,.043,.009,.079,e%3===0?"#87673c":"#877a39",Xn(0,pe()*6))}Z_();var fa=new Map,pp=[];for(let n of Uc){n.computeBoundingSphere();let t=n.boundingSphere.center,e=Math.round(t.x/32)+","+Math.round(t.z/26)+(n.boundingSphere.radius<.76?"d":"");fa.has(e)||fa.set(e,[]),fa.get(e).push(n)}for(let[n,t]of fa){let e=new ue(Kn(t),wf);e.castShadow=e.receiveShadow=!0,e.geometry.computeBoundingSphere(),Je.add(e),n.endsWith("d")&&pp.push(e)}Uc.length=0;fa.clear();Nc.length=0;var jn=new qs(16772041,3.15),yf=new Ws(15069183,14009789,1.21);jn.castShadow=!0;xi.shadowMap.enabled=!0;xi.shadowMap.type=vl;xi.shadowMap.autoUpdate=!1;Object.assign(jn.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:1,far:360});jn.shadow.camera.updateProjectionMatrix();jn.shadow.mapSize.set(2048,2048);jn.shadow.normalBias=.029;jn.shadow.bias=-55e-6;Je.add(jn,jn.target,yf);var Tn=!1,dr=-100;Pt("day").onclick=()=>{Tn=!Tn,Pt("day").textContent=Tn?"\u0414\u0435\u043D\u044C":"\u0412\u0435\u0447\u0435\u0440",ys.material.uniforms.dusk.value=Tn?1:0,Je.fog.color.set(Tn?7626117:16773080),yf.color.set(Tn?9868505:15069183),yf.intensity=Tn?1.52:1.21,jn.color.set(Tn?16751696:16772041),jn.intensity=Tn?1.16:3.15,ir.material.opacity=Tn?.18:.54,wf.emissiveIntensity=Tn?1.7:0,dr=-100,kn=!0};var mp=[],gp=[],Yd=[["#c5663d","#22354a","#512e22","#d6986f","#eddec0"],["#446782","#c2a178","#c79153","#efb893","#f1e5d4"],["#e7dcc7","#496977","#432a24","#b9734c","#7c4934"],["#456558","#263243","#986033","#eab38a","#dbc9b9"],["#f0b551","#31415f","#372a28","#be8159","#f6f0de"],["#914454","#765449","#252329","#d79769","#272b30"]],_a=[new pn(1,10,8),new we(.84,1,1,8),new oi(1,.071,6,24),Ci].map(n=>{let t=new Zi(n,new Xe,1700);return t.count=0,t.frustumCulled=!1,t.receiveShadow=!0,t.instanceMatrix.setUsage(Wh),Je.add(t),t}),nr=new hn,gf=new Map,_f=new z,Zd=new Wn,Pf=[],If=[],Jd=[],Ai=!1,ra=!1;function pr(n,t,e,i=null){let s={id:n,mode:t,room:i,pos:new z};t!=="friend"&&Pf.push(s);let r=t==="server",o=i?.moving||_a,a=t==="bike",l=t==="sit",c=t==="bench",[f,h,u,d,m]=r?["#fcf7e9","#25242a","#4b2d21","#e9aa7a","#241a17"]:Yd[n%Yd.length],y=r||l||a||c?1:.92+n%5*.032,g=new hn,p=new ue(new We(1.23,1.65),Uf);p.rotation.x=-Math.PI/2,(i?.scene||Je).add(p),i||gp.push(p);function S(v,A,D,C,b,F,$,J,q){let ot=o[v],Q=ot.count++;nr.position.set(D,C,b),nr.scale.set(F,$,J),q?nr.quaternion.copy(q):nr.quaternion.identity(),nr.updateMatrix(),nr.matrix.premultiply(g.matrix),ot.setMatrixAt(Q,nr.matrix),gf.has(A)||gf.set(A,new oe(A)),ot.setColorAt(Q,gf.get(A))}function x(v,A,D,C,b,F,$,J){S(0,v,A,D,C,b,F,$,J)}function _(v,A,D,C,b=1){let[F,$,J]=A,[q,ot,Q]=D;_f.set(q-F,ot-$,Q-J);let mt=_f.length();Zd.setFromUnitVectors(fo,_f.normalize()),S(1,v,(F+q)/2,($+ot)/2,(J+Q)/2,C,mt,C*b,Zd)}function R(v,A){let D=v*6.4+(A<0?Math.PI:0);return[.127*A,.385+.17*Math.cos(D),.016+.17*Math.sin(D)]}(i?.actors||mp).push(v=>{let A=i?f:Ai?["#735134","#293134","#766044"][n%3]:Dt.era===2050?["#299d92","#e2d9bb","#274573"][n%3]:f,D=n%2?1:-1,C=a?3.85:1.037+.061*(n%5),b=(n*27.6+C*v)%211,F=D>0?148-b:b-63,$=a?D*2.16:D*4.34,J=D>0?0:Math.PI;if(!e&&!a&&D>0&&n<10)for(let[Rt,yt]of[[37.5,.41],[52.55,.17],[86,.12]])$-=yt*(1-Rn.smoothstep(Math.abs(F-Rt),1.32,3.97));if(t==="friend"&&!e.active){p.visible=!1;return}if(t==="friend"?($=e.x,F=-e.z,J=e.angle):t==="avenue"?[$,F,J]=e(v,C):r?($=e.x,F=-e.z,J=e.angle):e?[$,F,J]=e:n>=10&&($=(n-10)*23-63,F=-181+Math.sin(v*.121+n)*6,J=Math.cos(v*.121+n)>0?Math.PI:0),a&&Math.abs(te.position.z+F)<8){let Rt=D*te.position.x;$-=D*1.27*Rn.smoothstep(Rt,1.23,2.15)*(1-Rn.smoothstep(Math.abs(te.position.z+F),.8,8))}let q=t==="avenue"?.094:i?0:!a&&Math.abs(Math.abs(F-135)-7.2)<1.71?.139:Math.abs(F-135)<5.5?.085:a?.013:F<-81?0:.065;g.position.set($,q,-F),s.pos.copy(g.position);let ot=g.position.distanceToSquared(te.position);if(p.visible=!!i||ot<1600,!i&&ot>2025)return;p.position.set($-.22,q+.018,-F-.19);let Q=!!i||ot<361,mt=!a&&!l&&!c,et=r?e.stride:v*(Math.PI*C/.68)+n,at=r&&!e.walking?0:mt?.033*Math.cos(2*et):.003*Math.sin(v*3+n),gt=(v+n*2.31)%(6.6+n%4*.55),wt=l?Rn.smoothstep(gt,.85,2.35)*(1-Rn.smoothstep(gt,3.51,5.05)):0,zt=l?Rn.smoothstep(gt,2.1,2.74)*(1-Rn.smoothstep(gt,3.08,3.72)):0,xt=(l||c?.551:a?.979:.928)+at,st=xt+(a?.412:.503),Tt=a?.302:l?.095+.039*wt:c?-.049:.042;g.rotation.y=J,g.scale.setScalar(y),g.updateMatrix();let Ht=n%3===1&&!a;x(h,0,xt,0,.176,.14,.124);let Mt=Math.atan2(Tt,st-xt);x(A,0,(xt+st)/2,Tt/2,.191,Ht?.409:.356,.142,Xn(Mt)),x(A,0,st-.043,Tt,.22,.124,.132,Xn(Mt)),Ht&&x(A,0,xt+.04,0,.195,.191,.145),_(d,[0,st,Tt],[0,st+.16,Tt+.029],.068);let Bt=st+.224+Math.sin(v*2+n)*.005-.017*wt+.009*zt,Kt=Tt+.052,Wt=Math.sin(v*.83+n)*.028*(1-wt);if(x(d,0,Bt,Kt,.099,.136,.112),x(u,0,Bt+.062,Kt-.026,.112,.103,.119),x(u,0,Bt+.014,Kt-.078,.098,.112,.073),n%3===1&&!a&&(x(u,0,Bt+.062,Kt-.143,.069,.064,.068),x(u,0,Bt-.018,Kt-.126,.079,.145,.05)),a&&(x("#ddaa47",0,Bt+.112,Kt,.136,.082,.167),S(3,ae,0,Bt+.077,Kt+.123,.2,.018,.112)),Q){x(d,Wt,Bt-.009,Kt+.106,.018,.026,.021),x("#9b5244",Wt,Bt-.054,Kt+.101,.027,.005,.006);for(let Rt of[-1,1])x(d,Rt*.101,Bt,Kt,.019,.032,.018),x("#372924",Rt*.039+Wt,Bt+.017,Kt+.102,.011,.008,.006),x(u,Rt*.039+Wt,Bt+.04,Kt+.098,.021,.005,.009);if(x(hr,0,st+.035,Tt,.102,.028,.101),mt&&!r&&n%2===0){x("#635042",0,st-.184,Tt-.184,.167,.222,.086);for(let Rt of[-1,1])_("#604b37",[Rt*.144,st+.049,Tt-.054],[Rt*.143,st-.078,Tt+.099],.022);for(let Rt of[-1,1])_("#604b37",[Rt*.143,st-.078,Tt+.099],[Rt*.131,st-.29,Tt+.084],.022)}}for(let Rt of[-1,1]){let yt=et+(Rt===1?0:Math.PI),_t=r&&!e.walking?0:Math.sin(yt),L=a?R(v,Rt):l||c?[Rt*.128,.1,.494]:[Rt*.101,.1+(r&&!e.walking?0:.15*Math.max(0,Math.cos(yt))),.331*_t],At=xt-L[1],E=L[2],O=Math.hypot(At,E),B=Math.sqrt(Math.max(3e-4,.452**2-O**2/4)),Y=[Rt*.111,xt-At*.5+B*E/O,E*.5+B*At/O];(l||c)&&(Y=[Rt*.128,.536,.393]),_(h,[Rt*.092,xt,0],Y,.109,.98),_(h,Y,L,.078),x(h,...Y,.084,.088,.085),x(m,L[0],L[1]-.037,L[2]+.051,.071,.058,.144),Q&&x(vs,L[0],L[1]-.077,L[2]+.053,.073,.018,.145);let H=[Rt*.236,st-.281,Tt-.057-.136*_t],w=[Rt*.213,xt-.031,.083-.279*_t];if(a&&(H=[Rt*.258,1.194,.47],w=[Rt*.248,1.076,.628]),c&&(H=[Rt*.207,xt+.213,.102],w=[Rt*.119,.646,.391]),l&&(H=[Rt*.243,xt+.198,.127],w=[Rt*.161,.872+.011*Math.sin(v+n),.402+.024*Math.sin(v*.74+n)],Rt===1)){let Z=n===20||n===22||n===27,nt=Z?0:-.51*zt,M=Math.sin(wt*Math.PI),U=.129*(1-wt)+.015*wt,W=Rn.lerp(Z?.873:.877,Bt-(Z?.052:.067),wt)+.059*M,N=Rn.lerp(.533,Kt+(Z?.147:.187),wt)-.042*M;if(H=[.276+.039*M,.811+.112*wt,.194+.036*wt],w=[U+(Z?.074:.099),W-.009,N],Z)for(let G=-2;G<=2;G++){let it=1-.155*Math.abs(G);x(G%2?"#ce7028":"#f3a744",U+.036*G,W,N-.008*G*G,.038,.044*it,.052*it,Xn(0,.32*G))}else{let G=Xn(nt),it=Math.cos(nt),X=Math.sin(nt);S(1,"#fff5e8",U,W,N,.066,.097,.066,Xn(nt+Math.PI)),x("#582d1b",U,W+.049*it,N+.049*X,.059,.003,.059,G),x("#e4ad68",U,W+.052*it,N+.052*X,.036,.002,.035,G),S(2,hr,U+.069,W,N,.037,.037,.069,G),S(2,hr,U,W+.05*it,N+.05*X,.063,.063,.063,Xn(nt+Math.PI/2))}}c&&n%2===0&&(w=[Rt*.11,xt+.17,.346],Rt===1&&S(3,"#f4e6cf",0,xt+.194,.366,.306,.016,.203,Xn(-.48))),mt&&!r&&n%4===1&&Rt===1&&(H=[Rt*.232,xt+.231,.029],w=[Rt*.131,xt+.31,.267],S(3,ai,...w,.077,.139,.018,Xn(-.44))),r&&(Rt===1&&(S(3,"#632936",0,xt-.045,.137,.361,.58,.061),S(3,"#622334",0,xt+.242,.144,.265,.29,.058,Xn(.064)),S(3,"#d4af69",0,xt+.318,.186,.113,.032,.012),S(3,"#391e2a",0,st+.05,.14,.154,.047,.034)),e.carrying&&Rt===e.side?(H=[Rt*.254,1.062,.117],w=[Rt*.245,1.054,.432]):e.walking||(H=[Rt*.242,1.114,-.01],w=[Rt*.166,.936,.198]));let T=Ht||n%3===0;_(A,[Rt*.175,st-.019,Tt],H,.079),x(A,Rt*.177,st-.036,Tt,.081,.083,.088),_(T?A:d,H,w,.054),x(T?A:d,...H,.06,.06,.06),x(d,...w,.044,.064,.043)}if(a){for(let yt of[-1,1]){let _t=yt*.562+.05;S(2,"#1c2026",0,.35,_t,.325,.325,.325,Xn(0,Math.PI/2));for(let L=0;L<6;L++){let At=v*11+L*Math.PI/6,E=.32*Math.sin(At),O=.32*Math.cos(At);_("#898e90",[0,.35+E,_t+O],[0,.35-E,_t-O],.004)}}let Rt="#de6227";for(let[yt,_t]of[[[0,.35,-.512],[0,.862,-.044]],[[0,.35,-.512],[0,.34,0]],[[0,.34,0],[0,.81,.501]],[[0,.34,0],[0,.892,-.044]],[[0,.35,.612],[0,1.08,.529]],[[0,.816,.5],[0,.862,-.044]]])_(Rt,yt,_t,.026);_(ae,[-.289,1.077,.626],[.289,1.077,.626],.02),_(ae,[0,1.077,.626],[0,1.077,.52],.022),_(ae,R(v,-1),R(v,1),.018),x(ae,0,.89,-.04,.115,.043,.151)}})}var Ec=document.createElement("canvas");Ec.width=Ec.height=64;var Lf=Ec.getContext("2d"),Df=Lf.createRadialGradient(32,32,0,32,32,32);Df.addColorStop(0,"#201511ad");Df.addColorStop(1,"#20151100");Lf.fillStyle=Df;Lf.fillRect(0,0,64,64);var Uf=new dn({map:new Cn(Ec),transparent:!0,depthWrite:!1});for(let n=0;n<17;n++)pr(n,n==8||n==9?"bike":"walk");for(let[n,t,e]of fp)pr(n,"sit",[-7.54,t+e*.865,e>0?0:Math.PI]);for(let[n,t]of[[24,24],[25,102],[26,-32]])pr(n,"bench",[-6.02,t,Math.PI/2]);function cx(){let n=Math.PI,t=n/2,e=[-1,1],i=new Map,s=new Map,r=[Ci,new we(1,1,1,10),new Zr(1,0),new oi(1,.083,5,16,n),new zs(1,1,8),new pn(1,10,6),new We(1,1)],o=new hn,a=[],l=[],c=[],f="#ffefd3",h="#233338",u="#32363a",d="#c3924f",m="#38484a",y="#853f2e",g="#ffedae",p="#405c24",S=16222,x=()=>(S=S*16807%2147483647,S/2147483647);function _(M,U,W,N,G,it,X,rt,dt=0,Et=0,vt=0){M<=2&&W+it*.5>.38&&W-it*.5<1.86&&If.push([U,N,M?G:G*.5,M?X:X*.5,Math.cos(dt),Math.sin(dt),ra]);let It=W<.4&&Math.max(G,X)>9||Math.max(G,it,X)>4?360:Math.max(G,it,X)>1.4?174:80,kt=[Math.floor(U/65),Math.floor(N/60),M,It,rt===g,ra].join();i.has(kt)||i.set(kt,{kind:M,range:It,bulb:rt===g,parking:ra,list:[]}),o.position.set(U,W,N),o.rotation.set(vt,dt,Et,"YXZ"),o.scale.set(G,it,X),o.updateMatrix(),s.has(rt)||s.set(rt,new oe(rt)),i.get(kt).list.push([o.matrix.clone(),s.get(rt)])}let R=(...M)=>_(0,...M),v=(M,U,W,N,G,it)=>_(1,M,U,W,N,G,N,it),A=(M,U,W,N,G)=>_(5,M,U,W,N,N,N,G);function D(M,U,W,N,G,it,X,rt){let dt=N-M,Et=it-W,vt=Math.hypot(dt,Et);R((M+N)/2,(U+G)/2,(W+it)/2,Math.hypot(vt,G-U),X,X,rt,Math.atan2(-Et,dt),Math.atan2(G-U,vt))}function C(M,U,W){let N=document.createElement("canvas");N.width=M,N.height=U,W(N.getContext("2d"),M,U);let G=new Cn(N);return G.colorSpace=He,G.anisotropy=4,G.wrapS=G.wrapT=Si,G}let b=new Map;function F(M,U,W,N,G,it,X=0,rt=1,dt=1,Et=!1,vt=0){b.has(M)||b.set(M,new Map);let It=b.get(M),kt=Math.floor(U/110)+","+Math.floor(N/110);It.has(kt)||It.set(kt,[]);let Jt=new We(G,it),V=Jt.attributes.uv;for(let St=0;St<4;St++)V.setXY(St,vt+V.getX(St)*rt,V.getY(St)*dt);Et&&Jt.rotateX(-t),Jt.rotateY(X),Jt.translate(U,W,N),It.get(kt).push(Jt)}let $=Ms(!0),J=Ms(!1);$.repeat.set(1,1),J.repeat.set(1,1);let q=C(768,768,(M,U,W)=>{M.fillStyle="#625f5e",M.fillRect(0,0,U,W);for(let N=0;N<83e3;N++)M.fillStyle=N%3?"#231f211e":"#eee7ce29",M.fillRect(U*x(),x()*W,1+x()*3,1.9);for(let N=0;N<5;N++){let G=x()*U,it=x()*W;M.beginPath(),M.moveTo(G,it);for(let X=0;X<17;X++)M.lineTo(G+=x()*17-6,it+=x()*17-5);M.strokeStyle="#28232979",M.stroke()}});function ot(M,U,W,N,G,it,X=0){F(M,U,it,W,N,G,X,N/5.4,G/5.4,!0)}ot($,-420,-50,1150,960,-.205);function Q(M,U,W,N,G,it=q,X=.003){let rt=Math.atan2(M-W,U-N),dt=Math.hypot(W-M,N-U);ot(it,(W+M)/2,(N+U)/2,G,dt+.16,X,rt)}function mt(M,U,W,N,G,it,X="#17516b",rt=5,dt="#fff3d6"){let Et=C(512,Math.round(512/rt),(It,kt,Jt)=>{It.fillStyle=X,It.fillRect(0,0,kt,Jt),It.strokeStyle=dt,It.lineWidth=2,It.strokeRect(6,6,kt-12,Jt-12),It.fillStyle=dt,It.font="bold "+Jt*.58+"px Arial",It.textAlign="center",It.textBaseline="middle",It.fillText(M,256,Jt*.535,470)}),vt=new ue(new We(G,G/rt),new dn({map:Et}));vt.position.set(U,W,N),vt.rotation.y=it,Je.add(vt),l.push(vt)}function et(M,U,W){return C(1536,400,(N,G,it)=>{let X=(rt,...dt)=>{N.fillStyle=rt,N.fillRect(...dt)};X(M,0,0,G,it);for(let rt=0;rt<10;rt++)for(let dt=-1;dt<18;dt++){let Et=dt*96+rt%2*48;X(x()>.5?"#4426170e":"#ffefd922",Et,rt*40,96,40),X("#4c261214",Et,rt*40,96,1.7),X("#61331412",Et,rt*40,1.9,40)}for(let rt=0;rt<4;rt++){N.save(),N.translate(rt*384,0);let dt=W?276:161,Et=(384-dt)/2,vt=W?72:61,It=W?297:232;X("#563e312f",Et-18,vt-5,dt+44,It+41),X(U===2?"#d8c6a5":"#f6dfbd",Et-12,vt-13,dt+24,It+26),X("#624d3e",Et-5,vt-5,dt+10,It+10);let kt=N.createLinearGradient(0,vt,0,vt+It);kt.addColorStop(0,"#23353e"),kt.addColorStop(.28,"#607d8c"),kt.addColorStop(.74,"#a5ac9e"),kt.addColorStop(1,"#46545a"),X(kt,Et,vt,dt,It);for(let V=0;V<6;V++){let St=vt+It*(.42+.21*x()),ht=Et+dt*V/6;X("#253033bc",ht,St,dt/6+1,vt+It-St),V%2&&X("#d6ad7566",ht+6,St+16,11,20)}if(!W&&rt!==2)for(let V of e)N.fillStyle=rt===0?"#fbddbd99":"#c1c4b579",N.beginPath(),N.moveTo(192+V*80,vt),N.lineTo(192+V*23,vt),N.lineTo(192+V*59,vt+144),N.lineTo(192+V*42,vt+It),N.lineTo(192+V*80,vt+It),N.fill();if(W){X("#1b1e23aa",Et,vt+95,dt,199);for(let V=0;V<3;V++){let St=Et+48+82*V;X("#e2ae63",St-22,111,44,6),X("#ffebbf",St-15,117,30,3);let ht=(U+rt+V)%5,P=["#b75643","#bc905e","#83a196","#ebcb84","#d1b396","#78383e"];if(ht===0||ht===4)for(let K=0;K<3;K++){X("#a67549",St-32,204+K*38,64,5);for(let lt=0;lt<7;lt++){let ct=11+19*x();X(P[Math.floor(x()*6)],St-30+lt*8,204+K*38-ct,6,ct)}}else ht===2?(X("#b7a284",St-3,178,6,116),X("#eaca92",St-10,168,20,18),N.fillStyle=P[U%6],N.beginPath(),N.moveTo(St-10,187),N.lineTo(St+9,187),N.lineTo(St+28,272),N.lineTo(St-26,272),N.fill()):(X("#bd986f",St-29,195+ht*12,58,82-ht*12),X("#492e26",St-26,198+ht*12,52,76-ht*12),X(P[(rt+V)%6],St-20,205+ht*12,40,62-ht*12),X("#fff7d9",St-16,216+ht*12,32,4));let k=N.createRadialGradient(St,149,3,St,149,61);k.addColorStop(0,"#ffc77466"),k.addColorStop(1,"#ffd38900"),X(k,St-40,114,80,109),X("#261e19",St-33,287,67,9)}X("#ffe8bc",Et+29,346,dt-58,4)}let Jt=W?"#302923":"#483b31";for(let V=0;V<=(W?3:2);V++)X(Jt,Et-4+dt*V/(W?3:2),vt,8,It);for(let V of[0,.28,1])X(Jt,Et,vt+It*V-4,dt,8);X("#fff3d536",Et+9,vt+7,4,It-14),W&&(N.fillStyle="#acc0cb24",N.beginPath(),N.moveTo(Et+87,vt),N.lineTo(Et+170,vt),N.lineTo(Et+79,vt+It),N.lineTo(Et,vt+It),N.fill()),X("#44352755",Et-6,vt+2,dt+9,17),X("#76594666",Et-21,vt+It+21,dt+39,14),X(f,Et-22,vt+It+8,dt+44,12),N.restore()}for(let rt=0;rt<42e3;rt++)X(rt%2?"#351a1312":"#fff6df18",x()*G,x()*it,2.1,1.6)})}let at=[["#db9971","#a16d50","#86573e"],["#f0d8ac","#b89e83","#6c5646"],["#dfc9b5","#a49888","#736252"],["#f7edda","#bea691","#796555"],["#e4be86","#a37958","#8c5843"],["#ced6cc","#9caba2","#68736a"],["#f1c5b2","#bd8772","#8f6156"],["#f7e8cb","#bb6649","#763c30"]].map(([M,U,W],N)=>({base:M,lower:U,trim:W,map:et(M,N,!1),shop:et(U,N,!0)}));function gt(M,U,W,N,G,it,X="",rt="",dt="",Et=13){let{base:vt,lower:It,trim:kt,map:Jt,shop:V}=at[it],St=Math.cos(W),ht=Math.sin(W),P=dt==="grand"?4.12:3.6,k=4.94+(G-1)*P,K=(Ot,Ft)=>M+St*Ot+ht*Ft,lt=(Ot,Ft)=>U-ht*Ot+St*Ft;function ct(Ot,Ft,De,re,le,Le,zn,de=0){R(K(Ot,De),Ft,lt(Ot,De),re,le,Le,zn,W,de)}function Xt(Ot,Ft,De,re,le,Le,zn=6){mt(Ot,K(Ft,re),De,lt(Ft,re),le,W,Le,zn)}function bt(Ot,Ft,De,re){ct(0,Ot,Ft*.5-.025,N+Ft*.4,De,Ft,re)}let Qt=Math.max(3,Math.round(N/(dt==="grand"?4.7:3.82))),$t=N/Qt;ct(0,k/2-.16,-Et/2-.046,N-.03,k+.39,Et,vt),F(Jt,M,(4.94+k)/2,U,N,k-4.94,W,Qt/4,G-1),F(V,M,2.46,U,N,4.94,W,Qt/4),bt(.207,.214,.48,kt),bt(4.81,.29,.26,kt),bt(5.04,.41,.164,f),bt(k-.21,.42,.26,kt),bt(k+.026,.64,.24,f),bt(k+.33,.94,.245,vt);let ne=["palace","grand","gum","bank","hotel"].includes(dt);if(ct(0,k+.7,-Et/2,N+.32,.51,Et+.47,kt),ne){ct(0,k+1.55,-1.14,N,.18,.45,f);for(let Ot=0;Ot<Qt*3;Ot++)ct((Ot+.5)*$t/3-N/2,k+1.17,-1.12,.24,.67,.29,vt)}else ct(0,k+1.23,-Et/2,N-.49,1.12,Et-.74,"#594944"),ct(0,k+1.98,-Et/2,N-.88,.66,Et*.58,"#725344");for(let Ot of[-N*.28,N*.34])ct(Ot,k+1.88,-5,1.18,2.58,1.13,It);for(let Ot of e)for(let Ft=0;Ft<3;Ft++)ct(Ot*(N/2-.43),1.18+Ft*1.44,.164,.77,1.41,.42,It);for(let Ot=0;Ot<Qt;Ot++){let Ft=(Ot+.5)*$t-N/2,De=Math.abs(Ft)<$t*1.51;if((Ot===Math.floor(Qt/2)||Ot%7===2&&Qt>9)&&dt!=="bank"){let re=["#5c3524","#3e2722","#303637","#2e514b"][it%4];ct(Ft,1.65,.2,2.29,3.13,.23,re);for(let le of e)ct(Ft+le*.512,2.02,.336,.89,1.899,.071,"#263b40"),ct(Ft+le*.512,.716,.34,.845,.487,.06,kt),ct(Ft+le*.512,2.656,.386,.91,.068,.039,d),ct(Ft+le*.114,1.547,.435,.052,.688,.106,d),ct(Ft+le*1.24,1.596,.243,.18,3.02,.421,f);for(let le=0;le<2;le++)ct(Ft,.09+le*.104,.44,2.836,.168,1.25-le*.47,le?It:kt)}if(dt==="bank"||dt==="hotel"||dt==="gum"){ct(Ft,k-.618,.21,$t*.92,.237,.446,f);for(let re=-2;re<=2;re++)ct(Ft+re*$t*.186,k-.934,.228,.234,.477,.46,vt);ct(Ft,5.61,.102,$t,.474,.271,kt)}if(dt==="hotel")for(let re of e)ct(Ft+re*$t*.443,k*.524,.206,.21,k*.81,.309,f),ct(Ft+re*$t*.443,k-1.86,.236,.47,.331,.391,f);if(ct(Ft,2.53,.061,$t*.744,.104,.169,h),ct(Ft,4.08,.12,$t*.764,.15,.38,f),dt==="arcade"||dt==="awn"||dt==="gum"||dt==="palace"){_(3,K(Ft,.213),3.02,lt(Ft,.213),$t*.394,$t*.395,.98,kt,W);for(let re of e)ct(Ft+re*$t*.406,1.53,.194,.337,3.04,.43,kt);if(dt==="awn"||dt==="gum"&&Ot%3){for(let re=-3;re<=3;re++)ct(Ft+re*.389,3.54,.65,.39,.161,1.44,dt==="awn"?re%2?"#27675b":"#1a554c":re%2?"#8e2621":"#b63b32");ct(Ft,3.343,1.298,2.717,.38,.133,dt==="awn"?"#1b5c50":"#932c27")}}else(Ot%2===0||ne)&&ct(Ft-$t*.5,2.5,.123,.49,4.95,.36,It);for(let re=0;re<G-1;re++){let le=4.94+re*P;if(ct(Ft,le+P*.23,.115,1.94,.122,.349,f),(re===0||re===G-2&&ne)&&ct(Ft,le+P*.9,.117,2.01,.128,.32,vt),dt==="museum"||dt==="swan"||dt==="academy"){for(let Le of e)ct(Ft+Le*.893,le+P*.535,.118,.139,P*.617,.273,f);if(ct(Ft,le+P*.866,.178,2.112,.204,.384,f),dt==="swan"&&Ot===Qt-1){_(1,K(Ft,.1),le+.13,lt(Ft,.1),1.57,.32,1.57,f);for(let Le=-4;Le<=4;Le++){let zn=Le*.36,de=1.476*Math.cos(zn),ye=1.476*Math.sin(zn);v(K(Ft+ye,de),le+.759,lt(Ft+ye,de),.051,1.014,m),ct(Ft+ye,le+1.245,de,.58,.108,.55,f)}}}if(re===0&&De&&dt!=="bank")for(let Le of e)ct(Ft+Le*.5,le+P*.92,.172,1.08,.121,.361,f,-Le*.324);if((ne&&De||Ot%4===1||dt==="hotel"&&Ot%2===0)&&re>0&&(re%2||dt==="hotel")&&dt!=="bank"){ct(Ft,le+.352,.502,2.34,.208,1.218,f);for(let Le of[.53,1.354])ct(Ft,le+Le,1.07,2.16,.068,.074,m);for(let Le=-4;Le<=4;Le++)ct(Ft+.26*Le,le+.929,1.071,.041,.88,.057,m);for(let Le of e)ct(Ft+1.035*Le,le+1.35,.57,.072,.067,1.04,m),ct(Ft+.75*Le,le+.112,.44,.183,.437,.61,kt);x()<.24&&ct(Ft,le+.729,.916,1.74,.35,.24,p)}}if(dt==="bank"||dt==="grand"&&De){let re=Ft-$t*.5;v(K(re,.26),k*.47,lt(re,.26),.378,k*.91,vt);for(let le of[1,k-1.42])ct(re,le,.438,1.12,.51,.97,f)}}if(dt==="hotel"){ct(0,k+1.81,-1.94,N*.46,2.38,3.92,f),ct(0,k+3.19,-1.94,N*.48,.37,4.21,m),ct(0,4.18,1.72,10.7,.281,3.57,m);for(let Ot of e)v(K(4.6*Ot,2.55),2,lt(4.6*Ot,2.55),.101,4.2,d),ct(Ot*2.44,4.7,1.73,5.39,.174,3.66,m,-Ot*.184);for(let Ot=-N*.42;Ot<N*.47;Ot+=5)ct(Ot,k+1.86,-1.51,1.65,1.89,1.76,u)}if((dt==="gum"||dt==="hotel"||dt==="palace")&&Xt(dt==="gum"?"\u0413\u0423\u041C":dt==="hotel"?"\u0415\u0412\u0420\u041E\u041F\u0410":"\u0423\u041D\u0406\u0412\u0415\u0420\u0421\u0410\u041C",0,k+1.62,.37,dt==="hotel"?12:9,dt==="gum"?"#9f2725":"#194564",dt==="gum"?3.7:5.3),rt){let Ot=Math.min(N*.69,Math.max(5.1,rt.length*.64));Xt(rt,0,4.599,.562,Ot,["#224949","#523b33","#8d392a","#173c61"][Qt%4],Ot/.709)}X&&Xt(X,-N*.5+1.518,3.12,.623,2.81,"#16496e",5.94);for(let Ot of e)if(N>25){let Ft=Ot*(N*.5-.657);v(K(Ft,.364),k/2,lt(Ft,.364),.086,k,kt)}}function wt(M,U,W,N,G,it,X,rt=""){gt(-(M+U)/2,W,W<76?0:n,U-M,N,G,it?"\u041B\u0415\u041D\u0406\u041D\u0410  "+it:"",X,rt)}wt(80,117,56,3,1,"","\u041C\u0423\u0417\u042B\u0427\u041D\u0410\u042F \u0428\u041A\u041E\u041B\u0410"),wt(118,168,55,4,4,"","\u041A\u041D\u0406\u0413\u0406"),wt(190,252,55,6,0,"2","\u0426\u042D\u041D\u0422\u0420\u0410\u041B\u042C\u041D\u0410\u042F \u041A\u041D\u0406\u0413\u0410\u0420\u041D\u042F","arcade"),wt(252,324,54,6,0,"4","\u041A\u0410\u0412\u0410  \u0406  \u0428\u0410\u041A\u0410\u041B\u0410\u0414","arcade"),wt(324,363,56,5,0,"6","\u041C\u0410\u0420\u041A\u0410","arcade"),wt(363,411,56,5,0,"8","\u0413\u0410\u041B\u0410\u041D\u0422\u0410\u0420\u042D\u042F","arcade"),wt(411,447,56,5,1,"","\u0423\u041D\u0406\u0412\u0415\u0420\u041C\u0410\u0413","gum"),wt(189,232,100,7,3,"","HOTEL  EUROPE","hotel"),gt(-189,119,t,38,7,3,"","\u0413\u041E\u0421\u0422\u0418\u041D\u0418\u0426\u0410  \u0415\u0412\u0420\u041E\u041F\u0410","hotel"),wt(232,316,100,5,0,"3","\u0417\u0410\u041B\u0410\u0422\u042B \u0413\u0420\u0410\u0411\u0415\u041D\u042C","awn"),wt(316,386,100,5,0,"5","\u0411\u0415\u041B\u0410\u0420\u0423\u0421\u0411\u0410\u041D\u041A","awn"),wt(386,446,100,5,1,"","\u0426\u042D\u041D\u0422\u0420\u0410\u041B\u042C\u041D\u042B","palace"),wt(494,522,57,6,1,"","\u041D\u0410\u0426\u042B\u042F\u041D\u0410\u041B\u042C\u041D\u042B \u0411\u0410\u041D\u041A","bank"),wt(522,588,57,5,3,"14","\u0413\u0410\u041B\u0415\u0420\u042D\u042F","grand");let zt=C(192,300,(M,U,W)=>{let N=M.createLinearGradient(0,0,75,W);N.addColorStop(0,"#91acbc"),N.addColorStop(.45,"#45555a"),N.addColorStop(1,"#1f292d"),M.fillStyle=N,M.fillRect(0,0,U,W),M.fillStyle="#cfdfdd40";for(let G of[9,151])M.fillRect(G,11,29,281);M.fillStyle="#142129";for(let G of[0,92,184])M.fillRect(G,0,8,W);for(let G of[0,83,292])M.fillRect(0,G,U,8);M.fillStyle="#dbd4b5",M.fillRect(100,8,3,282),M.fillRect(8,91,177,3)});function xt(M,U,W,N,G,it,X,rt=-1){let dt=Math.sin(W),Et=Math.cos(W),vt=N/G,It=4.5+3.65*(it-1),kt=(K,lt)=>M+Et*K+dt*lt,Jt=(K,lt)=>U-dt*K+Et*lt,V=(K,lt,ct,Xt,bt,Qt,$t)=>R(kt(K,ct),lt,Jt(K,ct),Xt,bt,Qt,$t,W),St=X?"#f3cebf":"#f0eee0",ht=X?"#c97b51":"#b6b2a6",P=X?"#b58e80":"#999383",k="#293133";V(0,2.25,-4.02,N,4.5,8,ht),V(0,(It+4.5)/2,-4.02,N,It-4.5,8,St);for(let K=.5;K<4.5;K+=.52)V(0,K,0,N,.024,.04,P);for(let K of[.23,4.38,It-.32,It,It+.28])V(0,K,.09,N+.26,.21,K===It?.72:.46,K===It||K===4.38?f:P);V(0,It+.45,-4,N,.22,8.3,k);for(let K=0;K<G;K++){let lt=(K+.5)*vt-N/2;if(X){(K%3===0||K===G-1)&&V(lt+(K===G-1?1:-1)*vt*.44,It/2+2.2,.13,.56,It-4.55,.48,"#fbe2ce"),V(lt,4.62,.31,.38,.46,.43,P),V(lt,4.74,.37,.45,.16,.55,f),V(lt,12.78,.17,2.06,.76,.21,P);for(let ct of[-1,0,1])V(lt+ct*.63,12.78,.31,.39,.39,.1,f)}for(let ct=0;ct<it;ct++){let Xt=ct?6.29+(ct-1)*3.65:2.1,bt=!ct&&K===rt,Qt=bt?2.18:1.46;if(V(lt,Xt,.05,Qt+.39,2.6,.17,ct?f:P),V(lt,Xt,.14,Qt+.12,2.35,.08,k),F(zt,kt(lt,.197),Xt,Jt(lt,.197),Qt,2.24,W),V(lt,Xt-1.22,.16,Qt+.48,.16,.46,ct?f:P),V(lt,Xt+1.29,.14,Qt+.37,.115,.38,f),bt){V(lt,1.46,.24,Qt,2.92,.1,"#463933");for(let $t of[-1,1])V(lt+$t*.51,1.8,.31,.82,1.74,.05,"#26383e");for(let $t of[-1,1])V(lt+$t*1.29,1.65,.26,.24,3.3,.55,f);for(let $t=0;$t<17;$t++){let ne=$t*n/16;R(kt(lt+1.27*Math.cos(ne),.22),3.18+1.27*Math.sin(ne),Jt(lt+1.27*Math.cos(ne),.22),.25,.28,.39,f,W,ne)}}if(!X&&ct&&(K%3===1||G===2)){V(lt,Xt-1.23,.52,2.14,.16,1.17,St),V(lt,Xt-.36,1,2.15,.084,.074,k);for(let $t=-6;$t<=6;$t++)V(lt+$t*.17,Xt-.8,1,.036,.88,.036,k);for(let $t of[-1,1])V(lt+$t,Xt-.36,.56,.054,.08,.94,k)}}}}xt(-653,89,t,24,8,4,!1,6),xt(-653,73,t,8,2,3,!1),xt(-702,69,n,82,24,3,!1);for(let M of[-1,1])R(-652.45,14.13,73+M*3.56,.16,3.82,.14,m),R(-652.42,2.1,73+M*3.58,.61,4.2,.58,f);R(-652.36,14.44,73,.28,3.15,7.04,"#bc0020");let st=C(768,336,M=>{M.fillStyle="#da0024",M.fillRect(0,0,768,336),M.fillStyle="white",M.beginPath(),M.moveTo(147,71),M.bezierCurveTo(213,71,267,267,147,267),M.bezierCurveTo(27,267,81,71,147,71),M.fill(),M.font="900 158px Arial",M.fillText("\u041C\u0422\u0421",285,226,431)}),Tt=C(768,336,M=>{M.fillStyle="#37342b",M.fillRect(0,0,768,336),M.strokeStyle="#f6dda1",M.lineWidth=12,M.strokeRect(16,16,736,304),M.fillStyle="#f6dda1",M.font="bold 97px Georgia",M.textAlign="center",M.fillText("\u0424\u041E\u0422\u0410",384,201)}),Ht;F(st,-652.18,14.44,73,7,3.1,t),R(-652.36,4.35,73,1.5,.29,8.1,f),R(-652.85,1.97,73,.39,3.89,5.8,"#a7acaa"),R(-652.62,2.13,73,.09,1.25,1.19,m),R(-651.74,5.34,73,.086,.09,8,m);for(let M=-20;M<=20;M++)R(-651.74,4.9,73+M*.19,.045,.88,.045,m);xt(-609.5,55,0,43,13,5,!0,3),xt(-631,36,-t,38,12,5,!0,8);for(let[M,U,W]of[[-626,55,0],[-631,50,-t]]){R(M-5*Math.sin(W),20.86,U-5*Math.cos(W),10,3.7,10,"#ffe9d6",W);for(let N of[-3,0,3])F(zt,M+N*Math.cos(W)+.05*Math.sin(W),20.82,U-N*Math.sin(W)+.05*Math.cos(W),1.38,2.14,W);for(let N of[22.46,22.78,23.7])R(M,N,U,10.43,.2,.63,f,W);for(let N=-20;N<=20;N++)R(M+N*.24*Math.cos(W),23.25,U-N*.24*Math.sin(W),.1,.94,.1,m,W)}for(let[M,U]of[[-627,58],[-634,50]]){v(M,1.49,U,.048,2.98,m);for(let W=0;W<7;W++)v(M,2.58+W*.087,U,1.89-W*.267,.1,"#355981");v(M,.93,U,.45,.09,f),v(M,.47,U,.093,.91,m)}mt("\u041B\u0415\u041D\u0406\u041D\u0410  16",-629.74,3.65,55.32,1.99,0),mt("\u041A\u0410\u0420\u041B\u0410 \u041C\u0410\u0420\u041A\u0421\u0410",-631.32,3.65,53.38,2.69,-t),wt(486,524,102,6,1,"","\u041F\u0420\u0410\u0421\u041F\u0415\u041A\u0422","grand"),wt(524,596,102,6,3,"9","\u041C\u0410\u0421\u0422\u0410\u0426\u0422\u0412\u0410","grand"),wt(596,631,100,6,4,"11","\u0424\u041E\u0422\u0410");for(let[M,U,W,N,G,it,X]of[[-447,-26,56,5,1,"\u0413\u0423\u041C","gum"],[-450,-176,-27,5,2,"\u041D\u0415\u0417\u0410\u041B\u0415\u0416\u041D\u0410\u0421\u0426\u0406 19","grand"],[-446,100,224,5,1,"\u0426\u042D\u041D\u0422\u0420\u0410\u041B\u042C\u041D\u042B","palace"],[-493,-24,57,6,1,"\u041D\u0410\u0426\u042B\u042F\u041D\u0410\u041B\u042C\u041D\u042B \u0411\u0410\u041D\u041A","bank"],[-494,-192,-25,6,4,"\u041A\u0420\u0410\u041C\u0410","arcade"],[-486,102,219,6,1,"\u041D\u0415\u0417\u0410\u041B\u0415\u0416\u041D\u0410\u0421\u0426\u0406 22","grand"],[-451,-335,-205,5,1,"","grand"],[-497,-335,-239,5,4,"","arcade"]])gt(M,(U+W)/2,M<-470?t:-t,W-U,N,G,"",it,X);for(let M of e)gt(-470,M>0?-390:310,M>0?0:n,125,6,4);function Mt(M,U,W,N,G,it,X,rt=""){gt(M,(U+W)/2,M<-640?t:-t,W-U,N,G,it?"\u041A. \u041C\u0410\u0420\u041A\u0421\u0410  "+it:"",X,rt)}gt(-636,100,Math.PI,10,6,4,"","","arcade",12),Mt(-653,101,127,5,6,"32","\u041B\u0406\u0422\u0410\u0420\u0410\u0422\u0423\u0420\u0410"),Mt(-654,127,177,4,1,"34","\u041A\u041D\u0406\u0413\u0406"),Mt(-655,177,225,4,7,"36",""),Mt(-631,100,123,6,4,"35/11","\u041A\u0410\u0424\u042D"),Mt(-631,124,153,4,6,"37",""),Mt(-632,153,227,5,1,"39",""),Mt(-629,-70,8,4,1,"31","\u0411\u0415\u041B\u0410\u0420\u0423\u0421\u041A\u0406 \u0414\u0417\u042F\u0420\u0416\u0410\u040E\u041D\u042B \u040E\u041D\u0406\u0412\u0415\u0420\u0421\u0406\u0422\u042D\u0422","academy"),Mt(-630,-103,-71,3,3,"29","\u041A\u041D\u0406\u0413\u0410\u0420\u041D\u042F"),Mt(-629,-144,-103,4,6,"27","\u0413\u0410\u041B\u0415\u0420\u042D\u042F"),Mt(-627,-205,-144,4,5,"25","\u041A\u0410\u0420\u0426\u0406\u041D\u042B  \u2022  \u0420\u0410\u041C\u042B"),Mt(-653,29,45,4,3,"28","\u041A\u0412\u0415\u0422\u041A\u0406"),Mt(-652,5,29,4,6,"26","\u041F\u042F\u041A\u0410\u0420\u041D\u042F"),Mt(-651,-40,5,4,1,"24","\u041A\u0410\u0412\u0410"),Mt(-652,-91,-40,6,2,"22","\u0410\u041A\u0410\u0414\u042D\u041C\u0406\u042F","grand"),Mt(-648,-140,-100,3,4,"20","\u041C\u0410\u0421\u0422\u0410\u0426\u0422\u0412\u0410","museum"),Mt(-645,-185,-149,4,7,"18","\u0413\u0410\u0421\u0426\u0406\u041D\u0406\u0426\u0410"),Mt(-645,-212,-185,4,3,"16","\u0411\u0423\u041A\u0406\u041D\u0406\u0421\u0422"),Mt(-646,-330,-258,4,2,"14","\u0411\u0415\u041B\u042D\u041D\u0415\u0420\u0413\u0410"),Mt(-625,-390,-278,4,6,"21","\u0414\u041E\u041C \u041A\u0420\u0423\u0413\u0415\u0420\u0410"),gt(-674,45,0,42,4,3,"","\u041A\u0420\u0410\u041C\u0410"),gt(-637,274,n,130,5,1),gt(-640,-435,0,120,4,3),gt(-703,1,t,71,3,2,"\u041B\u0415\u041D\u0406\u041D\u0410 20","","",35);for(let M=-3;M<=3;M++){let U=M*4.56;v(-696,6.01,U,.687,11.08,"#c0ac93");for(let W of[.65,11.52])R(-696,W,U,1.81,.619,1.83,f)}R(-699,12.49,0,9.3,1.673,34.88,sn),mt("\u041C\u0410\u0421\u0422\u0410\u0426\u041A\u0406 \u041C\u0423\u0417\u0415\u0419",-694.24,12.46,0,13.05,t,"#655245",11);for(let M=0;M<5;M++)R(-695+M*.42,.37-M*.084,0,.47,.86-M*.16,33.49,"#af9985");gt(-623,8.13,0,12,4,1,"","","academy",4),gt(-625,16.93,n,12,4,7,"","","",4),gt(-153,108,n,24,4,1,"","\u0413\u0410\u0421\u0426\u0406\u041D\u042B \u0414\u0412\u041E\u0420","arcade",7),gt(-165,146,-t,76,4,1,"","","arcade",7),gt(-194,310,n,134,5,3),gt(-189,199,t,120,4,3),gt(-468,-341,0,86,5,1),gt(-466,252,n,117,5,1),gt(-443,-176.5,n,14,5,2),gt(-497,-196,n,21,6,4),gt(-422,-170,n,26,5,1),gt(-677,-212,n,64,4,3,"","\u041A\u0410\u041C\u0421\u0410\u041C\u041E\u041B\u042C\u0421\u041A\u0410\u042F 31"),gt(-732,-222,n,46,4,5,"","\u041C\u0410\u0419\u0421\u0422\u042D\u0420\u041D\u042F"),gt(-677,-258,0,64,4,2,"","\u041A. \u041C\u0410\u0420\u041A\u0421\u0410 14","arcade"),gt(-746,-268,0,74,4,1),gt(-805,-244,t,128,5,3),gt(-788,52,t,88,5,4),gt(-871,19,t,143,5,3),gt(-732,78,n,53,4,5),gt(-724,43,0,56,3,2),gt(-712,-97,t,82,4,3),gt(-688,-160,t,44,4,6),gt(-582,-278,0,86,4,6),gt(-494,-366,t,62,5,0),gt(-380,186,n,175,5,2),gt(-259,160,n,67,4,6),gt(-186,-62,-t,132,4,2),gt(-165,-66,t,116,3,4),Q(-634,-233,-812,-256,25),Q(-178,198,-177,-143,13,q,.008);let Bt=M=>M<-478?-212+(M+477)*.14:M<-177?-190+(M+451)*.164:-145+(M+177)*.094;function Kt(M,U,W,N,G,it){let X=(M+U)/2,rt=-Math.atan((Bt(U)-Bt(M))/(U-M));gt(X,Bt(X)+W*(X<-478?21:11),rt+(W>0?n:0),Math.hypot(U-M,Bt(U)-Bt(M)),N,G,"",it,N>4?"grand":"")}for(let[M,U,W,N,G,it]of[[-624,-538,5,1,"\u041A\u0410\u041C\u0421\u0410\u041C\u041E\u041B\u042C\u0421\u041A\u0410\u042F",4],[-538,-502,4,6,"\u041A\u0420\u0410\u041C\u0410",4],[-450,-398,5,1,"",5],[-398,-355,5,3,"\u041A\u041B\u0423\u0411",5],[-355,-323,5,4,"\u041A\u0410\u0424\u042D",4],[-323,-279,4,5,"\u041A\u041D\u0406\u0413\u0406",4],[-277,-237,2,6,"\u0424\u041E\u0422\u0410",3],[-237,-188,3,1,"\u041C\u0406\u041D\u0421\u041A",2],[-165,-116,3,4,"\u0413\u0410\u0421\u0426\u0406\u041D\u0406\u0426\u0410",3],[-116,-85,4,7,"\u041A\u0410\u0412\u0410",3]])Kt(M,U,-1,W,N,G),Kt(M,U,1,it,(N+2)%8,"");Q(-92,76,-453,76,19),Q(-453,76,-625,71,20),Q(-625,71,-785,55,18),Q(-644,220,-634,-380,12.6,q,.009),Q(-634,-233,-479,-211,32,q,.011),Q(-480,-211,-448,-190,20,q,.013),Q(-451,-190,-177,-145,14),Q(-177,-145,-85,-135,13),Q(-470,-385,-470,296,36,q,.019);for(let M of[61.6,92.31])Q(-187,M,-446,M,M>65?14.91:8.65,$,.083);Q(-493,86,-627,85.42,9.2,J,.081),Q(-640,66,-634,-225,8.27,J,.056);for(let M=-2;M<=2;M++)Q(-470+6*M,-304,-470+6*M,223,.12,$,.027);for(let M=-207;M>-444;M-=5)R(M,.039,76,2.84,.015,.129,f);for(let M of[66.49,85.63])R(-316,.066,M,256,.164,.272,sn);for(let M of[-232,-151,-64,12,39,72,113,174])for(let U=0;U<5;U++)R(-470+3*U,.043,M,2.4,.02,.124,f);function Wt(M,U,W,N=0){for(let G=0;G<W;G++){let it=(G-(W-1)/2)*1.09;R(M+it*Math.cos(N),.097,U-it*Math.sin(N),.58,.018,3.48,"#efdfbd",N)}}for(let M of[61,91,-192,-227])Wt(-470,M,31);for(let M of[-451,-491,-189,-625])Wt(M,75,16,t);Wt(-639,49,11),Wt(-634,-206,11),Wt(-612,-229,24,t);function Rt(M,U,W=7.9){v(M,2.68,U,.173,5.3,"#67513c");for(let G=0;G<5;G++){let it=G*2.43,X=1.53*Math.cos(it),rt=1.53*Math.sin(it);D(M,2.42+G*.285,U,M+X,W*.726,U+rt,.151,"#59483b")}let N=["#467033","#5a843a","#718d40","#63803d"][Math.floor(x()*4)];for(let G=0;G<22;G++){let it=G*2.4,X=x()*2.27,rt=x()*2.6;_(2,M+Math.cos(it)*X,W-2.61+rt,U+Math.sin(it)*X,1.47,1.48,1.54,G%3?N:rt>1.21?"#8ca448":"#43652e",it,rt)}for(let G=0;G<49;G++){let it=G*2.398,X=2.5+x()*.79,rt=W-3.18+3.68*x();_(2,M+X*Math.sin(it),rt,U+Math.cos(it)*X,.48,.36,.51,G%3===0?"#879c43":N,it,x()),_(6,M+(X+.264)*Math.sin(it),rt-.061,U+Math.cos(it)*(X+.264),2.04,1.87,1,G%3?"#99be63":"#6c9149",it,x(),.88),_(6,M+(X-.45)*Math.sin(it),rt-.518,U+Math.cos(it)*(X-.45),2.24,2,1,"#7ba04c",it,x(),1.24)}}let yt=C(256,256,(M,U,W)=>{for(let N=0;N<185;N++){let G=2.4*N,it=113*Math.sqrt(x()),X=128+it*Math.cos(G),rt=128+it*Math.sin(G);M.fillStyle=["#edf5b2","#97ad71","#c6df89","#fff7c1"][N%4],M.beginPath(),M.ellipse(X,rt,7,16,x()*5,0,n*2),M.fill()}}),_t=new Xe({map:yt,alphaTest:.43,side:Ye});function L(M,U,W=0){v(M,2.6,U,.073,5.28,m),v(M,.459,U,.196,.882,h);for(let N of[.94,3.91,4.1,4.61])v(M,N,U,.12,.102,d);for(let N of[-1,0,1]){let G=M+N*.781*Math.cos(W),it=U+N*.781*Math.sin(W),X=N?4.84:5.52;N&&D(M,4.03,U,G,4.481,it,.075,h),v(G,X-.314,it,.172,.153,m),_(4,G,X,it,.307,.691,.307,g,0,n),_(4,G,X+.441,it,.374,.338,.374,m),A(G,X+.647,it,.068,d)}}function At(M,U,W,N){R(M,.147,U,W,.21,N,"#ad9980"),R(M,.265,U,W-.21,.084,N-.19,"#6b883e");for(let G=0;G<W*2;G++){let it=M+(x()-.5)*(W-.52),X=U+(x()-.5)*(N-.58);_(2,it,.387,X,.514,.282,.418,p,x()),_(2,it,.589,X,.19,.145,.2,G%3?"#c14749":"#f2cfa8",x())}}function E(M,U,W,N=0){for(let G=0;G<5;G++)R(M,.573,U+(G-2)*.127,2.46,.09,.103,"#955434"),G<3&&R(M,.824+G*.153,U+W*.291,2.46,.121,.083,"#a76036");for(let G of e)R(M+G*.9,.386,U,.102,.54,.499,h),R(M+G*.9,.904,U+W*.318,.07,.768,.107,h)}for(let M=0;M<20;M++){let U=-195-M*12.72;M===14||M===19||(Rt(U,87.52,7+x()*2.4),M%2===0&&M!==8&&L(U-5.9,87.37),M%4!==2&&M!==7&&M!==13&&(At(U-6.3,87.04,7.24,1.69),E(U-5.1,88.42,-1)),M%3===0&&(Rt(U-4,63.6),L(U-11.2,63.56)))}for(let M=0;M<8;M++){let U=-515-M*13.2;for(let W of[80.79,92.68])Rt(U,W),At(U-5.91,W,8.16,2.67),W>88&&E(U-5,91.12,1);L(U-2.33,82.19)}for(let M=0;M<14;M++){let U=36-M*17.4,W=-640+(51-U)*.027,N=M%2?1:-1;L(W+N*6.89,U,t),M%3!==1&&Rt(W-N*7.19,U-5.1,6.12+x()*1.53),M%3===0&&At(W+N*7.05,U+3,2.17,2.69)}for(let M=-609;M<-99;M+=17){if(Math.abs(M+470)<30)continue;let U=Bt(M),W=M<-480?8.15:6.68;for(let N of e)(M<-480||N>0)&&Rt(M,U+N*W,6.95),(M>-480||N<0)&&L(M-5,U+N*(W+.06))}function O(M,U,W){v(M,2.13,U,.085,4.42,m),R(M,3.44,U,.53,1.493,.44,h,W);for(let N of e)for(let G=-1;G<2;G++)A(M+N*.22*Math.sin(W),3.44+G*.447,U+N*.22*Math.cos(W),.176,G===-1?"#59ec9c":"#542f23")}for(let M of[-450,-490])for(let U of[63,96,-198,-232])O(M,U,t);for(let M of[-627,-649])for(let U of[52,76])O(M,U,0);for(let M=-201;M>=-611;M-=37){if(Math.abs(M+470)<36)continue;let U=M<-470?72:76;if(v(M,4.8,U-10.44,.089,9.64,"#646261"),D(M,9.56,U-10.44,M,8.17,U-5,.087,m),R(M,8.183,U-5,.32,.13,1.58,m),M>-600){let W=Math.abs(M-37+470)<36?111:37;for(let N of[-6,-2,2,6])D(M,6.03,U+N,M-W,6.03,(M-W<-470?72:76)+N,.028,"#474545")}D(M,6.1,U-10.4,M,6.1,U+10.4,.023,m)}for(let M=0;M<7;M++)Rt(-658-14*M,-223-M*1.7,7),Rt(-658-14*M,-251-M*1.7,7),M<5&&Rt(-665-14*M,34-M*1.1,6.73);for(let M=0;M<5;M++)Rt(-184,164+18*M,7.25);let B=55;function Y(M,U,W,N,G){let it=W-M,X=N-U,rt=Math.hypot(it,X);for(let dt=0;dt<G;dt++){let Et=rt*(dt+.24)/G,vt=dt%2;pr(B++,"avenue",(It,kt)=>{let Jt=((Et+kt*It)/rt+vt)%2,V=Jt>1?-1:1;return Jt>1&&(Jt=2-Jt),[M+it*Jt,-(U+X*Jt),Math.atan2(it*V,X*V)]})}}Y(-196,98.25,-438,98.25,14),Y(-440,59.4,-208,59.4,10),Y(-495,97,-625,97,9),Y(-614,60,-501,60,6),Y(-646,32,-642,-133,8),Y(-632.72,39,-630.84,-133,7),Y(-435,-178,-191,-138.5,10),Y(-584,-209,-518,-199,4),Y(-249,-145,-192,-136,3),ra=!0;function H(M,U,W,N){let G=Math.cos(W),it=Math.sin(W);function X(rt,dt,Et,vt,It,kt,Jt){R(M+rt*G+Et*it,dt,U-rt*it+Et*G,vt,It,kt,Jt,W)}X(0,.276,0,3.67,.183,1.62,h),X(0,.648,0,4.38,.641,1.894,N),X(-.16,1.128,0,2.917,.51,1.759,"#243840"),X(-.12,1.44,0,2.786,.141,1.804,N),X(-.093,1.124,0,.125,.647,1.799,N);for(let rt of e){X(2.197,.728,rt*.621,.061,.188,.431,g),X(-2.197,.784,rt*.62,.062,.215,.424,"#ae2820"),X(.865,1.132,rt*.959,.249,.129,.166,N);for(let dt of e){let Et=1.37*dt;_(1,M+Et*G+rt*.877*it,.39,U-Et*it+rt*.877*G,.37,.252,.37,"#242122",W,0,t),_(1,M+Et*G+rt*1.01*it,.39,U-Et*it+rt*1.01*G,.214,.031,.214,"#b5afa2",W,0,t)}}}let w=["#963c30","#9dabb3","#d6c3a9","#364f64","#465050","#fffaf4"];for(let M=0;M<20;M++)H(-210-M*11.39,68.88,M%2?n:0,w[M*13%6]);for(let M=0;M<7;M++)H(-496-M*16.51,65.61-M*.36,0,w[M%6]);for(let M=0;M<10;M++)H(-634.01+M*.44,32-M*17.9,t+.027,w[M%6]);ra=!1;for(let M of[-290.5,-373]){for(let[G,it,X,rt]of[[.244,2.547,.336,"#9f8778"],[.477,2.239,.299,f],[.647,2.054,.111,"#39888b"]])v(M,G,87.19,it,X,rt);let W=[];for(let G=0;G<12;G++){let it=n*G/6,X=rt=>new z(M+Math.cos(it)*(1.84-rt*1.61),.717+4.77*rt*(1-rt),87.19+Math.sin(it)*(1.84-rt*1.61));for(let rt=0;rt<8;rt++){let dt=X(rt/8),Et=X((rt+1)/8);D(dt.x,dt.y,dt.z,Et.x,Et.y,Et.z,.022,"#b9e2e1")}W.push(X)}let N=new Zi(r[2],new dn({color:13758968}),48);N.frustumCulled=!1,Je.add(N),c.push((G,it)=>{if(N.visible=Math.hypot(M-it.x,87.19-it.z)<54,!!N.visible){for(let X=0;X<48;X++){let rt=W[X%12]((G*.00119+X*.131)%1);N.setMatrixAt(X,new Pe().makeScale(.048,.056,.048).setPosition(rt))}N.instanceMatrix.needsUpdate=!0}})}mt("\u0413\u0423\u041C",-442,6.7,56.71,7.5,0,"#95251d",3.9),mt("\u0413\u0423\u041C",-447.75,6.7,48,7.5,-t,"#95251d",3.9);let T=new Xe,Z=new dn;for(let{list:M,kind:U,range:W,bulb:N,parking:G}of i.values()){let it=new Zi(r[U],U===6?_t:N?Z:T,M.length);M.forEach(([X,rt],dt)=>{it.setMatrixAt(dt,X),it.setColorAt(dt,rt)}),it.castShadow=U!==6&&!N,it.receiveShadow=!N,it.computeBoundingSphere(),Je.add(it),a.push([it,it.boundingSphere,W]),G&&Jd.push(it)}let nt={value:0};for(let[M,U]of b){M.colorSpace=He,M.anisotropy=4;let W=new Xe({map:M});if(M===st&&(Ht=W),at.some(N=>M===N.shop||M===N.map)){let N=at.some(G=>M===G.shop);W.onBeforeCompile=G=>{G.uniforms.cityDusk=nt,G.fragmentShader=`uniform float cityDusk;
`+G.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 vec2 bay=fract(vMapUv*vec2(4.,1.));
 float light=${N?"1.0":"step(.52,fract(dot(floor(vMapUv*vec2(4.,1.)),vec2(.387,.773))))"};
 if(abs(bay.x-.5)<${N?.346:.2} && abs(bay.y-.45)<${N?.34:.27}){
 totalEmissiveRadiance+=vec3(1.32,.67,.22)*cityDusk*light*clamp(diffuseColor.g*7.,0.,1.);
 }`)},W.customProgramCacheKey=()=>N?"display":"apartment"}for(let N of U.values()){let G=new ue(Kn(N),W);G.receiveShadow=!0,G.geometry.computeBoundingSphere(),Je.add(G),a.push([G,G.geometry.boundingSphere,345])}}return i.clear(),b.clear(),{era(M){Ht.map=M<1995?Tt:st},update(M,U,W){nt.value=W?.79:0;for(let[N,G,it]of a)N.visible=U.distanceToSquared(G.center)<(it+G.radius)**2;if(Ai)for(let N of Jd)N.visible=!1;for(let N of l)N.visible=!Ai&&U.distanceToSquared(N.position)<145**2;for(let N of c)N(M,U)}}}var Nf=cx(),Ts=new ks([[0,150],[0,133],[0,60],[0,-42],[0,-70],[-7,-83],[-48,-80],[-66,-88],[-71,-110],[-70,-142],[-46,-164],[-10,-182],[20,-202],[49,-207],[95,-216],[144,-214]].map(([n,t])=>new z(n,0,-t)));Ts.arcLengthDivisions=1200;var Bn=new ks([[0,-150],[0,-133],[0,-60],[0,42],[0,70],[-7,83],[-48,80],[-75,79],[-132,81],[-178,92.42],[-258,93.02],[-410,93.02],[-456,92],[-492,88],[-555,87],[-608,86.72],[-625,85.6],[-636,76],[-641,61],[-640,34],[-637,-51],[-635,-144],[-634,-204],[-632,-224],[-627,-231],[-613,-232],[-530,-219],[-477,-212],[-453,-192],[-431,-185],[-288,-163.3],[-178,-145],[-102,-137],[-63,-135],[-15,-135],[-5,-134],[0,-128],[0,-116],[0,-82]].map(([n,t])=>new z(n,0,t)));Bn.arcLengthDivisions=5400;var ao=Math.floor(Bn.getLength()),xa=Math.floor(Ts.getLength()),on=Bn,Yn=ao,lo=1;function Sn(n,t){let e=1/0,i=0;for(let s=0;s<ao;s++){let r=Bn.getPointAt(s/ao),o=(r.x-n)**2+(r.z-t)**2;o<e&&(e=o,i=s)}return i}var oa=[[0,"\u0420\u044D\u0432\u0430\u043B\u044E\u0446\u044B\u0439\u043D\u0430\u044F","\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F"],[225,"\u041F\u043B\u043E\u0448\u0447\u0430 \u0421\u0432\u0430\u0431\u043E\u0434\u044B","\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0421\u0432\u043E\u0431\u043E\u0434\u044B"],[Sn(-147,77),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0412\u043F\u0435\u0440\u0435\u0434\u0438 \xB7 \u0418\u043D\u0442\u0435\u0440\u043D\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u0430\u044F"],[Sn(-190,76),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0413\u043E\u0441\u0442\u0438\u043D\u0438\u0446\u0430 \xAB\u0415\u0432\u0440\u043E\u043F\u0430\xBB \u0441\u043B\u0435\u0432\u0430"],[Sn(-251,76),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0411\u0443\u043B\u044C\u0432\u0430\u0440 \xB7 \u0443\u043B\u0438\u0446\u0430 \u041B\u0435\u043D\u0438\u043D\u0430"],[Sn(-392,76),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0413\u0423\u041C \xB7 \u0441\u043F\u0440\u0430\u0432\u0430 \u043F\u043E \u0445\u043E\u0434\u0443"],[Sn(-451,76),"\u041D\u0435\u0437\u0430\u043B\u0435\u0436\u043D\u0430\u0441\u0446\u0456","\u041F\u0440\u043E\u0441\u043F\u0435\u043A\u0442 \u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438"],[Sn(-484,75),"\u041B\u0435\u043D\u0456\u043D\u0430","\u041D\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0431\u0430\u043D\u043A \u0441\u043F\u0440\u0430\u0432\u0430"],[Sn(-547,74),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0414\u0430\u043B\u044C\u0448\u0435 \u043D\u0430\u043F\u0440\u0430\u0432\u043E \xB7 \u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430"],[Sn(-630,70),"\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430","\u0414\u043E\u043C \u0421\u0432\u0435\u043D\u0446\u0438\u0446\u043A\u043E\u0433\u043E \xB7 \u2116 30/13"],[Sn(-638,12),"\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430","\u0411\u0413\u0423 \xB7 \u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 31"],[Sn(-637,-66),"\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430","\u0414\u043E\u043C \u0421\u0442\u0440\u0430\u0432\u0438\u043D\u0441\u043A\u043E\u0433\u043E \xB7 \u2116 20"],[Sn(-635,-162),"\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430","\u0414\u0430\u043B\u044C\u0448\u0435 \u043D\u0430\u043F\u0440\u0430\u0432\u043E \xB7 \u041A\u043E\u043C\u0441\u043E\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F"],[Sn(-623,-231),"\u041A\u0430\u043C\u0441\u0430\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F","\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043D\u0430 \u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0443\u044E"],[Sn(-502,-215),"\u041D\u0435\u0437\u0430\u043B\u0435\u0436\u043D\u0430\u0441\u0446\u0456","\u041F\u0440\u043E\u0441\u043F\u0435\u043A\u0442 \u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438"],[Sn(-450,-191),"\u041A\u0430\u043C\u0441\u0430\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F","\u041A\u043E\u043C\u0441\u043E\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F"],[Sn(-190,-146),"\u041A\u0430\u043C\u0441\u0430\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F","\u041A \u043D\u0430\u0447\u0430\u043B\u0443 \u043A\u0440\u0443\u0433\u0430"],[Sn(-8,-135),"\u0420\u044D\u0432\u0430\u043B\u044E\u0446\u044B\u0439\u043D\u0430\u044F","\u0421\u043D\u043E\u0432\u0430 \u043D\u0430 \u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u043E\u0439"]];function _p(n,t){ws(),on=n?Bn:Ts,Yn=n?ao:xa,jt=t,dr=-100,lo=1}var hx=0,Ac=1;Pt("cafe").onclick=()=>{let n=[[185.34,1.559,.073,-.27],[90.4,-1.45,.05,2.65],[64.21,-1.44,.078,2.3],[86,-1.554,-.201,2.57],[81,-.76,1.06,1.55]];ws(),On=!0;let t=hx++%n.length;Ac=[1,1.26,1.06,1.19,1][t],te.zoom=Ac,te.updateProjectionMatrix(),[jt,ve,ge,rn]=n[t],be=ve,ke=ge};var fx=0,ux=0,On=!1;Pt("details").onclick=()=>{ws(),On=!0;let n=[[77,-1.425,-.003,.84],[124,-1.25,-.066,1.1],[85,.162,-.49,0],[76,1.14,.085,-.41],[60,-1.14,.023,.8],[141,-1.295,.02,.68]];[jt,ve,ge,rn]=n[ux++%n.length]};Pt("next").onclick=()=>{ws(),On=!0;let n=[[85,-.93,.19],[85,1.25,.39],[112,.85,.26],[133,-.83,.25],[178,.61,.19]];[jt,ve,ge]=n[fx++%n.length],kn=!0};Pt("jump").onclick=()=>{ws(),jt=15,ve=2.38,ge=.31,kn=!0};var Ie=null,ua=0,sr=null,xp=()=>!On&&!Ie&&jt>=261&&jt<=295;function yp(n=!1){let t=on.getPointAt(jt/Yn),e=on.getTangentAt(jt/Yn);t.add(new z(-e.z*rn,0,e.x*rn));let i=new z(-68,0,64.7);n&&(e.copy(i).sub(t).normalize(),sr=Math.atan2(-e.x,-e.z)),Ze||(ve=0,ge=.135);let s=new qr(t,t.clone().addScaledVector(e,Math.min(8,t.distanceTo(i)*.31)),new z(-68,0,74),i);Ie={path:s,len:s.getLength(),distance:0},rn=ua=0,Pt("front").textContent="\u041A \u043F\u0443\u0442\u0438"}function Cc(){Ie=sr=null,ua=0,Pt("front").textContent="\u041F\u0440\u044F\u043C\u043E"}function dx(n){let t=Ie?Ie.path:on,e=Ie?Ie.distance/Ie.len:jt/Yn,i=t.getPointAt(e),s=t.getTangentAt(e),r=Math.atan2(-s.x,-s.z),o=Math.atan($e*.42),a=Ie?Math.atan2(i.x+68,i.z-57):r-o;(sr===null||On)&&(sr=a);let l=a-sr,c=Math.atan2(Math.sin(l),Math.cos(l)),f=(Ie?1.36:1.85)*n;return sr+=ci(c*(1-Math.exp(-n*9)),-f,f),{p:i,f:s,heading:On?r:sr}}function px(n,t,e){if(ua=xp()&&t>.38&&Me>.5?ua+n:0,ua>=.22&&yp(),Ie){let i=Ie.len-Ie.distance;return Ie.distance=Math.min(Ie.len,Ie.distance+e),i<=e&&(Me=$e=0),Math.min(i,e)}return rn=ci(rn+$e*e*.42,-2.72,2.72),jt+=e,jt>=Yn&&(on===Bn?(jt=68,lo++,dr=-100):Me=$e=0),e}function mx(n,t){ys.material.uniforms.seconds.value=n*.001;let e=jt/Yn,{p:i,f:s,heading:r}=dx(t);te.position.set(i.x-rn*s.z,1.64+.0027*(Math.sin(so)+.25*Math.sin(so*2.7))*Me,i.z+rn*s.x),Gt&&(te.position.copy(Gt.p),te.position.y=Gt.eye+(Gt.kind==="walk"?.031*Math.sin(so)*Math.min(1,Me):0),i.copy(Gt.p)),On&&jt===303&&(te.zoom=(on===Bn?.82:1)*(te.aspect<1?Math.min(.94,te.aspect*1.84):.72),te.updateProjectionMatrix());let o=1-Rn.smoothstep(Math.abs(be),.12,.84),a=Ie?.085+.121*Math.sin(Math.PI*Ie.distance/Ie.len):0,l=Ie?0:-$e*.028*Me/9*o;if(te.rotation.set(ke+a*o,(Gt?Gt.angle:r)+be,Gt?0:l,"YXZ"),ys.position.copy(te.position),Math.abs(dr-jt)>14||te.position.distanceToSquared(jn.target.position)>420){dr=jt;let h=new z(73,Tn?45:121,59),u=new z().crossVectors(fo,h).normalize(),d=new z().crossVectors(h,u).normalize(),m=104/jn.shadow.mapSize.x,y=jn.target.position.copy(i);for(let g of[u,d]){let p=y.dot(g);y.addScaledVector(g,Math.round(p/m)*m-p)}jn.position.copy(y).add(h),xi.shadowMap.needsUpdate=!0}for(let h of pp){let u=h.geometry.boundingSphere;h.visible=u.center.distanceToSquared(te.position)<(u.radius+102)**2}for(let h of rp)h.visible=h.boundingSphere.center.distanceToSquared(te.position)<(h.boundingSphere.radius+h.userData.range)**2;for(let h of _a)h.count=0;for(let h of mp)h(n/1e3);for(let h of _a)h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0);let c=-i.z;Nf.update(n,te.position,Tn);let f="";if(c>-3&&c<112&&Math.abs(Math.sin(be))>.4){let h=Math.sin(be)>0,u=c-(h?5.7+rn:7.4-rn)*Math.cos(be)/Math.abs(Math.sin(be));f=h?u<-3?"":u<32?"\u2116 4 \xB7 \u0414\u043E\u043C \u041F\u0440\u0443\u0448\u0438\u043D\u0441\u043A\u043E\u0439":u<50?"\u2116 6 \xB7 \u0414\u043E\u043C \u0413\u0443\u0440\u0432\u0438\u0447\u0430":u<68?"\u2116 8 \xB7 \u0414\u043E\u043C \u0428\u0443\u043B\u044C\u043C\u0430\u043D\u0430":u<80?"\u2116 10 \xB7 \u0414\u043E\u043C \u0412\u0435\u043D\u0434\u043E\u0440\u0444\u0430":u<89?"\u2116 12 \xB7 \u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0444\u0430\u0441\u0430\u0434":"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F":u<1?"":u<53?"\u2116 3 \xB7 \u0414\u043E\u043C \u0432\u0438\u0446\u0435-\u0433\u0443\u0431\u0435\u0440\u043D\u0430\u0442\u043E\u0440\u0430":u<94?"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F \xB7 \u0422\u0435\u0440\u0440\u0430\u0441\u044B":"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F"}if(Pt("portal").hidden=jt<261||jt>329,Pt("enter").hidden=jt<163||jt>209,Pt("meter").style.width=100*e+"%",Pt("place").textContent=Ie?"\u041F\u043B\u043E\u0448\u0447\u0430 \u0421\u0432\u0430\u0431\u043E\u0434\u044B":c>126&&c<144?"\u041A\u0430\u043C\u0441\u0430\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F":c>-75?"\u0420\u044D\u0432\u0430\u043B\u044E\u0446\u044B\u0439\u043D\u0430\u044F":i.x>103?"\u041D\u044F\u043C\u0456\u0433\u0430":c<-165?"\u0412\u0435\u0440\u0445\u043D\u0456 \u0433\u043E\u0440\u0430\u0434":"\u041F\u043B\u043E\u0448\u0447\u0430 \u0421\u0432\u0430\u0431\u043E\u0434\u044B",Pt("note").textContent=Tc<6?"\u0424\u0430\u0441\u0430\u0434\u044B "+Tc+" / 6":Ie?Ie.distance===Ie.len?"\u0423 \u0432\u0445\u043E\u0434\u0430 \xB7 \u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0421\u0432\u043E\u0431\u043E\u0434\u044B, 9":"\u041A \u043A\u043E\u0441\u0442\u0451\u043B\u0443 \xB7 "+Math.ceil(Ie.len-Ie.distance)+" \u043C":xp()?"\u041A \u043A\u043E\u0441\u0442\u0451\u043B\u0443  \u2197  \u0420\u0443\u043B\u044C \u0432\u043F\u0440\u0430\u0432\u043E":Pt("portal").hidden?jt>=Yn?"\u041D\u044F\u043C\u0456\u0433\u0430 \xB7 \u0424\u0438\u043D\u0438\u0448  \u21BB":jt<4?"\u0422\u044F\u043D\u0438 \u043A\u0440\u0443\u0436\u043E\u043A \u0432\u0432\u0435\u0440\u0445 \u0438 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B":jt>180&&jt<191?"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F, 2 \xB7 Le Gosse":f||(c>126?"\u041F\u0435\u0440\u0435\u043A\u0440\u0451\u0441\u0442\u043E\u043A \xB7 \u041A\u043E\u043C\u0441\u043E\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F":c>90?"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F":c>80?"\u2116 12 \xB7 \u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0444\u0430\u0441\u0430\u0434":c>68?"\u2116 10 \xB7 \u0414\u043E\u043C \u0412\u0435\u043D\u0434\u043E\u0440\u0444\u0430":c>50?"\u2116 8 \xB7 \u0414\u043E\u043C \u0428\u0443\u043B\u044C\u043C\u0430\u043D\u0430":c>32?"\u2116 6 \xB7 \u0414\u043E\u043C \u0413\u0443\u0440\u0432\u0438\u0447\u0430":c>0?"\u2116 3 \u0438 4 \xB7 \u0418\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0444\u0430\u0441\u0430\u0434\u044B":c>-72?"\u0412\u043F\u0435\u0440\u0435\u0434\u0438 \xB7 \u0413\u043E\u0441\u0442\u0438\u043D\u044B\u0439 \u0434\u0432\u043E\u0440":jt<295?"\u041A\u043E\u0441\u0442\u0451\u043B \u0414\u0435\u0432\u044B \u041C\u0430\u0440\u0438\u0438":c>-160?"\u041C\u0438\u043D\u0441\u043A\u0430\u044F \u0440\u0430\u0442\u0443\u0448\u0430":i.x<55?"\u0421\u0432\u044F\u0442\u043E-\u0414\u0443\u0445\u043E\u0432 \u0441\u043E\u0431\u043E\u0440":"\u041A \u041D\u0435\u043C\u0438\u0433\u0435"):"\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0421\u0432\u043E\u0431\u043E\u0434\u044B, 9",on===Bn&&jt>=330){let[,h,u]=oa.findLast(([d])=>d<=jt);Pt("place").textContent=h,Pt("note").textContent=u}else on===Bn&&lo>1&&jt<99&&(Pt("note").textContent="\u041A\u0440\u0443\u0433 "+lo+" \xB7 \u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F")}Pt("length").textContent=((ao-68)/1e3).toFixed(2).replace(".",",")+" \u043A\u043C";tn("trip",()=>{fn(),Me=$e=0,Pt("itinerary").showModal()});Pt("backTrip").onclick=()=>Pt("itinerary").close();for(let[n,t]of[["circuit",0],["lenin",oa[2][0]],["gum",oa[5][0]],["marx",oa[8][0]+40],["homeRoute",oa[13][0]],["oldTrip",0]])Pt(n).onclick=()=>{Pt("itinerary").close(),_p(n!=="oldTrip",t)};var Fc=Ms(!1);Fc.repeat.set(1.6,82);var Ff=new We(6.6,1,1,440),gx=Ff.attributes.position;for(let n=0;n<=440;n++){let t=(232+(xa-232)*n/440)/xa,e=Ts.getPointAt(t),i=Ts.getTangentAt(t);for(let s=0;s<2;s++){let r=(s-.5)*6.6;gx.setXYZ(2*n+s,e.x-r*i.z,-.025,e.z+r*i.x)}}Ff.computeVertexNormals();Fc.colorSpace=He;Fc.anisotropy=4;var vp=new ue(Ff,new Xe({map:Fc,side:Ye,color:15982532}));vp.receiveShadow=!0;Je.add(vp);var Mp=new zr(128,{generateMipmaps:!0,minFilter:Ti}),aa=new kr(.5,490,Mp);aa.position.set(-8.9,5,-72);var _x=()=>{Nf.update(0,aa.position,!1);let n=ys.position.clone(),t=[..._a,...gp,ir],e=t.map(i=>i.visible);aa.position.set(0,4,-72),ys.position.copy(aa.position),t.forEach(i=>i.visible=!1),aa.update(xi,Je),t.forEach((i,s)=>i.visible=e[s]),ir.material.envMap=Mp.texture,ir.material.reflectivity=.58,ir.material.combine=Cl,ir.material.needsUpdate=!0,ys.position.copy(n)},rn=0,jt=0,Me=0,$e=0,$d=0,so=0,kn=!0,ve=0,ge=.135,Ze=null,_n={},vf=Pt("hud"),Nt=vf.getContext("2d"),wn,je;onresize=()=>{let n=innerWidth,t=innerHeight;te.aspect=n/t,te.fov=n<t?73:Math.max(46,Math.min(60,94/te.aspect)),te.updateProjectionMatrix(),xi.setSize(n,t,!1),wn=vf.width=n*1.5,je=vf.height=t*1.5,kn=!0};onresize();function co(){On=!1,(Ac!==1||te.zoom!==1)&&(Ac=te.zoom=1,te.updateProjectionMatrix())}function ws(){Gt=null,Qn=null,lo=1,dr=-100,Oe&&Oe.leave(),Cc(),be=0,ke=.135,fn(),co(),rn=jt=Me=$e=so=ve=0,ge=.135,kn=!0}Pt("again").onclick=ws;Pt("front").onclick=()=>{rn=ci(rn,-2.72,2.72),Ie&&(fn(),Cc(),rn=Me=$e=0,be=0,ke=.135),co(),ve=0,ge=.135,kn=!0};var Ni=Pt("stick"),bp=Pt("knob"),Mf=Pt("tether"),ci=Rn.clamp,nn=null,mr=0,uo=0;function Sp(n){if(!nn||n&&n.pointerId!==nn.id)return;let t=nn.id;nn=null,mr=uo=0,Ni.classList.remove("moving"),bp.style.transform="",Mf.style.transform="",Ni.hasPointerCapture(t)&&Ni.releasePointerCapture(t),kn=!0}Ni.onpointerdown=n=>{nn||n.button!==0||(n.preventDefault(),Ni.setPointerCapture(n.pointerId),nn={id:n.pointerId,x:n.clientX,y:n.clientY,reach:ci(innerHeight*.12,66,98)},innerHeight<=500&&(nn.reach=61),Ni.classList.add("moving"))};Ni.onpointermove=n=>{if(!nn||n.pointerId!==nn.id)return;let t=ci(n.clientX-nn.x,-66,66),e=ci(nn.y-n.clientY,Oe||Gt?-nn.reach:0,nn.reach);mr=Math.sign(e)*Math.max(0,Math.abs(e)-5)/(nn.reach-5);let i=Math.max(0,Math.abs(t)-7)/59;uo=Math.sign(t)*i*(.55+.45*i),bp.style.transform="translate("+t+"px,"+-e+"px)";let s=Math.hypot(t,e);Mf.style.height=s+6+"px",Mf.style.transform="translate("+t/2+"px,"+(-e/2-s/2)+"px) rotate("+Math.atan2(t,e)+"rad)",kn=!0};Ni.onpointerup=Ni.onpointercancel=Ni.onlostpointercapture=Sp;function fn(){Sp(),_n={},Ze=null}onkeydown=onkeyup=n=>{let t={KeyW:"Up",KeyS:"Down",KeyA:"Left",KeyD:"Right"}[n.code]||n.code.replace("Arrow","");if(!(Pt("album").open||Pt("itinerary").open||Pt("book").open)){if(Oe&&n.code==="Escape"&&n.type==="keydown"){Oe.escape();return}n.code==="KeyR"&&n.type==="keydown"&&ws(),["Up","Down","Left","Right"].includes(t)&&(n.preventDefault(),document.body.classList.contains("quiet")||(_n[t]=n.type==="keydown"?1:0))}};onblur=fn;addEventListener("resize",fn);document.addEventListener("visibilitychange",()=>{document.hidden&&(fn(),Me=$e=0)});ns.onpointerdown=n=>{Ze||n.button!==0||(ns.setPointerCapture(n.pointerId),Ze={id:n.pointerId,x:n.clientX,y:n.clientY,yaw:ve,pitch:ge,moved:!1})};ns.onpointerup=n=>{if(!(!Ze||Ze.id!==n.pointerId)&&!nn&&!Ze.moved&&Math.hypot(Ze.x-n.clientX,Ze.y-n.clientY)<6){if(Oe){if(Oe===es&&ep(n.clientX,n.clientY,es.view))return;Oe.tap(n.clientX,n.clientY);return}if(!document.body.classList.contains("quiet")&&(ep(n.clientX,n.clientY,te)||Nx(n.clientX,n.clientY)))return;if(!Pt("portal").hidden&&!document.body.classList.contains("quiet")){let e=new Ji;e.setFromCamera({x:n.clientX/innerWidth*2-1,y:1-n.clientY/innerHeight*2},te);let i=e.ray.intersectPlane(new Hn(new z(0,0,1),-57),new z);if(i&&Math.abs(i.x+68)<2.6&&i.y>-.5&&i.y<5){Pt("portal").click();return}}if(!Pt("enter").hidden&&!document.body.classList.contains("quiet")){let e=new Ji;e.setFromCamera({x:n.clientX/innerWidth*2-1,y:1-n.clientY/innerHeight*2},te);let i=e.ray.intersectPlane(new Hn(new z(1,0,0),-5.45),new z);if(i&&Math.abs(i.z+ga)<1.54&&i.y>0&&i.y<4.2){Pt("enter").click();return}}document.body.classList.toggle("quiet")&&(fn(),Me=$e=0)}};ns.onlostpointercapture=n=>{Ze&&Ze.id===n.pointerId&&(be=ve,ke=ge,Ze=null)};ns.onpointermove=n=>{if(!Ze||Ze.id!==n.pointerId)return;let t=n.clientX-Ze.x,e=n.clientY-Ze.y;!Ze.moved&&Math.hypot(t,e)<6||(Ze.moved=!0,ve=Ze.yaw+t*3/innerWidth,ge=ci(Ze.pitch+e*2/innerHeight,-.8,Oe&&Oe===da?1.55:1.2),kn=!0)};function xx(){let n=Math.min(wn,je*1.2);Nt.save(),Nt.translate(wn/2+Math.sin(be)*n,je-Math.max(je*.145,Math.min(155*1.5,je*.25))),Nt.scale(n,n),Nt.rotate(Ie?0:$e*.115);function t(e,i,...s){Nt.beginPath();for(let r of s)Nt.lineTo(...r);Nt.lineJoin=Nt.lineCap="round",Nt.strokeStyle=e,Nt.lineWidth=i,Nt.stroke()}for(let e of[-1,1]){t("#182729",.005,[0,.085],[e*.135,-.12],[e*.23,-.087]);let i=[[0,.015],[e*.12,.009],[e*.2,-.05],[e*.34,-.03]];t("#182729",.029,...i),t(Dt.bike==="speed"?"#e55438":Dt.coat?"#449a99":"#819299",.012,...i),t("#273332",.048,i[2],i[3]),t("#e49d56",.009,[e*.214,-.049],[e*.224,-.047])}t("#1e3034",.044,[0,0],[0,.22]),Nt.fillStyle="#14232a",Nt.fillRect(-.05,-.039,.1,.086),Nt.fillStyle="#d2ebad",Nt.fillRect(-.041,-.03,.082,.064),Nt.fillStyle="#172929",Nt.font="bold 0.04px monospace",Nt.textAlign="center",Nt.fillText(Math.round(Me*3.6),0,.017),Nt.restore()}var es=null,Oe=null,da=null;function tn(n,t){let e=Pt(n);e.addEventListener("touchend",s=>s.preventDefault(),{passive:!1});let i=null;e.onpointerdown=s=>{s.pointerType==="touch"&&(i=s.pointerId)},e.onpointercancel=()=>{i=null},e.onpointerup=s=>{s.pointerId===i&&(i=null,e.contains(document.elementFromPoint(s.clientX,s.clientY))&&t())},e.onclick=t}tn("mary",()=>{ws(),On=!0,jt=303;let n=on.getPointAt(jt/Yn),t=on.getTangentAt(jt/Yn);be=ve=Math.atan2(n.x+68,n.z-55)-Math.atan2(-t.x,-t.z),ge=ke=.352});tn("portal",()=>{da||(da=yx()),da.enter()});var ar=[...Pt("album").querySelectorAll("img")],rr=0;function Bf(n){rr=(n+ar.length)%ar.length,ar.forEach((e,i)=>e.hidden=i!==rr),Pt("label").textContent=ar[rr].alt+"   \xB7   "+(rr+1)+" / 3";let t="https://commons.wikimedia.org/wiki/File:Jezuici_w_Mi\u0144sku_wn\u0119trze"+["","_o\u0142tarz","_kopula"][rr]+".jpg";Pt("credit").innerHTML='<a href="'+t+'" target="_blank" rel="noopener">Konarski</a> \xB7 <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a><br>\u0412 3D \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u044B \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u044B \u0444\u043E\u0442\u043E'}tn("prevPic",()=>Bf(rr-1));tn("nextPic",()=>Bf(rr+1));tn("closeAlbum",()=>Pt("album").close());function yx(){let n=new Os,t=new un(63,1,.042,80);vx(n);let e=new di;n.add(e),e.position.set(-.33,1.36,9.82);let i=new ue(new we(.055,.064,.28,16),new dn({color:16772528})),s=new ue(new pn(.038,10,8),new dn({color:16757277}));s.position.y=.21,e.add(i,s);let r=new ue(new we(.1,.2,1,12),new Xe({color:9921334}));r.position.y=-.57,e.add(r);let o,a,l,c,f,h,u,d;function m(R,v,A,D,C){fn(),o=v,a=A,l=u=d=0,c=!1,f=R,be=ve=D,ge=ke=C,Pt("caption").textContent=R,Pt("sit").textContent="\u0421\u0435\u0441\u0442\u044C \u043D\u0430 \u0441\u043A\u0430\u043C\u044C\u044E",Pt("stick").hidden=!1}function y(){Gt=null,Qn=null,h=[ve,ge],Oe=da,document.body.className="inside church",Me=$e=0,Nt.clearRect(0,0,wn,je),m("\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u043D\u0435\u0444",0,11.58,0,.207)}function g(){fn(),Oe=null,document.body.className="",Pt("stick").hidden=!1,[be,ke]=[ve,ge]=h,kn=!0}tn("exitChurch",g),tn("altarView",()=>m("\u0410\u043B\u0442\u0430\u0440\u044C",-.55,-6.24,-.045,.334)),tn("vaultView",()=>m("\u0421\u0432\u043E\u0434\u044B",0,2.62,0,1.363)),tn("pipes",()=>m("\u041E\u0440\u0433\u0430\u043D",-2.85,-3.38,Math.PI+.199,.393)),tn("photos",()=>{fn(),Bf(f==="\u0410\u043B\u0442\u0430\u0440\u044C"?1:f==="\u0421\u0432\u043E\u0434\u044B"?2:0),Pt("album").showModal()});function p(R,v){if(c){m("\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u043D\u0435\u0444",Math.sign(o)*.84,a,0,.172);return}let A=R<0?-1:1,D=ci(Math.round((v+4.9)/1.42),0,9);m("\u041D\u0430 \u0441\u043A\u0430\u043C\u044C\u0435",A*2.21,-4.9+D*1.42-.16,A*.169,.158),c=!0,Pt("sit").textContent="\u0412\u0441\u0442\u0430\u0442\u044C",Pt("stick").hidden=!0}tn("sit",()=>p(o,a));function S(R,v){let A=new Ji;A.setFromCamera({x:R/innerWidth*2-1,y:1-v/innerHeight*2},t);let D=A.ray.intersectPlane(new Hn(fo,-.57),new z);if(document.body.classList.contains("quiet")){document.body.classList.remove("quiet");return}D&&Math.abs(D.x)>1.22&&Math.abs(D.x)<4.39&&D.z>-5.54&&D.z<8.6?p(D.x,D.z):D&&D.z>13.8&&Math.abs(D.x)<1.62?g():(fn(),document.body.classList.add("quiet"))}function x(R,v){let A=Math.abs(R);return!(A>8.49||v<-9.44||v>13.56||A>1.08&&A<4.56&&v>-5.58&&v<8.63||A>4.25&&A<5.95&&Math.abs(v-6*Math.round(v/6))<1.09)}function _(R,v){if((t.aspect!==te.aspect||t.fov===63)&&(t.aspect=te.aspect,t.fov=te.aspect<1?83:68,t.updateProjectionMatrix()),!c&&!Pt("album").open){let A=nn?uo:(_n.Right||0)-(_n.Left||0),D=nn?mr:(_n.Up||0)-(_n.Down||0),C=3.26/Math.max(1,Math.hypot(A,D)),b=Math.sin(ve),F=Math.cos(ve),$=1-Math.exp(-15*v);u+=(C*(A*F-D*b)-u)*$,d+=(C*(-A*b-D*F)-d)*$,x(o+u*v,a)&&(o+=u*v),x(o,a+d*v)&&(a+=d*v),l+=Math.hypot(u,d)*v*3.7,(A||D)&&(Pt("caption").textContent=f=a<-6?"\u0423 \u0430\u043B\u0442\u0430\u0440\u044F":Math.abs(o)>5?"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043D\u0435\u0444":"\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u043D\u0435\u0444")}e.visible=Ce("candle"),s.scale.y=1.8+.4*Math.sin(.012*R),t.position.set(o,c?1.16:1.59+.009*Math.sin(l),a),t.rotation.set(ge,ve,0,"YXZ"),t.updateMatrixWorld(),xi.render(n,t)}return{enter:y,leave:g,draw:_,tap:S,escape(){c?p():g()}}}function vx(n){let t=[],e=[],i=[],{shape:s,B:r,O:o,C:a,segment:l,shade:c,paint:f,panel:h}=Tp(n,t,e,i),u="#fff5e1",d="#e4d3bf",m="#e9b7a7",y="#f8e6d6",g="#d69b41",p="#985f29",S="#fff5d9",x="#824322",_="#4c2519",R="#332625",v=Math.PI,A=[-1,1],D=new oe(1.85,1.68,1.54),C=(E,O)=>{let B=new ue(E,O);return n.add(B),B},b=ar.map(E=>{let O=new vn(E);return O.colorSpace=He,O.anisotropy=4,E.complete?O.needsUpdate=!0:E.addEventListener("load",()=>O.needsUpdate=!0,{once:!0}),O});function F(E,O,B,Y,H){let w=b[E].clone();return w.offset.set(O,1-B-H),w.repeat.set(Y,H),ar[E].complete||ar[E].addEventListener("load",()=>w.needsUpdate=!0,{once:!0}),w}function $(E,O,B,Y,H,w,T=!1){s(new oi(Y,H,7,32,v),w,E,O,B,1,1,1,0,T?v/2:0)}function J(E,O,B,Y,H){for(let[w,T,Z,nt]of[[0,0,.26,d],[.17,.12,.11,u],[.28,.18,.061,g],[.47,.28,.28,u],[.68,.44,.143,y],[.81,.54,.099,u]])r(nt,E,O+w,B,Y+T,Z,H+T)}let q=81,ot=()=>(q=q*16807%2147483647,q/2147483647),Q=f(1024,2048,(E,O,B)=>{E.fillStyle="#968474",E.fillRect(0,0,O,B);for(let H=0;H<32;H++)for(let w=0;w<64;w++)E.fillStyle="hsl(32,32%,"+(71+ot()*7)+"%)",E.fillRect(H*32,w*32,31.4,31.4);for(let H=0;H<68e3;H++)E.fillStyle=ot()>.5?"#53362a21":"#fff5da51",E.fillRect(O*ot(),B*ot(),ot()*3,1+ot()*1.6);for(let H of A)for(let w of[1.18,4.66,8.52]){let T=O/2+H*w*O/18;E.fillStyle="#52463b",E.fillRect(T-6,0,12,B),E.fillStyle="#eedab6",E.fillRect(T-1,0,2,B)}let Y=E.createLinearGradient(0,0,O,0);for(let[H,w]of[[0,"#2b191290"],[.16,"#46372712"],[.25,"#311c1460"],[.5,"#fff3d329"],[.75,"#311c145a"],[1,"#3125197a"]])Y.addColorStop(H,w);E.fillStyle=Y,E.fillRect(0,0,O,B);for(let H=0;H<5;H++){E.save(),E.translate(335,323+346*H),E.transform(1,-.33,0,1,0,0);let w=E.createLinearGradient(-260,0,340,0);w.addColorStop(0,"#fffcdf14"),w.addColorStop(.52,"#fffad5b0"),w.addColorStop(1,"#fff4c400"),E.fillStyle=w;for(let T=0;T<4;T++)for(let Z=0;Z<4;Z++)E.fillRect(-252+Z*150,T*36,146,33);E.restore()}});h(Q,0,0,-2,18,32,0,-v/2),r(m,0,7.7,-18,18,15.4,.35),r(y,0,7.7,14,18,15.4,.36),r(u,0,11,-16,18,.38,4);for(let E of A)r(y,E*7,9.52,-2,4,2.6,32);let mt=F(2,.031,.03,.944,.86),et=[F(1,.324,.302,.434,.157),F(1,.238,.03,.583,.223),mt,F(0,.304,.002,.429,.124),F(0,.315,.43,.413,.092)];for(let E of[-12,-6,0,6,12]){let O=new We(1,1,48,24),B=O.attributes.position;for(let Y=0;Y<B.count;Y++){let H=B.getX(Y)*v,w=6*B.getY(Y),T=5.1*Math.sin(H),Z=E===0?Math.max(0,1-(T*T+w*w)/8.94)**2:0;B.setXYZ(Y,T,10.48+4.05*Math.cos(H)+1.92*Z,E+w),E===0&&O.attributes.uv.setX(Y,ci(.5+T/8.34,.006,.994))}O.computeVertexNormals(),C(O,new dn({map:et[E/6+2],side:Ye,color:E===0?new oe(1.14,1.14,1.1):new oe(2.9,2.85,2.73)}));for(let Y of[4.98,5.11])s(new oi(Y,.133,8,40,v),Y>5?g:u,0,10.48,E-3,1,.802,1)}for(let E of[-15,13.77])r(y,0,12.59,E,10.28,4.1,.26);function at(E,O,B,Y,H,w){let T=!!w;function Z(nt,M,U,W,N,G){T?r(nt,E-w*W,U,B+M,.094,G,N):r(nt,E+M,U,B+W,N,G,.094)}Z(S,0,O+H/2,.05,Y,H),s(new we(Y/2,Y/2,.095,32),S,E-(w||0)*.05,O+H,B+(w?0:.05),1,1,1,v/2,w?v/2:0),$(E,O+H,B,Y/2+.07,.145,u,T);for(let nt=-3;nt<=3;nt++){let M=Y*nt/6,U=H+Math.sqrt(Math.max(0,Y*Y/4-M*M));Z(R,M,O+U/2,.126,nt%3?.025:.069,U)}for(let nt=0;nt<=4;nt++)Z(R,0,O+H*nt/4,.131,Y,.052);Z(u,0,O,.17,Y+.48,.18)}function gt(E,O,B){for(let Y=-3;Y<=3;Y++){let H=Y*.155;o(Y%2?g:p,E+H,O,B,.093,.26,.122,0,0,-Y*.16),o(g,E+H,O+.213,B+.062,.072,.078,.074)}}for(let E of A){r(m,E*9,4.4,-2,.26,8.9,32),r(d,E*7,8.4,-2,4,.52,32),r(d,E*5.23,9.43,-2,.49,3.4,32),J(E*5.1,7.46,-2,.77,31.69),r("#a98c71",E*8.78,.5,-2,.21,1,32);for(let O of[-12,-6,0,6,12]){let B=5.11*E;r(y,B,3.9,O,1.32,7.8,1.47),c(B,O,3.59,3.63);for(let Y of[-.48,.48])r(u,E*4.41,3.97,O+Y,.22,6.62,.22),r(g,E*4.29,7.08,O+Y,.18,.4,.34);r(m,E*4.41,3.82,O,.12,5.6,.66),r(u,E*4.39,3.82,O,.17,5.46,.56),r(m,E*4.348,3.82,O,.12,5.31,.51),J(B,7.37,O,1.53,1.8),r(d,B,.32,O,1.62,.64,1.74);for(let Y of A){gt(B,7.04,O+Y*.77);for(let H=-2;H<=2;H++)o(g,E*4.26,7.1,O+H*.197,.103,.24,.119,H*.24)}r(y,E*8.7,4,O,.47,8.02,1.42),r(m,E*8.41,3.6,O,.114,5.86,.89);for(let Y of[-1,1])o(S,E*4.03,2.91,O+Y*.158,.074,.159,.074);l(g,E*4.28,2.48,O,E*4.04,2.79,O,.048)}for(let O of[-15,-9,-3,3,9]){let B=new We(1,1,32,1),Y=B.attributes.position;for(let H=0;H<Y.count;H++){let w=2*Y.getX(H);Y.setXYZ(H,E*4.56,Y.getY(H)>0?7.63:4.77+2.36*Math.sqrt(1-w*w),O+2.36*w)}B.computeVertexNormals(),C(B,new Xe({color:m,side:Ye}));for(let[H,w,T]of[[2.31,.19,u],[2.54,.063,d],[2.64,.073,u]])$(E*4.57,4.77,O,H,w,T,!0);for(let H of A)r(u,E*4.78,2.43,O+H*2.28,.72,4.9,.22);at(8.81*E,4.69,O,3.22,1.4,E),at(4.92*E,8.55,O,2.51,1.13,E);for(let H=-8;H<=8;H++)r(R,E*4.51,8.59,O+H*.29,.045,.58,.038);r(R,E*4.51,8.9,O,.058,.053,5.03),r(_,E*8.77,1.34,O,.18,2.68,1.83);for(let H of A)r(x,E*8.59,1.33,O+H*.435,.19,2.39,.74);$(E*8.65,2.36,O,.96,.132,_,!0)}}for(let E of A)for(let O=0;O<10;O++){let B=-4.9+O*1.42,Y=E*2.817;c(Y,B,4.65,1.86),r(x,Y,.478,B,3.012,.105,.43),r(_,Y,.708,B+.229,2.94,.57,.092,.143),r(x,Y,.996,B+.269,3.011,.074,.137),r("#ad632e",Y,1.026,B+.27,3.02,.032,.138),r(x,Y,.163,B+.559,2.98,.077,.177);for(let H=-2;H<=2;H++){let w=Y+H*.55;r("#673620",w,.726,B+.306,.488,.378,.035,.143),r(_,w,.726,B+.329,.409,.292,.032,.143)}r(p,Y,.945,B+.316,2.873,.016,.045),r(x,Y,.636,B+.391,2.622,.05,.161);for(let H=0;H<(O%3===2?2:1);H++){let w=Y+E*(H*.57-.383),T=O%2?"#56202c":"#213a37";r(T,w,.781,B+.374,.178,.258,.034,.191),r("#e9d9ad",w,.778,B+.404,.171,.249,.022,.191),r(T,w,.78,B+.424,.177,.256,.018,.191),r(g,w,.804,B+.445,.01,.076,.01,.191),r(g,w,.815,B+.446,.046,.009,.01)}for(let H of A){let w=Y+H*1.42;r(_,w,.227,B,.154,.45,.53),r(x,w,.093,B+.066,.198,.166,.84),r(x,w,.69,B+.09,.15,.59,.356,.29),o(x,w,.876,B+.192,.092,.178,.176),o(_,w,.596,B-.098,.099,.113,.143),o(p,w,.882,B+.199,.101,.079,.078)}}for(let E=0;E<5;E++)r(d,0,.09+E*.151,-14.12-E*.236,12,.18,8.12-E*.472),r("#95332e",0,.104+E*.151,-14.09-E*.236,2.61,.182,8.21-E*.472);for(let E of A){for(let B=0;B<2;B++){let Y=E*(2.18+B*1.48),H=-16.81+B*1.44;r(y,Y,1.55,H,1.34,1.64,1.38),a("#c9b3a1",Y,5.42,H,.461,6.52);for(let w of[2.34,2.5,8.21,8.43])a(g,Y,w,H,.56,.13);gt(Y,8.66,H+.302),J(Y,9.05,H,1.38,1.44)}let O=2.91*E;r(u,O,1.76,-15.29,1.47,1.99,1.28),s(new we(.269,.496,1.78,11),"#503329",O,3.66,-15.21,1,1,1),o("#81553b",O,4.656,-15.159,.173,.237,.167),o("#39281f",O,4.741,-15.219,.192,.206,.196),o("#81553b",O-E*.036,4.639,-14.995,.035,.064,.042),o("#4c2f20",O,4.498,-15.042,.121,.108,.078);for(let B of A)o("#31211b",O+B*.072-E*.036,4.682,-15.004,.033,.012,.021);for(let B=0;B<9;B++)o("#593b29",O+.159*Math.cos(B*.77),4.754+.03*Math.cos(B*3),-15.2+.164*Math.sin(B*.77),.056,.084,.054);for(let B=0;B<5;B++)l("#865637",O-.282+B*.04,4.36-B*.086,-14.981,O+.302,3.934-B*.078,-15.042,.02);for(let B=-3;B<=3;B++){let Y=B*.35;l(B%2?"#734529":"#3d2820",O+.49*Math.sin(Y),2.867,-15.21+.498*Math.cos(Y),O+.33*Math.sin(Y+.21),3.874,-15.21+.35*Math.cos(Y+.21),.041)}E===1?(l(p,O+.44,2.82,-14.976,O+.44,4.86,-14.976,.028),o(g,O+.44,4.94,-14.976,.063,.085,.063)):(r("#412419",O-.24,4.06,-14.79,.317,.441,.105,0,0,-.17),r(g,O-.24,4.06,-14.718,.179,.022,.025,0,0,-.17)),o("#58332a",O,4.28,-15.21,.39,.221,.32),l("#412823",O+.288,4.23,-15.18,O+.349,3.89,-14.89,.12),l("#59372b",O+.349,3.89,-14.89,O+.094,4.04,-14.75,.095),o("#926449",O+.088,4.025,-14.76,.09,.099,.085);for(let B=-2;B<=2;B++)l("#5d3d2c",O+.138*B,2.85,-14.871,O+.067*B,3.79,-14.928,.049);r("#45291e",O,2.82,-15.21,1.01,.14,.89),l("#503329",O-.23,4.32,-15.17,O+.19,3.89,-14.97,.136)}at(0,8.11,-14.76,2.08,2.06,0);let wt=F(1,.496,.714,.126,.205);h(wt,0,5.66,-16.43,2.74,5.13,0,0,!0).material.color.setRGB(3.65,3.45,3.14);for(let E of A)r(g,E*1.413,5.67,-16.45,.11,5.39,.19);for(let E of[3.04,8.28])r(g,0,E,-16.45,2.92,.15,.19);$(0,8.28,-16.45,1.4,.091,g),r(u,0,1.84,-15.47,4.62,1.96,1.144),J(0,2.45,-15.47,4.81,1.27),r(p,0,2.17,-14.84,1.09,1.84,.39),r("#8e2321",0,2.25,-14.6,.77,1.31,.14),r(u,0,1.25,-12.83,3,.98,1.01),r(g,0,1.68,-12.83,3.31,.094,1.14),r("#fffef5",0,1.78,-12.83,3.48,.124,1.25);for(let[E,O,B,Y]of[[0,1.24,.087,.694],[0,1.37,.439,.079]])r(g,E,O,-12.29,B,Y,.094);for(let E of A)for(let O=0;O<4;O++){let B=E*(1.96+O*.36);a(g,B,1.45,-12.62,.036,1.33),a(u,B,2.26,-12.62,.06,.4),o(S,B,2.53,-12.62,.04,.091,.039)}let zt=f(2048,112,(E,O,B)=>{let Y=E.createLinearGradient(0,0,0,B);for(let[H,w]of[[0,"#72533d"],[.12,"#ead9ba"],[.5,"#fff0d6"],[.91,"#cfb392"],[1,"#533e2e"]])Y.addColorStop(H,w);E.fillStyle=Y,E.fillRect(0,0,O,B),E.fillStyle="#533529",E.textAlign="center",E.font="55px Georgia,serif",E.fillText("NON NOBIS DOMINE NON NOBIS SED NOMINI TUO DA GLORIAM",1024,75,1970)});function xt(E,O){let B=new We(1,1,72,1),Y=B.attributes.position;for(let H=0;H<Y.count;H++){let w=v*(.5-Y.getX(H)),T=4.72+Y.getY(H)*.637;Y.setXYZ(H,T*Math.cos(w),10.47+.802*T*Math.sin(w),E)}B.computeVertexNormals(),C(B,new Xe({map:O,side:Ye}))}xt(-8.91,zt);let st=f(1024,128,(E,O,B)=>{E.fillStyle="#ae6751",E.fillRect(0,0,O,B);for(let Y of[6,121])E.fillStyle="#fbe4ba",E.fillRect(0,Y,O,5);for(let Y=0;Y<16;Y++){E.save(),E.translate(Y*64+32,64),E.strokeStyle="#efd4ad",E.lineWidth=5,E.stroke(new Path2D("M-32 0L0 -38 32 0 0 38Z"));for(let H=0;H<4;H++)E.rotate(v/2),E.fillStyle="#ffecbe",E.beginPath(),E.ellipse(0,11,4,9,0,0,2*v),E.fill();E.restore()}});for(let E of[-3,3,9])xt(E+.12,st),xt(E-.12,st);let Tt=f(160,1024,(E,O,B)=>{E.fillStyle="#eec4ad",E.fillRect(0,0,O,B),E.strokeStyle="#bf855f",E.lineWidth=4,E.strokeRect(9,8,O-18,B-16);for(let Y of[0,1]){E.save(),Y&&(E.translate(160,1024),E.rotate(v));for(let H of A){E.save(),E.translate(80,27),E.scale(H,1),E.strokeStyle="#fff0cd",E.lineWidth=6,E.stroke(new Path2D("M0 158 Q0 81 33 76 C83 67 36 13 25 42 Q23 58 41 54 M0 0 Q21 24 0 44"));for(let w=0;w<7;w++)E.fillStyle=w%2?"#c48454":"#fae7c4",E.beginPath(),E.ellipse(16,139+w*33,9,21,.77,0,2*v),E.fill();E.restore()}E.restore()}});for(let E of A){for(let O of[-12,-6,0,6,12]){h(Tt,4.274*E,3.88,O,.499,5.24,-E*v/2),r(g,E*4.257,2.49,O,.098,.417,.198);for(let B of A)l(p,E*4.27,2.43,O,E*4.04,2.7,O+B*.158,.029),a(g,E*4.03,2.771,O+B*.158,.108,.051)}for(let O of[-9,-3,3,9]){for(let B of A){let Y=O+B*1.71;if(O===-9&&B===1){r(p,E*8.728,2.51,Y,.17,1.66,.961),r(g,E*8.624,2.51,Y,.063,1.59,.882),r(u,E*8.588,2.51,Y,.041,1.52,.804);let H=F(1,B*E>0?.366:.691,.812,.063,.139);h(H,8.552*E,2.51,Y,.729,1.442,-E*v/2,0,!0).material.color.setRGB(2.2,2.03,1.74)}else if(B*E>0){let H=O===3?g:_;r(H,E*8.692,2.618,Y,.108,1.035,.099),r(H,E*8.686,2.84,Y,.123,.096,.731),o(g,E*8.598,2.84,Y,.047,.113,.113)}else r(d,8.7*E,2.65,Y,.196,1.86,.927),r(y,8.572*E,2.65,Y,.098,1.72,.831),h(Tt,8.494*E,2.65,Y,.627,1.61,-E*v/2);for(let H of[.88,1.84])r("#542d21",E*8.477,H,O+B*.438,.073,.838,.53),r("#924628",E*8.42,H,O+B*.438,.05,.693,.433);o(g,8.337*E,1.34,O+B*.16,.068,.075,.067)}for(let B=-4;B<=4;B++){let Y=O+B*.581;s(new oi(.157,.018,4,12),R,E*4.5,8.59,Y,1.46,1.29,1,0,v/2)}}}for(let E of A){for(let O=0;O<3;O++){let B=E*(1.42+O*.078);r(O===1?p:g,B,5.632,-16.32,.066,5.483,.133)}for(let O of[3.12,8.16])for(let B=0;B<4;B++)o(g,E*(1.51+B*.084),O,-16.145,.072,.21,.077,0,0,E*.63);for(let O=0;O<2;O++){let B=E*(2.18+O*1.48),Y=-16.81+O*1.44;for(let H of[2.69,8.04])for(let w=0;w<3;w++)a(w===1?u:g,B,H+w*.053,Y,.48+w*.018,.041);for(let H=0;H<9;H++){let w=v*(H-4)/9;o(g,B+.52*Math.sin(w),8.57,Y+.52*Math.cos(w),.104,.211,.101,0,w,.34)}}r(d,E*2.92,1.67,-14.624,1.214,1.682,.122),r(m,E*2.92,1.67,-14.546,1.056,1.567,.07),r(u,E*2.92,1.67,-14.493,.974,1.45,.054),o(g,E*2.92,1.89,-14.39,.298,.32,.089);for(let O=0;O<10;O++)o(p,E*2.92+.23*Math.sin(O*.628),1.89+.23*Math.cos(O*.628),-14.32,.04,.074,.026,0,0,-O*.628);r(g,E*1.123,1.239,-12.294,.23,.813,.12);for(let O=-1;O<2;O++)r(p,E*1.123+O*.058,1.239,-12.201,.027,.717,.032)}for(let E=0;E<30;E++){let O=E*2*v/30,B=E%2?.36:.51;l(g,.158*Math.cos(O),8.753+.158*Math.sin(O),-16.028,B*Math.cos(O),8.753+B*Math.sin(O),-16.026,.017)}o(p,0,8.753,-16.015,.265,.265,.091),o(S,0,8.753,-15.96,.201,.201,.08);let Ht=f(768,384,(E,O,B)=>{E.fillStyle="#782432",E.fillRect(0,0,O,B);for(let Y=0;Y<O;Y+=48)for(let H=0;H<B;H+=48){E.save(),E.translate(Y,H);for(let w=0;w<4;w++)E.rotate(v/2),E.fillStyle="#963948",E.beginPath(),E.ellipse(0,13,4,9,.41,0,2*v),E.fill();E.restore()}E.strokeStyle="#e4b764",E.lineWidth=7,E.strokeRect(10,10,O-20,B-20),E.lineWidth=3,E.strokeRect(26,26,O-52,B-52);for(let Y=0;Y<36;Y++){let H=2*v*Y/36,w=Y%2?107:141;E.beginPath(),E.moveTo(384+71*Math.cos(H),192+71*Math.sin(H)),E.lineTo(384+w*Math.cos(H),192+w*Math.sin(H)),E.stroke()}for(let Y of[110,658]){E.lineWidth=4,E.beginPath(),E.arc(Y,192,46,0,v*2),E.stroke();for(let H=0;H<8;H++)E.fillStyle="#eac379",E.beginPath(),E.ellipse(Y+21*Math.sin(H*v/4),192+21*Math.cos(H*v/4),6,15,-H*v/4,0,2*v),E.fill()}});h(Ht,0,1.23,-12.302,1.81,.781);for(let E=-22;E<=22;E++)r(g,E*.074,1.636,-12.172,.032,.112,.023);for(let E of[1.4,2.84,2.93])r(g,0,E,-14.487,1.28,.072,.212);r(g,0,2.25,-14.473,.041,.514,.069),r(g,0,2.32,-14.475,.315,.056,.071);for(let E of A)for(let O=0;O<4;O++){let B=E*(1.96+O*.36);a(p,B,.854,-12.62,.162,.16),a(g,B,1.994,-12.62,.126,.062);for(let Y of[1.03,1.74])o(g,B,Y,-12.62,.079,.102,.079)}for(let E of A){let O=2.098*E,B=-11.48;c(O,B,1.48,1.31,.791),a(p,O,.901,B,.247,.091),s(new we(.259,.114,.52,18),g,O,1.183,B,1,1,1),a(p,O,1.462,B,.291,.083);for(let Y=0;Y<27;Y++){let H=Y*2.4,w=.12+.48*Math.sqrt(Y/27),T=O+w*Math.sin(H),Z=B+w*Math.cos(H),nt=1.97-w*.72+ot()*.181;l("#4b5b38",O,1.352,B,T,nt,Z,.013),o(Y%2?"#61723c":"#34452f",T,nt-.137,Z,.059,.189,.042,.54,H,-.81);let M=Y%5===0?"#ac3641":Y%3?"#fff3d7":"#e5bc9e";o(M,T,nt,Z,.092,.071,.091),o(u,T+.04,nt+.033,Z+.034,.059,.051,.049)}}r(_,0,1.91,13.65,3.54,3.91,.26);for(let E of[-1,1])for(let O of[1.01,2.79])r(x,.86*E,O,13.42,1.58,1.58,.23);r(y,0,4.56,12.39,9.55,1.37,3.31),J(0,4.39,12.37,9.74,3.35);for(let E=-4;E<=4;E++){let O=E*1,B=11.58+Math.abs(E)%2*.529,Y=[6.69,5.48,4.29,3.29,5.19][Math.abs(E)];r(_,O,5.39+Y/2,B,1.06,Y,.92);for(let H=-2;H<=2;H++){let w=Y-.28-Math.abs(H)*.17,T=O+H*.184;a("#bcbaba",T,5.42+w/2,B-.49,.089,w),r("#e8e6e0",T-.037,5.42+w/2,B-.572,.011,w,.013),r(R,T,6.16+.047*H*H,B-.575,.106,.125,.025),a(p,T,5.398+w,B-.49,.092,.12),a(g,O+H*.184,6.03+.047*H*H,B-.49,.096,.109)}for(let H of[5.46,5.39+Y])r(u,O,H,B-.38,1.14,.205,1.03),r(g,O,H-.141,B-.38,1.11,.076,1);gt(O,4.26,10.71),gt(O,4.99+Y,B-.63)}let Mt=f(128,128,E=>{let O=E.createRadialGradient(64,64,0,64,64,64);O.addColorStop(0,"#fff8cb"),O.addColorStop(.144,"#ffd1728c"),O.addColorStop(1,"#e6992200"),E.fillStyle=O,E.fillRect(0,0,128,128)}),Bt=[];for(let E of[-9,0,6.47]){a(p,0,11.026,E,.026,10.63);for(let B of[5.52,5.93,6.31,6.69])o(g,0,B,E,.213,.283,.213);for(let B=0;B<2;B++)s(new oi(.41+B*.174,.031,5,24),g,0,6.51-B*.612,E,1,1,1,v/2);for(let B=0;B<12;B++){let Y=B*v/6,H=B%2?.69:1.02,w=Math.cos(Y)*H,T=Math.sin(Y)*H,Z=B%2?6.39:5.79;l(p,0,Z+.23,E,w*.66,Z-.24,E+T*.66,.044),l(g,w*.66,Z-.24,E+T*.66,w,Z,E+T,.041),a(g,w,Z+.049,E+T,.12,.079),a(u,w,Z+.18,E+T,.044,.202),o(S,w,Z+.359,E+T,.081,.148,.081),o(g,w*.66,Z-.384,E+T*.66,.061,.142,.061);for(let nt=1;nt<=8;nt++){let M=nt/9;s(new pn(.037,4,2),nt%4?g:S,w*M,Z+.22+(1-M)*1.22-.45*Math.sin(M*v),E+T*M,1,1.35,1)}o(u,w*.66,Z-.574,E+T*.66,.044,.094,.044);for(let nt of[0,v/2])Bt.push(new We(.75,.75).rotateY(nt).translate(w,Z+.36,E+T))}let O=new Xs(16764547,19,11,2);O.position.set(0,6.28,E),n.add(O)}C(Kn(Bt),new dn({map:Mt,transparent:!0,depthWrite:!1,blending:Jo,side:Ye}));let Kt=f(512,512,(E,O,B)=>{E.fillStyle="#faf8f4",E.fillRect(0,0,O,B);for(let Y=0;Y<36e3;Y++)E.fillStyle=Y%3?"#5b341d16":"#fff6e2a1",E.fillRect(ot()*O,ot()*B,ot()*4,1.4);for(let Y=0;Y<230;Y++){let H=ot()*O,w=ot()*B;E.strokeStyle="#4c361816",E.lineWidth=ot()*1.8,E.beginPath(),E.moveTo(H,w),E.bezierCurveTo(H-290,w+5,H+11,w-17,H-350,w),E.stroke()}});Kt.wrapS=Kt.wrapT=Si;let Wt=Kn(t),{position:Rt,normal:yt,uv:_t}=Wt.attributes;for(let E=0;E<Rt.count;E++){let O=Rt.getX(E),B=Rt.getY(E),Y=Rt.getZ(E);_t.setXY(E,Math.abs(yt.getX(E))>.65?Y*.6:O*.56,Math.abs(yt.getY(E))>.65?Y*.64:B*.8)}C(Wt,new ps({vertexColors:!0,map:Kt,shininess:21,specular:2563091})),C(Kn(e),new dn({vertexColors:!0})),C(Kn(i),Uf),n.add(new Ws(16776185,13219503,1.48));let L=new qs(16774108,1.35);L.position.set(-6,6,2),n.add(L);let At=new Xs(16771014,26,11,2);At.position.set(0,5,-13.62),n.add(At)}function Tp(n,t,e,i){let s=new pn(1,12,8),r=new we(1,1,1,14);function o(m,y,g,p,S,x,_,R,v=0,A=0,D=0){let C=m.clone().scale(x,_,R);(v||A||D)&&C.applyMatrix4(new Pe().makeRotationFromEuler(new Nn(v,A,D,"YXZ"))),C.translate(g,p,S);let b=new oe(y),F=new Float32Array(C.attributes.position.count*3);for(let $=0;$<F.length;$+=3)b.toArray(F,$);C.setAttribute("color",new yn(F,3)),(y==="#fff5d9"?e:t).push(C)}let a=(...m)=>o(Ci,...m),l=(...m)=>o(s,...m);function c(m,y,g,p,S,x){o(r,m,y,g,p,S,x,S)}function f(m,y,g,p,S,x,_,R){let v=new z(S-y,x-g,_-p),A=new Nn().setFromQuaternion(new Wn().setFromUnitVectors(fo,v.clone().normalize()),"YXZ");o(r,m,(y+S)/2,(g+x)/2,(p+_)/2,R,v.length(),R,A.x,A.y,A.z)}function h(m,y,g,p,S=.006){let x=new We(g,p);x.rotateX(-Math.PI/2),x.translate(m,S,y),i.push(x)}function u(m,y,g){let p=document.createElement("canvas");p.width=m,p.height=y,g(p.getContext("2d"),m,y);let S=new Cn(p);return S.colorSpace=He,S.anisotropy=4,S}function d(m,y,g,p,S,x,_=0,R=0,v=!1){let A=new ue(new We(S,x),v?new dn({map:m}):new Xe({map:m}));return A.position.set(y,g,p),A.rotation.set(R,_,0,"YXZ"),n.add(A),A}return{shape:o,B:a,O:l,C:c,segment:f,shade:h,paint:u,panel:d}}function Mx(){let n=new Os,t=new un(68,1,.028,48);n.background=new oe("#efe3c9");let e=[],i=[],s=[],r=[],o=[],a={scene:n,actors:[],moving:_a.map(P=>{let k=new Zi(P.geometry,P.material,480);return k.count=0,k.frustumCulled=!1,n.add(k),k})},l="#fff9ed",c="#252529",f="#b67e4a",h="#d0a254",u="#642337",d="#babeaa",m="#e2e1cd",y="#20374b",g=65,p=()=>(g=g*16807%2147483647,g/2147483647),{B:S,O:x,C:_,segment:R,shade:v,paint:A,panel:D}=Tp(n,e,i,s),C=A(1024,1024,(P,k,K)=>{P.fillStyle="#67452c",P.fillRect(0,0,k,K);for(let lt=0;lt<16;lt++)for(let ct=-1;ct<4;ct++){let Xt=lt*64,bt=ct*256+lt%3*85;P.fillStyle="hsl("+(26+p()*5)+",42%,"+(49+p()*12)+"%)",P.fillRect(Xt+1,bt+1,63,255);for(let Qt=0;Qt<150;Qt++){let $t=p()*61+Xt+2;P.strokeStyle=p()<.5?"#47260e20":"#ffeac922",P.lineWidth=p()*1.8,P.beginPath(),P.moveTo($t,bt),P.bezierCurveTo($t+4,bt+64,$t-3,bt+129,$t,bt+256),P.stroke()}}});C.wrapS=C.wrapT=Si,C.repeat.set(3,3),D(C,0,0,0,9.8,14,0,-Math.PI/2),S("#fcf6e8",0,3.74,0,9.8,.22,14),S(d,0,1.8,-6.9,9.8,3.7,.22),S(d,0,1.8,6.5,9.8,3.7,.22);for(let P of[-1,1]){S(d,P*4.82,1.8,0,.24,3.7,14),S(u,P*4.65,.099,0,.13,.2,13),S(m,P*4.62,3.46,0,.21,.132,13),S(m,P*4.674,1.02,0,.081,.052,13);for(let k=-6;k<=6;k++)S("#d6d8c2",P*4.666,1.79,k,.096,3.24,.045);for(let k of[-1,1])S(m,0,3.45,k*6.33,9.45,.15,.19),S(u,0,.12,k*6.34,9.45,.24,.15)}let b=A(768,768,(P,k,K)=>{let lt=P.createLinearGradient(0,0,0,768);lt.addColorStop(0,"#b8daea"),lt.addColorStop(1,"#fff6de"),P.fillStyle=lt,P.fillRect(0,0,k,K),P.fillStyle="#ccb39a",P.fillRect(0,157,k,600);for(let ct=0;ct<6;ct++)for(let Xt=0;Xt<2;Xt++){let bt=ct*143-33,Qt=196+Xt*281;P.fillStyle="#fff2dd",P.fillRect(bt-7,Qt-7,99,196),P.fillStyle="#98a39b",P.fillRect(bt,Qt,84,181),P.fillStyle="#f3eddf",P.fillRect(bt+39,Qt,6,181),P.fillRect(bt,Qt+55,84,6)}for(let ct=0;ct<500;ct++)P.fillStyle=["#73864e86","#c8ce8282","#9ba96672"][ct%3],P.beginPath(),P.arc(p()*768,580+p()*245,p()*28+4,0,7),P.fill();P.fillStyle="#fffcee75",P.fillRect(0,0,k,K)});for(let P of[-3.25,.48,3.72]){S(l,-4.57,1.94,P,.28,2.59,2.34),D(b,-4.41,1.94,P,2.06,2.3,Math.PI/2,0,!0);for(let k of[-1,0,1])S(l,-4.38,1.94,P+k*1.02,.155,2.38,.069);S(l,-4.39,2.32,P,.106,.066,2.14),S(l,-4.35,.754,P,.43,.135,2.42);for(let k=0;k<5;k++){let K=-3.94+.17*k;v(K,P,1.4,3)}}for(let P of[-1,1]){let k=P*3.28;S(d,k,1.8,-1.31,2.96,3.62,.34),S(u,k,.11,-1.31,2.99,.22,.43),S(m,P*1.84,1.69,-1.31,.19,3.4,.49),S(m,P*1.84,3.09,-1.31,.36,.16,.64),o.push([k,-1.31,1.54,.25])}S(d,0,3.39,-1.31,3.74,.55,.35),S(m,0,3.14,-1.31,3.85,.09,.47),S("#674734",0,1.42,6.29,2.24,2.84,.23);for(let P of[-1,1])D(b,P*.51,1.75,6.16,.89,1.83,Math.PI,0,!0),S(h,P*.15,1.13,6.05,.04,.53,.085);function F(P,k,K,lt,ct){let Xt=A(420,564,(bt,Qt,$t)=>{let ne="#182f37",Ot="#f9edda",Ft="#cd4932",De="#edae37",re="#266c75",le="#ea9990",Le="#48683b",zn="#31528a",de=(Ct,...Ve)=>{bt.fillStyle=Ct,bt.fillRect(...Ve)},ye=(Ct,Ve,an,Ln,I=Ln,j=0)=>{bt.fillStyle=Ct,bt.beginPath(),bt.ellipse(Ve,an,Ln,I,j,0,Math.PI*2),bt.fill()},ze=(Ct,Ve,an=0)=>{let Ln=new Path2D(Ve);an?(bt.lineWidth=an,bt.strokeStyle=Ct,bt.stroke(Ln)):(bt.fillStyle=Ct,bt.fill(Ln))},Vc=["MINSK","LE H\xC9RON","ESPRESSO","FLEURS","LA MER","JAZZ","AGRUMES","LE CHAT","MINUIT","ALPES"][P],Gc=[le,"#bcc9b7",De,"#f1b2a5","#f4d1a3",ne,"#eadcbb",re,zn,"#98c1bc"][P];if(de(Ot,0,0,Qt,$t),bt.save(),bt.translate(23,23),bt.beginPath(),bt.rect(0,0,374,436),bt.clip(),de(Gc,0,0,374,436),P===0){ye(De,259,94,65);for(let Ct=0;Ct<6;Ct++){let Ve=73*Ct-25,an=160+42*Math.sin(Ct*4);de([Ot,Ft,"#ed9961"][Ct%3],Ve,an,75,239),ze(ne,"M"+Ve+" "+an+" l36 -40 39 40Z");for(let Ln=0;Ln<3;Ln++)for(let I=0;I<3;I++)de(ne,Ve+10+Ln*20,an+15+I*36,9,22)}de(re,0,310,374,127),ze(ne,"M0 45L370 169M0 105L360 20M163 233l35 -45 21 45",4),de(Ft,35,232,284,129),de(Ot,35,310,284,14);for(let Ct=0;Ct<6;Ct++)de(ne,46+Ct*45,247,37,49);for(let Ct of[75,277])ye(ne,Ct,362,19);ze(Ot,"M-10 398L380 378M-10 420L380 396",4)}else if(P===1){ye(Ft,241,134,92),de(re,0,327,374,109),ze(ne,"M129 288L114 403M172 287L198 415",7),ze(Ot,"M25 281Q52 191 185 208 C247 209 110 91 206 80 Q239 75 259 98 Q167 81 222 174 Q268 300 138 308Z"),ze(ne,"M34 290Q78 199 192 231 Q143 313 34 290M238 87L360 101L249 104Z"),ye(ne,219,89,5);for(let Ct=0;Ct<5;Ct++)de(Ot,35+65*Ct,349+Ct%3*22,43,4)}else if(P===2)de(Ft,0,325,374,111),ye(ne,199,357,138,24),ze(ne,"M226 118H312L300 221H260L278 142H217Z"),ze(Ot,"M52 113H257L231 228L261 354H85L113 228L91 160Z"),ze(re,"M145 113H214L198 225L222 354H137L157 225ZM51 113L170 70L257 113Z"),de(ne,154,55,36,21),de(ne,103,218,137,18),ye(ne,118,154,10),ye(Ot,307,349,44,19),de(Ot,278,301,58,48),ye(ne,307,301,29,9);else if(P===3){de(Ot,0,341,374,97),ye(Ft,186,380,125,19);for(let Ct=0;Ct<9;Ct++){let Ve=63+Ct*103%252,an=51+Ct*73%157;ze(Le,"M186 309L"+Ve+" "+an,5),ye(Le,(Ve+162)/2,an+72,15,47,Ct%2?.94:-.94);for(let Ln=0;Ln<7;Ln++)ye([Ot,Ft,De][Ct%3],Ve+Math.sin(.9*Ln)*22,an+Math.cos(.9*Ln)*22,16);ye(ne,Ve,an,12)}ze(zn,"M115 243H252Q222 271 261 297Q289 387 187 387Q79 387 109 297Q139 271 115 243");for(let Ct=139;Ct<252;Ct+=24)de(Ot,Ct,300,6,63)}else if(P===4){ye(Ft,115,160,81),de(re,0,231,374,205);for(let Ct=0;Ct<32;Ct++)de(Ct%3?Ot:De,Ct*77%350,234+6*Ct,10+Ct%7*7,3);ze(Ot,"M221 37L99 266H221ZM234 105L312 266H234Z"),ze(ne,"M74 280H338L298 311H113Z"),de(ne,223,33,6,259),ze(ne,"M25 86q20 -8 37 6q12 -23 36 -24M66 37q17 -5 28 7q7 -16 26 -19",5)}else if(P===5){ye(Ft,170,205,143),ye(ne,170,204,107),ye(De,170,204,34);for(let Ct=0;Ct<6;Ct++)bt.strokeStyle="#597982",bt.lineWidth=2,bt.beginPath(),bt.arc(170,204,45+Ct*10,0,6.29),bt.stroke();bt.save(),bt.rotate(-.36);for(let Ct=-4;Ct<8;Ct++)de(Ot,Ct*48,350,44,202);for(let Ct=-4;Ct<8;Ct++)Ct%3&&de(ne,Ct*48-12,350,23,93);bt.restore(),ze(De,"M297 180V46L348 32V154",10),ye(De,280,182,23,15,-.35),ye(De,332,155,23,15,-.35)}else if(P===6){ze(Le,"M-9 397Q95 231 293 23",8);for(let Ct of[[88,269,-1],[160,151,-.76],[270,68,1.22],[260,211,1.2],[235,334,1.35]])ye(Le,Ct[0],Ct[1],31,81,Ct[2]);for(let[Ct,Ve]of[[131,318],[206,189],[85,102]])ye(Ft,Ct,Ve,67),ye(De,Ct-7,Ve-6,62),ye(Ot,Ct-32,Ve-31,8,18,.7);ye(Ot,278,336,74);for(let Ct=0;Ct<10;Ct++)bt.beginPath(),bt.moveTo(278,336),bt.arc(278,336,65,Ct*.628,Ct*.628+.557),bt.fillStyle=Ft,bt.fill()}else if(P===7){de(De,58,43,260,282),ye(Ot,224,135,53),de(ne,183,43,10,285),de(ne,58,203,260,10),ze(ne,"M80 356Q81 272 140 235L124 145L172 172L232 148L226 238Q266 289 245 356Z");for(let Ct of[157,202])ye(Ot,Ct,203,12,6),ye(ne,Ct,203,3,6);de(Ft,0,355,374,81),ze(ne,"M207 334C320 355 212 424 329 395",19)}else if(P===8){ye(Ot,262,81,52),ye(zn,243,68,49);for(let Ct=0;Ct<29;Ct++)ye(Ot,Ct*137%367,13+Ct*87%169,2+Ct%3);for(let Ct=0;Ct<375;Ct+=43){let Ve=202+Math.cos(Ct)*48;de(ne,Ct,Ve,44,174);for(let an=0;an<5;an++)de(an%2?De:le,Ct+13,Ve+10+18*an,11,11)}de(re,0,317,374,120);for(let Ct=0;Ct<44;Ct++)de(Ct%3?zn:De,Ct*67%354,318+17*Ct%111,9+Ct%24,3)}else{ye(Ft,111,131,74),ze(zn,"M-20 283L95 175L134 203L239 57L394 283V444H0Z"),ze(Ot,"M134 203L239 57L339 204L262 160L237 193L208 134Z"),ze(re,"M0 210L394 363V444H0Z");for(let Ct=7;Ct<375;Ct+=28){let Ve=277+Math.sin(Ct)*28;ze(ne,"M"+Ct+" "+Ve+"l-46 144h92Z")}}bt.restore(),bt.fillStyle=ne,bt.font="bold 33px Georgia,serif",bt.textAlign="center",bt.fillText(Vc,210,512),bt.font="13px system-ui",bt.fillText("L E   G O S S E     /     "+String(P+1).padStart(2,"0"),210,540);for(let Ct=0;Ct<18500;Ct++)de(Ct%2?"#45231214":"#fffaec1c",p()*Qt,p()*$t,1.4,1.35)});S(f,k,K,lt,.88,1.17,.07,0,ct),D(Xt,k+.04*Math.sin(ct),K,lt+.04*Math.cos(ct),.817,1.104,ct)}for(let P=0;P<3;P++)F(P,4.55,2.04,3.72-1.26*P,-Math.PI/2),F(P+3,4.55,2.04,-2.34-1.26*P,-Math.PI/2);for(let P of[-1,1])for(let k of[-1,1])F(6+(P+1)+(k+1)/2,3.26*P+k*.51,2.06,-1.087,0);function $(P,k,K){let lt=K*.32;_("#ae7456",P,lt/2,k,K*.166,lt),_("#d3936e",P,lt-.031,k,K*.184,.078),_("#4d3926",P,lt+.007,k,K*.149,.029);for(let ct=0;ct<9;ct++){let Xt=ct*2.4,bt=K*(.3+.69*p()),Qt=Math.cos(Xt)*K*.29,$t=Math.sin(Xt)*K*.29;R("#5e733e",P,lt,k,P+Qt,lt+bt,k+$t,.012);for(let ne=2;ne<=6;ne++){let Ot=ne/6;x(["#375432","#718244","#506739"][ne%3],P+Qt*Ot,lt+bt*Ot,k+$t*Ot,.072*K,.018*K,.135*K,-.37,Xt+ne*1.52,.32)}}v(P,k,1.38,1.38),o.push([P,k,.29,.29])}for(let[P,k]of[[-3.91,5.52],[3.95,5.49],[-3.81,-.69],[3.95,-.69],[-4,-4.87],[3.95,-4.88]])$(P,k,1.51);function J(P,k,K){for(let lt of[-1,1]){for(let ct of[-1,1])R(c,P+lt*.24,.023,k+ct*.226,P+lt*.19,.49,k+ct*.186,.021);R(c,P+lt*.205,.441,k+.184*K,P+lt*.221,.946,k+.233*K,.024)}S(c,P,.46,k,.487,.076,.474),S("#876548",P,.504,k,.432,.046,.425),S(c,P,.867,k+K*.221,.506,.174,.061,-.11*K),v(P,k,.91,.94)}function q(P,k,K){r.push({x:P,z:k,guest:K}),o.push([P,k,.72,1.11]),v(P,k,2.43,2.38),_(c,P,.05,k,.359,.078),_(c,P,.389,k,.057,.732),S(l,P,.774,k,1.31,.077,1.137);for(let ct of[-1,1]){S("#f7f0e1",P+ct*.641,.658,k,.033,.302,1.155),S(l,P,.66,k+ct*.568,1.29,.295,.024);for(let Xt of[-1,1])S(l,P+.64*ct,.579,k+.561*Xt,.115,.42,.046,.08,ct*Xt*.73);J(P,k+ct*.89,ct),(!K||ct===-1)&&(_("#d3c5a6",P,.824,k+ct*.33,.177,.022),_("#fffef4",P,.84,k+ct*.33,.174,.02),S("#b0b6ad",P+.255,.828,k+ct*.32,.028,.014,.259),S("#b0b6ad",P-.25,.828,k+ct*.32,.023,.015,.258))}let lt=P+.41*(P>0?1:-1);_("#739991",lt,.939,k,.068,.24),_("#97aea7",lt,1.066,k,.047,.074);for(let ct=0;ct<7;ct++){let Xt=lt+Math.cos(ct*2.4)*.112,bt=k+Math.sin(ct*2.4)*.115,Qt=1.29+p()*.16;R("#587244",lt,1.094,k,Xt,Qt,bt,.006),x(ct%2?"#ba574a":"#f6d8ac",Xt,Qt,bt,.055,.048,.046),x("#527544",(lt+Xt)/2,1.186,(k+bt)/2,.059,.016,.031,.1,ct,.52)}K&&pr(K,"sit",[P,-(k-.89),0],a)}for(let P of[-1,1])q(P*2.53,3.49,0),q(P*2.53,.46,P>0?20:0),q(P*2.53,-3.19,P<0?22:0);S(y,0,1.8,-6.66,8.96,3.6,.23),S(y,0,.515,-5.23,7.15,1.04,.68);for(let P=-21;P<=21;P++)S("#354b56",P*.163,.52,-4.875,.035,.936,.05);S(f,0,1.062,-5.21,7.31,.127,.89),S(h,0,.161,-4.833,7.18,.035,.034);for(let P of[1.21,1.88,2.53])S(f,0,P,-6.34,8.45,.07,.48);for(let P=-19;P<=19;P++)for(let k of[0,1]){if(k===1&&Math.abs(P)<6)continue;let K=P*.204,lt=1.246+k*.67,ct=.064+p()*.025,Xt=.241+p()*.159,bt=["#664039","#46583b","#b97c48","#2d4235"][Math.floor(p()*4)];_(bt,K,lt+Xt/2,-6.22,ct,Xt),_(bt,K,lt+Xt+.055,-6.22,ct*.44,.143),_(P%2?"#d4b881":"#f3edcd",K,lt+Xt*.477,-6.22,ct+.003,Xt*.377)}let ot=A(320,100,(P,k,K)=>{P.fillStyle=u,P.fillRect(0,0,k,K),P.fillStyle=l,P.font="bold 43px serif",P.textAlign="center",P.fillText("\u041D\u0410 \u0423\u041B\u0418\u0426\u0423",160,65)});D(ot,0,3.06,6.28,.98,.303,Math.PI);let Q=A(1024,242,(P,k,K)=>{P.fillStyle=y,P.fillRect(0,0,k,K),P.textAlign="center",P.fillStyle="#fce5b4",P.font="italic 142px Georgia,serif",P.fillText("Le Gosse",512,149),P.font="29px serif",P.fillText("B I S T R O    \xB7    M I N S K",512,210)});D(Q,0,2.983,-6.48,3.15,.743,0,0,!0),S("#a79f92",-2.16,1.326,-5.25,.93,.41,.52),S(c,-2.16,1.392,-4.978,.81,.143,.09);for(let P=0;P<6;P++)_(l,-2.5+P*.14,1.594,-5.2,.057,.105);for(let P=0;P<9;P++)_(l,2.15,1.138+P*.026,-5.17,.245,.025);for(let P of[-1,1]){S(c,P*2.51,3.575,0,.052,.064,11.69);for(let k of[3.49,.46,-3.19])_(c,P*2.51,3.04,k,.012,1.01),_(h,P*2.51,2.56,k,.068,.12),x("#fff5d9",P*2.51,2.32,k,.224,.224,.224)}for(let P of[-2.5,-1.28,1.28,2.5])_(h,P,3.25,-5,.022,.67),x("#fff5d9",P,2.81,-5,.147,.15,.146);for(let P=-10;P<=10;P++)S("#5f7682",P*.402,.57,-4.881,.008,.88,.012);for(let P=0;P<5;P++)S("#5f7682",0,.16+.17*P,-4.881,7.04,.01,.012);_("#dad3b2",.77,1.16,-5.12,.25,.065);for(let P=-1;P<=1;P++)x("#c17f3b",.77+.134*P,1.248,-5.11,.073,.057,.113,.02,P*.37,.15);let mt=new ue(new pn(.264,20,12,0,6.283,0,1.571),new ps({color:16776431,transparent:!0,opacity:.25}));mt.position.set(.77,1.184,-5.12),n.add(mt),_(h,.77,1.452,-5.12,.029,.069);for(let P of[-4.09,4.09])for(let k of[-3.25,.48,3.72])v(P,k,2.8,4.1);for(let P of[-2.53,2.53])for(let k of[3.49,.46,-3.19]){v(P,k,3.2,3.1);for(let K of[-1,1])v(P,k+K*.332,.55,.48,.816),S("#c3ad85",P-.369,.832,k+K*.33,.122,.022,.268),S("#fff4d8",P-.369,.848,k+K*.33,.12,.019,.259),S("#b79a57",P-.369,.867,k+K*.33,.127,.015,.041)}n.add(new ue(Kn(e),new Xe({vertexColors:!0}))),n.add(new ue(Kn(i),new dn({vertexColors:!0}))),n.add(new ue(Kn(s),Uf)),n.add(new Ws(16775142,13284761,1.5));let et=new qs(16775399,1.37);et.position.set(-6,5,3),n.add(et);for(let[P,k,K,lt]of[[-3,2,2,11],[-3,2,-3,9],[1,2.9,-4,12],[2.5,2.55,2,7]]){let ct=new Xs(16769462,lt,6,2);ct.position.set(P,k,K),n.add(ct)}let at={x:0,z:-.68,angle:0,stride:0,walking:!1,carrying:!1,side:1};pr(33,"server",at,a);let gt=["\u041A\u0430\u043F\u0443\u0447\u0438\u043D\u043E","\u0427\u0430\u0439 \u0441 \u043B\u0438\u043C\u043E\u043D\u043E\u043C","\u041B\u0438\u043C\u043E\u043D\u0430\u0434"],wt=new di,zt=new di;n.add(wt,zt);function xt(P,k,K,lt,ct,Xt){let bt=new ue(k,new ps({color:K,shininess:47}));return bt.position.set(lt,ct,Xt),P.add(bt),bt}xt(wt,new we(.226,.212,.026,32),f,0,0,0);let st=[[0,-.068],[.059,-.068],[.063,-.061],[.098,.065],[.096,.071],[.089,.071],[.056,-.053],[0,-.053]],Tt=xt(zt,new Go(st.map(([P,k])=>new Ut(P,k)),36),l,0,.07,0),Ht=xt(zt,new oi(.043,.011,8,20),l,.093,.075,0),Mt=xt(zt,new we(.09,.057,.126,30),"#995124",0,.074,0),Bt=xt(zt,new we(.082,.082,.006,32),"#e4af70",0,.14,0);for(let P=-3;P<=3;P++){let k=xt(zt,new pn(.01,10,7),l,0,.143,P*.013);k.scale.set(5.1-Math.abs(P)*.9,.33,1),k.rotation.y=P*.13}let Kt=xt(zt,new we(.053,.053,.012,18),"#ffe275",-.074,.148,0);Kt.rotation.z=1.03;let Wt=xt(zt,new we(.006,.006,.247,8),"#b04743",.047,.212,-.037);Wt.rotation.z=-.19;function Rt(P){Tt.material.color.set([l,"#86a692","#edb845"][P]),Tt.scale.y=P===2?1.47:1,Tt.position.y=.07*Tt.scale.y,Mt.material.color.set(["#a8693c","#91441b","#f6ce70"][P]),Ht.visible=P!==2,Wt.visible=P===2,Kt.visible=P!==0,Mt.position.y=P===2?.108:.073,Kt.position.y=.148+(P===2?.062:0),Mt.scale.set(.972,P===2?1.446:1,.972),Bt.scale.set(1,1,1);for(let k of zt.children.slice(3,11))k.visible=P===0,k.position.y=k===Bt?.14:.143}let yt=0,_t=5.68,L=null,At="walk",E=0,O=0,B=0,Y=0,H=0,w,T=new z,Z=!1,nt=0,M=0,U=null,W=!1,N=()=>r.filter(P=>!P.guest).sort((P,k)=>Math.hypot(P.x-yt,P.z-_t)-Math.hypot(k.x-yt,k.z-_t))[0];function G(){let P=At==="walk";Pt("stick").hidden=!P,Pt("offer").hidden=Z||At==="bring"||At==="sip"||At==="placing",Pt("getup").hidden=P||Z,Pt("card").hidden=!Z,Pt("progress").textContent=P?"\u0414\u0436\u043E\u0439\u0441\u0442\u0438\u043A \u2014 \u0445\u043E\u0434\u0438\u0442\u044C \xB7 \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443 \u2014 \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F":At==="seated"?"\u0412\u044B \u0437\u0430 \u0441\u0442\u043E\u043B\u0438\u043A\u043E\u043C":At==="placing"?"\u0412\u0430\u0448 \u0437\u0430\u043A\u0430\u0437":At==="bring"?"\u041E\u0444\u0438\u0446\u0438\u0430\u043D\u0442 \u043D\u0435\u0441\u0451\u0442 \u0437\u0430\u043A\u0430\u0437":At==="sip"?"\u041F\u0440\u0438\u044F\u0442\u043D\u043E\u0433\u043E \u043E\u0442\u0434\u044B\u0445\u0430":gt[O]+" \xB7 "+B+" \u0438\u0437 3 \u0433\u043B\u043E\u0442\u043A\u043E\u0432",Pt("offer").textContent=P?U?.x<0?"\u0421\u0435\u0441\u0442\u044C \u0443 \u043E\u043A\u043D\u0430":"\u0421\u0435\u0441\u0442\u044C \u0437\u0430 \u0441\u0442\u043E\u043B\u0438\u043A":At==="served"?"\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u0433\u043B\u043E\u0442\u043E\u043A":"\u0417\u0430\u043A\u0430\u0437\u0430\u0442\u044C"}function it(P){At=P,E=0,G()}function X(P){fn(),Z=P,G()}function rt(P){At==="walk"&&(fn(),nt=M=0,w=[yt,_t,ve,ge],L=P,ve=Math.sign(L.x)*.21,ge=-.31,it("seated"))}function dt(){fn(),Z=!1,[yt,_t,ve,ge]=w,at.carrying=!1,L=null,it("walk")}tn("getup",dt),Pt("offer").onclick=()=>{At==="walk"?rt(U||N()):At==="seated"?X(!0):At==="served"&&(ve=Math.sign(L.x)*.065,ge=-.41,it("sip"))},Pt("cancelOrder").onclick=()=>X(!1);for(let P=0;P<3;P++)Pt("drink"+P).onclick=()=>{Z&&(X(!1),O=P,Rt(P),B=0,W=!0,it("bring"))};for(let P of["offer","cancelOrder","drink0","drink1","drink2"])tn(P,Pt(P).onclick);function Et(P){let k=L?Math.sign(L.x):1,K=At==="bring"&&at.carrying,lt=At==="placing"||At==="served"&&E<.84&&B===0,ct=.84,Xt=At==="bring"&&!at.carrying,bt=K||lt?L.x-k*.97:Xt?0:ct,Qt=K||lt?L.z-.55:Xt?-4.38:-.44;!K&&!lt&&Math.abs(at.x-bt)>.08&&(Qt=at.z),K&&Math.abs(at.z-Qt)>.06&&(bt=0);let $t=bt-at.x,ne=Qt-at.z,Ot=Math.hypot($t,ne),Ft=Math.min(Ot,P*2.32);if(at.walking=Ot>.04,Ot>.04){let le=Math.atan2($t,ne);at.angle+=Math.atan2(Math.sin(le-at.angle),Math.cos(le-at.angle))*Math.min(1,P*16),at.x+=$t*Ft/Ot,at.z+=ne*Ft/Ot,at.stride+=Ft*6.6}else{let le=K||lt?k*.76:Math.atan2((L?.x??yt)-at.x,(L?L.z+.94:_t)-at.z);at.angle+=Math.atan2(Math.sin(le-at.angle),Math.cos(le-at.angle))*Math.min(1,P*9),Xt&&at.z<-4.3&&(at.carrying=!0,at.side=k),K&&Math.abs(at.x-bt)<.05&&Math.abs(at.z-Qt)<.07&&Math.abs(Math.sin(le-at.angle))<.13&&(T.copy(zt.position),at.carrying=!1,it("placing"))}wt.visible=at.carrying;let De=Math.cos(at.angle),re=Math.sin(at.angle);wt.position.set(at.x+De*.245*k+re*.432,1.13,at.z-re*.245*k+De*.432)}let vt=P=>Rn.smoothstep(P,0,1);function It(){if(zt.visible=at.carrying||At==="placing"||At==="served"||At==="sip",!zt.visible)return;if(zt.rotation.set(0,0,0),at.carrying){zt.position.copy(wt.position),zt.position.y+=.016;return}let P=Math.sign(L.x),k=new z(L.x,.854,L.z+.33);if(At==="placing"){let K=vt(E/.46);zt.position.lerpVectors(T,k,K),zt.position.y+=.06*Math.sin(K*Math.PI),E>=.46&&(it("served"),Sa("drink",0))}else if(At==="sip"){let K=vt(E/.59)*(1-vt((E-1.03)/.66)),lt=new z(.035,-.196,-.313).applyMatrix4(t.matrixWorld);if(zt.position.lerpVectors(k,lt,K),zt.position.y+=.067*Math.sin(Math.PI*K),zt.rotation.x=K*.52,E>1.73){B++,T.copy(k),Bt.scale.set(1-B*.107,1,1-B*.107),Mt.scale.set(.972-B*.074,(O===2?1.446:1)*(1-.23*B),.972-B*.074),Mt.position.y-=O===2?.021:.0145;for(let ct of zt.children.slice(3,11))ct.position.y-=.029;it(B===3?"seated":"served")}}else zt.position.copy(k)}function kt(){Gt=null,Qn=null,Oe=es,fn(),Me=$e=0,Nt.clearRect(0,0,wn,je),yt=0,_t=5.61,nt=M=Y=H=0,U=N(),L=null,at.x=.87,at.z=-.44,at.angle=0,at.carrying=!1,ve=be=0,ge=ke=-.119,Z=!1,document.body.className="inside",it("walk")}function Jt(){Oe=null,fn(),document.body.className="",Pt("stick").hidden=!1,co(),Me=$e=0,ge=ke=.135,ve=be=0,kn=!0}function V(P,k){if(Z||At!=="walk")return;let K=new Ji;K.setFromCamera({x:P/innerWidth*2-1,y:1-k/innerHeight*2},t);let lt=K.ray.intersectPlane(new Hn(fo,-.79),new z);if(!lt)return;let ct=r.find(Xt=>!Xt.guest&&Math.abs(lt.x-Xt.x)<.85&&Math.abs(lt.z-Xt.z)<.95);ct?rt(ct):lt.z>5.94&&Math.abs(lt.x)<1.25&&Jt()}function St(P,k){return Math.abs(P)<4.08&&k>-4.51&&k<5.9&&!o.some(([K,lt,ct,Xt])=>Math.abs(P-K)<ct+.18&&Math.abs(k-lt)<Xt+.18)&&Math.hypot(P-at.x,k-at.z)>.48}function ht(P,k){E+=k,(t.aspect!==te.aspect||t.fov===68)&&(t.aspect=te.aspect,t.fov=te.aspect<1?80:63,t.updateProjectionMatrix());let K=At==="walk";if(!Z&&K){let lt=nn?uo:(_n.Right||0)-(_n.Left||0),ct=nn?mr:(_n.Up||0)-(_n.Down||0),Xt=2.12/Math.max(1,Math.hypot(lt,ct)),bt=Math.sin(ve),Qt=Math.cos(ve);nt+=(Xt*(lt*Qt-ct*bt)-nt)*(1-Math.exp(-15*k)),M+=(Xt*(-lt*bt-ct*Qt)-M)*(1-Math.exp(-15*k)),St(yt+nt*k,_t)&&(yt+=nt*k),St(yt,_t+M*k)&&(_t+=M*k),Y+=Math.hypot(nt,M)*k*4.64;let $t=N();$t!==U&&(U=$t,G())}if(H+=((K?0:1)-H)*(1-Math.exp(-k*7)),t.position.set(yt,1.57+.018*Math.sin(Y)*Math.min(1,Math.hypot(nt,M)),_t),L){let lt=H,ct=L.x-Math.sign(L.x)*.92;t.position.set(At==="seated"?Rn.lerp(ct,L.x,lt):L.x,1.56-.33*H,L.z+.943)}if(Ze?.moved&&(W=!1),At==="bring"&&W&&(ve=Math.atan2(L.x-at.x,L.z+.943-at.z),ge=-.105),(At==="served"||At==="placing")&&W){let lt=vt((E+(At==="served"?.46:0)-.16)/.67);ve=Rn.lerp(Math.sign(L.x)*.58,Math.sign(L.x)*.075,lt),ge=Rn.lerp(-.105,-.39,lt),lt===1&&(W=!1)}be+=(ve-be)*(Ze?1:1-Math.exp(-k*11)),ke+=(ge-ke)*(Ze?1:1-Math.exp(-k*11)),t.rotation.set(ke,be,0,"YXZ"),t.updateMatrixWorld(),Et(k),It();for(let lt of a.moving)lt.count=0;for(let lt of a.actors)lt(P/1e3);for(let lt of a.moving)lt.instanceMatrix.needsUpdate=!0,lt.instanceColor&&(lt.instanceColor.needsUpdate=!0);xi.render(n,t)}return{enter:kt,leave:Jt,draw:ht,tap:V,view:t,escape(){Z?X(!1):L?dt():Jt()}}}Pt("enter").onclick=()=>{es||(es=Mx()),(!On||Math.abs(jt-185.34)>1)&&(jt=185.34,rn=0),es.enter()};tn("outside",()=>Oe.leave());var bx={next:[[378,-190,12,103],[687,-440,10,51],[692,-501,12,52],[858,-653,6,76],[956,-629,6,-30],[1032,-648,4,-119]],details:[[514,-291,1.41,87],[583,-366,3.74,100],[743,-541,1.49,82],[836,-653,8.4,82],[864,-629,11,53],[865,-653,5,70],[951,-629,4.55,-31],[1099,-628,4,-166]],jump:[[404,-273,6,77],[686,-472,6,76],[850,-637,6,54],[1156,-612,5,-230]]},Kd="";for(let[n,t]of Object.entries(bx)){let e=Pt(n).onclick;Pt(n).onclick=()=>{if(Gt=null,Qn=null,on!==Bn||jt<330){e();return}let i=t.findIndex(([h])=>h>=jt-(On&&Kd===n?-.5:12));i<0&&(i=0);let[s,r,o,a]=t[i],l=on.getPointAt(s/Yn),c=on.getTangentAt(s/Yn);fn(),rn=$e=Me=0,jt=s,On=!0,Kd=n,kn=!0;let f=Math.atan2(l.x-r,l.z-a)-Math.atan2(-c.x,-c.z);be=ve=Math.atan2(Math.sin(f),Math.cos(f)),ke=ge=Math.atan2(o-1.64,Math.hypot(r-l.x,a-l.z))}}for(let n of["front","cafe","again","enter","day","next","details","jump"])tn(n,Pt(n).onclick);var be=0,ke=.135,wp="zyvy-minsk.v1",ya=Pt("book"),va=Pt("paper"),Dt={step:0,coins:12,bike:"town",era:2026,weather:"sun",flags:{},met:[],film:"",best:0},Of=!0;try{let n=JSON.parse(localStorage.getItem(wp));n&&n.flags&&Array.isArray(n.met)&&Number.isInteger(n.step)&&n.step>=0&&n.step<=10&&Object.assign(Dt,n)}catch{Of=!1}function Oi(){try{localStorage.setItem(wp,JSON.stringify(Dt))}catch{Of=!1}}var jd,Gt=null,Qn=null,Rc=null,kf=!1,Ce=n=>Dt.flags[n]===!0;function Sa(n,t){return Ce(n)?!1:(Dt.flags[n]=!0,Dt.coins+=t,Oi(),!0)}function Pn(n){clearTimeout(jd),Pt("toast").hidden=!1,Pt("toast").textContent=n,jd=setTimeout(()=>Pt("toast").hidden=!0,3e3)}function li(n){ya.close(),n&&Pn(n)}function Es(n,t=0){return Dt.step!==n?!1:(Dt.step++,Dt.coins+=t,Oi(),!0)}var Sx=["\u0417\u0433\u0443\u0431\u043B\u0435\u043D\u044B \u0444\u043E\u0442\u0430\u0437\u0434\u044B\u043C\u0430\u043A","\u0421\u0432\u044F\u0442\u043B\u043E \u045E \u0430\u043A\u043D\u0435","\u041B\u0456\u0441\u0442 \u0437 \u0431\u0443\u0434\u0443\u0447\u044B\u043D\u0456"],Ep=["\u0412\u0441\u0442\u0440\u0435\u0442\u0438\u0442\u044C \u0410\u043D\u043D\u0443 \u0432 Le Gosse","\u0420\u0430\u0441\u0441\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u0440\u043E\u0445\u043E\u0436\u0435\u0433\u043E","\u0421\u043D\u044F\u0442\u044C \u0434\u043E\u043C \u0441 \u0431\u0430\u043B\u043A\u043E\u043D\u043E\u043C","\u041E\u0442\u0434\u0430\u0442\u044C \u0444\u043E\u0442\u043E \u0410\u043D\u043D\u0435","\u0417\u0430\u0436\u0435\u0447\u044C \u0441\u0432\u0435\u0447\u0443 \u0432 \u043A\u043E\u0441\u0442\u0451\u043B\u0435","\u041D\u0430\u0439\u0442\u0438 \u0441\u0432\u0435\u0442 \u043D\u0430 \u043A\u0430\u0440\u0442\u0438\u043D\u0435","\u041E\u0442\u043D\u0435\u0441\u0442\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0443 \u0432 \u0413\u0423\u041C","\u0412\u0437\u044F\u0442\u044C \u043F\u0438\u0441\u044C\u043C\u043E \u0432 \xAB\u0415\u0432\u0440\u043E\u043F\u0435\xBB","\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u041C\u0438\u043D\u0441\u043A 2050","\u0414\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u0438\u0441\u044C\u043C\u043E \u0410\u043D\u043D\u0435","\u0418\u0441\u0442\u043E\u0440\u0438\u0438 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u044B"],Tx=["\u0412 \u043A\u0430\u0444\u0435 \u043D\u0430 \u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u043E\u0439 \u0410\u043D\u043D\u0430 \u0438\u0449\u0435\u0442 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430 \u0441 \u0444\u043E\u0442\u043E\u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043E\u043C. \u0417\u0430\u0439\u0434\u0438 \u0432 \u0437\u0430\u043B \u0438 \u043D\u0430\u0436\u043C\u0438 \xAB\u0413\u0430\u043D\u043D\u0430\xBB.","\u0412\u044B\u0439\u0434\u0438 \u0438\u0437 \u043A\u0430\u0444\u0435 \u0438 \u043D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430 \u0438\u043B\u0438 \xAB\u041F\u043E\u0433\u043E\u0432\u043E\u0440\u0438\u0442\u044C\xBB. \u0421\u043F\u0440\u043E\u0441\u0438 \u043F\u043E-\u0431\u0435\u043B\u043E\u0440\u0443\u0441\u0441\u043A\u0438, \u0433\u0434\u0435 \u044D\u0442\u043E\u0442 \u0434\u043E\u043C.","\u0423 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430 \u0441 \u041B\u0435\u043D\u0438\u043D\u0430 \u043D\u0430 \u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430 \u043D\u0430\u0439\u0434\u0438 \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u0434\u043E\u043C \u0441 \u0442\u0435\u0440\u0440\u0430\u0441\u043E\u0439 \u0438 \u043A\u0440\u0430\u0441\u043D\u043E\u0439 \u0432\u044B\u0432\u0435\u0441\u043A\u043E\u0439. \u041F\u043E\u0432\u0435\u0440\u043D\u0438 \u043A\u0430\u043C\u0435\u0440\u0443 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0438 \u043D\u0430\u0436\u043C\u0438 \xAB\u0421\u043D\u044F\u0442\u044C\xBB.","\u0410\u043D\u043D\u0430 \u0436\u0434\u0451\u0442 \u0432 \u043A\u0430\u0444\u0435. \u041F\u043E\u043A\u0430\u0436\u0438 \u0435\u0439 \u0441\u043D\u0438\u043C\u043E\u043A, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0441\u0442\u0430\u0440\u044B\u0439 \u0444\u043E\u0442\u043E\u0430\u043F\u043F\u0430\u0440\u0430\u0442.","\u0417\u0430\u0439\u0434\u0438 \u0432 \u043A\u043E\u0441\u0442\u0451\u043B \u0438 \u043D\u0430\u0436\u043C\u0438 \xAB\u0421\u0432\u0435\u0447\u0430\xBB. \u0423 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u043D\u0438\u043A\u0430 \u043E\u0441\u0442\u0430\u0432\u0438\u043B\u0438 \u0437\u0430\u043F\u0438\u0441\u043A\u0443.","\u041D\u0430 \u0432\u0438\u0440\u0442\u0443\u0430\u043B\u044C\u043D\u043E\u0439 \u0432\u044B\u0441\u0442\u0430\u0432\u043A\u0435 \u0432\u044B\u0431\u0435\u0440\u0438 \u0440\u0430\u0431\u043E\u0442\u0443 \u0441 \u043E\u043A\u043D\u043E\u043C, \u043A\u043E\u0442\u043E\u0440\u043E\u0435 \u0441\u0432\u0435\u0442\u0438\u0442\u0441\u044F \u0432 \u0441\u0443\u043C\u0435\u0440\u043A\u0430\u0445.","\u041F\u0435\u0440\u0435\u0434\u0430\u0439 \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0443 \u0432 \u0413\u0423\u041C\u0435. \u041F\u0440\u043E\u0434\u0430\u0432\u0449\u0438\u0446\u0430 \u0437\u043D\u0430\u0435\u0442, \u043A\u043E\u043C\u0443 \u043F\u0440\u0438\u043D\u0430\u0434\u043B\u0435\u0436\u0438\u0442 \u043A\u043E\u043D\u0432\u0435\u0440\u0442.","\u0417\u0430\u0433\u043B\u044F\u043D\u0438 \u0432 \u0433\u043E\u0441\u0442\u0438\u043D\u0438\u0446\u0443 \xAB\u0415\u0432\u0440\u043E\u043F\u0430\xBB \u0438 \u043F\u043E\u043F\u0440\u043E\u0441\u0438 \u043F\u0438\u0441\u044C\u043C\u043E \u043D\u0430 \u0441\u0442\u043E\u0439\u043A\u0435.","\u041E\u0442\u043A\u0440\u043E\u0439 \xAB\u0412\u0440\u0435\u043C\u044F\xBB, \u0432\u044B\u0431\u0435\u0440\u0438 2050 \u0438 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0438 \u043D\u0430 \u0433\u043E\u0440\u043E\u0434 \u0443 \u0433\u043E\u0441\u0442\u0438\u043D\u0438\u0446\u044B.","\u0412\u0435\u0440\u043D\u0438\u0441\u044C \u0432 \u043A\u0430\u0444\u0435 \u0438 \u043E\u0442\u0434\u0430\u0439 \u0410\u043D\u043D\u0435 \u043F\u0438\u0441\u044C\u043C\u043E \u043E\u0442 \u0432\u043D\u0443\u0447\u043A\u0438.","\u0412 \u0430\u043B\u044C\u0431\u043E\u043C\u0435 \u043E\u0441\u0442\u0430\u043B\u0441\u044F \u0442\u0432\u043E\u0439 \u0441\u043D\u0438\u043C\u043E\u043A. \u0422\u0435\u043F\u0435\u0440\u044C \u043C\u043E\u0436\u043D\u043E \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C \u0432 \u0442\u0430\u043A\u0441\u0438, \u043C\u0435\u043D\u044F\u0442\u044C \u043F\u043E\u0433\u043E\u0434\u0443, \u0443\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0442\u044C \u0437\u0430\u0435\u0437\u0434\u044B \u0438 \u0437\u043D\u0430\u043A\u043E\u043C\u0438\u0442\u044C\u0441\u044F \u0441 \u0433\u043E\u0440\u043E\u0436\u0430\u043D\u0430\u043C\u0438."],bf=()=>Dt.step<4?0:Dt.step<7?1:2;function wx(){Pt("toast").hidden=!0,fn(),Me=$e=0,Gt&&(Gt.speed=0),ya.open||ya.showModal()}function ee(n,t,e,i="",s=!1,r=va){let o=document.createElement("button");if(o.id=n,o.textContent=t,i){let a=document.createElement("span");a.className="tag",a.textContent=i,o.prepend(a)}return s&&(o.className="hot"),o.onclick=e,r.append(o),o}function Se(n,t,e=""){let i=document.createElement(n);return i.className=e,i.textContent=t,va.append(i),i}function Zn(n,t,e){wx(),va.replaceChildren(),Pt("tabs").replaceChildren(),Pt("cash").textContent=Dt.coins+" \u043C\u0430\u043D\u0435\u0442";for(let[i,s,r]of[[0,"\u0413\u043E\u0440\u043E\u0434",zf],[1,"\u0418\u0441\u0442\u043E\u0440\u0438\u0438",Fi],[2,"\u041F\u043E\u0435\u0437\u0434\u043A\u0438",Bx],[3,"\u041C\u043E\u0438 \u0432\u0435\u0449\u0438",Ip]]){let o=ee("tab"+i,s,r,"",!1,Pt("tabs"));i===n&&(o.className="sel")}Se("small",t),Se("h2",e),ya.scrollTop=0}function lr(){return Se("div","","pair")}function ro(n){n&&n.startsWith("data:image/jpeg;base64,")&&(Se("img","").src=n)}function In(n,t,e,i){if(li(),_p(!0,n),t===void 0)return;let s=on.getPointAt(n/Yn),r=on.getTangentAt(n/Yn),o=Math.atan2(s.x-t,s.z-i)-Math.atan2(-r.x,-r.z);ve=be=Math.atan2(Math.sin(o),Math.cos(o)),ge=ke=Math.atan2(e-1.64,Math.hypot(t-s.x,i-s.z)),On=!0}function yc(){In(185),Pt("enter").click()}function Ap(){In(303),Pt("portal").click()}function Fi(){let n=Dt.step;Zn(1,n===10?"\u0424\u0438\u043D\u0430\u043B \xB7 3 \u0438\u0437 3":"\u0418\u0441\u0442\u043E\u0440\u0438\u044F 0"+(bf()+1)+" / 03",n===10?"\u0414\u0437\u044F\u043A\u0443\u0439, \u041C\u0456\u043D\u0441\u043A!":Sx[bf()]),n<=2&&Bc(0,!0),(n===3||n===10)&&ro(Dt.film),Se("b",Ep[n]),Se("p",Tx[n]),ee("goal",...[["\u0412\u043E\u0439\u0442\u0438 \u0432 Le Gosse",yc],["\u041D\u0430\u0439\u0442\u0438 \u0441\u043E\u0431\u0435\u0441\u0435\u0434\u043D\u0438\u043A\u0430",()=>{Sf(30)?cr(Sf(30)):(In(100),Pn("\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043F\u0440\u043E\u0445\u043E\u0436\u0435\u0433\u043E"))}],["\u041A \u0434\u043E\u043C\u0443 \u0421\u0432\u0435\u043D\u0446\u0438\u0446\u043A\u043E\u0433\u043E",()=>{Dt.era=2026,Lc(),In(847,-653,8,76),Pn("\u041D\u0430\u0432\u0435\u0434\u0438 \u043D\u0430 \u0442\u0435\u0440\u0440\u0430\u0441\u0443 \u0441 \u0432\u044B\u0432\u0435\u0441\u043A\u043E\u0439 \u041C\u0422\u0421")}],["\u0412 \u043A\u0430\u0444\u0435 \u043A \u0410\u043D\u043D\u0435",yc],["\u0412\u043E\u0439\u0442\u0438 \u0432 \u043A\u043E\u0441\u0442\u0451\u043B",Ap],["\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432\u044B\u0441\u0442\u0430\u0432\u043A\u0443",()=>Ma(0)],["\u0412 \u0413\u0423\u041C",kc],["\u041A \u0441\u0442\u043E\u0439\u043A\u0435 \u043E\u0442\u0435\u043B\u044F",Gf],["\u0412\u0440\u0435\u043C\u044F \u0438 \u043F\u043E\u0433\u043E\u0434\u0430",Np],["\u041A \u0410\u043D\u043D\u0435",yc],["\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0430\u043B\u044C\u0431\u043E\u043C",Ip]][n],"\u2192",!0),(n===2||Ce("camera"))&&ee("take","\u0421\u043D\u044F\u0442\u044C \u0441 \u044D\u0442\u043E\u0433\u043E \u043C\u0435\u0441\u0442\u0430",Pc),ee("homeCity","\u041A \u0441\u043F\u0438\u0441\u043A\u0443 \u043C\u0435\u0441\u0442",zf)}function Pc(){if(Oe){li("\u0421\u043D\u0438\u043C\u0430\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u043D\u0430 \u0443\u043B\u0438\u0446\u0435");return}let n=te.position,t=new z(-653,8,76).sub(n);if(Dt.step===2&&(n.distanceTo(new z(-636,1.64,77))>31||te.getWorldDirection(new z).dot(t.normalize())<.928)){li("\u0412\u0441\u0442\u0430\u043D\u044C \u0443 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430 \u0438 \u043D\u0430\u0432\u0435\u0434\u0438 \u0446\u0435\u043D\u0442\u0440 \u043D\u0430 \u0431\u0430\u043B\u043A\u043E\u043D\u044B");return}Dt.step!==2&&!Ce("camera")||(li(),kf=!0)}function Ex(){kf=!1;let n=document.createElement("canvas");n.width=Math.round(640*Math.min(1,te.aspect)),n.height=Math.round(640*Math.min(1,1/te.aspect));let t=n.getContext("2d");t.filter=ns.style.filter||"none",t.drawImage(ns,0,0,n.width,n.height);let e=n.toDataURL("image/jpeg",.86);if(Ce("camera")&&Tn&&Math.abs(jt-514)<22&&new z(-291,1.5,87).sub(te.position).normalize().dot(te.getWorldDirection(new z))>.91&&!Ce("commission")){Dt.fountain=e,Sa("commission",8),Pn("\u0424\u043E\u0442\u043E\u0441\u0442\u0443\u0434\u0438\u044F \xB7 +8 \u043C\u043E\u043D\u0435\u0442");return}Dt.step===2?(Dt.film=e,Es(2),Pn("\u041A\u0430\u0434\u0440 \u0433\u043E\u0442\u043E\u0432! \u041E\u0442\u043D\u0435\u0441\u0438 \u0435\u0433\u043E \u0410\u043D\u043D\u0435")):(Dt.last=e,Oi(),Pn("\u0421\u043D\u0438\u043C\u043E\u043A \u0432 \u0440\u0430\u0437\u0434\u0435\u043B\u0435 \xAB\u041C\u043E\u0438 \u0432\u0435\u0449\u0438\xBB"))}function zf(){Zn(0,"\u041C\u0456\u043D\u0441\u043A  /  "+Dt.era,"\u041A\u0443\u0434\u0430 \u0437\u0430\u0433\u043B\u044F\u043D\u0435\u043C?"),ee("weather","\u0412\u0440\u0435\u043C\u044F \u0438 \u043F\u043E\u0433\u043E\u0434\u0430",Np,Dp[Dt.weather],!0);let n=lr();ee("le","Le Gosse",yc,"",!1,n),ee("churchGo","\u041A\u043E\u0441\u0442\u0451\u043B",Ap,"",!1,n);let t=lr();ee("museum","\u0412\u044B\u0441\u0442\u0430\u0432\u043A\u0430",()=>Ma(0),"",!1,t),ee("hotel","\u0415\u0432\u0440\u043E\u043F\u0430",Gf,"",!1,t);let e=lr();ee("store","\u0413\u0423\u041C",kc,"",!1,e),ee("flat","\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430",Vf,"",!1,e),ee("studio","\u0424\u043E\u0442\u043E\u0441\u0442\u0443\u0434\u0438\u044F",Pp,"\u0417\u0430\u043A\u0430\u0437 \u0434\u043D\u044F"),ee("friends","\u0412\u0441\u0442\u0440\u0435\u0447\u0430 \u0441 \u0434\u0440\u0443\u0433\u043E\u043C",Yf);let i=lr();for(let[s,r]of[["details","\u0414\u0435\u0442\u0430\u043B\u0438"],["next","\u0414\u043E\u043C\u0430"],["jump","\u0423\u0433\u043E\u043B"]])ee("goto"+s,r,()=>{li(),Pt(s).click()},"",!1,i);ee("newRide","\u0421\u043D\u043E\u0432\u0430 \u043A \u043D\u0430\u0447\u0430\u043B\u0443",()=>In(0),"\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F"),Se("p","\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043F\u0440\u043E\u0445\u043E\u0436\u0435\u0433\u043E \u0434\u043B\u044F \u0440\u0430\u0437\u0433\u043E\u0432\u043E\u0440\u0430. \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u0443\u043B\u0438\u0446\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F. \u041A\u0430\u0441\u0430\u043D\u0438\u0435 \u043F\u0443\u0441\u0442\u043E\u0433\u043E \u043C\u0435\u0441\u0442\u0430 \u0441\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441.","caption")}var Qd=["\u0410\u043B\u0435\u0441\u044C","\u0406\u0440\u044B\u043D\u0430","\u041F\u0430\u0432\u0435\u043B","\u041D\u0430\u0441\u0442\u0430","\u042F\u043D","\u0412\u043E\u043B\u044C\u0433\u0430","\u041C\u0456\u043A\u043E\u043B\u0430","\u0414\u0430\u0440\u2019\u044F","\u0410\u0440\u0446\u0451\u043C","\u0421\u043E\u0444\u2019\u044F","\u0421\u044F\u0440\u0433\u0435\u0439","\u0412\u0435\u0440\u0430","\u0410\u043D\u0442\u043E\u043D","\u042F\u043D\u0430","\u041C\u0456\u0445\u0430\u0441\u044C","\u041B\u0456\u0437\u0430"],tp=[["\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444","\u042F \u043F\u0430\u043B\u044E\u044E \u043D\u0430 \u0441\u0432\u044F\u0442\u043B\u043E. \u0411\u0430\u0447\u044B\u0448 \u0446\u0435\u043D\u044C \u043F\u0430\u0434 \u0431\u0430\u043B\u043A\u043E\u043D\u0430\u043C?","\u041B\u044E\u0431\u043B\u044E \u0437\u0434\u044B\u043C\u0430\u0446\u044C \u0433\u043E\u0440\u0430\u0434 \u043F\u0430\u0441\u043B\u044F \u0434\u0430\u0436\u0434\u0436\u0443. \u0423 \u043A\u043E\u0436\u043D\u0430\u0439 \u043B\u0443\u0436\u044B\u043D\u0435 \u2014 \u044F\u0448\u0447\u044D \u0430\u0434\u0437\u0456\u043D \u041C\u0456\u043D\u0441\u043A."],["\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u043E\u0440","\u041F\u0440\u044B\u0432\u0456\u0442\u0430\u043D\u043D\u0435! \u041F\u0430\u0433\u043B\u044F\u0434\u0437\u0456, \u044F\u043A \u0441\u043E\u043D\u0446\u0430 \u043A\u043B\u0430\u0434\u0437\u0435\u0446\u0446\u0430 \u043D\u0430 \u043A\u0430\u0440\u043D\u0456\u0437.","\u041A\u0430\u043B\u0456 \u0437\u0430\u0432\u044F\u0434\u0437\u0435\u0448 \u0437\u0432\u044B\u0447\u043A\u0443 \u0433\u043B\u044F\u0434\u0437\u0435\u0446\u044C \u0443\u0433\u043E\u0440\u0443, \u0437\u0430\u045E\u0441\u0451\u0434\u044B \u0431\u0443\u0434\u0437\u0435\u0448 \u0437\u043D\u0430\u0445\u043E\u0434\u0437\u0456\u0446\u044C \u043D\u0435\u0448\u0442\u0430 \u043D\u043E\u0432\u0430\u0435."],["\u041A\u0443\u0440\u044C\u0435\u0440","\u0412\u0456\u0442\u0430\u044E! \u0423 \u043C\u044F\u043D\u0435 \u044F\u0448\u0447\u044D \u0442\u0440\u044B \u043B\u0456\u0441\u0442\u044B, \u0430 \u044F \u045E\u0436\u043E \u0441\u0442\u0430\u043C\u0456\u045E\u0441\u044F.","\u0410\u0434\u043D\u043E\u0439\u0447\u044B \u044F \u0446\u044D\u043B\u044B \u0434\u0437\u0435\u043D\u044C \u0448\u0443\u043A\u0430\u045E \u0430\u0434\u0440\u0430\u0441. \u0410\u043A\u0430\u0437\u0430\u043B\u0430\u0441\u044F, \u043B\u0456\u0441\u0442 \u0431\u044B\u045E \u0434\u043B\u044F \u043C\u044F\u043D\u0435!"],["\u0425\u0443\u0434\u043E\u0436\u043D\u0438\u0446\u0430","\u041C\u0430\u043B\u044E\u044E \u0441\u0442\u0430\u0440\u044B \u0433\u043E\u0440\u0430\u0434. \u0425\u043E\u0447\u0430\u0448 \u043F\u0430\u0433\u043B\u044F\u0434\u0437\u0435\u0446\u044C?","\u041C\u043D\u0435 \u043F\u0430\u0434\u0430\u0431\u0430\u0435\u0446\u0446\u0430 \u0431\u0443\u043B\u044C\u0432\u0430\u0440 \u043D\u0430 \u041B\u0435\u043D\u0456\u043D\u0430. \u0422\u0430\u043C \u043D\u0430\u0432\u0430\u0442 \u0443\u0437\u0456\u043C\u043A\u0443 \u0448\u043C\u0430\u0442 \u043A\u043E\u043B\u0435\u0440\u0430\u045E."],["\u041C\u0443\u0437\u044B\u043A\u0430\u043D\u0442","\u0412\u0456\u0442\u0430\u044E! \u0422\u044B \u0447\u0443\u0435\u0448, \u044F\u043A \u0433\u0443\u0447\u044B\u0446\u044C \u0431\u0440\u0443\u043A \u043F\u0430\u0434 \u043A\u043E\u043B\u0430\u043C\u0456?","\u042F \u0437\u0430\u043F\u0456\u0441\u0432\u0430\u044E \u0433\u0443\u043A\u0456 \u0433\u043E\u0440\u0430\u0434\u0430. \u0414\u043E\u0436\u0434\u0436 \u043D\u0430 \u0434\u0430\u0445\u0443 \u2014 \u043C\u043E\u0439 \u043B\u044E\u0431\u0456\u043C\u044B \u0431\u0430\u0440\u0430\u0431\u0430\u043D."],["\u0411\u0430\u0440\u0438\u0441\u0442\u0430","\u0414\u043E\u0431\u0440\u044B \u0434\u0437\u0435\u043D\u044C! \u041A\u0430\u0432\u044B \u0445\u043E\u0447\u0430\u0448?","\u041C\u0430\u044F \u0431\u0430\u0431\u0443\u043B\u044F \u0437\u0430\u045E\u0441\u0451\u0434\u044B \u0434\u0430\u0434\u0430\u0432\u0430\u043B\u0430 \u045E \u043A\u0430\u0432\u0443 \u0434\u0440\u043E\u0431\u043A\u0443 \u043A\u0430\u0440\u044B\u0446\u044B. \u042F \u0442\u0430\u043A\u0441\u0430\u043C\u0430 \u0442\u0430\u043A \u0440\u0430\u0431\u043B\u044E."],["\u041F\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u0438\u043A","\u041F\u0440\u044B\u0432\u0456\u0442\u0430\u043D\u043D\u0435! \u0414\u0430\u045E\u043D\u043E \u0442\u044B \u045E \u041C\u0456\u043D\u0441\u043A\u0443?","\u041A\u043E\u0436\u043D\u044B \u0440\u0430\u0437, \u043A\u0430\u043B\u0456 \u0432\u044F\u0440\u0442\u0430\u044E\u0441\u044F, \u0456\u0434\u0443 \u043F\u0435\u0448\u0448\u0443 \u0434\u0430 \u043F\u043B\u043E\u0448\u0447\u044B \u0421\u0432\u0430\u0431\u043E\u0434\u044B."],["\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430\u0440\u044C","\u0412\u0456\u0442\u0430\u044E! \u0428\u0443\u043A\u0430\u044E \u0446\u0456\u0445\u0430\u0435 \u043C\u0435\u0441\u0446\u0430, \u043A\u0430\u0431 \u043F\u0430\u0447\u044B\u0442\u0430\u0446\u044C.","\u0423 \u0441\u0442\u0430\u0440\u043E\u0439 \u043A\u043D\u0456\u0437\u0435 \u044F \u0437\u043D\u0430\u0439\u0448\u043B\u0430 \u043B\u0456\u0441\u0442 \u0430\u0434 \u0434\u0437\u044F\u045E\u0447\u044B\u043D\u043A\u0456, \u044F\u043A\u0430\u044F \u043C\u0430\u0440\u044B\u043B\u0430 \u045E\u0431\u0430\u0447\u044B\u0446\u044C \u0431\u0443\u0434\u0443\u0447\u044B\u043D\u044E."]],Ax=["\u041B\u0430\u0432\u0443 \u0448\u0443\u043A\u0430\u0439 \u0443 \u0446\u0435\u043D\u0456.","\u0421\u0451\u043D\u043D\u044F \u0446\u0443\u0434\u043E\u045E\u043D\u044B \u0434\u0437\u0435\u043D\u044C \u0434\u043B\u044F \u0448\u043F\u0430\u0446\u044B\u0440\u0443!","\u0422\u044B \u045E\u0436\u043E \u0431\u044B\u045E \u0443 \u043A\u0430\u0432\u044F\u0440\u043D\u0456?","\u0421\u043F\u044B\u043D\u0456\u0441\u044F \u043A\u0430\u043B\u044F \u0444\u0430\u043D\u0442\u0430\u043D\u0430.","\u041C\u043D\u0435 \u043F\u0430\u0440\u0430 \u0431\u0435\u0433\u0447\u044B.","\u041F\u0435\u0440\u0430\u0434\u0430\u0432\u0430\u0439 \u043F\u0440\u044B\u0432\u0456\u0442\u0430\u043D\u043D\u0435 \u0413\u0430\u043D\u043D\u0435!"];function Sf(n){let t=null,e=n;for(let i of Pf){if(!!i.room!=!!Oe)continue;let s=i.pos.distanceTo((Oe?es.view:te).position);s<e&&(t=i,e=s)}return t}function ep(n,t,e){if(Oe&&!Pt("card").hidden)return!1;let i=1,s=null;for(let r of Pf){if(!!Oe!=!!r.room)continue;let o=r.pos.distanceTo(e.position);if(o>27)continue;let a=r.pos.clone();if(a.y+=r.mode==="sit"||r.mode==="bench"?.79:1,a.project(e),a.z>1||a.z<0)continue;let l=innerHeight/(Math.max(1,o)*Math.tan(e.fov*Math.PI/360)*2)*e.zoom,c=Math.hypot((n-(a.x+1)*innerWidth/2)/Math.max(16,l*.39),(t-(1-a.y)*innerHeight/2)/Math.max(22,l*.87));c<i&&(i=c,s=r)}return s?.room&&s.id===20?Rp():s&&cr(s),!!s}function Cp(n){let t=window.speechSynthesis?.getVoices().find(e=>e.localService&&/^be(-|$)/i.test(e.lang));t&&ee("listen","\u041F\u0440\u0430\u0441\u043B\u0443\u0445\u0430\u0446\u044C",()=>{let e=new SpeechSynthesisUtterance(n);e.voice=t,e.lang=t.lang,speechSynthesis.speak(e)})}function cr(n,t){if(!n)return;if(!Oe){let u=te.position.x-n.pos.x,d=te.position.z-n.pos.z,m=Math.atan2(u,d)-(Gt?Gt.angle:te.rotation.y-be);ve=be=Math.atan2(Math.sin(m),Math.cos(m)),ge=ke=-.052}let e=n.id+(n.room?200:0),i=n.mode==="server"?"\u042F\u0433\u043E\u0440":Qd[e%Qd.length],[s,r,o]=n.mode==="server"?["\u041E\u0444\u0438\u0446\u0438\u0430\u043D\u0442","\u0412\u0456\u0442\u0430\u044E! \u0428\u0442\u043E \u0431\u0443\u0434\u0437\u0435\u0448 \u043F\u0456\u0446\u044C?","\u0423 \u043D\u0430\u0441 \u0451\u0441\u0446\u044C \u043A\u0430\u0432\u0430, \u0433\u0430\u0440\u0431\u0430\u0442\u0430 \u0456 \u043B\u0456\u043C\u0430\u043D\u0430\u0434."]:tp[(e+2*Math.floor(e/16))%tp.length],a=Dt.met.includes(e);a||(Dt.met.push(e),Oi()),Zn(-1,"\u0420\u0430\u0437\u043C\u043E\u0432\u0430  /  "+s,i);let l=t||(a?"\u0417\u043D\u043E\u045E \u0431\u0430\u0447\u044B\u043C\u0441\u044F! \u042F\u043A \u0441\u043F\u0440\u0430\u0432\u044B?":r);Se("blockquote",l),Cp(l);function c(){Es(1),cr(n,"\u041D\u0430 \u0437\u0434\u044B\u043C\u043A\u0443 \u0434\u043E\u043C \u0421\u0432\u044F\u043D\u0446\u0456\u0446\u043A\u0456\u0445! \u041D\u0430 \u0440\u0430\u0433\u0443 \u041B\u0435\u043D\u0456\u043D\u0430 \u0456 \u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430. \u041F\u0430\u0437\u043D\u0430\u0435\u0448 \u044F\u0433\u043E \u043F\u0430 \u0442\u044D\u0440\u0430\u0441\u0435 \u0456 \u0447\u044B\u0440\u0432\u043E\u043D\u0430\u0439 \u0448\u044B\u043B\u044C\u0434\u0437\u0435.")}Dt.step===1&&ee("ask","\u0414\u0437\u0435 \u0433\u044D\u0442\u044B \u0434\u043E\u043C?",c,"\u0424\u043E\u0442\u043E",!0),Dt.step===2&&ee("hint","\u041F\u0430\u043A\u0430\u0436\u044B \u043D\u0430 \u043C\u0430\u043F\u0435",Fi,"\u2192",!0),ee("who","\u0420\u0430\u0441\u043A\u0430\u0436\u044B \u043F\u0440\u0430 \u0441\u044F\u0431\u0435",()=>cr(n,o)),ee("where","\u0428\u0442\u043E \u043F\u0430\u0440\u0430\u0456\u0448 \u043F\u0430\u0433\u043B\u044F\u0434\u0437\u0435\u0446\u044C?",()=>cr(n,Ax[e%6]+" "+["\u0417\u0430\u0437\u0456\u0440\u043D\u0456 \u045E \u0413\u0423\u041C.","\u0421\u0445\u0430\u0434\u0437\u0456 \u043D\u0430 \u0432\u044B\u0441\u0442\u0430\u0432\u0443.","\u041F\u0430\u0433\u043B\u044F\u0434\u0437\u0456 \u043D\u0430 \u0432\u0435\u0436\u044B \u043A\u0430\u0441\u0446\u0451\u043B\u0430.","\u0417\u0430\u0432\u0456\u0442\u0430\u0439 \u0443 \u0433\u0430\u0441\u0446\u0456\u043D\u0456\u0446\u0443 \xAB\u0415\u045E\u0440\u043E\u043F\u0430\xBB."][Math.floor(e/6)%4]));let f=Se("input","");f.placeholder="\u0421\u043F\u0440\u043E\u0441\u0438 \u043F\u0440\u043E \u0434\u043E\u043C, \u043A\u043E\u0444\u0435, \u043F\u043E\u0433\u043E\u0434\u0443\u2026",f.maxLength=120;function h(){let u=f.value.toLowerCase();if(/дом|здым|фот|будынак|балкон/.test(u))return c();cr(n,/кав|коф|гарбат|чай/.test(u)?"\u041D\u0430 \u0420\u044D\u0432\u0430\u043B\u044E\u0446\u044B\u0439\u043D\u0430\u0439 \u0451\u0441\u0446\u044C \u0443\u0442\u0443\u043B\u044C\u043D\u0430\u044F \u043A\u0430\u0432\u044F\u0440\u043D\u044F. \u0422\u0430\u043C \u0447\u0430\u0441\u0442\u0430 \u0441\u044F\u0434\u0437\u0456\u0446\u044C \u0413\u0430\u043D\u043D\u0430.":/надвор|погод|дожд|дождж|снег/.test(u)?["\u0425\u0430\u0439 \u0441\u0430\u0431\u0435 \u0456\u0434\u0437\u0435 \u0434\u043E\u0436\u0434\u0436, \u0443 \u043C\u044F\u043D\u0435 \u0451\u0441\u0446\u044C \u043F\u0430\u0440\u0430\u0441\u043E\u043D!","\u0421\u043D\u0435\u0433 \u043D\u0430\u0433\u0430\u0434\u0432\u0430\u0435 \u043C\u043D\u0435 \u0434\u0437\u044F\u0446\u0456\u043D\u0441\u0442\u0432\u0430.","\u042F\u043A \u043F\u0440\u044B\u0433\u043E\u0436\u0430 \u0441\u0432\u0435\u0446\u0456\u0446\u044C \u0441\u043E\u043D\u0446\u0430!"][Dt.weather==="rain"?0:Dt.weather==="snow"?1:2]:/імя|зовут|кто|хто|сябе/.test(u)?"\u041C\u044F\u043D\u0435 \u0437\u0430\u0432\u0443\u0446\u044C "+i+". "+o:/віт|прив|дравст|добры/.test(u)?r:"\u041D\u0435 \u0432\u0435\u0434\u0430\u044E, \u044F\u043A \u0430\u0434\u043A\u0430\u0437\u0430\u0446\u044C. \u0421\u043F\u044B\u0442\u0430\u0439 \u043F\u0440\u0430 \u0434\u043E\u043C \u043D\u0430 \u0437\u0434\u044B\u043C\u043A\u0443, \u043A\u0430\u0432\u0443 \u0446\u0456 \u043D\u0430\u0434\u0432\u043E\u0440\u2019\u0435.")}f.onkeydown=u=>{u.key==="Enter"&&h()},ee("say","\u0421\u043F\u044B\u0442\u0430\u0446\u044C",h,"\u21B5"),ee("bye","\u0414\u0430 \u0441\u0443\u0441\u0442\u0440\u044D\u0447\u044B!",()=>li()),Se("p","\u0421\u0446\u0435\u043D\u0430\u0440\u043D\u044B\u0439 \u0434\u0438\u0430\u043B\u043E\u0433. \u041C\u043E\u0436\u043D\u043E \u0441\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u043E-\u0440\u0443\u0441\u0441\u043A\u0438 \u0438\u043B\u0438 \u043F\u043E-\u0431\u0435\u043B\u043E\u0440\u0443\u0441\u0441\u043A\u0438.","caption")}function Rp(){let n=Dt.step;Zn(1,"Le Gosse  /  \u0420\u0430\u0437\u043C\u043E\u0432\u0430","\u0413\u0430\u043D\u043D\u0430");let t=n===0?"\u0412\u043E\u0441\u044C \u0442\u0443\u0442 \u043C\u044B \u0437 \u043C\u0443\u0436\u0430\u043C \u043F\u0430\u0437\u043D\u0430\u0451\u043C\u0456\u043B\u0456\u0441\u044F. \u041F\u0430\u043C\u044F\u0442\u0430\u044E \u0431\u0430\u043B\u043A\u043E\u043D \u043D\u0430\u0434 \u0443\u0432\u0430\u0445\u043E\u0434\u0430\u043C\u2026 \u0414\u0430\u043F\u0430\u043C\u043E\u0436\u0430\u0448 \u0437\u043D\u0430\u0439\u0441\u0446\u0456 \u0433\u044D\u0442\u044B \u0434\u043E\u043C?":n===3?"\u0413\u044D\u0442\u0430 \u0436 \u0451\u043D! \u0412\u043E\u0441\u044C \u043D\u0430 \u0433\u044D\u0442\u044B\u043C \u0440\u0430\u0433\u0443 \u043C\u044B \u0456 \u0441\u0443\u0441\u0442\u0440\u044D\u043B\u0456\u0441\u044F. \u0412\u0430\u0437\u044C\u043C\u0456 \u043C\u043E\u0439 \u0441\u0442\u0430\u0440\u044B \u0444\u043E\u0442\u0430\u0430\u043F\u0430\u0440\u0430\u0442. \u0410 \u045E \u043A\u0430\u0441\u0446\u0451\u043B\u0435 \u0446\u044F\u0431\u0435 \u0447\u0430\u043A\u0430\u0435 \u0437\u0430\u043F\u0456\u0441\u043A\u0430.":n===9?"\u041F\u043E\u0447\u044B\u0440\u043A \u043C\u0430\u0451\u0439 \u0443\u043D\u0443\u0447\u043A\u0456! \u042F\u043D\u0430 \u043F\u0456\u0448\u0430, \u0448\u0442\u043E \u0456 \u045E 2050 \u0433\u043E\u0434\u0437\u0435 \u043C\u044B \u045E\u0441\u0451 \u044F\u0448\u0447\u044D \u0441\u0443\u0441\u0442\u0440\u0430\u043A\u0430\u0435\u043C\u0441\u044F \u045E \u0433\u044D\u0442\u0430\u0439 \u043A\u0430\u0432\u044F\u0440\u043D\u0456. \u0414\u0437\u044F\u043A\u0443\u0439 \u0442\u0430\u0431\u0435!":"\u0414\u0437\u044F\u043A\u0443\u0439, \u0448\u0442\u043E \u0437\u0430\u0439\u0448\u043E\u045E! \u042F\u043A \u0442\u0432\u0430\u0435 \u043F\u043E\u0448\u0443\u043A\u0456?";Se("blockquote",t),Cp(t),n===0&&Bc(0,!0),n===3&&ro(Dt.film),[0,3,9].includes(n)?ee("accept",n===0?"\u0414\u0430\u043F\u0430\u043C\u0430\u0433\u0443!":n===3?"\u0410\u0434\u0434\u0430\u0446\u044C \u0437\u0434\u044B\u043C\u0430\u043A":"\u041F\u0435\u0440\u0430\u0434\u0430\u0446\u044C \u043B\u0456\u0441\u0442",()=>{n===3&&Sa("camera",0),Es(n,n===0?0:15),Oe.leave(),Fi()},n?"+15":"\u2192",!0):ee("review","\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0437\u0430\u0434\u0430\u043D\u0438\u0435",Fi)}function Cx(){Zn(1,"\u041F\u043B\u043E\u0448\u0447\u0430 \u0421\u0432\u0430\u0431\u043E\u0434\u044B, 9","\u0421\u0432\u0435\u0447\u0430 \u0443 \u0430\u043B\u0442\u0430\u0440\u044F"),Ce("candle")?Se("blockquote","\xAB\u0428\u0443\u043A\u0430\u0439 \u0430\u043A\u043D\u043E, \u0443 \u044F\u043A\u0456\u043C \u044F\u0448\u0447\u044D \u0433\u0430\u0440\u044B\u0446\u044C \u0441\u0432\u044F\u0442\u043B\u043E\xBB. \u041D\u0430 \u043E\u0431\u043E\u0440\u043E\u0442\u0435 \u043D\u0430\u0440\u0438\u0441\u043E\u0432\u0430\u043D\u0430 \u0440\u0430\u043C\u043A\u0430 \u043A\u0430\u0440\u0442\u0438\u043D\u044B."):Se("p","\u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u043D\u0430 \u043C\u0438\u043D\u0443\u0442\u0443 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C\u0441\u044F \u0438 \u0437\u0430\u0436\u0435\u0447\u044C \u0441\u0432\u0435\u0447\u0443."),ee("light",Ce("candle")?"\u041F\u0440\u043E\u0447\u0435\u0441\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u043A\u0443":"\u0417\u0430\u0436\u0435\u0447\u044C \u0441\u0432\u0435\u0447\u0443",()=>{Sa("candle",0);let n=Es(4);li(n?"\u0423 \u0441\u0432\u0435\u0447\u0438 \u0437\u0430\u043F\u0438\u0441\u043A\u0430 \xB7 \u0434\u0430\u043B\u044C\u0448\u0435 \u043D\u0430 \u0432\u044B\u0441\u0442\u0430\u0432\u043A\u0443":"\u0421\u0432\u0435\u0447\u0430 \u0437\u0430\u0436\u0436\u0435\u043D\u0430")},"",!0)}function Bc(n,t=!1){let i='<svg viewBox="0 0 360 164" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="164" fill="'+["#c5dcd9","#e4b891","#424669","#8fb8bb"][n]+'"/><circle cx="289" cy="42" r="24" fill="#fff0be"/><path fill="#637475" d="M0 95L60 75L84 88L149 66L257 86L360 73V164H0Z"/>';function s(r,o,a,l,c){i+='<rect x="'+r+'" y="'+o+'" width="'+a+'" height="'+l+'" fill="'+c+'"/>'}if(n===1||n===3){s(0,103,360,66,"#497480");for(let r=0;r<36;r++)s(r*103%354,104+r*11%59,9+r*13%58,2,r%4?"#92b1ab":"#f7c476");for(let r of[60,96,187])s(r,66,3,54,"#243948"),i+='<path fill="#fff2cf" d="M'+r+' 68l-22 42h22Z"/><path fill="#843a32" d="M'+(r-27)+' 115h42l-10 8h-23Z"/>'}else{for(let r=0;r<4;r++){let o=r*98-20,a=22+r*37%33;s(o,a,98,151-a,["#b96e51","#e7d6ae","#c19069","#e4be9f"][r]),s(o-2,a-4,102,7,"#513f37");for(let l=0;l<3;l++)for(let c=0;c<3;c++){let f=o+10+l*30,h=a+12+c*30;s(f-2,h-2,17,23,"#faf0c9"),s(f,h,13,19,n===2&&r===1&&c===1&&l===2?"#ffbd3f":"#344c59"),s(f+6,h,1,19,"#e3c9a3"),s(f,h+6,13,1,"#e3c9a3"),r===1&&l===2&&c===1&&(i+='<path d="M'+(f-6)+" "+(h+10)+'q11 5 25 0v11q-13 5-25 0Z" fill="#c7ba9a" stroke="#44372d"/>')}}s(0,149,360,15,"#977d65")}n===3&&(i+='<path fill="#c17857" d="M0 0H360V164H0Z M95 11V109H258V11Z" fill-rule="evenodd"/>',s(0,129,360,36,"#865844"),s(177,8,4,107,"#f7eaca"),Ce("rug")&&s(62,134,227,24,"#9b2939"),Ce("chair")&&(s(48,78,66,54,"#25605d"),s(39,107,83,29,"#33736b")),Ce("lamp")&&(s(292,68,4,66,"#3f362f"),i+='<path fill="#ffe793" d="M272 42h44l14 34h-72Z"/>')),i+="</svg>",va.insertAdjacentHTML("beforeend",i),t&&(va.lastElementChild.style.filter="sepia(.95) contrast(.85)")}function Ma(n){Zn(0,"\u0412\u044B\u0441\u0442\u0430\u0432\u043A\u0430  /  "+(n+1)+" \u0438\u0437 3",["\u0412\u0443\u043B\u0456\u0446\u0430","\u0412\u0435\u0442\u0440\u0430\u0437\u0456","\u0412\u044F\u0447\u044D\u0440\u043D\u0456 \u041C\u0456\u043D\u0441\u043A"][n]),Bc(n);let t=lr();ee("prevArt","\u2190 \u041D\u0430\u0437\u0430\u0434",()=>Ma((n+2)%3),"",!1,t),ee("nextArt","\u0414\u0430\u043B\u044C\u0448\u0435 \u2192",()=>Ma((n+1)%3),"",!1,t),Dt.step===5?(Se("p","\xAB\u0428\u0443\u043A\u0430\u0439 \u0430\u043A\u043D\u043E, \u0443 \u044F\u043A\u0456\u043C \u044F\u0448\u0447\u044D \u0433\u0430\u0440\u044B\u0446\u044C \u0441\u0432\u044F\u0442\u043B\u043E\xBB. \u0413\u0434\u0435 \u0441\u043F\u0440\u044F\u0442\u0430\u043D\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0430?"),ee("guess","\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u044D\u0442\u0443 \u043A\u0430\u0440\u0442\u0438\u043D\u0443",()=>{if(n!==2){Se("p","\u0417\u0434\u0435\u0441\u044C \u043D\u0435\u0442 \u0441\u0432\u0435\u0442\u044F\u0449\u0435\u0433\u043E\u0441\u044F \u043E\u043A\u043D\u0430. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0434\u0440\u0443\u0433\u0443\u044E.");return}Es(5),Fi()},"",!0)):Se("p","\u0422\u0440\u0438 \u0430\u0432\u0442\u043E\u0440\u0441\u043A\u0438\u0435 \u0438\u043B\u043B\u044E\u0441\u0442\u0440\u0430\u0446\u0438\u0438 \u0434\u043B\u044F \u0432\u0438\u0440\u0442\u0443\u0430\u043B\u044C\u043D\u043E\u0439 \u0432\u044B\u0441\u0442\u0430\u0432\u043A\u0438.","caption")}function Oc(n,t,e){if(!Ce(n)&&Dt.coins<t){Se("p","\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043C\u043E\u043D\u0435\u0442. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0437\u0430\u043A\u0430\u0437 \u0432 \u0442\u0430\u043A\u0441\u0438 \u0438\u043B\u0438 \u0444\u043E\u0442\u043E\u0441\u0442\u0443\u0434\u0438\u0438.");return}Sa(n,-t),e()}function kc(){Zn(0,"\u0413\u0423\u041C  /  \u0418\u0433\u0440\u043E\u0432\u044B\u0435 \u043C\u043E\u043D\u0435\u0442\u044B","\u0413\u0430\u043B\u043E\u045E\u043D\u044B \u045E\u043D\u0456\u0432\u0435\u0440\u0441\u0430\u043B\u044C\u043D\u044B"),Dt.step===6&&ee("deliver","\u041E\u0442\u0434\u0430\u0442\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0443",()=>{Es(6,12),Fi()},"+12",!0),Se("p","\xAB\u041F\u0440\u044B\u043C\u0435\u0440 \u043F\u043B\u0430\u0448\u0447! \u0423 \u0434\u0430\u0436\u0434\u0436\u043B\u0456\u0432\u044B \u0434\u0437\u0435\u043D\u044C \u0451\u043D \u0442\u0430\u0431\u0435 \u0441\u043F\u0430\u0442\u0440\u044D\u0431\u0456\u0446\u0446\u0430\xBB."),Ce("coat")&&Se("p",Dt.coat?"\u041F\u043B\u0430\u0449 \u043D\u0430\u0434\u0435\u0442. \u0420\u0443\u043A\u0430\u0432\u0430 \u0432\u0438\u0434\u043D\u044B \u043D\u0430 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434\u0435.":"\u041F\u043B\u0430\u0449 \u0432 \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u0435."),ee("coat",Ce("coat")?Dt.coat?"\u0421\u043D\u044F\u0442\u044C \u043F\u043B\u0430\u0449":"\u041D\u0430\u0434\u0435\u0442\u044C \u043F\u043B\u0430\u0449":"\u0411\u0438\u0440\u044E\u0437\u043E\u0432\u044B\u0439 \u043F\u043B\u0430\u0449",()=>Oc("coat",6,()=>{Dt.coat=!Dt.coat,Oi(),kc()}),Ce("coat")?"\u0412 \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u0435":"6 \u043C\u043E\u043D\u0435\u0442"),ee("seeGum","\u041A \u0432\u0438\u0442\u0440\u0438\u043D\u0430\u043C",()=>In(687,-440,10,51))}function Vf(){Zn(0,"\u0414\u043E\u043C  /  \u0418\u043D\u0442\u0435\u0440\u044C\u0435\u0440","\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u0443 \u0440\u0435\u043A\u0438"),Bc(3);for(let[n,t,e]of[["rug","\u041A\u043E\u0432\u0451\u0440",4],["chair","\u041A\u0440\u0435\u0441\u043B\u043E",8],["lamp","\u0422\u043E\u0440\u0448\u0435\u0440",6]])Ce(n)||ee(n,t,()=>Oc(n,e,Vf),e+" \u043C\u043E\u043D\u0435\u0442");Se("p","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u043F\u043E \u043C\u0435\u0440\u0435 \u043F\u043E\u043A\u0443\u043F\u043E\u043A. \u0412\u0441\u0435 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u044B \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u0443 \u0442\u0435\u0431\u044F.","caption")}function Gf(){Zn(0,"\u041B\u0435\u043D\u0456\u043D\u0430  /  \u0415\u045E\u0440\u043E\u043F\u0430","\u0413\u043E\u0441\u0442\u0438\u043D\u0438\u0446\u0430 \xAB\u0415\u0432\u0440\u043E\u043F\u0430\xBB"),Se("blockquote","\u0414\u043E\u0431\u0440\u044B \u0432\u0435\u0447\u0430\u0440! \u0417 \u0432\u0435\u0440\u0445\u043D\u044F\u0433\u0430 \u043F\u0430\u0432\u0435\u0440\u0445\u0430 \u0431\u0430\u0447\u043D\u044B \u045E\u0432\u0435\u0441\u044C \u0431\u0443\u043B\u044C\u0432\u0430\u0440."),Dt.step===7&&ee("letter","\u0417\u0430\u0431\u0440\u0430\u0442\u044C \u043F\u0438\u0441\u044C\u043C\u043E",()=>{Es(7),Fi()},"2050",!0),ee("rent",Ce("room")?"\u041F\u043E\u0434\u043E\u0439\u0442\u0438 \u043A \u043E\u043A\u043D\u0443":"\u0421\u043D\u044F\u0442\u044C \u043D\u043E\u043C\u0435\u0440 \u0441 \u0432\u0438\u0434\u043E\u043C",()=>Oc("room",4,()=>{In(430),Gt={kind:"window",p:new z(-206,0,98),eye:17,angle:1.06},ge=ke=-.31,Pn("\u0414\u043B\u044F \u0432\u044B\u0445\u043E\u0434\u0430 \u043D\u0430\u0436\u043C\u0438 \xAB\u041D\u0430 \u0443\u043B\u0438\u0446\u0443\xBB")}),Ce("room")?"\u041A\u043B\u044E\u0447 \u2116 7":"4 \u043C\u043E\u043D\u0435\u0442\u044B"),ee("seeHotel","\u041A \u0444\u0430\u0441\u0430\u0434\u0443",()=>In(375,-191,13,103))}function Pp(){Zn(0,"\u0424\u043E\u0442\u043E\u0430\u0442\u0435\u043B\u044C\u0435  /  01","\u0412\u0435\u0447\u0435\u0440\u043D\u0438\u0439 \u0444\u043E\u043D\u0442\u0430\u043D"),Se("p","\u0421\u043D\u0438\u043C\u0438 \u0444\u043E\u043D\u0442\u0430\u043D \u043D\u0430 \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0435 \u0432 \u0432\u0435\u0447\u0435\u0440\u043D\u0438\u0445 \u043E\u0433\u043D\u044F\u0445. \u0414\u043B\u044F \u0437\u0430\u043A\u0430\u0437\u0430 \u043D\u0443\u0436\u043D\u0430 \u043F\u043B\u0451\u043D\u043E\u0447\u043D\u0430\u044F \u043A\u0430\u043C\u0435\u0440\u0430 \u0438\u0437 \u043F\u0435\u0440\u0432\u043E\u0439 \u0438\u0441\u0442\u043E\u0440\u0438\u0438."),Ce("commission")?(Se("b","\u0421\u0435\u0440\u0438\u044F \u0433\u043E\u0442\u043E\u0432\u0430 \xB7 8 \u043C\u043E\u043D\u0435\u0442 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u044B"),ro(Dt.fountain)):Ce("camera")?ee("eveningShot","\u0412\u044B\u0439\u0442\u0438 \u043A \u0444\u043E\u043D\u0442\u0430\u043D\u0443",()=>{In(514,-291,1.5,87),Tn||Pt("day").click(),Pn("\u041D\u0430\u0436\u043C\u0438 \xAB\u0421\u043D\u044F\u0442\u044C\xBB")},"+8",!0):ee("beginStory","\u041A \u043F\u0435\u0440\u0432\u043E\u0439 \u0438\u0441\u0442\u043E\u0440\u0438\u0438",Fi)}function Ip(){Zn(3,"\u0418\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u044C  /  "+Dt.met.length+" \u0437\u043D\u0430\u043A\u043E\u043C\u0441\u0442\u0432","\u041C\u043E\u0438 \u0432\u0435\u0449\u0438");let n=["\u0413\u043E\u0440\u043E\u0434\u0441\u043A\u043E\u0439 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434",Ce("drink")&&"\u0427\u0435\u043A \u0438\u0437 Le Gosse",Ce("camera")&&"\u041F\u043B\u0451\u043D\u043E\u0447\u043D\u0430\u044F \u043A\u0430\u043C\u0435\u0440\u0430",Ce("candle")&&"\u0417\u0430\u043F\u0438\u0441\u043A\u0430",Dt.step===6&&"\u041E\u0442\u043A\u0440\u044B\u0442\u043A\u0430",Dt.step>=8&&Dt.step<10&&"\u041F\u0438\u0441\u044C\u043C\u043E",Ce("coat")&&"\u041F\u043B\u0430\u0449",Ce("room")&&"\u041A\u043B\u044E\u0447 \u2116 7",Ce("speed")&&"\u0428\u043E\u0441\u0441\u0435\u0439\u043D\u044B\u0439 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434"];Se("p",n.filter(Boolean).join("  \xB7  ")),ee("decorate","\u041E\u0431\u0443\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443",Vf),Ce("camera")&&!Oe&&ee("take","\u0421\u043D\u044F\u0442\u044C \u0441 \u044D\u0442\u043E\u0433\u043E \u043C\u0435\u0441\u0442\u0430",Pc,"\u2192",!0),Dt.best&&Se("p","\u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430\u0435\u0437\u0434 \u2014 "+Dt.best+" \u0441"),ro(Dt.last),ro(Dt.film),ro(Dt.fountain),Se("p",Of?"\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435. \u0412\u0430\u043B\u044E\u0442\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0433\u0440\u043E\u0432\u0430\u044F.":"\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u0437\u0430\u043F\u0440\u0435\u0442\u0438\u043B \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435. \u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0434\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B.","caption")}function Rx(){Dt.step===2&&on===Bn&&Math.abs(jt-859)<27&&!Oe?Pc():Dt.step===8&&Dt.era===2050&&on===Bn&&Math.abs(jt-420)<58?(Es(8),Fi()):Ce("camera")&&Tn&&Math.abs(jt-514)<22&&!Ce("commission")?Pc():Fi()}tn("life",zf);tn("task",Rx);tn("visit",()=>Oe===es?Rp():Cx());tn("dismiss",()=>li());tn("chat",()=>{Rc&&cr(Rc)});ya.addEventListener("close",()=>{fn(),kn=!0});function Px(){let n=Lp();Pt("nearby").hidden=!n,n&&(Pt("nearby").textContent=n[2]+"  \u203A"),!Gt&&Qn&&jt<462&&(Qn=null),Rc=Sf(15),Pt("chat").hidden=!Rc||Me>4;let t=Dt.step;Pt("task").textContent=Qn?"\u0413\u043E\u043D\u043A\u0430  \xB7  "+Qn.time.toFixed(1)+" \u0441":Gt?.taxi?"\u0422\u0430\u043A\u0441\u0438 \xB7 \u0434\u043E \u043E\u0442\u0435\u043B\u044F "+Math.round(Math.hypot(Gt.p.x+211,Gt.p.z-76))+" \u043C":t===2&&on===Bn&&Math.abs(jt-859)<27?"\u25CE  \u0421\u043D\u044F\u0442\u044C \u0434\u043E\u043C":t===8&&Dt.era===2050&&Math.abs(jt-420)<58?"\u041F\u0440\u043E\u0447\u0435\u0441\u0442\u044C \u043F\u0438\u0441\u044C\u043C\u043E \u0438\u0437 2050":Ce("camera")&&Tn&&!Ce("commission")&&Math.abs(jt-514)<22?"\u25CE  \u0421\u043D\u044F\u0442\u044C \u0444\u043E\u043D\u0442\u0430\u043D":(t<10?"0"+(bf()+1)+"  \xB7  ":"\u2713  ")+Ep[t]+"   \u203A",Pt("travel").textContent=Gt?Gt.kind==="walk"?"\u0412\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434":Gt.kind==="window"?"\u041D\u0430 \u0443\u043B\u0438\u0446\u0443":"\u0412\u044B\u0439\u0442\u0438":"\u041F\u0435\u0448\u043A\u043E\u043C",Gt&&(Pt("read").textContent=Gt.kind==="walk"?"\u041F\u0435\u0448\u043A\u043E\u043C \xB7 "+Dt.era:Gt.kind==="window"?"\u041D\u043E\u043C\u0435\u0440 7":Gt.auto?Gt.auto+" \xB7 "+Math.ceil(Gt.left)+" \u043C":(Gt.taxi?"\u0422\u0430\u043A\u0441\u0438":"\u0410\u0432\u0442\u043E")+" \xB7 "+Math.round(Me*3.6)+" \u043A\u043C/\u0447",Pt("note").textContent=Gt.auto?"\u0414\u043E \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438 \xB7 "+Gt.stop:Gt.kind==="window"?"\u0412\u0438\u0434 \u0438\u0437 \u043E\u043A\u043D\u0430":Gt.taxi?"\u041F\u043E \u041B\u0435\u043D\u0438\u043D\u0430 \u043F\u0440\u044F\u043C\u043E \u043A \xAB\u0415\u0432\u0440\u043E\u043F\u0435\xBB":Gt.kind==="walk"?"\u0421\u043C\u043E\u0442\u0440\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \xB7 \u0438\u0434\u0438 \u0434\u0436\u043E\u0439\u0441\u0442\u0438\u043A\u043E\u043C":"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0432\u0431\u043E\u043A \xB7 \u0442\u044F\u043D\u0438 \u0432\u043D\u0438\u0437 \u0434\u043B\u044F \u0437\u0430\u0434\u043D\u0435\u0433\u043E \u0445\u043E\u0434\u0430")}var Ix=[[399,450,"\u0415\u0432\u0440\u043E\u043F\u0430",Gf],[493,534,"\u0424\u043E\u0442\u043E\u0441\u0442\u0443\u0434\u0438\u044F",Pp],[635,692,"\u0413\u0423\u041C",kc],[840,889,"\u0412\u044B\u0441\u0442\u0430\u0432\u043A\u0430",()=>Ma(0)]];function Lp(){return on===Bn&&Ix.find(([n,t])=>n<=jt&&jt<=t)}tn("nearby",()=>{let n=Lp();n&&n[3]()});var Lx=[[-103,76,-453,76,8.7],[-453,76,-623,71,8.8],[-623,71,-643,66,7.8],[-644,184,-634,-281,5.9],[-470,-275,-470,208,16.8],[-634,-233,-479,-211,14.8],[-480,-211,-448,-190,9],[-451,-190,-177,-145,6.6],[-177,-145,-85,-135,6.2],[-177,-145,-178,199,6.1],[-7,-135,78,-135,4.6],[-85,-135,-7,-135,4.6]];function Dx(n,t,e,i,s,r){let o=s-e,a=r-i,l=ci(((n-e)*o+(t-i)*a)/(o*o+a*a),0,1);return Math.hypot(n-e-o*l,t-i-a*l)}var vc=new Map;for(let n of If){let[t,e,i,s]=n,r=Math.hypot(i,s)+2;for(let o=Math.floor((t-r)/16);o<=Math.floor((t+r)/16);o++)for(let a=Math.floor((e-r)/16);a<=Math.floor((e+r)/16);a++){let l=o*200+a;vc.has(l)||vc.set(l,[]),vc.get(l).push(n)}}function Ux(n,t,e){let i=e?1.03:.29,s=Lx.some(([r,o,a,l,c])=>Dx(n,t,r,o,a,l)<c+(e?-i:4.5));if(e&&!s)return!1;if(!e&&!s){if(on===Ts&&t>79){for(let r=230;r<=xa;r+=2){let o=Hf.get(Ts)[r];if(Math.hypot(n-o.x,t-o.z)<3.3)return!0}return!1}if(n<-102){if(!(n>=-449&&n<=-184&&t>56&&t<99.4||n>=-631&&n<=-486&&t>57&&t<100))return!1}else if(!(Math.abs(n)<3.6&&t>-152&&t<82||n>=-110&&n<=5&&t>66&&t<92||Math.abs(n+68)<4&&t>64&&t<82))return!1}for(let[r,o,a,l,c,f,h]of vc.get(Math.floor(n/16)*200+Math.floor(t/16))||[]){if(h&&Ai)continue;let u=n-r,d=t-o;if(Math.abs(u*c-d*f)<a+i&&Math.abs(u*f+d*c)<l+i)return!1}return!0}var Hf=new Map;for(let[n,t]of[[Bn,ao],[Ts,xa]])Hf.set(n,Array.from({length:t+1},(e,i)=>n.getPointAt(i/t)));function Wf(){let n=1/0,t=jt;for(let[e,i]of Hf.get(on).entries()){let s=(i.x-Gt.p.x)**2+(i.z-Gt.p.z)**2;s<n&&(n=s,t=e)}jt=t}function Nx(n,t){if(Ai||Gt&&Gt.kind!=="walk")return!1;let e=new Ji;e.setFromCamera({x:2*n/innerWidth-1,y:1-2*t/innerHeight},te);for(let[i,s,r,o,a,l,c]of If){if(!c||r<2||o<.83||Math.hypot(te.position.x-i,te.position.z-s)>16)continue;let f=Math.abs(r*a)+Math.abs(o*l),h=Math.abs(o*a)+Math.abs(r*l),u=new pi(new z(i-f,.14,s-h),new z(i+f,1.56,s+h));if(!e.ray.intersectsBox(u))continue;let d=i<-625,m=d?new z(-640+(51-s)*.026,0,s):new z(i,0,i>-460?76:73);return Zn(2,"\u041F\u0440\u043E\u043A\u0430\u0442  /  0 \u043C\u043E\u043D\u0435\u0442","\u041F\u043E\u0435\u0445\u0430\u0442\u044C \u0437\u0430 \u0440\u0443\u043B\u0451\u043C?"),Se("p","\u041C\u0430\u0448\u0438\u043D\u0430 \u0432\u044B\u0435\u0434\u0435\u0442 \u043D\u0430 \u0441\u043E\u0441\u0435\u0434\u043D\u044E\u044E \u043F\u043E\u043B\u043E\u0441\u0443. \u041F\u043E\u0442\u044F\u043D\u0438 \u043A\u0440\u0443\u0436\u043E\u043A \u0432\u043F\u0435\u0440\u0451\u0434 \u0438 \u043E\u0442\u043A\u043B\u043E\u043D\u044F\u0439 \u0435\u0433\u043E \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430."),ee("board","\u041F\u043E\u0435\u0445\u0430\u043B\u0438",()=>{In(Sn(m.x,m.z)),Gt={kind:"car",p:m,angle:d?0:Math.PI/2,eye:1.36,speed:0},ge=ke=.018},"\u2192",!0),!0}return!1}function Xf(){if(Qn=null,fn(),Gt?.kind==="walk"||Gt?.kind==="window"){Wf(),Gt=null,Cc(),co(),Me=rn=$e=be=ve=0,ge=ke=.135;return}let n=(Gt?Gt.p:te.position).clone().setY(0),t=Gt?Gt.angle+be:te.rotation.y;Cc(),co(),Gt={kind:"walk",p:n,angle:t,eye:1.63},Me=rn=$e=ve=be=0,ge=ke=.054}tn("travel",Xf);function np(n=!1){In(n?663:482),Gt={kind:"car",p:new z(n?-433:-250,0,76),angle:n?-Math.PI/2:Math.PI/2,eye:1.36,taxi:n,speed:0},ge=ke=.018,Pn(n?"\u0417\u0430\u043A\u0430\u0437 \u043F\u0440\u0438\u043D\u044F\u0442 \xB7 \u043F\u0440\u044F\u043C\u043E \u0434\u043E \xAB\u0415\u0432\u0440\u043E\u043F\u044B\xBB":"\u0414\u0436\u043E\u0439\u0441\u0442\u0438\u043A \u2014 \u0433\u0430\u0437 \u0438 \u0440\u0443\u043B\u044C. \u0412\u043D\u0438\u0437 \u2014 \u0437\u0430\u0434\u043D\u0438\u0439 \u0445\u043E\u0434")}var Ic=[[-197,76,"\u0415\u0432\u0440\u043E\u043F\u0430"],[-419,76,"\u0413\u0423\u041C"],[-547,73,"\u0411\u0443\u043B\u044C\u0432\u0430\u0440"],[-612,71,"\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430"]];function Fx(n,t){let[e,i]=Ic[n],[s,r,o]=Ic[n+1];In(Sn(e,i)),Gt={kind:"bus",p:new z(e,0,i),eye:2.18,angle:Math.atan2(e-s,i-r),left:Math.hypot(e-s,i-r),auto:t?"\u0422\u0440\u043E\u043B\u043B\u0435\u0439\u0431\u0443\u0441":"\u0410\u0432\u0442\u043E\u0431\u0443\u0441",stop:o,idx:n},ge=ke=.074}function Bx(){Zn(2,"\u041F\u0440\u043E\u043A\u0430\u0442  /  \u041B\u0438\u043D\u0438\u044F 01","\u041A\u0430\u043A \u043F\u043E\u0435\u0434\u0435\u043C?"),ee("foot",Gt?.kind==="walk"?"\u041D\u0430 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434":"\u0418\u0434\u0442\u0438 \u043F\u0435\u0448\u043A\u043E\u043C",()=>{li(),Xf()}),ee("drive","\u0417\u0430 \u0440\u0443\u043B\u044C \u043D\u0430 \u041B\u0435\u043D\u0438\u043D\u0430",()=>np(),"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u043E",!0),ee("taxi","\u0422\u0430\u043A\u0441\u0438 \xB7 \u0413\u0423\u041C \u2192 \u0415\u0432\u0440\u043E\u043F\u0430",()=>np(!0),"+5");for(let[n,[t,e,i]]of Ic.slice(0,-1).entries())ee("bus"+n,i+" \u2192 "+Ic[n+1][2],()=>Fx(n,n!==1),n===1?"\u0410\u0432\u0442\u043E\u0431\u0443\u0441":"\u0422\u0440\u043E\u043B\u043B\u0435\u0439\u0431\u0443\u0441");ee("rentBike",Ce("speed")?Dt.bike==="speed"?"\u0413\u043E\u0440\u043E\u0434\u0441\u043A\u043E\u0439 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434":"\u0428\u043E\u0441\u0441\u0435\u0439\u043D\u044B\u0439 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434":"\u0412\u0437\u044F\u0442\u044C \u0448\u043E\u0441\u0441\u0435\u0439\u043D\u044B\u0439 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434",()=>Oc("speed",5,()=>{Dt.bike=Dt.bike==="speed"?"town":"speed",Oi(),Gt?(Wf(),In(jt)):li("\u0412\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434 \u0432\u044B\u0431\u0440\u0430\u043D")}),Ce("speed")?"\u0421\u043C\u0435\u043D\u0438\u0442\u044C":"5 \u043C\u043E\u043D\u0435\u0442"),ee("race","\u0421\u043F\u0440\u0438\u043D\u0442 \u043F\u043E \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0443",()=>{In(462),Qn={time:0},Pn("\u0422\u044F\u043D\u0438 \u0432\u0432\u0435\u0440\u0445 \xB7 \u0434\u043E \u0444\u0438\u043D\u0438\u0448\u0430 191 \u043C")},Dt.best?Dt.best+" \u0441":"191 \u043C"),Se("p","\u0418\u0433\u0440\u043E\u0432\u044B\u0435 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438 \u0438 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u044B \u0443\u0441\u043B\u043E\u0432\u043D\u044B\u0435. \u0414\u0436\u043E\u0439\u0441\u0442\u0438\u043A \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C, \u043E\u0431\u0437\u043E\u0440 \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u043F\u0430\u043B\u044C\u0446\u0435\u043C.","caption")}function Ox(n){let t=Gt,e=nn?mr:(_n.Up||0)-(_n.Down||0),i=nn?uo:(_n.Right||0)-(_n.Left||0);if(t.kind!=="window"){if(t.auto){let s=Math.min(t.left,n*Math.min(12,Math.sqrt(t.left*5),Me+4*n));if(t.p.x-=Math.sin(t.angle)*s,t.p.z-=Math.cos(t.angle)*s,t.left-=s,Me=s/(n||1),t.left<.05){let r=t.stop;Xf(),Pn("\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \xB7 "+r)}}else{let s=t.kind==="car",r=0,o=0;if(s){let h=e*(e>=0?14:5);t.speed+=ci(h-t.speed,-9*n,n*(h?6:10)),o=t.speed,$e=i,t.angle-=i*n*Math.sign(o)*Math.min(1.16,Math.abs(o)*.32)}else o=e*3.1,r=i*3.1;let a=t.angle+(s?0:be),l=(r*Math.cos(a)-o*Math.sin(a))*n,c=(-o*Math.cos(a)-r*Math.sin(a))*n,f=0;for(let h of["x","z"]){let u=h==="x"?l:c;if(!u)continue;let d=t.p.x+(h==="x"?u:0),m=t.p.z+(h==="z"?u:0);Ux(d,m,s)&&(t.p[h]+=u,f+=u*u)}Me=Math.sqrt(f)/(n||1),so+=Math.sqrt(f)*3.8,s&&!Me&&n&&(t.speed=0),t.taxi&&Math.hypot(t.p.x+211,t.p.z-76)<9&&(t.taxi=!1,Dt.coins+=5,Oi(),Pn("\u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0440 \u0443 \xAB\u0415\u0432\u0440\u043E\u043F\u044B\xBB \xB7 +5 \u043C\u043E\u043D\u0435\u0442"))}Gt&&(Gt.timer=(Gt.timer||0)-n,Gt.timer<=0&&(Wf(),Gt.timer=.21))}}function kx(){let n=Gt.kind,t=!!Gt.auto;if(n==="walk"||Math.cos(be)<.45)return;Nt.save();function e(i,s,r,o,a){Nt.fillStyle=i,Nt.fillRect(wn*s,je*r,wn*o,je*a)}if(n==="window")e("#332823",.035,0,.021,1),e("#332823",.928,0,.024,1),e("#463831",0,.79,1,.21),e("#d7b690",0,.78,1,.025),e("#473329",0,.09,1,.018);else if(e("#15272e",0,.795,1,.21),e(t?"#ddac5e":Gt.taxi?"#f2b322":"#557f85",0,.783,1,.016),t)e("#ebbf58",.1,0,.014,.79),e("#283836",.83,0,.022,.79),e("#212223",.28,.22,.44,.045),Nt.textAlign="center",Nt.fillStyle="#ffc670",Nt.font="600 "+Math.min(wn*.03,je*.032)+"px monospace",Nt.fillText("01   "+Gt.stop.toUpperCase(),wn*.5,je*.253);else{let i=Math.min(.32*wn,.174*je);Nt.translate(wn*.5,je*.858),Nt.rotate($e*.77),Nt.beginPath(),Nt.arc(0,0,i,0,Math.PI*2),Nt.lineWidth=i*.129,Nt.strokeStyle="#192025",Nt.stroke(),Nt.fillStyle="#424c50",Nt.fillRect(-i,-.082*i,2*i,.16*i),Nt.fillRect(-i*.11,0,i*.22,i),Nt.beginPath(),Nt.arc(0,0,i*.29,0,Math.PI*2),Nt.fillStyle="#232b2c",Nt.fill(),Nt.rotate(-$e*.77),Nt.textAlign="center",Nt.font="600 "+i*.197+"px monospace",Nt.fillStyle="#deedbd",Nt.fillText(Math.round(Me*3.6),0,.069*i)}Nt.restore()}var Dp={sun:"\u042F\u0441\u043D\u043E",rain:"\u0414\u043E\u0436\u0434\u044C",snow:"\u0421\u043D\u0435\u0433",fall:"\u041E\u0441\u0435\u043D\u044C"},Up=[1913,1965,1995,2026,2050],zx=["sepia(.83) contrast(.91) saturate(.8)","saturate(.62) contrast(.91)","contrast(1.1) saturate(.78)","none","hue-rotate(18deg) saturate(1.22)"];function Np(){Zn(0,"\u041A\u0430\u043C\u0435\u0440\u0430 \u0432\u0440\u0435\u043C\u0435\u043D\u0438  /  "+Dt.era,"\u0421\u0432\u0435\u0442 \u0438 \u0441\u0435\u0437\u043E\u043D\u044B");let n=lr();ee("lightTime",Tn?"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0434\u0435\u043D\u044C":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0432\u0435\u0447\u0435\u0440",()=>{Pt("day").click(),li()},"",!1,n),ee("cycle",Dt.cycle?"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0447\u0430\u0441\u044B":"\u0421\u043C\u0435\u043D\u0430 \u0434\u043D\u044F",()=>{Dt.cycle=!Dt.cycle,Oi(),li(Dt.cycle?"\u0414\u0435\u043D\u044C \u0438 \u0432\u0435\u0447\u0435\u0440 \u0441\u043C\u0435\u043D\u044F\u044E\u0442\u0441\u044F \u0440\u0430\u0437 \u0432 \u043C\u0438\u043D\u0443\u0442\u0443":"\u0412\u0440\u0435\u043C\u044F \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E")},"",!1,n);let t=lr();for(let[i,s]of Object.entries(Dp))ee(i,s,()=>{Dt.weather=i,Lc(),li(s)},"",Dt.weather===i,t);Se("p","\u0425\u0443\u0434\u043E\u0436\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0435 \u0432\u0435\u0440\u0441\u0438\u0438 \u0433\u043E\u0440\u043E\u0434\u0430. \u0423\u043B\u0438\u0446\u044B \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442 \u0441\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u0443\u044E \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0443. \u0412\u0438\u0434\u044B \u044D\u043F\u043E\u0445 \u043F\u0440\u0438\u0434\u0443\u043C\u0430\u043D\u044B.");let e=["\u041A\u043E\u043D\u043A\u0430 \xB7 \u0441\u0435\u043F\u0438\u044F","\u0422\u0440\u043E\u043B\u043B\u0435\u0439\u0431\u0443\u0441 \xB7 \u043F\u043B\u0430\u043A\u0430\u0442\u044B","\u0410\u0432\u0442\u043E\u0431\u0443\u0441 \xB7 \u043A\u0438\u043E\u0441\u043A","\u0421\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u0433\u043E\u0440\u043E\u0434","\u0411\u0430\u0448\u043D\u0438 \xB7 \u0430\u044D\u0440\u043E\u0442\u0430\u043A\u0441\u0438"];Up.forEach((i,s)=>ee("era"+i,String(i),()=>{Dt.era=i,Lc(),i===2050?(In(437,-356,35,9),rn=13):In(436,-245,4.8,76),Pn(i+" \xB7 "+e[s])},e[s],Dt.era===i))}function Ta(){let n=new di;Je.add(n);function t(e,i,s,r,o,a,l){let c=new ue(Ci,new Xe({color:l}));return c.scale.set(r,o,a),c.position.set(e,i,s),n.add(c),c}return{group:n,part:t}}var fr=Ta(),Tf=Ta(),Mc=Ta(),la=Ta(),{part:gr}=fr,Vx=gr(0,1.1,0,8.5,1.49,2.4,"#16736b");gr(0,2.17,0,8.46,1.16,2.37,"#28404b");gr(0,2.84,0,8.75,.24,2.54,"#f3e3c1");gr(0,1.55,0,8.62,.15,2.45,"#ffd884");for(let n=-4;n<=4;n++)gr(n,2.17,0,.075,1.13,2.41,"#fce5bd");for(let n of[-1,1])for(let t of[-1,1]){let e=new ue(new we(.465,.465,.24,15),new Xe({color:2631723}));e.rotation.x=Math.PI/2,e.position.set(n*2.84,.485,t*1.174),fr.group.add(e),gr(n*4.27,.78,t*.78,.084,.19,.363,n===1?"#fff1ba":"#ca4230")}var Gx=[-1,1].map(n=>{let t=gr(-.8,4.5,n*.4,.05,4.16,.05,"#41413b");return t.rotation.z=.69,t});for(let n=0;n<11;n++){let t=94+Math.sin(n*1.31)*22;Tf.part(-356-n*20,t/2,10,16,t,15,"#34768b");for(let e=25;e<t;e+=5)Tf.part(-356-n*20,e,10,16.4,.46,15.4,"#84ede5")}for(let n=0;n<6;n++){let t=-202-38*n;Mc.part(t,2.7,65.6,.12,5.4,.12,"#563936"),Mc.part(t,5.6,65.6,.61,.81,.61,"#f6db90"),Mc.part(t,6.09,65.6,.8,.19,.8,"#343332")}for(let[n,t]of[[-229,60.6],[-401,60.6]]){la.part(n,1.4,t,3.9,2.7,2.12,"#9b3833"),la.part(n,1.54,t+1.08,3.4,1.4,.11,"#23444d"),la.part(n,2.79,t,4.45,.23,2.63,"#ead295");for(let e=0;e<8;e++)la.part(n-1.38+e*.4,1.32,t+1.17,.31,.49,.04,["#eeb980","#9abcb9","#f9e8cd"][e%3])}var zc=document.createElement("canvas");zc.width=512;zc.height=80;var qf=new Cn(zc);qf.colorSpace=He;var Fp=new ue(new We(4,.56),new dn({map:qf,side:Ye}));Fp.position.set(.25,1.06,1.22);fr.group.add(Fp);var ba=Ta(),Bp=[];function wa(n,t,e,i,s,r,o,a=0){let l=new ue(new pn(1,10,7),new Xe({color:o}));return l.scale.set(i,s,r),l.position.set(n,t,e),l.rotation.z=a,ba.group.add(l),l}wa(0,1.25,0,.93,.42,.36,"#784328");wa(.78,1.59,0,.29,.68,.29,"#764025",-.48);wa(1.11,1.97,0,.445,.236,.21,"#7b4932",-.51);wa(-.98,.96,0,.15,.61,.12,"#372b25",-.27);for(let n of[-1,1])for(let t of[-1,1])Bp.push(wa(.59*n,.62,.21*t,.112,.637,.1,"#533632"));for(let n of[-1,1])ba.part(-1.1,1.15,n*.39,2.51,.075,.075,"#473729");function Lc(){let n=Up.indexOf(Dt.era);Ai=n===0,Nf.era(Dt.era),Tf.group.visible=n===4,Mc.group.visible=Ai,la.group.visible=n===2,ba.group.visible=Ai,Gx.forEach(i=>i.visible=n===1||n===3),Vx.material.color.set(["#764233","#bc402d","#eab34f","#16736b","#394690"][n]),fr.group.scale.setScalar(Ai?.75:1);let t=zc.getContext("2d");t.fillStyle="#102933",t.fillRect(0,0,512,80),t.fillStyle="#fff4c5",t.font="bold 46px Arial",t.textAlign="center",t.fillText(["\u041A\u041E\u041D\u041A\u0410","01   \u2022   \u0426\u042D\u041D\u0422\u0420","\u041C\u0406\u041D\u0421\u041A    1995","01   \u2022   \u041B\u0415\u041D\u0406\u041D\u0410","AERO    2050"][n],256,56,496),qf.needsUpdate=!0;let e={rain:"brightness(.8) saturate(.65)",snow:"saturate(.43) brightness(1.06)",fall:"sepia(.4) saturate(1.35)",sun:""}[Dt.weather];ns.style.filter=[zx[n],e].filter(i=>i&&i!=="none").join(" ")||"none",Je.fog.density=Dt.weather==="snow"?.006:Dt.weather==="rain"?.008:.00242,dr=-100,Oi()}var xf=0;function Hx(n,t){if(xf+=t,Dt.cycle&&xf>60&&(Pt("day").click(),xf=0),Qn&&Me>0&&(Qn.time+=t,jt>=653)){let l=Number(Qn.time.toFixed(1));Dt.best=Math.min(Dt.best||1/0,l),Dt.coins+=3,Oi(),Qn=null,Pn("\u0424\u0438\u043D\u0438\u0448 \xB7 "+l+" \u0441 \xB7 +3 \u043C\u043E\u043D\u0435\u0442\u044B")}let e=Dt.era===2050,s=(n*.001*(Ai?3.4:7)+183)%430,r=s<215?1:-1,o=-429+(s<215?s:430-s),a=r===1?81:73;fr.group.position.set(o,e?7+Math.sin(n*.002):.03,a),fr.group.rotation.y=r===1?0:Math.PI,Ai&&(ba.group.position.set(o+r*5.13,0,a),ba.group.rotation.y=fr.group.rotation.y,Bp.forEach((l,c)=>l.rotation.z=(c===1||c===2?-1:1)*.56*Math.sin(n*.009))),Gt&&Gt.kind==="car"&&!e&&Math.abs(Gt.p.x-o)<6&&Math.abs(Gt.p.z-a)<2.8&&(Gt.speed=0,Gt.p.z=a+(Gt.p.z>a?2.88:-2.88)),Xx(n)}function Wx(n){if(kf&&Ex(),Dt.coat&&!Gt&&!On&&Math.cos(be)>.95&&ge<.33){let i=Math.min(wn,je*1.2),s=je-Math.max(je*.145,Math.min(155*1.5,je*.25));for(let r of[-1,1]){let o=wn/2+Math.sin(be)*i+r*i*.29,a=s-i*.034+r*$e*i*.033;Nt.save(),Nt.lineCap="round",Nt.lineWidth=i*.084,Nt.strokeStyle="#1c6468",Nt.beginPath(),Nt.moveTo(wn/2+r*.47*i,je+18),Nt.lineTo(o,a+i*.047),Nt.stroke(),Nt.lineWidth=i*.066,Nt.strokeStyle="#a86743",Nt.beginPath(),Nt.moveTo(o,a+i*.028),Nt.lineTo(o,a),Nt.stroke(),Nt.restore()}}Gt&&kx();let t=Dt.weather==="rain",e=Dt.weather==="snow";if(Dt.weather!=="sun"){Nt.save(),Nt.fillStyle=e?"#fffdfaab":"#de8739cf",Nt.strokeStyle="#e9f9ff8a",Nt.lineWidth=1.3,Nt.beginPath();for(let i=0;i<(t?238:e?116:32);i++){let s=(i*.617*wn+wn+(t?-n*.09:Math.sin(i+n*.001)*63))%wn,r=(i*.37*je+n*(t?1.085:e?.113:.085)*(1+i%5*.095))%je;t?(Nt.moveTo(s,r),Nt.lineTo(s-2,r+22)):(Nt.moveTo(s,r),Nt.ellipse(s,r,e?2+i%4:9,3,n*.004+i,0,Math.PI*2))}t?Nt.stroke():Nt.fill(),Nt.restore()}(Dt.era!==2026||Dt.weather!=="sun")&&(Nt.save(),Nt.font="600 18px system-ui",Nt.fillStyle="#163133dd",Nt.fillRect(14,je*.44,76,39),Nt.fillStyle="#ffefbd",Nt.fillText(Dt.era,24,je*.44+26),Nt.restore())}Lc();var ho={active:!1,x:0,z:0,angle:0};pr(8,"friend",ho);var Ei=null,Dc="",ip=0,Op=-1/0,kp=0;function Xx(n){if(kp=n,!Ei||(n-Op>5e3&&(ho.active=!1),n-ip<100||Ei.readyState!==void 0&&Ei.readyState!==1))return;ip=n;let t=JSON.stringify([te.position.x,te.position.z,te.rotation.y]);Ei.postMessage?Ei.postMessage(t):Ei.send(t)}function pa(){Ei?.close(),Ei=null,ho.active=!1,Dc=""}function sp(n){if(!/^[a-f0-9]{16}$/.test(n))return Pn("\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043A\u043E\u0434 \u043A\u043E\u043C\u043D\u0430\u0442\u044B");pa();let t=location.protocol==="file:"||!window.gameRelay;try{Dc=n;let e=Ei=t?new BroadcastChannel("zyvy-"+n):new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/pair/"+n);e.onmessage=i=>{if(Ei!==e)return;let s;try{s=JSON.parse(i.data)}catch{return}if(!Array.isArray(s)||s.length!==3||!s.every(Number.isFinite))return;let[r,o,a]=s;Math.abs(r)>1200||Math.abs(o)>500||Math.abs(a)>100||(ho.active||Pn("\u0414\u0440\u0443\u0433 \u043D\u0430 \u0443\u043B\u0438\u0446\u0435 \xB7 \u043C\u0435\u043D\u044E \xAB\u0412\u0441\u0442\u0440\u0435\u0447\u0430\xBB"),Object.assign(ho,{x:r,z:o,angle:a+Math.PI,active:!0}),Op=kp)},e.onclose=()=>{Ei===e&&(pa(),Pn("\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u0430 \u0438\u043B\u0438 \u0437\u0430\u043D\u044F\u0442\u0430"))},Yf()}catch{pa(),Se("p","\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.")}}function Yf(){if(Zn(0,"\u0414\u0432\u0430 \u0438\u0433\u0440\u043E\u043A\u0430  /  \u0412\u0441\u0442\u0440\u0435\u0447\u0430","\u0412\u043C\u0435\u0441\u0442\u0435 \u0432 \u0433\u043E\u0440\u043E\u0434\u0435"),Se("p",window.gameRelay?"\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u044D\u0442\u0443 \u0436\u0435 \u0438\u0433\u0440\u0443 \u043D\u0430 \u0434\u0432\u0443\u0445 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430\u0445. \u0421\u043E\u0437\u0434\u0430\u0439 \u043A\u043E\u043C\u043D\u0430\u0442\u0443 \u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0439 \u0434\u0440\u0443\u0433\u0443 \u043A\u043E\u0434.":"\u0412 \u044D\u0442\u043E\u0439 \u0441\u0431\u043E\u0440\u043A\u0435 \u0432\u0441\u0442\u0440\u0435\u0447\u0430 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043C\u0435\u0436\u0434\u0443 \u0432\u043A\u043B\u0430\u0434\u043A\u0430\u043C\u0438 \u043E\u0434\u043D\u043E\u0433\u043E \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430, \u0435\u0441\u043B\u0438 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0440\u0430\u0437\u0440\u0435\u0448\u0430\u0435\u0442 \u043E\u0431\u043C\u0435\u043D. \u0414\u043B\u044F \u0434\u0432\u0443\u0445 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432 \u043D\u0443\u0436\u0435\u043D \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u0441\u0435\u0440\u0432\u0435\u0440 \u043A\u043E\u043C\u043D\u0430\u0442."),Se("p","\u041F\u0435\u0440\u0435\u0434\u0430\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0432\u043E\u0440\u043E\u0442 \u043D\u0430 \u0443\u043B\u0438\u0446\u0435. \u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B, \u0432\u0435\u0449\u0438 \u0438 \u0437\u0430\u0434\u0430\u043D\u0438\u044F \u0443 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0441\u0432\u043E\u0438.","caption"),Dc){let n=Se("input","");n.value=Dc,n.readOnly=!0,n.onclick=()=>n.select(),Se("p",ho.active?"\u0414\u0440\u0443\u0433 \u043D\u0430 \u043A\u0430\u0440\u0442\u0435":"\u041E\u0436\u0438\u0434\u0430\u043D\u0438\u0435 \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u0438\u0433\u0440\u043E\u043A\u0430\u2026"),ee("meetHere","\u041A \u043C\u0435\u0441\u0442\u0443 \u0432\u0441\u0442\u0440\u0435\u0447\u0438",()=>In(501)),ee("part","\u041F\u043E\u043A\u0438\u043D\u0443\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443",()=>{pa(),Yf()})}else{ee("pair","\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443",()=>sp(Array.from(crypto.getRandomValues(new Uint8Array(8)),t=>t.toString(16).padStart(2,"0")).join("")),"",!0);let n=Se("input","");n.placeholder="\u041A\u043E\u0434 \u0434\u0440\u0443\u0433\u0430",n.maxLength=16,ee("join","\u041F\u0440\u0438\u0441\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u044C\u0441\u044F",()=>sp(n.value.trim().toLowerCase()))}}window.addEventListener("pagehide",pa);function bc(n){let t=Math.max(0,Math.min(.1,(n-$d)/1e3));if($d=n,Pt("book").open||Pt("itinerary").open){requestAnimationFrame(bc);return}if(Oe){Pt("visit").textContent=Oe===es?"\u0413\u0430\u043D\u043D\u0430":"\u0421\u0432\u0435\u0447\u0430",Oe.draw(n,t),requestAnimationFrame(bc);return}if(kn||Me||_n.Up||mr||t>0){if(Gt)Ox(t);else{let e=Dt.bike==="speed"?11:9,i=_n.Down?0:_n.Up?e:e*mr;i&&On&&(rn=ci(rn,-2.72,2.72),jt===303&&(yp(!0),be=0,ke=ge=.135),co(),ve=0,ge=.135),Ie&&(i=Math.min(i,Math.sqrt(7*(Ie.len-Ie.distance)),6.2));let s=Me;i===0?Me=Math.max(0,Math.sqrt(Me)-3.75*t)**2:Me+=ci(i-Me,-12*t,6*t);let r=nn?uo:(_n.Right||0)-(_n.Left||0);$e+=(r-$e)*(1-Math.exp(-t*(r?10:16)));let o=Math.min(Yn-jt,t*(s+Me)*.5);so+=px(t,r,o)*3}Ze&&(be=ve,ke=ge),be+=(ve-be)*(1-Math.exp(-t*18)),ke+=(ge-ke)*(1-Math.exp(-t*18)),mx(n,t),Hx(n,t),xi.render(Je,te),Nt.clearRect(0,0,wn,je),!Gt&&!On&&Math.cos(be)>.6&&ge<.33&&xx(),Wx(n),Pt("read").textContent=Math.round(Me*3.6)+" \u043A\u043C/\u0447 \xB7 "+(Ie?"\u041A \u043A\u043E\u0441\u0442\u0451\u043B\u0443":on===Bn?Math.floor(jt)+" \u043C \xB7 \u043A\u0440\u0443\u0433 "+lo:Math.floor(jt)+" \u043C / "+Yn+" \u043C"),Px(),kn=!1}requestAnimationFrame(bc)}requestAnimationFrame(bc);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
